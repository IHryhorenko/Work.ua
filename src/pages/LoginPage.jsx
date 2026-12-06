
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { login, getCurrentUser } from '../services/authService';
import { useNotification } from '../components/NotificationProvider';
import GoogleLoginButton from '../components/GoogleLoginButton';
import AuthLayout from '../components/AuthLayout';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { notify } = useNotification();

  const handleLogin = async (event) => {
    event.preventDefault();

    setLoading(true);

    try {
      await login(email, password);

      const userData = await getCurrentUser();

      const user =
        userData?.user ||
        userData?.data?.user ||
        userData?.data ||
        userData;

      const role = user?.role;

      // Backend використовує:
      // 0 - JobSeeker
      // 1 - Employer
      // 2 - Admin

      const isEmployer =
        role === 1 ||
        String(role).toLowerCase() === 'employer' ||
        String(role).toLowerCase() === 'company' ||
        Boolean(user?.companyId);

      const isCandidate =
        role === 0 ||
        String(role).toLowerCase() === 'jobseeker' ||
        String(role).toLowerCase() === 'candidate';

      if (isEmployer) {
        notify('Вхід успішний!', 'success');
        navigate('/employer', { replace: true });
      } else if (isCandidate) {
        notify('Вхід успішний!', 'success');
        navigate('/profile', { replace: true });
      } else {
        notify('Не вдалося визначити роль користувача', 'error');
      }
    } catch (error) {
      notify(error.message || 'Не вдалося увійти в акаунт', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout className="auth-login">
      <main className="auth-split">
        <section className="auth-panel auth-form-panel">
          <div className="auth-form-wrap">
            <h1>Вхід у акаунт</h1>

            <p className="auth-subtitle">
              Увійдіть, щоб продовжити
            </p>

            <div className="social-buttons">
              <GoogleLoginButton />
            </div>

            <form className="auth-form" onSubmit={handleLogin}>
              <label
                className="visually-hidden"
                htmlFor="login-email"
              >
                Email
              </label>

              <input
                id="login-email"
                type="email"
                placeholder="Email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />

              <label
                className="visually-hidden"
                htmlFor="login-password"
              >
                Пароль
              </label>

              <input
                id="login-password"
                type="password"
                placeholder="Password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />

              <div className="form-options">
                <Link to="/forgot-password">
                  Забули пароль?
                </Link>
              </div>

              <button
                className="pill-button primary-pill"
                type="submit"
                disabled={loading}
              >
                {loading ? 'Зачекайте...' : 'Увійти'}
              </button>
            </form>
          </div>
        </section>

        <section className="auth-panel auth-promo-panel">
          <div className="promo-content">
            <h2>Ще не з нами?</h2>

            <p>
              Тоді саме час це виправити!
              <br />
              Створюй акаунт у JellyJob, відкривай цікаві
              <br className="desktop-break" />
              вакансії та знаходь можливості, які приведуть
              <br className="desktop-break" />
              тебе до роботи мрії.
            </p>

            <button
              className="pill-button outline-pill"
              type="button"
              onClick={() => navigate('/choose-role')}
            >
              Зареєструватися
            </button>
          </div>
        </section>
      </main>
    </AuthLayout>
  );
}


//