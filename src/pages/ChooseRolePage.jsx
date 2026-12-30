import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';

import AuthLayout from '../components/AuthLayout';
import { useNotification } from '../components/NotificationProvider';
import { login, register } from '../services/authService';

// Крок 2 реєстрації: вибір ролі, створення акаунту і автоматичний вхід
export default function ChooseRolePage() {
  const navigate = useNavigate();
  const { state: form } = useLocation();
  const { notify } = useNotification();
  const [loading, setLoading] = useState(false);

  if (!form?.email) return <Navigate to="/register" replace />;

  const chooseRole = async (role) => {
    // у роботодавця окрема форма реєстрації
    if (role === 'employer') {
      navigate('/register/employer', { state: form });
      return;
    }

    setLoading(true);
    const name = form.login.trim();

    try {
      // сервер вимагає ім'я та прізвище, тому кандидат уточнить їх в анкеті
      await register(form.email.trim(), form.password, role, {
        firstName: name,
        lastName: name,
      });
    } catch (error) {
      notify(error.message || 'Не вдалося зареєструвати акаунт.', 'error');
      navigate('/register', { state: form, replace: true });
      return;
    }

    notify('Реєстрацію успішно виконано!', 'success');

    try {
      await login(form.email, form.password);
    } catch {
      navigate('/login', { replace: true });
      return;
    }

    navigate('/dashboard-candidate?create=1', { replace: true });
  };

  const options = [
    { role: 'employer', title: 'Я — роботодавець', text: 'Хочу знайти крутих людей у свою команду' },
    { role: 'candidate', title: 'Я — працівник', text: 'Шукаю роботу та нові можливості' },
  ];

  return (
    <AuthLayout className="role-page">
      <main className="role-content">
        <h1>Хто ти на <span>JellyJob?</span></h1>
        <div className="role-options">
          {options.map((option) => (
            <section className="role-option" key={option.role}>
              <h2>{option.title}</h2>
              <p>{option.text}</p>
              <button
                className="pill-button role-pill"
                type="button"
                disabled={loading}
                onClick={() => chooseRole(option.role)}
              >
                Обрати
              </button>
            </section>
          ))}
        </div>
      </main>
    </AuthLayout>
  );
}
