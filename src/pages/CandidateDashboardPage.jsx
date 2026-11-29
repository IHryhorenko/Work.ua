
import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getCurrentUser, logout } from '../services/authService';
import {
  getProfile,
  uploadCv,
  downloadCv,
  deleteCv,
} from '../services/profileService';

export default function CandidateDashboardPage() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [cvActionLoading, setCvActionLoading] = useState(false);

  const [error, setError] = useState('');
  const [cvMessage, setCvMessage] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      try {
        const [userData, profileData] = await Promise.all([
          getCurrentUser(),
          getProfile(),
        ]);

        if (!active) return;

        setUser(
          userData?.user ||
          userData?.data?.user ||
          userData?.data ||
          userData
        );

        setProfile(profileData);
      } catch (err) {
        if (active) {
          setError(err.message || 'Не вдалося завантажити профіль.');
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      navigate('/login', { replace: true });
    }
  };

  async function handleCvUpload(event) {
    const file = event.target.files?.[0];

    // Дозволяємо повторно вибрати той самий файл
    event.target.value = '';

    if (!file) return;

    setCvMessage('');

    if (!file.name.toLowerCase().endsWith('.pdf')) {
      setCvMessage('Можна завантажити лише PDF-файл.');
      return;
    }

    if (file.type && file.type !== 'application/pdf') {
      setCvMessage('Файл повинен мати формат PDF.');
      return;
    }

    if (file.size === 0) {
      setCvMessage('Файл порожній.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setCvMessage('Максимальний розмір резюме – 5 МБ.');
      return;
    }

    setUploading(true);

    try {
      const updatedProfile = await uploadCv(file);

      setProfile((current) => ({
        ...current,
        ...updatedProfile,
      }));

      setCvMessage('Резюме успішно завантажено.');
    } catch (err) {
      const messages = {
        cv_not_pdf: 'Файл не є коректним PDF-документом.',
        cv_too_large: 'Розмір файлу перевищує допустимі 5 МБ.',
        cv_empty: 'Файл порожній або не був переданий.',
      };

      setCvMessage(
        messages[err.code] ||
        err.message ||
        'Не вдалося завантажити резюме.'
      );
    } finally {
      setUploading(false);
    }
  }

  async function handleCvDownload() {
    setCvActionLoading(true);
    setCvMessage('');

    try {
      await downloadCv();
    } catch (err) {
      setCvMessage(err.message || 'Не вдалося скачати резюме.');
    } finally {
      setCvActionLoading(false);
    }
  }

  async function handleCvDelete() {
    const confirmed = window.confirm(
      'Ви дійсно хочете видалити резюме?'
    );

    if (!confirmed) return;

    setCvActionLoading(true);
    setCvMessage('');

    try {
      await deleteCv();

      setProfile((current) => ({
        ...current,
        hasCv: false,
        cvFileName: null,
        cvSizeBytes: null,
        cvUploadedAt: null,
      }));

      setCvMessage('Резюме видалено.');
    } catch (err) {
      setCvMessage(err.message || 'Не вдалося видалити резюме.');
    } finally {
      setCvActionLoading(false);
    }
  }

  if (loading) {
    return (
      <main className="candidate-dashboard">
        <p>Завантаження профілю...</p>
      </main>
    );
  }

  if (error || !user) {
    return (
      <main className="candidate-dashboard">
        <p>{error || 'Не вдалося завантажити профіль.'}</p>

        <button onClick={() => navigate('/login')}>
          Увійти знову
        </button>
      </main>
    );
  }

  const firstName = user.firstName || '';
  const lastName = user.lastName || '';

  const fullName =
    `${firstName} ${lastName}`.trim() ||
    user.email ||
    'Кандидат';

  const initials =
    `${firstName[0] || ''}${lastName[0] || ''}` ||
    user.email?.[0]?.toUpperCase() ||
    'К';

  return (
    <main className="candidate-dashboard">
      <header className="candidate-dashboard-header">
        <button
          className="candidate-dashboard-brand"
          onClick={() => navigate('/')}
        >
          JellyJob
        </button>

        <button
          className="secondary-button"
          onClick={handleLogout}
        >
          Вийти
        </button>
      </header>

      <section className="candidate-dashboard-content">
        <p className="eyebrow">Особистий кабінет</p>

        <h1>Вітаємо, {fullName}!</h1>

        <p>
          Керуйте своїм профілем та переглядайте активність.
        </p>

        <div className="candidate-dashboard-grid">
          <article className="candidate-dashboard-card">
            <div className="large-avatar">
              {initials.toUpperCase()}
            </div>

            <h2>Мій профіль</h2>

            <p>
              <strong>Ім'я:</strong> {firstName || 'Не вказано'}
            </p>

            <p>
              <strong>Прізвище:</strong> {lastName || 'Не вказано'}
            </p>

            <p>
              <strong>Email:</strong> {user.email || 'Не вказано'}
            </p>

            <Link to="/profile">
              Редагувати профіль
            </Link>
          </article>

          <article className="candidate-dashboard-card">
            <h2>Моє резюме</h2>

            {profile?.hasCv ? (
              <>
                <p>
                  <strong>Файл:</strong> {profile.cvFileName}
                </p>

                {profile.cvSizeBytes && (
                  <p>
                    <strong>Розмір:</strong>{' '}
                    {(profile.cvSizeBytes / 1024 / 1024).toFixed(2)} МБ
                  </p>
                )}

                <button
                  className="primary-button"
                  type="button"
                  onClick={handleCvDownload}
                  disabled={cvActionLoading}
                >
                  Скачати резюме
                </button>

                <button
                  className="secondary-button"
                  type="button"
                  onClick={handleCvDelete}
                  disabled={cvActionLoading}
                >
                  Видалити резюме
                </button>
              </>
            ) : (
              <p>Резюме ще не завантажено.</p>
            )}

            <label className="primary-button">
              {uploading
                ? 'Завантаження...'
                : profile?.hasCv
                  ? 'Замінити PDF'
                  : 'Завантажити PDF'}

              <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleCvUpload}
                disabled={uploading}
                hidden
              />
            </label>

            <p>Формат: PDF. Максимальний розмір: 5 МБ.</p>

            {cvMessage && (
              <p role="status">{cvMessage}</p>
            )}
          </article>

          <article className="candidate-dashboard-card">
            <h2>Мої відгуки</h2>

            <p>
              Переглядайте історію відгуків на вакансії.
            </p>

            <button
              className="primary-button"
              onClick={() => navigate('/my-applications')}
            >
              Переглянути відгуки
            </button>
          </article>
        </div>
      </section>
    </main>
  );
}
