export function formatInr(amount: number): string {
  if (!Number.isFinite(amount)) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function formatInrCompact(amount: number): string {
  if (!Number.isFinite(amount)) return '₹0';
  const abs = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';
  if (abs >= 1e7) {
    return `${sign}₹${(abs / 1e7).toFixed(2)} Cr`;
  }
  if (abs >= 1e5) {
    return `${sign}₹${(abs / 1e5).toFixed(2)} L`;
  }
  return formatInr(amount);
}

/** Validate external/internal URLs to block javascript: and data: schemes. */
export function safeHref(raw: string | undefined, fallback = '#'): string {
  if (!raw) return fallback;
  const trimmed = raw.trim();
  if (trimmed.startsWith('/') || trimmed.startsWith('#')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:' || parsed.protocol === 'tel:') {
      return trimmed;
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export function calculateEmi(principal: number, annualRatePct: number, years: number): {
  emi: number;
  totalInterest: number;
  totalPayment: number;
  months: number;
} {
  const P = Math.max(0, principal);
  const months = Math.max(1, Math.round(years * 12));
  const r = Math.max(0, annualRatePct) / 12 / 100;
  if (P === 0) return { emi: 0, totalInterest: 0, totalPayment: 0, months };
  if (r === 0) {
    const emi = P / months;
    return { emi, totalInterest: 0, totalPayment: P, months };
  }
  const factor = Math.pow(1 + r, months);
  const emi = (P * r * factor) / (factor - 1);
  const totalPayment = emi * months;
  const totalInterest = totalPayment - P;
  return { emi, totalInterest, totalPayment, months };
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
