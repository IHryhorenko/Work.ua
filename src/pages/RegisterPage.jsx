
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { register } from '../services/authService';
import { useNotification } from '../components/NotificationProvider';

import GoogleLoginButton from '../components/GoogleLoginButton';
import AuthLayout from '../components/AuthLayout';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { notify } = useNotification();

  const role = sessionStorage.getItem('registrationRole') || 'candidate';
  const isEmployer = role === 'employer';

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    companyName: '',
    companyWebsite: '',
    companyDescription: '',
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleRegister = async (event) => {
    event.preventDefault();

    if (form.firstName.trim().length < 2) {
      notify("Ім'я повинно містити щонайменше 2 символи.", 'error');
      return;
    }

    if (form.lastName.trim().length < 2) {
      notify('Прізвище повинно містити щонайменше 2 символи.', 'error');
      return;
    }

    if (form.password.length < 8) {
      notify('Пароль повинен містити щонайменше 8 символів.', 'error');
      return;
    }

    if (form.password !== form.confirmPassword) {
      notify('Паролі не збігаються.', 'error');
      return;
    }

    if (isEmployer && !form.companyName.trim()) {
      notify('Вкажіть назву компанії.', 'error');
      return;
    }

    setLoading(true);

    try {
      const details = {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
      };

      if (isEmployer) {
        details.companyName = form.companyName.trim();
        details.companyWebsite = form.companyWebsite.trim();
        details.companyDescription = form.companyDescription.trim();
      }

      await register(
        form.email.trim(),
        form.password,
        role,
        details
      );

      sessionStorage.removeItem('registrationRole');

      notify('Реєстрацію успішно виконано!', 'success');
      navigate('/login');
    } catch (error) {
      notify(
        error.message || 'Не вдалося зареєструвати акаунт.',
        'error'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout className="auth-register">
      <main className="auth-split reverse">
        <section className="auth-panel auth-promo-panel">
          <div className="promo-content">
            <h2>Вже маєте акаунт?</h2>

            <p>
              Поверніться до JellyJob та продовжуйте
              <br className="desktop-break" />
              користуватися всіма можливостями платформи.
            </p>

            <button
              className="pill-button outline-pill"
              type="button"
              onClick={() => navigate('/login')}
            >
              Увійти
            </button>
          </div>
        </section>

        <section className="auth-panel auth-form-panel">
          <div className="auth-form-wrap register-wrap">
            <h1>
              {isEmployer ? 'Реєстрація роботодавця' : 'Реєстрація'}
            </h1>

            <p className="auth-subtitle">
              {isEmployer
                ? 'Створіть обліковий запис роботодавця'
                : 'Приєднуйся до JellyJob!'}
            </p>

            <div className="social-buttons">
              <GoogleLoginButton />
            </div>

            <form
              className="auth-form register-form"
              onSubmit={handleRegister}
            >
              <input
                name="firstName"
                type="text"
                placeholder="Ім'я"
                autoComplete="given-name"
                value={form.firstName}
                onChange={handleChange}
                required
                minLength={2}
              />

              <input
                name="lastName"
                type="text"
                placeholder="Прізвище"
                autoComplete="family-name"
                value={form.lastName}
                onChange={handleChange}
                required
                minLength={2}
              />

              <input
                name="email"
                type="email"
                placeholder={isEmployer ? 'Робочий Email' : 'Email'}
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                required
              />

              {isEmployer && (
                <>
                  <input
                    name="companyName"
                    type="text"
                    placeholder="Назва компанії"
                    value={form.companyName}
                    onChange={handleChange}
                    required
                  />

                  <input
                    name="companyWebsite"
                    type="url"
                    placeholder="Вебсайт компанії (необов'язково)"
                    value={form.companyWebsite}
                    onChange={handleChange}
                  />

                  <textarea
                    name="companyDescription"
                    placeholder="Опис компанії (необов'язково)"
                    value={form.companyDescription}
                    onChange={handleChange}
                    rows={3}
                  />
                </>
              )}

              <input
                name="password"
                type="password"
                placeholder="Пароль"
                autoComplete="new-password"
                minLength={8}
                value={form.password}
                onChange={handleChange}
                required
              />

              <input
                name="confirmPassword"
                type="password"
                placeholder="Підтвердіть пароль"
                autoComplete="new-password"
                minLength={8}
                value={form.confirmPassword}
                onChange={handleChange}
                required
              />

              <button
                className="pill-button primary-pill"
                type="submit"
                disabled={loading}
              >
                {loading ? 'Зачекайте...' : 'Зареєструватися'}
              </button>
            </form>

            <p className="auth-switch">
              Вже маєте акаунт? <Link to="/login">Увійти</Link>
            </p>
          </div>
        </section>
      </main>
    </AuthLayout>
  );
}
