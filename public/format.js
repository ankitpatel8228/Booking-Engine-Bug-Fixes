// Small display helpers shared by the booking page (public/app.js) and the tests.
// All money in this project is an integer number of paise (100 paise = 1 rupee).

export function formatRupees(paise) {
  const sign = paise < 0 ? '-' : '';
  const abs = Math.abs(Math.round(paise));
  const rupees = Math.floor(abs / 100);
  const rem = abs % 100;
  const rStr = rupees.toLocaleString('en-IN');
  if (rem === 0) return `${sign}₹${rStr}`;
  return `${sign}₹${rStr}.${String(rem).padStart(2, '0')}`;
}

export function formatHour(hhmm) {
  const h = Number(String(hhmm).slice(0, 2));
  if (h === 0 || h === 24) return 'midnight';
  if (h === 12) return '12 noon';
  if (h > 12) return `${h - 12} pm`;
  return `${h} am`;
}
