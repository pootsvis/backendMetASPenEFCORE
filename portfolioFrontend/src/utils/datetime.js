// Zet een datum zoals "2026-12-08" (of "2026-12-08T14:30:00Z") om naar "8 december 2026"
export function formatDate(value) {
  if (!value) return '';
  const [year, month, day] = value.split('T')[0].split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('nl-NL', { dateStyle: 'long' });
}