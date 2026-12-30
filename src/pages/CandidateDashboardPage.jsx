import { translate } from '../i18n/translate';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { logout } from '../services/authService';
import {
  getProfile,
  uploadCv,
  downloadCv,
  deleteCv,
  updateProfile,
} from '../services/profileService';
import {
  loadResumes,
  saveResumes,
  getCompletion,
} from '../services/resumeStorage';
import SiteHeader from '../components/SiteHeader';
import Icon from '../components/candidate/Icon';
import ResumeDetail from '../components/candidate/ResumeDetail';
import ResumeWizard from '../components/candidate/ResumeWizard';
import ApplicationsHistory from '../components/candidate/ApplicationsHistory';
import VacancyList from '../components/candidate/VacancyList';
import { HIDDEN, SAVED } from '../services/vacancyLists';
import './CandidateDashboardPage.css';
import './JobsPage.css';

const sections = [
  { id: 'profile', label: 'Мій профіль' },
  { id: 'views', label: 'Перегляди анкети' },
  { id: 'reviews', label: 'Мої відгуки' },
  { id: 'favorites', label: 'Обрані вакансії' },
  { id: 'hidden', label: 'Приховані вакансії' },
];

const emptySections = {
  views: {
    lead: 'Вашу анкету ще не переглядали.',
    description: 'Тут з’являться роботодавці, які відкрили вашу анкету.',
  },
  favorites: {
    lead: 'Ви ще не зберегли жодної вакансії.',
    description: 'Перегляньте рекомендовані пропозиції або скористайтеся пошуком, щоб знайти роботу, яка вам до душі!',
  },
  hidden: {
    lead: 'Ви ще не приховали жодної вакансії.',
    description: 'Приховані вакансії з’являться в цьому розділі.',
  },
};

// Перегляди анкет: [{ id, viewedAt, company, size, since }]
function ViewsList({ views }) {
  return views.map((view) => (
    <article className="cd-view" key={view.id}>
      <time>{new Date(view.viewedAt).toLocaleString('uk-UA', { dateStyle: 'short', timeStyle: 'short' })}</time>
      <h2>{view.company}</h2>
      <p>
        {view.size && <span><Icon name="people" size={15} /> {view.size}</span>}
        {view.since && <span><Icon name="calendar" size={15} /> {`з ${view.since} року на ринку`}</span>}
      </p>
    </article>
  ));
}

function Nothing({ section }) {
  return (
    <div className="cd-nothing">
      <h2>Тут поки що порожньо</h2>
      <h3>{emptySections[section].lead}</h3>
      <p>{emptySections[section].description}</p>
    </div>
  );
}

export default function CandidateDashboardPage() {
  const [profile, setProfile] = useState(null);
  const [resumes, setResumes] = useState([]);

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [cvActionLoading, setCvActionLoading] = useState(false);

  const [error, setError] = useState('');
  const [storageError, setStorageError] = useState('');
  const [cvMessage, setCvMessage] = useState('');

  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const requestedTab = searchParams.get('tab');
  const activeSection = sections.some((section) => section.id === requestedTab) ? requestedTab : 'profile';
  const openedResume = resumes.find((item) => item.id === searchParams.get('resume'));

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      try {
        const data = await getProfile();
        if (!active) return;
        setProfile(data);
        setResumes(loadResumes(data.email || data.id));
      } catch (err) {
        if (active) setError(err.message || 'Не вдалося завантажити профіль.');
      } finally {
        if (active) setLoading(false);
      }
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, []);

  async function handleLogout() {
    try {
      await logout();
    } finally {
      navigate('/login', { replace: true });
    }
  }

  function storeResumes(next) {
    setResumes(next);
    setStorageError(
      saveResumes(profile.email || profile.id, next)
        ? ''
        : 'Браузер не дозволив зберегти анкету. Після перезавантаження зміни зникнуть.'
    );
  }

  function handleCreate() {
    setSearchParams({ create: '1' });
    window.scrollTo({ top: 0 });
  }

  async function handleWizardSubmit(changes, resume) {
    await handleProfileSave(changes);
    storeResumes([...resumes, resume]);
    setSearchParams({});
  }

  function handleDelete(id) {
    if (!window.confirm(translate('Ви дійсно хочете видалити анкету?'))) return;
    storeResumes(resumes.filter((item) => item.id !== id));
    setSearchParams({});
  }

  // Зміни особистих даних зберігаються на сервері
  async function handleProfileSave(changes) {
    const next = { ...profile, ...changes };
    const updated = await updateProfile({
      firstName: next.firstName || '',
      lastName: next.lastName || '',
      phone: next.phone || '',
      about: next.about || '',
      cityId: next.cityId ?? null,
      dateOfBirth: next.dateOfBirth || null,
    });
    setProfile(updated);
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
      translate('Ви дійсно хочете видалити резюме?')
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

  if (loading || error || !profile) {
    return (
      <main className="candidate-dashboard cd-page">
        <SiteHeader compact />
        <div className="cd-status">
          {loading ? (
            <p>Завантаження профілю...</p>
          ) : (
            <>
              <p>{error || 'Не вдалося завантажити профіль.'}</p>
              <button className="cd-button" type="button" onClick={() => navigate('/login')}>
                Увійти знову
              </button>
            </>
          )}
        </div>
      </main>
    );
  }

  const firstName = profile.firstName || '';
  const lastName = profile.lastName || '';
  const fullName = `${firstName} ${lastName}`.trim() || profile.email || 'Кандидат';
  const initials = (
    `${firstName[0] || ''}${lastName[0] || ''}` || profile.email?.[0] || 'К'
  ).toUpperCase();
  const photo = resumes.find((item) => item.photo)?.photo;
  const person = {
    ...profile,
    firstName,
    lastName,
    phone: profile.phone || profile.phoneNumber || '',
    about: profile.about || '',
  };

  const cvCard = (
    <section className="cd-card">
      <h2>Моє резюме (PDF)</h2>
      {profile.hasCv ? (
        <>
          <p className="cd-text">
            {profile.cvFileName}
            {profile.cvSizeBytes ? ` · ${(profile.cvSizeBytes / 1024 / 1024).toFixed(2)} МБ` : ''}
          </p>
          <button className="cd-link" type="button" onClick={handleCvDownload} disabled={cvActionLoading}>
            Скачати
          </button>
          <button className="cd-link" type="button" onClick={handleCvDelete} disabled={cvActionLoading}>
            Видалити
          </button>
        </>
      ) : (
        <p className="cd-text">Резюме ще не завантажено. PDF, до 5 МБ.</p>
      )}
      <label className="cd-link">
        {uploading ? 'Завантаження...' : profile.hasCv ? 'Замінити PDF' : 'Завантажити PDF'}
        <input
          className="visually-hidden"
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleCvUpload}
          disabled={uploading}
        />
      </label>
      {cvMessage && <p className="cd-text" role="status">{cvMessage}</p>}
    </section>
  );

  if (searchParams.get('create')) {
    return (
      <main className="candidate-dashboard cd-page">
        <SiteHeader compact />
        <ResumeWizard profile={person} onSubmit={handleWizardSubmit} onCancel={() => setSearchParams({})} />
      </main>
    );
  }

  if (openedResume) {
    return (
      <main className="candidate-dashboard cd-page">
        <SiteHeader compact />
        {storageError && <p className="cd-error cd-status" role="alert">{storageError}</p>}
        <ResumeDetail
          key={openedResume.id}
          resume={openedResume}
          profile={person}
          initials={initials}
          cvCard={cvCard}
          onChange={(updated) =>
            storeResumes(resumes.map((item) => (item.id === updated.id ? updated : item)))
          }
          onProfileSave={handleProfileSave}
          onBack={() => setSearchParams({})}
          onDelete={() => handleDelete(openedResume.id)}
        />
      </main>
    );
  }

  return (
    <main className="candidate-dashboard cd-page">
      <SiteHeader compact />

      <div className="cd-layout">
        <aside className="cd-sidebar">
          <div className="cd-user">
            <div className="cd-photo" aria-hidden="true">
              {photo && <img src={photo} alt="" />}
            </div>
            <strong>{fullName}</strong>
            <span>
              <Icon name="mail" /> {profile.email}
            </span>
          </div>

          <nav aria-label="Меню особистого кабінету">
            {sections.map((section) => (
              <button
                type="button"
                key={section.id}
                className={activeSection === section.id ? 'active' : ''}
                onClick={() => {
                  setSearchParams(section.id === 'profile' ? {} : { tab: section.id });
                }}
              >
                {section.label}
              </button>
            ))}
            <button type="button" onClick={handleLogout}>
              Вийти з акаунту
            </button>
          </nav>
        </aside>

        {activeSection === 'profile' ? (
          <section className="cd-content">
            <div className="cd-heading">
              <h1>Мої анкети</h1>
              <button className="cd-create" type="button" onClick={handleCreate}>
                Створити анкету
                <span><Icon name="plus" size={14} /></span>
              </button>
            </div>

            {storageError && <p className="cd-error" role="alert">{storageError}</p>}

            {resumes.length === 0 && (
              <div className="cd-empty">
                <p>У вас ще немає анкет.</p>
                <button className="cd-button" type="button" onClick={handleCreate}>
                  Створити анкету
                </button>
              </div>
            )}

            {resumes.map((resume) => (
              <button
                className="cd-resume"
                type="button"
                key={resume.id}
                onClick={() => setSearchParams({ resume: resume.id })}
              >
                <span className="cd-initials">
                  {resume.photo ? <img src={resume.photo} alt="" /> : initials}
                </span>
                <span className="cd-resume-info">
                  <span className="cd-badges">
                    <b>{getCompletion(resume, person)}%</b>
                    <i>Професійне</i>
                  </span>
                  <strong>{resume.position || 'Нова анкета'}</strong>
                  <span>Доступно роботодавцям</span>
                  <span className="cd-stats">
                    <span><Icon name="eye" /> Перегляди</span>
                    <span><Icon name="file" /> Вакансій</span>
                  </span>
                </span>
              </button>
            ))}
          </section>
        ) : (
          <section className="cd-content">
            {activeSection === 'reviews' && (
              <ApplicationsHistory submitted={location.state?.applicationSubmitted} />
            )}
            {activeSection === 'views' && (
              <div className="cd-heading">
                <h1>Перегляди анкети</h1>
              </div>
            )}
            {activeSection === 'views' && (profile.views?.length ? (
              <ViewsList views={profile.views} />
            ) : (
              <Nothing section="views" />
            ))}
            {activeSection === 'favorites' && (
              <VacancyList key="favorites" listKey={SAVED} action="Прибрати" empty={<Nothing section="favorites" />} />
            )}
            {activeSection === 'hidden' && (
              <VacancyList key="hidden" listKey={HIDDEN} action="Розблокувати" empty={<Nothing section="hidden" />} />
            )}
          </section>
        )}
      </div>
    </main>
  );
}
