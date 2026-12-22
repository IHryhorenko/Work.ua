import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import { getMyApplications } from '../../services/applicationService';

const statuses = [
  { id: 'pending', label: 'Очікує розгляду', tab: 'Очікують', values: ['0', 'pending', 'sent', 'submitted'] },
  { id: 'viewed', label: 'Переглянуто', tab: 'Переглянуті', values: ['1', 'viewed', 'reviewed'] },
  { id: 'invited', label: 'Запрошення', tab: 'Запрошення', values: ['2', 'invited', 'accepted'] },
  { id: 'rejected', label: 'Відхилено', tab: 'Відхилені', values: ['3', 'rejected', 'declined'] },
];

const getStatus = (value) =>
  statuses.find((status) => status.values.includes(String(value).toLowerCase())) ??
  { id: 'unknown', label: 'Невідомий статус' };

function formatDate(value) {
  const date = new Date(value);
  return value && !Number.isNaN(date.getTime()) ? date.toLocaleDateString('uk-UA') : '';
}

function getList(response) {
  if (Array.isArray(response)) return response;
  return response?.items ?? response?.data?.items ?? [];
}

export default function ApplicationsHistory({ submitted }) {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getMyApplications({ page: 1, pageSize: 50 })
      .then((response) => active && setItems(getList(response)))
      .catch((err) => active && setError(err.message || 'Не вдалося завантажити відгуки'))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  const count = (id) => items.filter((item) => getStatus(item.status).id === id).length;
  const visible = filter === 'all' ? items : items.filter((item) => getStatus(item.status).id === filter);

  return (
    <>
      <div className="cd-heading">
        <h1>Мої відгуки</h1>
      </div>

      {submitted && <p className="cd-success" role="status">Відгук успішно надіслано.</p>}

      {loading ? (
        <p className="cd-nothing">Завантаження відгуків...</p>
      ) : error ? (
        <p className="cd-error cd-nothing" role="alert">{error}</p>
      ) : (
        <>
          {items.length > 0 && (
            <div className="cd-tabs" role="group" aria-label="Фільтр за статусом">
              <button type="button" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
                Усі <span>{items.length}</span>
              </button>
              {statuses.map((status) => (
                <button key={status.id} type="button" aria-pressed={filter === status.id}
                  onClick={() => setFilter(status.id)}>
                  {status.tab} <span>{count(status.id)}</span>
                </button>
              ))}
            </div>
          )}

          {visible.map((item) => {
            const status = getStatus(item.status);
            return (
              <article className="cd-application" key={item.id}>
                <div className="cd-application-top">
                  <time>{formatDate(item.createdAt)}</time>
                  <span className={`cd-status-badge cd-status-${status.id}`}>{status.label}</span>
                </div>
                <h2>
                  <Link to={`/jobs/${item.vacancyId}`}>{item.vacancyTitle || 'Вакансія'}</Link>
                </h2>
                <p><Icon name="company" size={15} /> {item.companyName || 'Компанію не вказано'}</p>
                {item.coverLetter && (
                  <details>
                    <summary>Супровідний лист</summary>
                    <p>{item.coverLetter}</p>
                  </details>
                )}
              </article>
            );
          })}

          {visible.length === 0 && (
            <div className="cd-nothing">
              <h2>Тут поки що порожньо</h2>
              <h3>{items.length ? 'Відгуків із таким статусом немає.' : 'Ви ще не надсилали відгуків.'}</h3>
              {!items.length && (
                <>
                  <p>Знайдіть вакансію, яка вам до душі, та відгукніться на неї.</p>
                  <Link className="cd-button" to="/jobs">Знайти вакансії</Link>
                </>
              )}
            </div>
          )}
        </>
      )}
    </>
  );
}
