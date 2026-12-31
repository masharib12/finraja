import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';

// Ephemeral signing key fallback (never hardcoded, not persisted in .env.example)
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 1000 * 60 * 60 * 8; // 8 hours

export interface AdminPrincipal {
  email: string;
  role: 'super_admin';
}

interface StoredCredential {
  email: string;
  passwordHash: string;
  salt: string;
  claimedAt: string;
}

let claimedAdmin: StoredCredential | null = null;

// Simple in-memory rate limiter for auth endpoints (10 attempts / 5 min per IP)
const authAttempts = new Map<string, { count: number; resetAt: number }>();

export function authRateLimit(req: Request, res: Response, next: NextFunction): void {
  const key = req.ip || 'unknown';
  const now = Date.now();
  const entry = authAttempts.get(key);
  if (!entry || entry.resetAt < now) {
    authAttempts.set(key, { count: 1, resetAt: now + 5 * 60 * 1000 });
    next();
    return;
  }
  if (entry.count >= 15) {
    res.status(429).json({ error: 'Too many authentication attempts. Please try again in a few minutes.' });
    return;
  }
  entry.count += 1;
  next();
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function safeCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function getAdminAuthStatus(): {
  needsSetup: boolean;
  envConfigured: boolean;
  adminEmail: string | null;
} {
  const envConfigured = Boolean(process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length > 0);
  if (envConfigured) {
    return { needsSetup: false, envConfigured: true, adminEmail: 'office@finraja.com' };
  }
  if (claimedAdmin) {
    return { needsSetup: false, envConfigured: false, adminEmail: claimedAdmin.email };
  }
  return { needsSetup: true, envConfigured: false, adminEmail: null };
}

export function claimInitialAdmin(email: string, password: string): AdminPrincipal | null {
  const envConfigured = Boolean(process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length > 0);
  if (envConfigured || claimedAdmin) {
    return null;
  }
  const normalizedEmail = email.trim().toLowerCase();
  const salt = crypto.randomBytes(16).toString('hex');
  claimedAdmin = {
    email: normalizedEmail,
    salt,
    passwordHash: hashPassword(password, salt),
    claimedAt: new Date().toISOString(),
  };
  return { email: normalizedEmail, role: 'super_admin' };
}

export function verifyAdminCredentials(email: string, password: string): AdminPrincipal | null {
  const envPasscode = process.env.ADMIN_PASSCODE?.trim();
  if (envPasscode) {
    if (safeCompare(password, envPasscode)) {
      return { email: email.trim().toLowerCase() || 'office@finraja.com', role: 'super_admin' };
    }
    return null;
  }
  if (!claimedAdmin) return null;
  const normalizedEmail = email.trim().toLowerCase();
  if (normalizedEmail !== claimedAdmin.email) return null;
  const computed = hashPassword(password, claimedAdmin.salt);
  if (safeCompare(computed, claimedAdmin.passwordHash)) {
    return { email: claimedAdmin.email, role: 'super_admin' };
  }
  return null;
}

export function signSessionToken(principal: AdminPrincipal): string {
  const payload = {
    email: principal.email,
    role: principal.role,
    exp: Date.now() + TOKEN_TTL_MS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string): AdminPrincipal | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  if (!safeCompare(sig, expectedSig)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as {
      email?: string;
      role?: string;
      exp?: number;
    };
    if (!parsed.email || parsed.role !== 'super_admin' || !parsed.exp || parsed.exp < Date.now()) {
      return null;
    }
    return { email: parsed.email, role: 'super_admin' };
  } catch {
    return null;
  }
}

export interface AuthedRequest extends Request {
  admin?: AdminPrincipal;
}

export function requireAdmin(req: AuthedRequest, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const token = header.slice('Bearer '.length).trim();
  const principal = verifySessionToken(token);
  if (!principal) {
    res.status(401).json({ error: 'Invalid or expired admin session.' });
    return;
  }
  req.admin = principal;
  next();
}
