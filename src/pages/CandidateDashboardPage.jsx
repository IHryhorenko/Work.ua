import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getCurrentUser, logout } from '../services/authService';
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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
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
    getCurrentUser()
      .then((data) => {
        if (active) {
          setUser(data?.user || data?.data?.user || data?.data || data);
        }
      })
      .catch((err) => {
        if (active) setError(err.message || 'Не вдалося завантажити профіль.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      navigate('/login', { replace: true });
    }
  };

  if (loading) {
    return <main className="candidate-dashboard"><SiteHeader /><div className="dashboard-loading">Завантаження профілю...</div></main>;
  }

  if (error || !user) {
    return (
      <main className="candidate-dashboard">
        <SiteHeader />
        <div className="dashboard-loading">
          <p>{error || 'Не вдалося завантажити профіль.'}</p>
          <button className="dashboard-primary-button" onClick={() => navigate('/login')}>Увійти знову</button>
        </div>
      </main>
    );
  }

  const firstName = user.firstName || '';
  const lastName = user.lastName || '';
  const fullName = `${firstName} ${lastName}`.trim() || user.email || 'Кандидат';
  const initials = `${firstName[0] || ''}${lastName[0] || ''}` || user.email?.[0]?.toUpperCase() || 'К';
  const activeLabel = sections.find((section) => section.id === activeSection)?.label || 'Мій профіль';

  const renderContent = () => {
    if (activeSection === 'profile') {
      return (
        <section className="dashboard-profile-content">
          <div className="dashboard-section-heading">
            <div><span className="dashboard-eyebrow">ОСОБИСТИЙ КАБІНЕТ</span><h1>Мій профіль</h1></div>
            <span className="profile-completion">Профіль активний <i /></span>
          </div>
          <div className="profile-details-card">
            <div className="profile-details-heading"><div className="profile-avatar-large">{initials.toUpperCase()}</div><div><h2>{fullName}</h2><p>{user.email || 'Email не вказано'}</p></div></div>
            <div className="profile-info-grid">
              <div><span>Ім’я</span><strong>{firstName || 'Не вказано'}</strong></div>
              <div><span>Прізвище</span><strong>{lastName || 'Не вказано'}</strong></div>
              <div><span>Електронна пошта</span><strong>{user.email || 'Не вказано'}</strong></div>
              <div><span>Тип облікового запису</span><strong>Кандидат</strong></div>
            </div>
          </div>
          <div className="dashboard-tip"><span>✦</span><div><strong>Зроби профіль помітнішим</strong><p>Заповни інформацію про себе, щоб роботодавцям було легше знайти тебе.</p></div></div>
        </section>
      );
    }

    if (activeSection === 'reviews') {
      return (
        <section className="dashboard-section-content">
          <span className="dashboard-eyebrow">АКТИВНІСТЬ</span><h1>Мої відгуки</h1>
          <p className="dashboard-section-description">Історія вакансій, на які ти надсилав відгуки.</p>
          <button className="dashboard-primary-button" onClick={() => navigate('/candidate/reviews')}>Переглянути історію відгуків</button>
        </section>
      );
    }

    const emptyContent = {
      views: { title: 'Тут з’являться переглянуті анкети', description: 'Коли ти переглядатимеш анкети роботодавців, вони відображатимуться в цьому розділі.', symbol: '▤' },
      favorites: { title: 'Тут будуть обрані вакансії', description: 'Зберігай цікаві вакансії, щоб швидко повернутися до них пізніше.', symbol: '☆' },
      hidden: { title: 'Прихованих вакансій поки немає', description: 'Вакансії, які ти приховаєш, з’являться в цьому розділі.', symbol: '⌑' },
    }[activeSection];

    return (
      <section className="dashboard-section-content">
        <span className="dashboard-eyebrow">ТВІЙ ПРОСТІР JELLYJOB</span>
        <h1>{activeLabel}</h1>
        <div className="dashboard-empty-state">
          <div className="empty-state-symbol">{emptyContent.symbol}</div>
          <h2>{emptyContent.title}</h2>
          <p>{emptyContent.description}</p>
          <button className="dashboard-primary-button" onClick={() => navigate('/')}>Знайти вакансії</button>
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
            <div className="sidebar-avatar">{initials.toUpperCase()}</div>
            <strong>{fullName}</strong>
            <span className="sidebar-email">✉ {user.email}</span>
          </div>
          <nav className="dashboard-side-nav" aria-label="Меню особистого кабінету">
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
                <span className="side-nav-icon">{section.icon}</span>{section.label}
              </button>
            ))}
            <button type="button" className="logout-nav-button" onClick={handleLogout}><span className="side-nav-icon">↪</span>Вийти з акаунту</button>
          </nav>
        </aside>
        <div className="dashboard-main-content" key={activeSection}>
          {renderContent()}
        </div>
      </div>
    </main>
  );
}
