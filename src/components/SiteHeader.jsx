
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Brand from './Brand';
import { getCurrentUser } from '../services/authService';

export default function SiteHeader() {
  const navigate = useNavigate();
  const [languageOpen, setLanguageOpen] = useState(false);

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

        <div className="language-picker">
          <button
            type="button"
            className="language-trigger"
            onClick={() => setLanguageOpen((value) => !value)}
            aria-expanded={languageOpen}
          >
            Українська <span className="chevron">⌄</span>
          </button>

          {languageOpen && (
            <div className="language-menu">
              <button
                type="button"
                onClick={() => setLanguageOpen(false)}
              >
                Українська
              </button>

              <button
                type="button"
                onClick={() => setLanguageOpen(false)}
              >
                English
              </button>
            </div>
          )}
        </div>
      </nav>

      <div className="header-actions">
        <button
          type="button"
          aria-label="Обране"
          onClick={handleFavoritesClick}
        >
          ☆
        </button>

        <button type="button" aria-label="Сповіщення">
          ♧
        </button>

        <button
          type="button"
          className="header-profile-button"
          onClick={handleProfileClick}
        >
          <span aria-hidden="true">♙</span>
          <span>Мій профіль</span>
        </button>
      </div>
    </header>
  );
}
