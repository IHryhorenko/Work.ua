
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import {
  getAdminStats,
  getAdminActivity,
} from '../../services/adminService';

import './AdminDashboardPage.css';

const statItems = [
  { key: 'vacancies', title: 'Вакансії' },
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

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [activity, setActivity] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadDashboard() {
      setLoading(true);
      setError('');

      try {
        const [statsData, activityData] = await Promise.all([
          getAdminStats(),
          getAdminActivity(10),
        ]);

        if (cancelled) return;

        setStats(statsData);
        setActivity(Array.isArray(activityData) ? activityData : []);
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Не вдалося завантажити дані панелі.');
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
      <main className="admin-page">
        <div className="admin-loading">Завантаження панелі...</div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="admin-page">
        <div className="admin-error">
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
    <main className="admin-page">
      <header className="admin-header">
        <Link to="/admin" className="admin-logo">
          JellyJob
        </Link>

        <nav className="admin-nav">
          <Link to="/admin" className="active">
            Головна
          </Link>
          <Link to="/admin/vacancies">
            Вакансії
          </Link>
        </nav>
      </header>

      <div className="admin-content">
        <div className="admin-heading">
          <div>
            <p className="admin-eyebrow">АДМІНІСТРУВАННЯ</p>
            <h1>Головна панель</h1>
            <p>Загальна інформація про роботу JellyJob.</p>
          </div>
        </div>

        <section className="admin-stats">
          {statItems.map((item) => {
            const counter = stats?.[item.key];

            return (
              <article className="admin-stat-card" key={item.key}>
                <p>{item.title}</p>

                <strong>
                  {counter?.total ?? 0}
                </strong>

                <span
                  className={
                    Number(counter?.growthPercent) >= 0
                      ? 'admin-growth positive'
                      : 'admin-growth negative'
                  }
                >
                  {counter?.growthPercent > 0 ? '+' : ''}
                  {counter?.growthPercent ?? 0}% зростання
                </span>
              </article>
            );
          })}
        </section>

        <section className="admin-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Остання активність</h2>
              <p>Останні дії в адміністративній системі.</p>
            </div>
          </div>

          {activity.length === 0 ? (
            <div className="admin-empty">
              Активність поки відсутня.
            </div>
          ) : (
            <div className="admin-activity-list">
              {activity.map((item) => (
                <article
                  className="admin-activity-item"
                  key={item.id}
                >
                  <div className="admin-activity-indicator" />

                  <div className="admin-activity-info">
                    <strong>
                      {item.subject || 'Дія в системі'}
                    </strong>

                    <span>
                      Тип дії: {item.action}
                    </span>
                  </div>

                  <time>
                    {formatDate(item.createdAt)}
                  </time>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
