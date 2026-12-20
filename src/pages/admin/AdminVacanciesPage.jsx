import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { getAdminVacancies } from '../../services/adminService';

import './AdminVacanciesPage.css';

const PAGE_SIZE = 10;

const statusOptions = [
  { value: '', label: 'Усі статуси' },
  { value: '0', label: 'Статус 0' },
  { value: '1', label: 'Статус 1' },
  { value: '2', label: 'Статус 2' },
  { value: '3', label: 'Статус 3' },
  { value: '4', label: 'Статус 4' },
];

function formatDate(value) {
  if (!value) return 'Дата невідома';

  return new Date(value).toLocaleDateString('uk-UA');
}

function getStatusLabel(status) {
  if (status === null || status === undefined) {
    return 'Невідомо';
  }

  return `Статус ${status}`;
}

export default function AdminVacanciesPage() {
  const [vacancies, setVacancies] = useState([]);
  const [searchInput, setSearchInput] = useState('');
  const [cityInput, setCityInput] = useState('');
  const [statusInput, setStatusInput] = useState('');

  const [filters, setFilters] = useState({
    search: '',
    city: '',
    status: '',
  });

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadVacancies() {
      setLoading(true);
      setError('');

      try {
        const data = await getAdminVacancies({
          search: filters.search,
          city: filters.city,
          status: filters.status,
          page,
          pageSize: PAGE_SIZE,
        });

        if (cancelled) return;

        const items = Array.isArray(data)
          ? data
          : data?.items || [];

        setVacancies(items);
        setTotalPages(
          Array.isArray(data)
            ? 1
            : Math.max(1, data?.totalPages || 1)
        );
        setTotalCount(
          Array.isArray(data)
            ? items.length
            : data?.totalCount ?? items.length
        );
      } catch (err) {
        if (!cancelled) {
          setError(
            err.message || 'Не вдалося завантажити вакансії.'
          );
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
  }, [filters, page]);

  function handleSearch(event) {
    event.preventDefault();

    setPage(1);
    setFilters({
      search: searchInput.trim(),
      city: cityInput.trim(),
      status: statusInput,
    });
  }

  function handleReset() {
    setSearchInput('');
    setCityInput('');
    setStatusInput('');
    setPage(1);
    setFilters({
      search: '',
      city: '',
      status: '',
    });
  }

  return (
    <main className="admin-page">
      <header className="admin-header">
        <Link to="/admin" className="admin-logo">
          JellyJob
        </Link>

        <nav className="admin-nav">
          <Link to="/admin">
            Головна
          </Link>

          <Link to="/admin/vacancies" className="active">
            Вакансії
          </Link>
        </nav>
      </header>

      <div className="admin-content">
        <div className="admin-heading">
          <div>
            <p className="admin-eyebrow">АДМІНІСТРУВАННЯ</p>
            <h1>Вакансії</h1>
            <p>
              Перегляд вакансій, їхніх статусів та деталей.
            </p>
          </div>
        </div>

        <section className="admin-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Список вакансій</h2>
              <p>
                Усього знайдено: {totalCount}
              </p>
            </div>
          </div>

          <form
            className="admin-vacancy-filters"
            onSubmit={handleSearch}
          >
            <label>
              Пошук
              <input
                type="text"
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                placeholder="Назва вакансії або компанія"
              />
            </label>

            <label>
              Місто
              <input
                type="text"
                value={cityInput}
                onChange={(event) => setCityInput(event.target.value)}
                placeholder="Введіть місто"
              />
            </label>

            <label>
              Статус
              <select
                value={statusInput}
                onChange={(event) => setStatusInput(event.target.value)}
              >
                {statusOptions.map((option) => (
                  <option
                    key={option.value}
                    value={option.value}
                  >
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <div className="admin-filter-actions">
              <button type="submit" className="admin-primary-button">
                Знайти
              </button>

              <button
                type="button"
                className="admin-secondary-button"
                onClick={handleReset}
              >
                Скинути
              </button>
            </div>
          </form>

          {error && (
            <div className="admin-list-error">
              {error}
            </div>
          )}

          {loading ? (
            <div className="admin-empty">
              Завантаження вакансій...
            </div>
          ) : vacancies.length === 0 ? (
            <div className="admin-empty">
              Вакансій не знайдено.
            </div>
          ) : (
            <div className="admin-table-wrapper">
              <table className="admin-vacancies-table">
                <thead>
                  <tr>
                    <th>Вакансія</th>
                    <th>Компанія</th>
                    <th>Місто</th>
                    <th>Статус</th>
                    <th>Створено</th>
                    <th></th>
                  </tr>
                </thead>

                <tbody>
                  {vacancies.map((vacancy) => (
                    <tr key={vacancy.id}>
                      <td>
                        <strong>{vacancy.title || 'Без назви'}</strong>
                      </td>

                      <td>
                        {vacancy.companyName || 'Не вказано'}
                      </td>

                      <td>
                        {vacancy.city || 'Не вказано'}
                      </td>

                      <td>
                        <span className="admin-status">
                          {getStatusLabel(vacancy.status)}
                        </span>
                      </td>

                      <td>
                        {formatDate(vacancy.createdAt)}
                      </td>

                      <td>
                        <Link
                          className="admin-details-link"
                          to={`/admin/vacancies/${vacancy.id}`}
                        >
                          Деталі
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {!loading && totalPages > 1 && (
            <div className="admin-pagination">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((current) => current - 1)}
              >
                Назад
              </button>

              <span>
                Сторінка {page} з {totalPages}
              </span>

              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((current) => current + 1)}
              >
                Далі
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}