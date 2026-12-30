import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { useNotification } from '../components/NotificationProvider';
import GoogleLoginButton from '../components/GoogleLoginButton';
import AuthLayout from '../components/AuthLayout';

// Крок 1 реєстрації: дані акаунту. Роль обирається на наступній сторінці.
export default function RegisterPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { notify } = useNotification();

  const [form, setForm] = useState({ login: '', email: '', password: '', ...state });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (form.login.trim().length < 2) {
      notify('Login повинен містити щонайменше 2 символи.', 'error');
      return;
    }

    if (form.password.length < 8) {
      notify('Пароль повинен містити щонайменше 8 символів.', 'error');
      return;
    }

    // дані передаються через пам'ять, пароль ніде не зберігається
    navigate('/choose-role', { state: form });
  };

  return (
    <AuthLayout className="auth-register">
      <main className="auth-split reverse">
        <section className="auth-panel auth-promo-panel">
          <div className="promo-content">
            <h2>Давно не бачились!</h2>

            <p>
              Скучили?
              <br />
              Заходь у свій акаунт, повертайся до пошуку
              <br className="desktop-break" />
              цікавих вакансій та не пропускай нові
              <br className="desktop-break" />
              можливості!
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
            <h1>Реєстрація</h1>
            <p className="auth-subtitle">Приєднуйся до JellyJob!</p>

            <div className="social-buttons register-social">
              <button
                type="button"
                className="social-button"
                aria-label="Вхід через Facebook недоступний"
                disabled
              >
                f
              </button>
              <GoogleLoginButton />
            </div>

            <form className="auth-form register-form" onSubmit={handleSubmit}>
              <input
                name="login"
                type="text"
                placeholder="Login"
                aria-label="Login"
                autoComplete="nickname"
                maxLength={50}
                value={form.login}
                onChange={handleChange}
                required
              />

              <input
                name="email"
                type="email"
                placeholder="Email"
                aria-label="Email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                required
              />

              <input
                name="password"
                type="password"
                placeholder="Password"
                aria-label="Password"
                autoComplete="new-password"
                value={form.password}
                onChange={handleChange}
                required
              />

              <button className="pill-button primary-pill" type="submit">
                Зареєструватися
              </button>
            </form>
          </div>
        </section>
      </main>
    </AuthLayout>
  );
}
