
import { apiRequest, ApiError } from './api';

// Отримання особистих даних і профілю кандидата
export async function getProfile() {
  const [account, candidateProfile] = await Promise.all([
    apiRequest('/Account/me'),
    apiRequest('/Profile/my/me'),
  ]);

  return {
    ...account,
    ...candidateProfile,
    phone: account.phoneNumber || candidateProfile.phoneNumber || '',
  };
}

// Оновлення особистих даних і профілю кандидата
export async function updateProfile(profile) {
  await apiRequest('/Profile/my/me', {
    method: 'PUT',
    body: JSON.stringify({
      about: profile.about.trim(),
      cityId: profile.cityId,
      dateOfBirth: profile.dateOfBirth,
      firstName: profile.firstName.trim(),
      lastName: profile.lastName.trim(),
      phoneNumber: profile.phone.trim(),
    }),
  });

  return getProfile();
}

// Завантаження PDF-резюме
export async function uploadCv(file) {
  const formData = new FormData();
  formData.append('file', file);

  return apiRequest('/Profile/my/cv', {
    method: 'POST',
    body: formData,
  });
}

// Видалення резюме
export async function deleteCv() {
  return apiRequest('/Profile/my/cv', {
    method: 'DELETE',
  });
}

// Скачування власного резюме
export async function downloadCv() {
  const token = localStorage.getItem('accessToken');

  const baseUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, '');

  if (!baseUrl) {
    throw new ApiError('VITE_API_URL не налаштовано');
  }

  const apiUrl = baseUrl.endsWith('/api')
    ? baseUrl
    : `${baseUrl}/api`;

  let response;

  try {
    response = await fetch(`${apiUrl}/Profile/my/cv`, {
      method: 'GET',
      headers: token
        ? { Authorization: `Bearer ${token}` }
        : {},
    });
  } catch {
    throw new ApiError('Не вдалося завантажити резюме');
  }

  if (!response.ok) {
    const text = await response.text();
    let data = null;

    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = null;
    }

    throw new ApiError(
      data?.detail || data?.message || 'Не вдалося скачати резюме',
      response.status,
      data
    );
  }

  const blob = await response.blob();
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = 'resume.pdf';

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}
