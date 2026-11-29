
import { apiRequest } from './api';

// Надсилання заявки на вакансію
export async function createApplication(applicationData) {
  return apiRequest('/Application', {
    method: 'POST',
    body: JSON.stringify(applicationData),
  });
}

// Отримання власних заявок кандидата
export async function getMyApplications(filters = {}) {
  const params = new URLSearchParams();

  if (filters.page) {
    params.set('page', filters.page);
  }

  if (filters.pageSize) {
    params.set('pageSize', filters.pageSize);
  }

  const query = params.toString();

  return apiRequest(
    `/Application/my${query ? `?${query}` : ''}`,
    { method: 'GET' }
  );
}

// Отримання заявок на вакансію роботодавця
export async function getVacancyApplications(vacancyId, filters = {}) {
  const params = new URLSearchParams();

  if (filters.page) {
    params.set('page', filters.page);
  }

  if (filters.pageSize) {
    params.set('pageSize', filters.pageSize);
  }

  const query = params.toString();

  return apiRequest(
    `/Application/vacancy/${vacancyId}${query ? `?${query}` : ''}`,
    { method: 'GET' }
  );
}

// Зміна статусу заявки
export async function updateApplicationStatus(id, status) {
  return apiRequest(`/Application/${id}/status`, {
    method: 'PUT',
    body: JSON.stringify({ status }),
  });
}

// Завантаження резюме кандидата роботодавцем
export async function downloadApplicationCv(id) {
  return apiRequest(`/Application/${id}/cv`, {
    method: 'GET',
  });
}
