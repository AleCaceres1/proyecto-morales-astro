// Preserve relative links while rejecting executable schemes and embedded credentials.
export function safeLink(value: unknown): string {
  if (typeof value !== 'string' || !value.trim()) return '';
  try {
    const url = new URL(value, 'https://www.moralesautobrokers.com/');
    if (url.username || url.password) return '';
    return ['https:', 'http:', 'tel:', 'mailto:'].includes(url.protocol) ? value.trim() : '';
  } catch {
    return '';
  }
}

export function mediaUrl(value: unknown, base: string): string {
  if (typeof value !== 'string' || !value.trim()) return '';
  try {
    const url = new URL(value, base);
    if (url.username || url.password) return '';
    return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
}
