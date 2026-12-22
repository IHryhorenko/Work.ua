// Обрані та приховані вакансії (списки id у localStorage).
// Ключ savedVacancies спільний зі сторінкою вакансії.

export const SAVED = 'savedVacancies';
export const HIDDEN = 'hiddenVacancies';

export function readList(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data.map(String) : [];
  } catch {
    return [];
  }
}

export function setInList(key, id, present) {
  const rest = readList(key).filter((item) => item !== String(id));
  const next = present ? [...rest, String(id)] : rest;
  try {
    localStorage.setItem(key, JSON.stringify(next));
  } catch {
    // браузер заборонив запис — список діє лише до перезавантаження
  }
  return next;
}
