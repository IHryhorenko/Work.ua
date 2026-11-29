
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { createApplication } from '../services/applicationService';
import { getCurrentUser } from '../services/authService';
import { getProfile } from '../services/profileService';

export default function ApplicationForm({ vacancy }) {
  const [coverLetter, setCoverLetter] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [user, setUser] = useState(null);
  const [hasCv, setHasCv] = useState(false);
  const [checkingUser, setCheckingUser] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    async function loadUser() {
      try {
        const [userData, profileData] = await Promise.all([
          getCurrentUser(),
          getProfile(),
        ]);

        if (!active) return;

        const currentUser =
          userData?.user ||
          userData?.data?.user ||
          userData?.data ||
          userData;

        setUser(currentUser);
        setHasCv(profileData?.hasCv === true);
      } catch (err) {
        if (active) {
          setError(
            err.message || 'Не вдалося перевірити профіль кандидата'
          );
        }
      } finally {
        if (active) setCheckingUser(false);
      }
    }

    loadUser();

    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();

    if (loading) return;

    setError('');

    if (!hasCv) {
      setError('Спочатку завантажте резюме у форматі PDF');
      return;
    }

    setLoading(true);

    try {
      await createApplication({
        vacancyId: vacancy.id,
        coverLetter: coverLetter.trim(),
      });

      // Після успішного відгуку відкриваємо актуальний список заявок
      navigate('/my-applications', {
        state: { applicationSubmitted: true },
      });
    } catch (err) {
      const messages = {
        cv_required: 'Для відгуку спочатку потрібно завантажити резюме',
        duplicate_application: 'Ви вже відгукнулися на цю вакансію',
        not_found: 'Ця вакансія більше недоступна',
      };

      setError(
        messages[err.code] ||
        err.message ||
        'Не вдалося надіслати відгук'
      );
    } finally {
      setLoading(false);
    }
  }

  if (checkingUser) {
    return <p>Перевірка профілю...</p>;
  }

  if (!user) {
    return (
      <section>
        <p>Щоб відгукнутися на вакансію, потрібно увійти в акаунт</p>
        <Link to="/login">Увійти</Link>
      </section>
    );
  }

  if (Number(user.role) !== 0) {
    return null;
  }

  if (!hasCv) {
    return (
      <section>
        <h2>Відгукнутися на вакансію</h2>

        <p>
          Для подання відгуку потрібно спочатку завантажити резюме у форматі PDF
        </p>

        <Link to="/dashboard">
          Перейти до кабінету та завантажити резюме
        </Link>

        {error && <p className="error-message">{error}</p>}
      </section>
    );
  }

  return (
    <section>
      <h2>Відгукнутися на вакансію</h2>

      <p>
        Вакансія: <strong>{vacancy.title}</strong>
      </p>

      <p>
        Компанія: <strong>{vacancy.companyName}</strong>
      </p>

      <p>Резюме: PDF завантажено</p>

      <form onSubmit={handleSubmit}>
        <label>
          Супровідний лист:
          <textarea
            value={coverLetter}
            onChange={(event) => setCoverLetter(event.target.value)}
            placeholder="Розкажіть, чому вас зацікавила ця вакансія..."
            rows={5}
            maxLength={2000}
          />
        </label>

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <button type="submit" disabled={loading}>
          {loading ? 'Надсилання...' : 'Надіслати відгук'}
        </button>
      </form>
    </section>
  );
}
