
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getMyApplications } from '../services/applicationService';
import { getCurrentUser } from '../services/authService';

const statusNames = {
  0: 'Очікує розгляду',
  1: 'Переглянуто',
  2: 'Запрошення',
  3: 'Відхилено',
};

function getApplicationsList(response) {
  if (Array.isArray(response)) return response;

  return (
    response?.items ??
    response?.Items ??
    response?.data?.items ??
    response?.data?.Items ??
    response?.results ??
    response?.Results ??
    []
  );
}

export default function MyApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isCandidate, setIsCandidate] = useState(false);

  const location = useLocation();

  useEffect(() => {
    let active = true;

    async function loadApplications() {
      setLoading(true);
      setError('');

      try {
        const userData = await getCurrentUser();

        const user =
          userData?.user ||
          userData?.data?.user ||
          userData?.data ||
          userData;

        if (Number(user?.role) !== 0) {
          if (active) {
            setIsCandidate(false);
            setApplications([]);
          }

          return;
        }

        if (active) {
          setIsCandidate(true);
        }

        const response = await getMyApplications({
          page: 1,
          pageSize: 50,
        });

        if (active) {
          setApplications(getApplicationsList(response));
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Не вдалося завантажити відгуки');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadApplications();

    return () => {
      active = false;
    };
  }, []);

  const filteredApplications = status === ''
    ? applications
    : applications.filter(
        (application) => String(application.status) === status
      );

  if (loading) {
    return <p>Завантаження відгуків...</p>;
  }

  if (!isCandidate && !error) {
    return (
      <main>
        <h1>Мої відгуки</h1>
        <p>Ця сторінка доступна тільки кандидатам</p>
        <Link to="/dashboard">Повернутися до кабінету</Link>
      </main>
    );
  }

  return (
    <main className="my-applications-page">
      <h1>Мої відгуки</h1>

      {location.state?.applicationSubmitted && (
        <p role="status">
          Відгук успішно надіслано.
        </p>
      )}

      <div>
        <label htmlFor="application-status">
          Фільтр за статусом:
        </label>

        <select
          id="application-status"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        >
          <option value="">Усі відгуки</option>
          <option value="0">Очікують розгляду</option>
          <option value="1">Переглянуті</option>
          <option value="2">Запрошення</option>
          <option value="3">Відхилені</option>
        </select>
      </div>

      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}

      {!error && filteredApplications.length === 0 && (
        <p>
          {applications.length === 0
            ? 'Ви ще не надсилали відгуків'
            : 'Відгуків із таким статусом немає'}
        </p>
      )}

      {filteredApplications.map((application) => (
        <article
          key={application.id}
          className="application-card"
        >
          <h2>
            <Link to={`/jobs/${application.vacancyId}`}>
              {application.vacancyTitle || 'Вакансія'}
            </Link>
          </h2>

          <p>
            Компанія: {application.companyName || 'Не вказано'}
          </p>

          <p>
            Дата відгуку:{' '}
            {application.createdAt
              ? new Date(application.createdAt).toLocaleDateString('uk-UA')
              : 'Не вказано'}
          </p>

          <p>
            Статус:{' '}
            <strong>
              {statusNames[application.status] ?? 'Невідомий статус'}
            </strong>
          </p>

          {application.coverLetter && (
            <div>
              <h3>Супровідний лист</h3>
              <p>{application.coverLetter}</p>
            </div>
          )}
        </article>
      ))}

      <p>
        <Link to="/dashboard">Повернутися до кабінету</Link>
      </p>
    </main>
  );
}
