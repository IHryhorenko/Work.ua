/*
  Тут багато припущень
*/

export const categoryNames = {
  0: 'IT',
  1: 'Маркетинг',
  2: 'Продажі',
  3: 'Фінанси',
  4: 'Дизайн',
  5: 'Освіта',
  6: 'Медицина',
  7: 'Логістика',
  8: 'Будівництво',
  9: 'Сервіс',
  10: 'Інше',
};

export const employmentNames = {
  0: 'Повна зайнятість',
  1: 'Часткова зайнятість',
  2: 'Контракт',
  3: 'Стажування',
};

export const workModeNames = {
  0: 'В офісі',
  1: 'Віддалено',
  2: 'Гібрид',
};

export const experienceNames = {
  0: 'Без досвіду',
  1: 'Junior',
  2: 'Middle',
  3: 'Senior',
  4: 'Lead',
};

export const currencyNames = {
  0: 'PLN',
  1: 'UAH',
  2: 'USD',
  3: 'EUR',
};

export const statusNames = {
  0: 'Чернетка',
  1: 'Опублікована',
  2: 'Закрита',
  3: 'Очікує',
  4: 'Відхилена',
};

export function getName(dictionary, value, fallback = 'Не вказано') {
  if (value === null || value === undefined) return fallback;

  return dictionary[value] ?? fallback;
}

export function getStatusLabel(status) {
  if (status === null || status === undefined) return 'Невідомо';

  if (typeof status === 'string' && Number.isNaN(Number(status))) {
    return status;
  }

  return statusNames[status] ?? `Статус ${status}`;
}

export function formatDate(value, withTime = false) {
  if (!value) return 'Не вказано';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return 'Не вказано';

  return withTime
    ? date.toLocaleString('uk-UA', { dateStyle: 'short', timeStyle: 'short' })
    : date.toLocaleDateString('uk-UA');
}
