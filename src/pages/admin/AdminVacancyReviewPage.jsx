import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

import {
  getAdminVacancy,
  approveVacancy,
  rejectVacancy,
  requestVacancyChanges,
} from '../../services/adminService';

import './AdminVacancyReviewPage.css';

const categoryNames = {
  0: 'IT',
  1: 'Маркетинг',
  2: 'Продажі',
  3: 'Фінанси',
  4: 'Дизайн',
  5: 'Освіта',
  6: 'Медицина',
  7: 'Логістика',
  8: 'Будівництво',
  9: 'Сервіс',
  10: 'Інше',
};

const employmentNames = {
  0: 'Повна зайнятість',
  1: 'Часткова зайнятість',
  2: 'Контракт',
  3: 'Стажування',
};

const workModeNames = {
  0: 'В офісі',
  1: 'Віддалено',
  2: 'Гібрид',
};

const experienceNames = {
  0: 'Без досвіду',
  1: 'Junior',
  2: 'Middle',
  3: 'Senior',
  4: 'Lead',
};

const currencyNames = {
  0: 'PLN',
  1: 'UAH',
  2: 'USD',
  3: 'EUR',
};

const statusNames = {
  0: 'Чернетка',
  1: 'Опублікована',
  2: 'Закрита',
};

function formatDate(value) {
  if (!value) return 'Не вказано';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Не вказано';
  }

  return date.toLocaleString('uk-UA', {
    dateStyle: 'short',
    timeStyle: 'short',
  });
}

function getName(dictionary, value) {
  return dictionary[value] ?? `Статус ${value}`;
}

function formatSalary(vacancy) {
  const min = vacancy.salaryMin;
  const max = vacancy.salaryMax;
  const currency = currencyNames[vacancy.currency] ?? '';

  if (min == null && max == null) {
    return 'Не вказано';
  }

  if (min != null && max != null) {
    return `${min} – ${max} ${currency}`;
  }

  if (min != null) {
    return `Від ${min} ${currency}`;
  }

  return `До ${max} ${currency}`;
}

export default function AdminVacancyReviewPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [vacancy, setVacancy] = useState(null);
  const [comment, setComment] = useState('');

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadVacancy() {
      setLoading(true);
      setError('');

      try {
        const data = await getAdminVacancy(id);

        if (!cancelled) {
          setVacancy(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.message || 'Не вдалося завантажити вакансію.'
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    if (id) {
      loadVacancy();
    } else {
      setError('Не вказано ID вакансії.');
      setLoading(false);
    }

    return () => {
      cancelled = true;
    };
  }, [id]);

  async function handleAction(action) {
    setActionError('');

    if (
      (action === 'reject' || action === 'requestChanges') &&
      !comment.trim()
    ) {
      setActionError('Вкажіть коментар для роботодавця.');
      return;
    }

    setActionLoading(true);

    try {
        if (action === 'approve') {
            await approveVacancy(id);
        }
        
        if (action === 'reject') {
            await rejectVacancy(id, comment.trim());
        }
        
        if (action === 'requestChanges') {
            await requestVacancyChanges(id, comment.trim());
        }

      navigate('/admin/vacancies', {
        replace: true,
        state: {
          message:
            action === 'approve'
              ? 'Вакансію схвалено.'
              : action === 'reject'
                ? 'Вакансію відхилено.'
                : 'Вакансію повернуто на доопрацювання.',
        },
      });
    } catch (err) {
      setActionError(
        err.message || 'Не вдалося виконати дію.'
      );
    } finally {
      setActionLoading(false);
    }
  }

  if (loading) {
    return (
      <main className="avr-page">
        <div className="avr-message">
          Завантаження вакансії...
        </div>
      </main>
    );
  }

  if (error || !vacancy) {
    return (
      <main className="avr-page">
        <div className="avr-message avr-message-error">
          <p>{error || 'Вакансію не знайдено.'}</p>

          <Link to="/admin/vacancies" className="avr-back-link">
            Повернутися до списку вакансій
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="avr-page">
      <header className="avr-topbar">
        <Link to="/admin" className="avr-logo">
          JellyJob
        </Link>

        <nav className="avr-top-navigation">
          <Link to="/">Головна</Link>
          <Link to="/jobs">Знайти роботу</Link>
          <Link to="/about">Про нас</Link>
          <Link to="/contact">Зв’язатися з нами</Link>
        </nav>

        <div className="avr-top-actions">
          <span>Українська</span>
        </div>
      </header>

      <div className="avr-layout">
        <aside className="avr-sidebar">
          <div className="avr-profile">
            <div className="avr-avatar">
              А
            </div>

            <h2>Адміністратор</h2>
            <p>Панель адміністрування</p>
          </div>

          <nav className="avr-sidebar-navigation">
            <Link to="/admin">
              Панель
            </Link>

            <Link to="/admin/vacancies" className="active">
              Вакансії на модерацію
            </Link>
          </nav>
        </aside>

        <section className="avr-content">
          <div className="avr-heading">
            <div>
              <h1>Перевірка вакансії</h1>
              <p>
                Перегляньте деталі вакансії та прийміть рішення.
              </p>
            </div>
          </div>

          <Link to="/admin/vacancies" className="avr-back-link">
            <span aria-hidden="true">←</span>
            Назад до модерації
          </Link>

          <div className="avr-details-layout">
            <section className="avr-vacancy-details">
              <div className="avr-vacancy-heading">
                <div>
                  <h2>{vacancy.title || 'Вакансія без назви'}</h2>

                  <p className="avr-company-name">
                    {vacancy.companyName || 'Компанія не вказана'}
                  </p>
                </div>

                <span className="avr-status">
                  {getName(statusNames, vacancy.status)}
                </span>
              </div>

              <div className="avr-facts">
                <div className="avr-fact">
                  <span>Формат роботи</span>
                  <strong>
                    {getName(workModeNames, vacancy.workMode)}
                  </strong>
                </div>

                <div className="avr-fact">
                  <span>Зарплата</span>
                  <strong>{formatSalary(vacancy)}</strong>
                </div>

                <div className="avr-fact">
                  <span>Зайнятість</span>
                  <strong>
                    {getName(employmentNames, vacancy.employmentType)}
                  </strong>
                </div>

                <div className="avr-fact">
                  <span>Досвід</span>
                  <strong>
                    {getName(experienceNames, vacancy.experienceLevel)}
                  </strong>
                </div>

                <div className="avr-fact">
                  <span>Категорія</span>
                  <strong>
                    {getName(categoryNames, vacancy.category)}
                  </strong>
                </div>

                <div className="avr-fact">
                  <span>Дата створення</span>
                  <strong>{formatDate(vacancy.createdAt)}</strong>
                </div>
              </div>

              <section className="avr-description-section">
                <h3>Опис вакансії</h3>

                <div className="avr-description">
                  {vacancy.description || 'Опис не додано.'}
                </div>
              </section>

              {Array.isArray(vacancy.skills) &&
                vacancy.skills.length > 0 && (
                  <section className="avr-description-section">
                    <h3>Навички</h3>

                    <div className="avr-skills">
                      {vacancy.skills.map((skill, index) => (
                        <span key={`${skill}-${index}`}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </section>
                )}

              {vacancy.publishedAt && (
                <p className="avr-published-date">
                  Дата публікації: {formatDate(vacancy.publishedAt)}
                </p>
              )}
            </section>

            <aside className="avr-company-panel">
              <h2>Інформація про компанію</h2>

              <div className="avr-company-card">
                <div className="avr-company-icon">
                  {vacancy.companyName?.charAt(0)?.toUpperCase() || 'К'}
                </div>

                <div>
                  <h3>
                    {vacancy.companyName || 'Компанія'}
                  </h3>
                  <span>Інформація роботодавця</span>
                </div>
              </div>

              <div className="avr-company-description">
                {vacancy.companyDescription ||
                  'Опис компанії не вказано.'}
              </div>

              <div className="avr-company-info">
                <div>
                  <span>Локація</span>
                  <strong>{vacancy.city || 'Не вказано'}</strong>
                </div>

                <div>
                  <span>Вебсайт</span>

                  {vacancy.companyWebsite ? (
                    <a
                      href={vacancy.companyWebsite}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {vacancy.companyWebsite}
                    </a>
                  ) : (
                    <strong>Не вказано</strong>
                  )}
                </div>
              </div>

              <div className="avr-contact-info">
                <h3>Контактна інформація</h3>

                <p>
                  <span>Контактна особа</span>
                  <strong>{vacancy.contactName || 'Не вказано'}</strong>
                </p>

                <p>
                  <span>Email</span>
                  <strong>{vacancy.contactEmail || 'Не вказано'}</strong>
                </p>

                <p>
                  <span>Телефон</span>
                  <strong>{vacancy.contactPhone || 'Не вказано'}</strong>
                </p>
              </div>

              <div className="avr-moderation">
                <label htmlFor="moderator-comment">
                  Коментар модератора
                </label>

                <textarea
                  id="moderator-comment"
                  value={comment}
                  onChange={(event) => setComment(event.target.value)}
                  placeholder="Додайте коментар або причину повернення на доопрацювання..."
                  rows={5}
                  disabled={actionLoading}
                />

                {vacancy.moderatorComment && (
                  <p className="avr-previous-comment">
                    Попередній коментар: {vacancy.moderatorComment}
                  </p>
                )}

                {actionError && (
                  <p className="avr-action-error">
                    {actionError}
                  </p>
                )}

                <button
                  type="button"
                  className="avr-request-button"
                  onClick={() => handleAction('requestChanges')}
                  disabled={actionLoading}
                >
                  {actionLoading
                    ? 'Зачекайте...'
                    : 'Попросити уточнення'}
                </button>

                <div className="avr-decision-buttons">
                  <button
                    type="button"
                    className="avr-reject-button"
                    onClick={() => handleAction('reject')}
                    disabled={actionLoading}
                  >
                    Відхилити
                  </button>

                  <button
                    type="button"
                    className="avr-approve-button"
                    onClick={() => handleAction('approve')}
                    disabled={actionLoading}
                  >
                    Схвалити
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </div>
    </main>
  );
}