
import { apiRequest } from './api';

// Вхід
export async function login(email, password) {
  const data = await apiRequest('/Auth/login', {
    method: 'POST',
    body: JSON.stringify({
      email: email.trim(),
      password,
    }),
  });

  const accessToken =
    data?.accessToken ||
    data?.token ||
    data?.access_token;

  const refreshToken =
    data?.refreshToken ||
    data?.refresh_token;

  const user =
    data?.user ||
    data?.data?.user;

  if (!accessToken) {
    throw new Error('Сервер не повернув access token.');
  }

  localStorage.setItem('accessToken', accessToken);

  if (refreshToken) {
    localStorage.setItem('refreshToken', refreshToken);
  }

  if (user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  return data;
}

// Реєстрація кандидата або роботодавця
export async function register(email, password, role, details = {}) {
  const isEmployer = role === 'employer';

  const body = {
    email: email.trim(),
    password,
    firstName: details.firstName?.trim() || '',
    lastName: details.lastName?.trim() || '',
  };

  if (isEmployer) {
    body.companyName = details.companyName?.trim() || '';
    body.companyWebsite = details.companyWebsite?.trim() || '';
    body.companyDescription = details.companyDescription?.trim() || '';

    if (!body.companyName) {
      throw new Error('Вкажіть назву компанії.');
    }
  }

  const endpoint = isEmployer
    ? '/Auth/register/employer'
    : '/Auth/register/candidate';

  return apiRequest(endpoint, {
    method: 'POST',
    body: JSON.stringify(body),
  });
}

// Забули пароль
export function forgotPassword(email) {
  return apiRequest('/Auth/forgot-password', {
    method: 'POST',
    body: JSON.stringify({
      email: email.trim(),
    }),
  });
}

// Скидання пароля
export function resetPassword(token, password) {
  return apiRequest('/Auth/reset-password', {
    method: 'POST',
    body: JSON.stringify({
      token,
      newPassword: password,
    }),
  });
}

// Отримання поточного користувача
export function getCurrentUser() {
  const user = localStorage.getItem('currentUser');

  if (!user) {
    return Promise.reject(
      new Error('Не вдалося отримати дані користувача. Увійдіть знову.')
    );
  }

  try {
    return Promise.resolve(JSON.parse(user));
  } catch {
    return Promise.reject(
      new Error('Дані користувача пошкоджені. Увійдіть знову.')
    );
  }
}

// Підтвердження пошти
export function verifyEmail(token) {
  return Promise.reject(
    new Error('Підтвердження електронної пошти не реалізовано в backend.')
  );
}

// Повторне надсилання листа
export function resendVerification(email) {
  return Promise.reject(
    new Error('Повторне надсилання листа не реалізовано в backend.')
  );
}

// Вихід
export async function logout() {
  const refreshToken = localStorage.getItem('refreshToken');

  try {
    if (refreshToken) {
      await apiRequest('/Auth/logout', {
        method: 'POST',
        body: JSON.stringify({ refreshToken }),
      });
    }
  } finally {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('currentUser');
  }
}
