export function scoreColor(pct: number): string {
  if (pct >= 81) return '#10b981';
  if (pct >= 61) return '#34d399';
  if (pct >= 41) return '#f59e0b';
  if (pct >= 21) return '#f97316';
  return '#ef4444';
}

export function scoreLabel(pct: number): string {
  if (pct >= 91) return 'Evidence-Grade';
  if (pct >= 76) return 'Operationally Ready';
  if (pct >= 51) return 'Partially Ready';
  if (pct >= 26) return 'Foundation Built';
  return 'Early Stage';
}

export function severityColor(s: string): string {
  if (s === 'critical') return '#ef4444';
  if (s === 'major') return '#f97316';
  return '#3b82f6';
}

export function severityIcon(s: string): string {
  if (s === 'critical') return 'warning';
  if (s === 'major') return 'error_outline';
  return 'info_outline';
}

export function impactColor(i: string): string {
  if (i === 'high') return '#ef4444';
  if (i === 'medium') return '#f59e0b';
  return '#10b981';
}
