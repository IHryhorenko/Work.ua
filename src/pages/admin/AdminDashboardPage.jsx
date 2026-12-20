
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import {
  getAdminStats,
  getAdminActivity,
  getAdminVacancies,
} from '../../services/adminService';

import { getCurrentUser } from '../../services/authService';

import './AdminDashboardPage.css';

const statItems = [
  { key: 'vacancies', title: 'Усього вакансій' },
  { key: 'users', title: 'Користувачі' },
  { key: 'companies', title: 'Компанії' },
  { key: 'resumes', title: 'Резюме' },
];

function formatDate(value) {
  if (!value) return 'Дата невідома';

  return new Date(value).toLocaleString('uk-UA', {
    dateStyle: 'short',
    timeStyle: 'short',
  });
}

function getTimeAgo(value) {
  if (!value) return '';

  const difference = Date.now() - new Date(value).getTime();

  if (!Number.isFinite(difference)) return '';

  const minutes = Math.floor(difference / 60000);

  if (minutes < 1) return 'Щойно';
  if (minutes < 60) return `${minutes} хв тому`;

  const hours = Math.floor(minutes / 60);

  if (hours < 24) return `${hours} год тому`;

  return `${Math.floor(hours / 24)} дн тому`;
}

function getStatusLabel(status) {
  if (status === null || status === undefined) {
    return 'Невідомо';
  }

  return `Статус ${status}`;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [activity, setActivity] = useState([]);
  const [vacancies, setVacancies] = useState([]);
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadDashboard() {
      setLoading(true);
      setError('');

      try {
        const [
          statsData,
          activityData,
          vacanciesData,
          userData,
        ] = await Promise.all([
          getAdminStats(),
          getAdminActivity(5),
          getAdminVacancies({ page: 1, pageSize: 5 }),
          getCurrentUser(),
        ]);

        if (cancelled) return;

        setStats(statsData);

        setActivity(
          Array.isArray(activityData) ? activityData : []
        );

        setVacancies(
          Array.isArray(vacanciesData)
            ? vacanciesData
            : vacanciesData?.items || []
        );

        setUser(userData);
      } catch (err) {
        if (!cancelled) {
          setError(
            err.message || 'Не вдалося завантажити адміністративну панель.'
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <main className="admin-dashboard">
        <div className="admin-dashboard-loading">
          Завантаження адміністративної панелі...
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="admin-dashboard">
        <div className="admin-dashboard-error">
          <p>{error}</p>

          <button
            type="button"
            onClick={() => window.location.reload()}
          >
            Спробувати ще раз
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="admin-dashboard">

      {/* Верхня навігація */}
      <header className="admin-topbar">

        <Link to="/admin" className="admin-brand">
          <span className="admin-brand-icon">JJ</span>
          <span>JellyJob</span>
        </Link>

        <nav className="admin-main-nav">
          <Link to="/">Головна</Link>
          <Link to="/jobs">Знайти роботу</Link>
          <Link to="/about">Про нас</Link>
          <Link to="/contact">Зв'язатися з нами</Link>
        </nav>

        <div className="admin-topbar-actions">
          <button type="button" aria-label="Обране">☆</button>
          <button type="button" aria-label="Сповіщення">♧</button>
          <span className="admin-topbar-profile">●</span>
        </div>

      </header>

      <div className="admin-dashboard-layout">

        {/* Ліва панель */}
        <aside className="admin-sidebar">

          <div className="admin-sidebar-profile">
            <div className="admin-avatar">
              <span>А</span>
            </div>

            <h2>Адміністратор</h2>

            <p className="admin-profile-email">
              <span>✉</span>
              {user?.email || 'Email не вказано'}
            </p>
          </div>

          <nav className="admin-sidebar-nav">

            <Link to="/admin" className="active">
              <span>⌂</span>
              Панель
            </Link>

            <Link to="/admin/vacancies">
              <span>▤</span>
              Вакансії на модерацію
            </Link>

            <button type="button" disabled>
              <span>♙</span>
              Користувачі
            </button>

            <button type="button" disabled>
              <span>▣</span>
              Компанії
            </button>

            <button type="button" disabled>
              <span>▧</span>
              Резюме
            </button>

            <button type="button" disabled>
              <span>▦</span>
              Категорії
            </button>

            <button type="button" disabled>
              <span>▥</span>
              Статистика
            </button>

            <Link to="/admin/vacancies">
              <span>→</span>
              Переглянути вакансії
            </Link>

          </nav>
        </aside>

        {/* Основний вміст */}
        <section className="admin-dashboard-main">

          <div className="admin-dashboard-heading">
            <div>
              <p className="admin-dashboard-eyebrow">
                АДМІНІСТРУВАННЯ
              </p>

              <h1>Адміністративна панель</h1>
            </div>

            <button
              type="button"
              className="admin-report-button"
              disabled
              title="Створення звітів ще не реалізовано"
            >
              Створити звіт <span>+</span>
            </button>
          </div>

          {/* Статистика */}
          <section className="admin-dashboard-stats">

            {statItems.map((item) => {
              const counter = stats?.[item.key];

              return (
                <article
                  className="admin-dashboard-stat"
                  key={item.key}
                >
                  <p>{item.title}</p>

                  <strong>
                    {counter?.total ?? 0}
                  </strong>

                  <span>
                    {counter?.growthPercent > 0 ? '+' : ''}
                    {counter?.growthPercent ?? 0}% зростання
                  </span>
                </article>
              );
            })}

          </section>

          {/* Нижні блоки */}
          <div className="admin-dashboard-bottom">

            {/* Вакансії */}
            <section className="admin-dashboard-panel">

              <div className="admin-dashboard-panel-heading">
                <div>
                  <h2>Вакансії</h2>
                  <p>Останні вакансії в системі</p>
                </div>

                <Link to="/admin/vacancies">
                  Усі →
                </Link>
              </div>

              {vacancies.length === 0 ? (
                <div className="admin-dashboard-empty">
                  Вакансій поки немає.
                </div>
              ) : (
                <div className="admin-dashboard-vacancies">

                  {vacancies.slice(0, 3).map((vacancy) => (
                    <article
                      className="admin-dashboard-vacancy"
                      key={vacancy.id}
                    >
                      <div className="admin-vacancy-info">
                        <strong>
                          {vacancy.title || 'Без назви'}
                        </strong>

                        <span>
                          {vacancy.companyName || 'Компанія не вказана'}
                        </span>
                      </div>

                      <span className="admin-vacancy-status">
                        {getStatusLabel(vacancy.status)}
                      </span>

                      <Link
                        to={`/admin/vacancies/${vacancy.id}`}
                        className="admin-review-button"
                      >
                        Перевірити
                      </Link>
                    </article>
                  ))}

                </div>
              )}

              <Link
                to="/admin/vacancies"
                className="admin-panel-footer-link"
              >
                Переглянути всі вакансії <span>⟶</span>
              </Link>

            </section>

            {/* Остання активність */}
            <section className="admin-dashboard-panel">

              <div className="admin-dashboard-panel-heading">
                <div>
                  <h2>Остання активність</h2>
                  <p>Останні дії в системі</p>
                </div>
              </div>

              {activity.length === 0 ? (
                <div className="admin-dashboard-empty">
                  Активність поки відсутня.
                </div>
              ) : (
                <div className="admin-dashboard-activity">

                  {activity.map((item) => (
                    <article
                      className="admin-dashboard-activity-item"
                      key={item.id}
                    >
                      <span className="admin-activity-dot" />

                      <div className="admin-activity-text">
                        <strong>
                          {item.subject || 'Дія в системі'}
                        </strong>

                        <span>
                          Тип дії: {item.action}
                        </span>
                      </div>

                      <time title={formatDate(item.createdAt)}>
                        {getTimeAgo(item.createdAt)}
                      </time>
                    </article>
                  ))}

                </div>
              )}

            </section>

          </div>

        </section>

      </div>
    </main>
  );
}
