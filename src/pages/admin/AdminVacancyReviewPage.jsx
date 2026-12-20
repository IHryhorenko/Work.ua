import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

import {
  getAdminVacancy,
  approveVacancy,
  rejectVacancy,
  requestVacancyChanges,
} from '../../services/adminService';

import AdminLayout from './AdminLayout';
import {
  categoryNames,
  currencyNames,
  employmentNames,
  experienceNames,
  formatDate,
  getName,
  getStatusLabel,
  workModeNames,
} from './vacancyDictionaries';

import './AdminVacancyReviewPage.css';

function formatSalary(vacancy) {
  const min = vacancy.salaryMin;
  const max = vacancy.salaryMax;
  const currency = currencyNames[vacancy.currency] ?? '';

  if (min == null && max == null) return 'Не вказано';

  if (min != null && max != null) {
    return `${min} – ${max} ${currency}`;
  }

  if (min != null) return `Від ${min} ${currency}`;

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
          setError(err.message || 'Не вдалося завантажити вакансію.');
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
      setActionError(err.message || 'Не вдалося виконати дію.');
    } finally {
      setActionLoading(false);
    }
  }

  const heading = {
    active: 'vacancies',
    title: 'Перевірка вакансії',
    subtitle: 'Перегляньте деталі вакансії та прийміть рішення.',
  };

  if (loading) {
    return (
      <AdminLayout {...heading}>
        <div className="avr-message">Завантаження вакансії...</div>
      </AdminLayout>
    );
  }

  if (error || !vacancy) {
    return (
      <AdminLayout {...heading}>
        <div className="avr-message avr-message-error">
          <p>{error || 'Вакансію не знайдено.'}</p>

          <Link to="/admin/vacancies" className="avr-back-link">
            <span aria-hidden="true">←</span>
            Назад до модерації
          </Link>
        </div>
      </AdminLayout>
    );
  }

  const facts = [
    getName(workModeNames, vacancy.workMode),
    formatSalary(vacancy),
    getName(employmentNames, vacancy.employmentType),
    getName(experienceNames, vacancy.experienceLevel),
    vacancy.publishedAt
      ? `Опубліковано ${formatDate(vacancy.publishedAt, true)}`
      : `Створено ${formatDate(vacancy.createdAt, true)}`,
  ];

  const hasContacts =
    vacancy.contactName || vacancy.contactEmail || vacancy.contactPhone;

  return (
    <AdminLayout {...heading}>

      <Link to="/admin/vacancies" className="avr-back-link">
        <span aria-hidden="true">←</span>
        Назад до модерації
      </Link>

      <div className="avr-details-layout">

        {/* Ліва колонка: вакансія */}
        <section className="avr-vacancy">

          <div className="avr-vacancy-heading">
            <div>
              <h2>{vacancy.title || 'Вакансія без назви'}</h2>
              <p>{vacancy.companyName || 'Компанія не вказана'}</p>
            </div>

            <span className="avr-status">
              {getStatusLabel(vacancy.status)}
            </span>
          </div>

          <div className="avr-facts">
            {facts.map((fact, index) => (
              <span key={index}>{fact}</span>
            ))}
          </div>

          <section className="avr-block">
            <h3>Опис вакансії</h3>
            <div className="avr-text">
              {vacancy.description || 'Опис не додано.'}
            </div>
          </section>

          {Array.isArray(vacancy.skills) && vacancy.skills.length > 0 && (
            <section className="avr-block">
              <h3>Навички</h3>

              <div className="avr-skills">
                {vacancy.skills.map((skill, index) => (
                  <span key={`${skill}-${index}`}>{skill}</span>
                ))}
              </div>
            </section>
          )}

          <section className="avr-contacts">
            <h3>Контактна інформація</h3>

            {hasContacts ? (
              <div>
                <span>{vacancy.contactName || 'Не вказано'}</span>
                <span>{vacancy.contactEmail || 'Не вказано'}</span>
                <span>{vacancy.contactPhone || 'Не вказано'}</span>
              </div>
            ) : (
              <p>Контакти не вказано.</p>
            )}
          </section>

        </section>

        {/* Права колонка: компанія і модерація */}
        <aside className="avr-company">

          <h2>Інформація про компанію</h2>

          <div className="avr-company-card">
            <div className="avr-company-icon">
              {vacancy.companyName?.charAt(0)?.toUpperCase() || 'К'}
            </div>

            <div>
              <h3>{vacancy.companyName || 'Компанія'}</h3>
              <span>Інформація роботодавця</span>
            </div>
          </div>

          <p className="avr-company-description">
            {vacancy.companyDescription || 'Опис компанії не вказано.'}
          </p>

          <div className="avr-company-info">
            <div>
              <span>Галузь</span>
              <strong>
                {getName(categoryNames, vacancy.category)}
              </strong>
            </div>

            <div>
              <span>Локація</span>
              <strong>{vacancy.city || 'Не вказано'}</strong>
            </div>

            <div>
              <span>Сайт</span>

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

          <div className="avr-moderation">
            <label htmlFor="moderator-comment">Коментар модератора</label>

            <textarea
              id="moderator-comment"
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder="Додайте внутрішній коментар (наприклад, причину відхилення або нотатки для команди)..."
              rows={5}
              disabled={actionLoading}
            />

            {vacancy.moderatorComment && (
              <p className="avr-previous-comment">
                Попередній коментар: {vacancy.moderatorComment}
              </p>
            )}

            {actionError && (
              <p className="avr-action-error">{actionError}</p>
            )}

            <button
              type="button"
              className="avr-request-button"
              onClick={() => handleAction('requestChanges')}
              disabled={actionLoading}
            >
              {actionLoading ? 'Зачекайте...' : 'Попросити уточнення'}
            </button>

            <div className="avr-decision-buttons">
              <button
                type="button"
                className="avr-reject-button"
                onClick={() => handleAction('reject')}
                disabled={actionLoading}
              >
                <span aria-hidden="true">✕</span> Відхилити
              </button>

              <button
                type="button"
                className="avr-approve-button"
                onClick={() => handleAction('approve')}
                disabled={actionLoading}
              >
                <span aria-hidden="true">✓</span> Схвалити
              </button>
            </div>
          </div>

        </aside>

      </div>
    </AdminLayout>
  );
}
