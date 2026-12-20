import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import SiteHeader from '../../components/SiteHeader';
import { getCurrentUser } from '../../services/authService';

import './AdminLayout.css';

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

  /* Замініть на вашу реальну логіку виходу (очищення токена тощо) */
  function handleLogout() {
    localStorage.removeItem('token');
    navigate('/login');
  }

  return (
    <main className="al-page">

      <SiteHeader />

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
