import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { getCurrentUser } from '../../services/authService';

import './AdminLayout.css';

/*Спільна оболонка адмін-сторінок: верхня навігація + ліва панель + заголовок*/

const sidebarItems = [
  { key: 'dashboard', label: 'Панель', to: '/admin' },
  { key: 'vacancies', label: 'Вакансії на модерацію', to: '/admin/vacancies' },
  { key: 'users', label: 'Користувачі' },
  { key: 'companies', label: 'Компанії' },
  { key: 'resumes', label: 'Резюме' },
  { key: 'categories', label: 'Категорії' },
  { key: 'statistics', label: 'Статистика' },
];

export default function AdminLayout({
  active,
  title,
  subtitle,
  children,
}) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  useEffect(() => {
    let cancelled = false;

    getCurrentUser()
      .then((user) => {
        if (!cancelled) setEmail(user?.email || '');
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  function handleLogout() {
    localStorage.removeItem('token');
    navigate('/login');
  }

  return (
    <main className="al-page">

      <header className="al-topbar">
        <Link to="/admin" className="al-brand">
          <img src="/jellyjob-mark.svg" alt="" className="al-brand-icon" />
          <span>JellyJob</span>
        </Link>

        <nav className="al-main-nav">
          <Link to="/">Головна</Link>
          <Link to="/jobs">Знайти роботу</Link>
          <Link to="/about">Про нас</Link>
          <Link to="/contact">Зв'язатися з нами</Link>

          <button type="button" className="al-nav-language">
            Українська <span>⌄</span>
          </button>

          <button type="button" className="al-nav-search" aria-label="Пошук">
            <svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true">
              <circle
                cx="8.5"
                cy="8.5"
                r="5.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M13 13l4.5 4.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </nav>

        <div className="al-topbar-actions">
          <button type="button" aria-label="Обране">☆</button>
          <button type="button" aria-label="Сповіщення">♧</button>
          <span className="al-topbar-profile">●</span>
        </div>
      </header>

      <div className="al-layout">

        <aside className="al-sidebar">
          <div className="al-sidebar-profile">
            <div className="al-avatar" />
            <h2>Адміністратор</h2>
            <p className="al-profile-email">
              <span>✉</span>
              {email || 'Email не вказано'}
            </p>
          </div>

          <nav className="al-sidebar-nav">
            {sidebarItems.map((item) =>
              item.to ? (
                <Link
                  key={item.key}
                  to={item.to}
                  className={item.key === active ? 'active' : ''}
                >
                  {item.label}
                </Link>
              ) : (
                <button key={item.key} type="button" disabled>
                  {item.label}
                </button>
              )
            )}

            <button type="button" onClick={handleLogout}>
              Вийти
            </button>
          </nav>
        </aside>

        <section className="al-main">
          <div className="al-heading">
            <div>
              <h1>{title}</h1>
              {subtitle && <p>{subtitle}</p>}
            </div>

            <button
              type="button"
              className="al-report-button"
              disabled
              title="Створення звітів ще не реалізовано"
            >
              Створити звіт <span>+</span>
            </button>
          </div>

          {children}
        </section>

      </div>
    </main>
  );
}
