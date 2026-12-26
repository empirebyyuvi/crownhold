const SUFFIXES = [
  '',
  'K',
  'M',
  'B',
  'T',
  'Qa',
  'Qi',
  'Sx',
  'Sp',
  'Oc',
  'No',
  'Dc',
  'Ud',
  'Dd',
];

export function formatNum(n: number): string {
  if (!Number.isFinite(n)) return '0';
  const neg = n < 0;
  const abs = Math.abs(n);
  if (abs < 10_000) {
    const str = Math.floor(abs + 1e-9).toLocaleString('en-US');
    return neg ? `-${str}` : str;
  }
  const tier = Math.min(
    SUFFIXES.length - 1,
    Math.max(1, Math.floor(Math.log10(abs) / 3))
  );
  const scaled = abs / Math.pow(1000, tier);
  const digits = scaled < 10 ? 2 : scaled < 100 ? 1 : 0;
  const str = `${scaled.toFixed(digits)}${SUFFIXES[tier]}`;
  return neg ? `-${str}` : str;
}

export function formatCps(cps: number): string {
  if (!Number.isFinite(cps)) return '0';
  if (cps < 100) return (Math.round(cps * 10) / 10).toFixed(1);
  return formatNum(cps);
}

export function formatMult(mult: number): string {
  if (mult >= 10) return `×${Math.round(mult).toLocaleString('en-US')}`;
  if (mult >= 2) return `×${(Math.round(mult * 10) / 10).toFixed(mult % 1 === 0 ? 0 : 1)}`;
  return `×${(Math.round(mult * 100) / 100).toFixed(2)}`;
}

export function formatPct(p: number, digits = 0): string {
  return `${(p * 100).toFixed(digits)}%`;
}

export function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  const remS = s % 60;
  if (m < 60) return remS > 0 ? `${m}m ${remS}s` : `${m}m`;
  const h = Math.floor(m / 60);
  const remM = m % 60;
  if (h < 24) return remM > 0 ? `${h}h ${remM}m` : `${h}h`;
  const d = Math.floor(h / 24);
  return `${d}d ${h % 24}h`;
}

export function formatClockTime(epochMs: number): string {
  try {
    return new Date(epochMs).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}
