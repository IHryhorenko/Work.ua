import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';

import AuthLayout from '../components/AuthLayout';
import { useNotification } from '../components/NotificationProvider';
import { login, register } from '../services/authService';
import { emptyCompany, saveCompanies } from '../services/companies';

// Окрема реєстрація роботодавця: контактна особа та перша фірма
export default function EmployerRegisterPage() {
  const navigate = useNavigate();
  const { state: account } = useLocation();
  const { notify } = useNotification();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    firstName: '', lastName: '', name: '', website: '', city: '', phone: '', description: '',
  });

  if (!account?.email) return <Navigate to="/register" replace />;

  const field = (name, placeholder, props = {}) => (
    <input
      name={name}
      placeholder={placeholder}
      aria-label={placeholder}
      value={form[name]}
      onChange={(event) => setForm((previous) => ({ ...previous, [name]: event.target.value }))}
      maxLength={200}
      {...props}
    />
  );

  async function handleSubmit(event) {
    event.preventDefault();
    const data = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()]));

    if (data.firstName.length < 2 || data.lastName.length < 2 || !data.name) {
      notify('Заповніть ім’я, прізвище та назву компанії.', 'error');
      return;
    }

    setLoading(true);
    try {
      await register(account.email.trim(), account.password, 'employer', {
        firstName: data.firstName,
        lastName: data.lastName,
        companyName: data.name,
        companyWebsite: data.website,
        companyDescription: data.description,
      });
    } catch (error) {
      notify(error.message || 'Не вдалося зареєструвати акаунт.', 'error');
      setLoading(false);
      return;
    }

    const company = Object.fromEntries(Object.keys(emptyCompany).map((k) => [k, data[k]]));
    saveCompanies(account.email, [{ id: String(Date.now()), ...company }]);
    notify('Реєстрацію успішно виконано!', 'success');

    try {
      await login(account.email, account.password);
    } catch {
      navigate('/login', { replace: true });
      return;
    }
    navigate('/employer', { replace: true });
  }

  return (
    <AuthLayout className="auth-register">
      <main className="auth-split reverse">
        <section className="auth-panel auth-promo-panel">
          <div className="promo-content">
            <h2>Шукаєте людей у команду?</h2>
            <p>Розкажіть, хто ви та яку фірму представляєте. Інші фірми можна додати пізніше в кабінеті.</p>
          </div>
        </section>

        <section className="auth-panel auth-form-panel">
          <div className="auth-form-wrap register-wrap">
            <h1>Реєстрація роботодавця</h1>
            <p className="auth-subtitle">Контактна особа та перша фірма</p>

            <form className="auth-form register-form employer-register" onSubmit={handleSubmit}>
              {field('firstName', 'Ім’я', { required: true, autoComplete: 'given-name' })}
              {field('lastName', 'Прізвище', { required: true, autoComplete: 'family-name' })}
              {field('name', 'Назва компанії', { required: true, autoComplete: 'organization' })}
              {field('city', 'Місто')}
              {field('phone', 'Телефон', { type: 'tel' })}
              {field('website', 'Вебсайт компанії (необов\'язково)', { type: 'url' })}
              {field('description', 'Опис компанії (необов\'язково)', { maxLength: 1500 })}

              <button className="pill-button primary-pill" type="submit" disabled={loading}>
                {loading ? 'Зачекайте...' : 'Зареєструватися'}
              </button>
              <button
                className="cd-more employer-back"
                type="button"
                onClick={() => navigate('/choose-role', { state: account })}
              >
                Назад
              </button>
            </form>
          </div>
        </section>
      </main>
    </AuthLayout>
  );
}
