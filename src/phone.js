// Indian mobile numbers. booking-rules.md section 4.
// Customers type the same number in many ways; we always store 10 digits.

/** Returns the 10-digit mobile number, or null if the text is not a valid Indian mobile number. */
export function normalisePhone(raw) {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (/[^\d\s()+-]/.test(trimmed)) return null;
  let digits = trimmed.replace(/[\s()-]/g, '');
  if (digits.startsWith('+91')) {
    digits = digits.slice(3);
  } else if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}
