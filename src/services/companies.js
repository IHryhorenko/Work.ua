// Фірми роботодавця. Окремого API для них поки немає, тому зберігаємо в браузері.
const key = (email) => `jellyjob_companies_${String(email).trim().toLowerCase()}`;

export const emptyCompany = { name: '', website: '', city: '', phone: '', description: '' };

export function loadCompanies(email) {
  try {
    return JSON.parse(localStorage.getItem(key(email))) || [];
  } catch {
    return [];
  }
}

export function saveCompanies(email, companies) {
  try {
    localStorage.setItem(key(email), JSON.stringify(companies));
    return true;
  } catch {
    return false;
  }
}
