import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

import {
  getAdminStats,
  getAdminVacancies,
} from '../../services/adminService';

import AdminLayout from './AdminLayout';
import {
  categoryNames,
  formatDate,
  getName,
  getStatusLabel,
} from './vacancyDictionaries';

import './AdminVacanciesPage.css';

const PAGE_SIZE = 8;

const statItems = [
  {
    key: 'total',
    title: 'Усього вакансій',
    getValue: (s) => s?.vacancies?.total,
  },
  {
    key: 'approved',
    title: 'Схвалено',
    getValue: (s) => s?.vacancies?.approved ?? s?.approvedVacancies,
  },
  {
    key: 'rejected',
    title: 'Відхилено',
    getValue: (s) => s?.vacancies?.rejected ?? s?.rejectedVacancies,
  },
  {
    key: 'pending',
    title: 'Очікують',
    getValue: (s) =>
      s?.vacancies?.pending ??
      s?.pendingVacancies ??
      s?.moderation?.total,
  },
];

export default function AdminVacanciesPage() {
  const location = useLocation();

  const [stats, setStats] = useState(null);
  const [vacancies, setVacancies] = useState([]);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // повідомлення після рішення на сторінці перевірки
  const message = location.state?.message;

  useEffect(() => {
    let cancelled = false;

    getAdminStats()
      .then((data) => {
        if (!cancelled) setStats(data);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadVacancies() {
      setLoading(true);
      setError('');

      try {
        const data = await getAdminVacancies({
          page,
          pageSize: PAGE_SIZE,
        });

        if (cancelled) return;

        const items = Array.isArray(data) ? data : data?.items || [];

        setVacancies(items);
        setTotalPages(
          Array.isArray(data) ? 1 : Math.max(1, data?.totalPages || 1)
        );
        setTotalCount(
          Array.isArray(data) ? items.length : data?.totalCount ?? items.length
        );
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Не вдалося завантажити вакансії.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadVacancies();

    return () => {
      cancelled = true;
    };
  }, [page]);

  const from = vacancies.length ? (page - 1) * PAGE_SIZE + 1 : 0;
  const to = vacancies.length ? from + vacancies.length - 1 : 0;

  return (
    <AdminLayout active="vacancies" title="Адміністративна панель">

      {message && <div className="avl-notice">{message}</div>}

      <section className="avl-stats">
        {statItems.map((item) => (
          <article className="avl-stat" key={item.key}>
            <p>{item.title}</p>
            <strong>{item.getValue(stats) ?? 0}</strong>
          </article>
        ))}
      </section>

      <section className="avl-panel">
        <h2>Вакансії на модерацію</h2>

        {error && <div className="avl-error">{error}</div>}

        {loading ? (
          <div className="avl-empty">Завантаження вакансій...</div>
        ) : vacancies.length === 0 ? (
          <div className="avl-empty">Вакансій не знайдено.</div>
        ) : (
          <div className="avl-table">

            <div className="avl-row avl-head">
              <span>Вакансія</span>
              <span>Компанія</span>
              <span>Категорія</span>
              <span>Дата подачі</span>
              <span>Статус</span>
              <span />
            </div>

            {vacancies.map((vacancy) => (
              <article className="avl-row" key={vacancy.id}>
                <span className="avl-title">
                  {vacancy.title || 'Без назви'}
                </span>

                <span className="avl-company">
                  {vacancy.companyName || 'Не вказано'}
                </span>

                <span className="avl-category">
                  {vacancy.categoryName ||
                    getName(categoryNames, vacancy.category, '—')}
                </span>

                <span className="avl-date">
                  {formatDate(vacancy.createdAt)}
                </span>

                <span className="avl-status">
                  {getStatusLabel(vacancy.status)}
                </span>

                <Link
                  to={`/admin/vacancies/${vacancy.id}`}
                  className="avl-review-button"
                >
                  Перевірити
                </Link>
              </article>
            ))}

          </div>
        )}
      </section>

      {!loading && totalCount > 0 && (
        <div className="avl-footer">
          <span>
            Показано {from}–{to} з {totalCount}
          </span>

          {page > 1 && (
            <button
              type="button"
              aria-label="Попередня сторінка"
              onClick={() => setPage((current) => current - 1)}
            >
              ⟵
            </button>
          )}

          {page < totalPages && (
            <button
              type="button"
              aria-label="Наступна сторінка"
              onClick={() => setPage((current) => current + 1)}
            >
              ⟶
            </button>
          )}
        </div>
      )}

    </AdminLayout>
  );
}
