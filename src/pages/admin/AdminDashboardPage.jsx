import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import {
  getAdminStats,
  getAdminActivity,
  getAdminVacancies,
} from '../../services/adminService';

import { getCurrentUser } from '../../services/authService';

import './AdminDashboardPage.css';

/*
  Картки статистики за макетом: Усього вакансій / На модерації / Користувачі / Компанії.
  Якщо бекенд повертає лічильник "на модерації" під іншим ключем — змініть getValue.
*/
const statItems = [
  {
    key: 'vacancies',
    title: 'Усього вакансій',
    getValue: (s) => s?.vacancies?.total,
  },
  {
    key: 'moderation',
    title: 'На модерації',
    getValue: (s) =>
      s?.moderation?.total ??
      s?.pendingVacancies ??
      s?.vacancies?.pending,
  },
  {
    key: 'users',
    title: 'Користувачі',
    getValue: (s) => s?.users?.total,
  },
  {
    key: 'companies',
    title: 'Компанії',
    getValue: (s) => s?.companies?.total,
  },
];

/* Підлаштуйте під enum статусів вашого бекенду */
const statusLabels = {
  0: 'Чернетка',
  1: 'Очікує',
  2: 'Опубліковано',
  3: 'Відхилено',
};

const WEEK_LABELS = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'нд'];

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

  if (typeof status === 'string' && Number.isNaN(Number(status))) {
    return status;
  }

  return statusLabels[status] ?? `Статус ${status}`;
}

/* Кількість подій за останні 7 днів по днях тижня (пн → нд) */
function getWeekCounts(items) {
  const counts = Array(7).fill(0);
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;

  items.forEach((item) => {
    const time = new Date(item.createdAt).getTime();

    if (!Number.isFinite(time) || time < weekAgo) return;

    counts[(new Date(time).getDay() + 6) % 7] += 1;
  });

  return counts;
}

function ActivityChart({ items }) {
  const counts = getWeekCounts(items);
  const max = Math.max(...counts, 1);

  const points = counts.map((count, index) => ({
    x: 25 + index * 50,
    y: 65 - (count / max) * 50,
  }));

  return (
    <div className="admin-activity-chart">
      <svg
        viewBox="0 0 350 80"
        role="img"
        aria-label="Активність за тиждень"
      >
        <polyline
          points={points.map((p) => `${p.x},${p.y}`).join(' ')}
          fill="none"
          stroke="#a5d52a"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {points.map((p, index) => (
          <circle key={index} cx={p.x} cy={p.y} r="2.5" fill="#a5d52a" />
        ))}
      </svg>

      <div className="admin-chart-labels">
        {WEEK_LABELS.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  const navigate = useNavigate();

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
          // більше записів, щоб побудувати графік за тиждень
          getAdminActivity(30),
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

  /* Замініть на вашу реальну логіку виходу (очищення токена тощо) */
  function handleLogout() {
    localStorage.removeItem('token');
    navigate('/login');
  }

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
          <img
            src="/jellyjob-mark.svg"
            alt=""
            className="admin-brand-icon"
          />
          <span>JellyJob</span>
        </Link>

        <nav className="admin-main-nav">
          <Link to="/">Головна</Link>
          <Link to="/jobs">Знайти роботу</Link>
          <Link to="/about">Про нас</Link>
          <Link to="/contact">Зв'язатися з нами</Link>

          <button type="button" className="admin-nav-language">
            Українська <span>⌄</span>
          </button>

          <button
            type="button"
            className="admin-nav-search"
            aria-label="Пошук"
          >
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
            <div className="admin-avatar" />

            <h2>Адміністратор</h2>

            <p className="admin-profile-email">
              <span>✉</span>
              {user?.email || 'Email не вказано'}
            </p>
          </div>

          <nav className="admin-sidebar-nav">

            <Link to="/admin" className="active">
              Панель
            </Link>

            <Link to="/admin/vacancies">
              Вакансії на модерацію
            </Link>

            <button type="button" disabled>
              Користувачі
            </button>

            <button type="button" disabled>
              Компанії
            </button>

            <button type="button" disabled>
              Резюме
            </button>

            <button type="button" disabled>
              Категорії
            </button>

            <button type="button" disabled>
              Статистика
            </button>

            <button type="button" onClick={handleLogout}>
              Вийти
            </button>

          </nav>
        </aside>

        {/* Основний вміст */}
        <section className="admin-dashboard-main">

          <div className="admin-dashboard-heading">
            <h1>Адміністративна панель</h1>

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

            {statItems.map((item) => (
              <article
                className="admin-dashboard-stat"
                key={item.key}
              >
                <p>{item.title}</p>
                <strong>{item.getValue(stats) ?? 0}</strong>
              </article>
            ))}

          </section>

          {/* Нижні блоки */}
          <div className="admin-dashboard-bottom">

            {/* Вакансії на модерацію */}
            <section className="admin-dashboard-panel">

              <h2 className="admin-panel-title">Вакансії на модерацію</h2>

              {vacancies.length === 0 ? (
                <div className="admin-dashboard-empty">
                  Вакансій поки немає.
                </div>
              ) : (
                <div className="admin-vacancy-table">

                  <div className="admin-vacancy-row admin-vacancy-head">
                    <span>Вакансія</span>
                    <span>Компанія</span>
                    <span>Статус</span>
                    <span />
                  </div>

                  {vacancies.slice(0, 3).map((vacancy) => (
                    <article
                      className="admin-vacancy-row"
                      key={vacancy.id}
                    >
                      <span className="admin-cell-title">
                        {vacancy.title || 'Без назви'}
                      </span>

                      <span className="admin-cell-company">
                        {vacancy.companyName || 'Компанія не вказана'}
                      </span>

                      <span className="admin-cell-status">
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
                Переглянути всі <span>⟶</span>
              </Link>

            </section>

            {/* Остання активність */}
            <section className="admin-dashboard-panel">

              <h2 className="admin-panel-title">Остання активність</h2>

              {activity.length === 0 ? (
                <div className="admin-dashboard-empty">
                  Активність поки відсутня.
                </div>
              ) : (
                <div className="admin-dashboard-activity">

                  {activity.slice(0, 3).map((item) => (
                    <article
                      className="admin-dashboard-activity-item"
                      key={item.id}
                    >
                      <strong title={`Тип дії: ${item.action}`}>
                        {item.subject || 'Дія в системі'}
                      </strong>

                      <time title={formatDate(item.createdAt)}>
                        {getTimeAgo(item.createdAt)}
                      </time>
                    </article>
                  ))}

                </div>
              )}

              <ActivityChart items={activity} />

            </section>

          </div>

        </section>

      </div>
    </main>
  );
}
