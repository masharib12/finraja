import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Loader2, Lock, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.tsx';
import { useCms } from '../../context/CmsContext.tsx';
import { FinrajaLogo } from '../../components/FinrajaLogo.tsx';

export function AdminAuthGate({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, setSession } = useAuth();
  const { data } = useCms();
  const [statusLoading, setStatusLoading] = useState(true);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [envConfigured, setEnvConfigured] = useState(false);

  const [email, setEmail] = useState('office@finraja.com');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/auth/status', { cache: 'no-store' })
      .then((r) => r.json())
      .then((json: { needsSetup?: boolean; envConfigured?: boolean; adminEmail?: string | null }) => {
        if (!active) return;
        setNeedsSetup(Boolean(json.needsSetup));
        setEnvConfigured(Boolean(json.envConfigured));
        if (json.adminEmail) setEmail(json.adminEmail);
      })
      .catch(() => {
        if (!active) return;
        setError('Unable to check Admin authentication status.');
      })
      .finally(() => {
        if (active) setStatusLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (isAuthenticated) {
    return <>{children}</>;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (needsSetup) {
      if (password.length < 8) {
        setError('Choose a password with at least 8 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
    }
    setSubmitting(true);
    try {
      const endpoint = needsSetup ? '/api/admin/auth/setup' : '/api/admin/auth/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const json = (await res.json()) as {
        token?: string;
        user?: { email: string; role: 'super_admin' };
        error?: string;
      };
      if (!res.ok || !json.token || !json.user) {
        throw new Error(json.error || 'Authentication failed.');
      }
      setSession(json.token, json.user);
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#08183A] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white p-8 shadow-2xl">
        <div className="flex items-center justify-between">
          <FinrajaLogo branding={data?.branding} variant="primary" label="Finraja CMS" height={42} />
          <Link to="/" className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900">
            <ArrowLeft className="h-3.5 w-3.5" />
            Site
          </Link>
        </div>

        <div className="mt-6">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F98DD]">
            {needsSetup ? <ShieldCheck className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
            <span>{needsSetup ? 'First-Run Admin Setup' : 'Protected Admin Panel'}</span>
          </div>
          <h1 className="mt-1.5 font-display text-2xl font-bold text-slate-900">
            {needsSetup ? 'Claim Admin Access' : 'Sign in to Finraja CMS'}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            {needsSetup
              ? 'Create the initial administrator password to secure this CMS. Once set, this setup screen locks automatically.'
              : envConfigured
                ? 'Enter your configured administrator passcode to manage website content.'
                : 'Sign in with your administrator email and password.'}
          </p>
        </div>

        {statusLoading ? (
          <div className="flex items-center justify-center py-10 text-sm text-slate-500">
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Checking access...
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-medium text-slate-700">
                Administrator Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm focus:border-[#0B214D] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="admin-password" className="block text-xs font-medium text-slate-700">
                {envConfigured ? 'Admin Passcode' : 'Password'}
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={needsSetup ? 'Minimum 8 characters' : 'Enter password'}
                className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm focus:border-[#0B214D] focus:outline-none"
              />
            </div>
            {needsSetup && (
              <div>
                <label htmlFor="admin-confirm" className="block text-xs font-medium text-slate-700">
                  Confirm Password
                </label>
                <input
                  id="admin-confirm"
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm focus:border-[#0B214D] focus:outline-none"
                />
              </div>
            )}
            {error && (
              <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700" role="alert">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0B214D] text-sm font-semibold text-white transition-colors hover:bg-[#0C7FB8] disabled:opacity-60 cursor-pointer"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {needsSetup ? 'Set Admin Password & Enter CMS' : 'Sign In'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
