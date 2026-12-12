import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { getCurrentUser, logout } from '../services/authService';
import {
  getProfile,
  uploadCv,
  downloadCv,
  deleteCv,
  updateProfile,
} from '../services/profileService';
import SiteHeader from '../components/SiteHeader';

const sections = [
  { id: 'profile', label: 'Мій профіль', icon: '◉' },
  { id: 'views', label: 'Перегляди анкет', icon: '▤' },
  { id: 'reviews', label: 'Мої відгуки', icon: '▣' },
  { id: 'favorites', label: 'Обрані вакансії', icon: '☆' },
  { id: 'hidden', label: 'Приховані вакансії', icon: '⌑' },
];

export default function CandidateDashboardPage() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [cvActionLoading, setCvActionLoading] = useState(false);

  const [error, setError] = useState('');
  const [cvMessage, setCvMessage] = useState('');
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({ firstName: '', lastName: '', phone: '', about: '' });
  const [profileMessage, setProfileMessage] = useState('');
  const [profileError, setProfileError] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  const [activeSection, setActiveSection] = useState('profile');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const requestedTab = searchParams.get('tab');
    if (sections.some((section) => section.id === requestedTab)) {
      setActiveSection(requestedTab);
    }
  }, [searchParams]);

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
        if (active) {
          setLoading(false);
        }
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

  function startProfileEditing() {
    setProfileForm({
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      phone: profile?.phone || profile?.phoneNumber || '',
      about: profile?.about || profile?.description || '',
    });
    setProfileMessage('');
    setProfileError('');
    setEditingProfile(true);
  }

  async function handleProfileSave(event) {
    event.preventDefault();
    setSavingProfile(true);
    setProfileError('');
    setProfileMessage('');
    try {
      const updated = await updateProfile({
        firstName: profileForm.firstName.trim(),
        lastName: profileForm.lastName.trim(),
        phone: profileForm.phone.trim(),
        about: profileForm.about.trim(),
      });
      const updatedUser = updated?.user || updated?.profile || updated || {};
      setUser((current) => ({ ...current, ...updatedUser, firstName: updatedUser.firstName ?? profileForm.firstName.trim(), lastName: updatedUser.lastName ?? profileForm.lastName.trim() }));
      setProfile((current) => ({ ...current, ...updatedUser, phone: updatedUser.phone ?? profileForm.phone.trim(), about: updatedUser.about ?? profileForm.about.trim() }));
      setEditingProfile(false);
      setProfileMessage('Зміни успішно збережено.');
    } catch (err) {
      setProfileError(err.message || 'Не вдалося зберегти зміни.');
    } finally {
      setSavingProfile(false);
    }
  }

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
        <SiteHeader />
        <div className="dashboard-loading">
          Завантаження профілю...
        </div>
      </main>
    );
  }

  if (error || !user) {
    return (
      <main className="candidate-dashboard">
        <SiteHeader />
        <div className="dashboard-loading">
          <p>{error || 'Не вдалося завантажити профіль.'}</p>
          <button
            className="dashboard-primary-button"
            onClick={() => navigate('/login')}
          >
            Увійти знову
          </button>
        </div>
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

  const activeLabel =
    sections.find((section) => section.id === activeSection)?.label ||
    'Мій профіль';

  const renderContent = () => {
    if (activeSection === 'profile') {
      return (
        <section className="dashboard-profile-content">
          <div className="dashboard-section-heading">
            <div>
              <span className="dashboard-eyebrow">
                ОСОБИСТИЙ КАБІНЕТ
              </span>
              <h1>Мій профіль</h1>
            </div>

            <span className="profile-completion">
              Профіль активний <i />
            </span>
          </div>

          <div className="profile-details-card">
            <div className="profile-details-heading">
              <div className="profile-avatar-large">
                {initials.toUpperCase()}
              </div>

              <div>
                <h2>{fullName}</h2>
                <p>{user.email || 'Email не вказано'}</p>
              </div>
            </div>

            <div className="profile-info-grid">
              <div>
                <span>Ім’я</span>
                <strong>{firstName || 'Не вказано'}</strong>
              </div>

              <div>
                <span>Прізвище</span>
                <strong>{lastName || 'Не вказано'}</strong>
              </div>

              <div>
                <span>Електронна пошта</span>
                <strong>{user.email || 'Не вказано'}</strong>
              </div>

              <div>
                <span>Тип облікового запису</span>
                <strong>Кандидат</strong>
              </div>
            </div>

            {!editingProfile && (
              <button className="dashboard-primary-button" type="button" onClick={startProfileEditing}>
                Редагувати профіль
              </button>
            )}

            {profileMessage && <p role="status">{profileMessage}</p>}
            {profileError && <p role="alert">{profileError}</p>}

            {editingProfile && (
              <form className="dashboard-edit-profile-form" onSubmit={handleProfileSave}>
                <label>Ім’я *<input value={profileForm.firstName} onChange={(event) => setProfileForm((current) => ({ ...current, firstName: event.target.value }))} required maxLength={80} /></label>
                <label>Прізвище *<input value={profileForm.lastName} onChange={(event) => setProfileForm((current) => ({ ...current, lastName: event.target.value }))} required maxLength={80} /></label>
                <label>Номер телефону<input type="tel" value={profileForm.phone} onChange={(event) => setProfileForm((current) => ({ ...current, phone: event.target.value }))} maxLength={30} placeholder="+421…" /></label>
                <label>Про себе<textarea value={profileForm.about} onChange={(event) => setProfileForm((current) => ({ ...current, about: event.target.value }))} rows={4} maxLength={1000} placeholder="Коротко розкажіть про себе…" /></label>
                <div className="dashboard-edit-profile-actions">
                  <button className="secondary-button" type="button" onClick={() => setEditingProfile(false)} disabled={savingProfile}>Скасувати</button>
                  <button className="dashboard-primary-button" type="submit" disabled={savingProfile}>{savingProfile ? 'Збереження…' : 'Зберегти зміни'}</button>
                </div>
              </form>
            )}
          </div>

          <div className="profile-details-card">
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
          </div>

          <div className="dashboard-tip">
            <span>✦</span>
            <div>
              <strong>Зроби профіль помітнішим</strong>
              <p>
                Заповни інформацію про себе, щоб роботодавцям
                було легше знайти тебе.
              </p>
            </div>
          </div>
        </section>
      );
    }

    if (activeSection === 'reviews') {
      return (
        <section className="dashboard-section-content">
          <span className="dashboard-eyebrow">АКТИВНІСТЬ</span>
          <h1>Мої відгуки</h1>

          <p className="dashboard-section-description">
            Історія вакансій, на які ти надсилав відгуки.
          </p>

          <button
            className="dashboard-primary-button"
            onClick={() => navigate('/candidate/reviews')}
          >
            Переглянути історію відгуків
          </button>
        </section>
      );
    }

    const emptyContent = {
      views: {
        title: 'Тут з’являться переглянуті анкети',
        description:
          'Коли ти переглядатимеш анкети роботодавців, вони відображатимуться в цьому розділі.',
        symbol: '▤',
      },
      favorites: {
        title: 'Тут будуть обрані вакансії',
        description:
          'Зберігай цікаві вакансії, щоб швидко повернутися до них пізніше.',
        symbol: '☆',
      },
      hidden: {
        title: 'Прихованих вакансій поки немає',
        description:
          'Вакансії, які ти приховаєш, з’являться в цьому розділі.',
        symbol: '⌑',
      },
    }[activeSection];

    return (
      <section className="dashboard-section-content">
        <span className="dashboard-eyebrow">
          ТВІЙ ПРОСТІР JELLYJOB
        </span>

        <h1>{activeLabel}</h1>

        <div className="dashboard-empty-state">
          <div className="empty-state-symbol">
            {emptyContent.symbol}
          </div>

          <h2>{emptyContent.title}</h2>
          <p>{emptyContent.description}</p>

          <button
            className="dashboard-primary-button"
            onClick={() => navigate('/')}
          >
            Знайти вакансії
          </button>
        </div>
      </section>
    );
  };

  return (
    <main className="candidate-dashboard">
      <SiteHeader />

      <div className="dashboard-layout">
        <aside className="dashboard-sidebar">
          <div className="sidebar-profile">
            <div className="sidebar-avatar">
              {initials.toUpperCase()}
            </div>

            <strong>{fullName}</strong>
            <span className="sidebar-email">✉ {user.email}</span>
          </div>

          <nav
            className="dashboard-side-nav"
            aria-label="Меню особистого кабінету"
          >
            {sections.map((section) => (
              <button
                type="button"
                key={section.id}
                className={activeSection === section.id ? 'active' : ''}
                onClick={() => {
                  if (section.id === 'reviews') {
                    navigate('/candidate/reviews');
                  } else {
                    setActiveSection(section.id);
                    navigate('/dashboard', { replace: true });
                  }
                }}
              >
                <span className="side-nav-icon">
                  {section.icon}
                </span>
                {section.label}
              </button>
            ))}

            <button
              type="button"
              className="logout-nav-button"
              onClick={handleLogout}
            >
              <span className="side-nav-icon">↪</span>
              Вийти з акаунту
            </button>
          </nav>
        </aside>

        <div className="dashboard-main-content" key={activeSection}>
          {renderContent()}
        </div>
      </div>
    </main>
  );
}