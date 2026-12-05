import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../services/authService';
import GoogleLoginButton from '../components/GoogleLoginButton';
import AuthLayout from '../components/AuthLayout';

export default function RegisterPage() {
  const navigate = useNavigate();
  const role = sessionStorage.getItem('registrationRole') || 'candidate';
  const [step, setStep] = useState(1);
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
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const isEmployer = role === 'employer';

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');

    if (step === 1) {
      if (form.firstName.trim().length < 2) {
        setMessage("Ім'я повинно містити щонайменше 2 символи.");
        return;
      }
      if (form.lastName.trim().length < 2) {
        setMessage('Прізвище повинно містити щонайменше 2 символи.');
        return;
      }
      setStep(2);
      return;
    }

    if (form.password.length < 8) {
      setMessage('Пароль повинен містити щонайменше 8 символів.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setMessage('Паролі не збігаються.');
      return;
    }
    if (isEmployer && !form.companyName.trim()) {
      setMessage('Вкажіть назву компанії.');
      return;
    }

    setLoading(true);
    try {
      await register(
        form.email,
        form.password,
        role,
        form.firstName,
        form.lastName,
        form.companyName,
        form.companyWebsite,
        form.companyDescription
      );
      setSuccess(true);
      setMessage('Реєстрацію успішно виконано! Тепер можна увійти.');
    } catch (error) {
      setMessage(error.message);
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
            <button className="pill-button outline-pill" type="button" onClick={() => navigate('/login')}>
              Увійти
            </button>
          </div>
        </section>

        <section className="auth-panel auth-form-panel">
          <div className="auth-form-wrap register-wrap">
            <h1>{isEmployer ? 'Реєстрація роботодавця' : 'Реєстрація працівника'}</h1>
            <p className="auth-subtitle">
              {step === 1 ? 'Заповни особисту інформацію' : 'Заверши створення акаунту'}
            </p>

            {!success && (
              <div className="register-stepper" aria-label={`Крок ${step} з 2`}>
                <div className={`register-step ${step >= 1 ? 'active' : ''}`}><span>1</span><small>Особиста інформація</small></div>
                <div className={`register-step-line ${step === 2 ? 'complete' : ''}`} />
                <div className={`register-step ${step >= 2 ? 'active' : ''}`}><span>2</span><small>Дані акаунту</small></div>
              </div>
            )}

            {step === 1 && !success && (
              <div className="social-buttons register-social">
                <button type="button" className="social-button" aria-label="Facebook" title="Facebook">f</button>
                <GoogleLoginButton />
              </div>
            )}

            {message && (
              <p className={`form-message ${success ? 'success' : ''}`} role="status">{message}</p>
            )}

            {!success ? (
              <form className="auth-form register-form" onSubmit={handleSubmit}>
                {step === 1 ? (
                  <>
                    <div className="register-fields-grid">
                      <input name="firstName" type="text" placeholder="Ім'я" autoComplete="given-name" value={form.firstName} onChange={handleChange} required minLength={2} />
                      <input name="lastName" type="text" placeholder="Прізвище" autoComplete="family-name" value={form.lastName} onChange={handleChange} required minLength={2} />
                    </div>
                    <input name="email" type="email" placeholder={isEmployer ? 'Робочий Email' : 'Email'} autoComplete="email" value={form.email} onChange={handleChange} required />
                  </>
                ) : (
                  <>
                    {isEmployer && (
                      <>
                        <input name="companyName" type="text" placeholder="Назва компанії" value={form.companyName} onChange={handleChange} required />
                        <input name="companyWebsite" type="url" placeholder="Вебсайт компанії (необов'язково)" value={form.companyWebsite} onChange={handleChange} />
                        <textarea name="companyDescription" placeholder="Опис компанії (необов'язково)" value={form.companyDescription} onChange={handleChange} rows={3} />
                      </>
                    )}
                    <input name="password" type="password" placeholder="Пароль" autoComplete="new-password" minLength={8} value={form.password} onChange={handleChange} required />
                    <input name="confirmPassword" type="password" placeholder="Підтвердіть пароль" autoComplete="new-password" minLength={8} value={form.confirmPassword} onChange={handleChange} required />
                  </>
                )}

                <div className="register-form-actions">
                  {step === 2 && (
                    <button className="pill-button register-back-button" type="button" onClick={() => { setMessage(''); setStep(1); }}>
                      Назад
                    </button>
                  )}
                  <button className="pill-button primary-pill" type="submit" disabled={loading}>
                    {loading ? 'Зачекайте…' : step === 1 ? 'Продовжити' : 'Зареєструватися'}
                  </button>
                </div>
              </form>
            ) : (
              <button className="pill-button primary-pill" type="button" onClick={() => navigate('/login')}>
                Перейти до входу
              </button>
            )}

            <p className="auth-switch">
              Вже маєте акаунт? <Link to="/login">Увійти</Link>
            </p>
          </div>
        </section>
      </main>
    </AuthLayout>
  );
}
