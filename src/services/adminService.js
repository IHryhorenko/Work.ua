
import { apiRequest } from './api';

// Статистика головної панелі
export function getAdminStats() {
  return apiRequest('/Admin/stats');
}

// Статистика активності
export function getAdminStatsActivity() {
  return apiRequest('/Admin/stats/activity');
}

// Статистика категорій
export function getAdminStatsCategories() {
  return apiRequest('/Admin/stats/categories');
}

// Останні дії адміністрації
export function getAdminActivity(count = 10) {
  return apiRequest(`/Admin/activity?count=${count}`);
}

// Список вакансій
export function getAdminVacancies({
  search = '',
  city = '',
  status,
  page = 1,
  pageSize = 20,
} = {}) {
  const params = new URLSearchParams();

  if (search.trim()) {
    params.set('search', search.trim());
  }

  if (city.trim()) {
    params.set('city', city.trim());
  }

  if (status !== undefined && status !== null && status !== '') {
    params.set('status', String(status));
  }

  params.set('page', String(page));
  params.set('pageSize', String(Math.min(pageSize, 50)));

  return apiRequest(`/Admin/vacancies?${params.toString()}`);
}

// Деталі вакансії
export function getAdminVacancy(id) {
  return apiRequest(`/Admin/vacancies/${id}`);
}

// Схвалення вакансії
export function approveVacancy(id) {
  return apiRequest(`/Admin/vacancies/${id}/approve`, {
    method: 'POST',
  });
}

// Відхилення вакансії
export function rejectVacancy(id, comment) {
  return apiRequest(`/Admin/vacancies/${id}/reject`, {
    method: 'POST',
    body: JSON.stringify({ comment }),
  });
}

// Повернення вакансії на доопрацювання
export function requestVacancyChanges(id, comment) {
  return apiRequest(`/Admin/vacancies/${id}/request-changes`, {
    method: 'POST',
    body: JSON.stringify({ comment }),
  });
}

// Закриття вакансії
export function closeVacancy(id) {
  return apiRequest(`/Admin/vacancies/${id}/close`, {
    method: 'POST',
  });
}

// Список користувачів
export function getAdminUsers({
  search = '',
  role,
  page = 1,
  pageSize = 20,
} = {}) {
  const params = new URLSearchParams();

  if (search.trim()) {
    params.set('search', search.trim());
  }

  if (role !== undefined && role !== null && role !== '') {
    params.set('role', String(role));
  }

  params.set('page', String(page));
  params.set('pageSize', String(Math.min(pageSize, 50)));

  return apiRequest(`/Admin/users?${params.toString()}`);
}
