import { MONTHS } from './options';

export function splitDate(iso) {
  const [year, month, day] = (iso || '').slice(0, 10).split('-');
  return year
    ? { day: String(Number(day)), month: MONTHS[Number(month) - 1], year }
    : { day: '', month: '', year: '' };
}

// '' якщо дату не заповнено, помилка якщо її заповнено неправильно
export function joinDate({ day, month, year }) {
  if (!day && !month && !year) return '';
  const monthIndex = MONTHS.indexOf(month);
  const date = new Date(Date.UTC(Number(year), monthIndex, Number(day)));
  if (monthIndex < 0 || !year || date.getUTCDate() !== Number(day)) {
    throw new Error('Перевірте дату народження.');
  }
  return date.toISOString().slice(0, 10);
}
