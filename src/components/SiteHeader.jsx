
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Brand from './Brand';
import { getLanguage, setLanguage } from '../i18n/translate';
import { getCurrentUser } from '../services/authService';

const icon = (children) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

// compact — вигляд шапки як у макеті особистого кабінету (лише іконки)
const LANGUAGES = { uk: 'Українська', en: 'English' };

export default function SiteHeader({ compact = false, guest = false, onSearch }) {
  const navigate = useNavigate();
  const [languageOpen, setLanguageOpen] = useState(false);

  const [language, setCurrentLanguage] = useState(getLanguage);
  // вибрана мова завжди зверху, інша — під нею
  const languageOrder = language === 'en' ? ['en', 'uk'] : ['uk', 'en'];

  function chooseLanguage(code) {
    setLanguage(code);
    setCurrentLanguage(code);
    setLanguageOpen(false);
  }

  async function handleProfileClick() {
    try {
      const user = await getCurrentUser();

      const isEmployer =
        Boolean(user?.companyId) || Number(user?.role) === 1;

      navigate(
        isEmployer ? '/employer' : '/dashboard-candidate'
      );
    } catch {
      navigate('/login');
    }
  }

  function scrollToBottom() {
  window.scrollTo({
    top: document.documentElement.scrollHeight,
    behavior: 'smooth',
  });
}

  async function handleFavoritesClick() {
    try {
      const user = await getCurrentUser();

      const isEmployer =
        Boolean(user?.companyId) || Number(user?.role) === 1;

      navigate(
        isEmployer
          ? '/employer'
          : '/dashboard-candidate?tab=favorites'
      );
    } catch {
      navigate('/login');
    }
  }

  return (
    <header className="site-header">
      <button
        className="brand brand-button"
        type="button"
        onClick={() => navigate('/')}
        aria-label="JellyJob — головна"
      >
        <Brand />
      </button>

      <nav className="main-nav" aria-label="Головна навігація">
        {guest ? (
          <>
            <button type="button" onClick={() => navigate('/jobs')}>
              Вакансії
            </button>
            <button type="button" onClick={() => navigate('/about')}>
              Роботодавці
            </button>
            <button type="button" onClick={() => navigate('/about')}>
              Про нас
            </button>
          </>
        ) : (
          <>
        <button type="button" onClick={() => navigate('/home')}>
          Головна
        </button>

        <button type="button" onClick={() => navigate('/jobs')}>
          Знайти роботу
        </button>

        <button type="button" onClick={() => navigate('/about')}>
          Про нас
        </button>

        <button type="button" onClick={scrollToBottom}>
          Зв’язатися з нами
          </button>
          </>
        )}

        <div className="language-picker" data-no-translate>
          <button
            type="button"
            className="language-trigger"
            onClick={() => setLanguageOpen((value) => !value)}
            aria-expanded={languageOpen}
          >
            {LANGUAGES[language]} <span className="chevron">⌄</span>
          </button>

          {languageOpen && (
            <div className="language-menu">
              {languageOrder.map((code) => (
                <button key={code} type="button" onClick={() => chooseLanguage(code)}>
                  {LANGUAGES[code]}
                </button>
              ))}
            </div>
          )}
        </div>

        {compact && (
          <button type="button" aria-label="Пошук вакансій" onClick={onSearch ?? (() => navigate('/jobs'))}>
            {icon(<><circle cx="10.500" cy="10.500" r="6" /><path d="m15 15 5 5" /></>)}
          </button>
        )}
      </nav>

      {!guest && (<div className="header-actions">
        <button
          type="button"
          aria-label="Обране"
          onClick={handleFavoritesClick}
        >
          {compact ? icon(<path d="m12 3 2.800 5.700 6.200.9-4.500 4.400 1.100 6.200-5.600-2.900-5.600 2.900 1.100-6.200L3 9.600l6.200-.9z" />) : '☆'}
        </button>

        <button type="button" aria-label="Сповіщення">
          {compact ? icon(<path d="M6 17V10a6 6 0 0 1 12 0v7l2 1H4zM10 21h4" />) : '♧'}
        </button>

        <button
          type="button"
          className="header-profile-button"
          onClick={handleProfileClick}
        >
          {compact ? (
            <>
              {icon(<><circle cx="10" cy="7" r="4" /><path d="M3 20c0-6 8-7 11-5m2-4h5m-5 4h5m-5 4h5" /></>)}
              <span className="visually-hidden">Мій профіль</span>
            </>
          ) : (
            <>
              <span aria-hidden="true">♙</span>
              <span>Мій профіль</span>
            </>
          )}
        </button>
      </div>)}
    </header>
  );
}
