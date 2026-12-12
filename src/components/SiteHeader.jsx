import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Brand from './Brand';

export default function SiteHeader() {
  const navigate = useNavigate();
  const [languageOpen, setLanguageOpen] = useState(false);

  return (
    <header className="site-header">
      <button className="brand brand-button" type="button" onClick={() => navigate('/')} aria-label="JellyJob — головна">
        <Brand />
      </button>

      <nav className="main-nav" aria-label="Головна навігація">
        <button type="button" onClick={() => navigate('/')}>Головна</button>
        <button type="button" onClick={() => navigate('/')}>Знайти роботу</button>
        <button type="button" onClick={() => navigate('/#about')}>Про нас</button>
        <button type="button" onClick={() => navigate('/choose-role')}>Зв’язатися з нами</button>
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
              <button type="button" onClick={() => setLanguageOpen(false)}>Українська</button>
              <button type="button" onClick={() => setLanguageOpen(false)}>Slovenčina</button>
              <button type="button" onClick={() => setLanguageOpen(false)}>English</button>
            </div>
          )}
        </div>
      </nav>

      <div className="header-actions">
        <button type="button" aria-label="Обране" onClick={() => navigate('/dashboard?tab=favorites')}>☆</button>
        <button type="button" aria-label="Сповіщення">♧</button>
        <button type="button" className="header-profile-button" onClick={() => navigate('/dashboard')}><span aria-hidden="true">♙</span><span>Мій профіль</span></button>
      </div>
    </header>
  );
}
