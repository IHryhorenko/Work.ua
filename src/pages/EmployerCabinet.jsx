import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import SiteHeader from '../components/SiteHeader';
import { useNotification } from '../components/NotificationProvider';
import { getCurrentUser, logout } from '../services/authService';
import { closeVacancy, getMyVacancies, publishVacancy } from '../services/vacancyService';
import { emptyCompany, loadCompanies, saveCompanies } from '../services/companies';
import { getStatusLabel } from './admin/vacancyDictionaries';
import './CandidateDashboardPage.css';
import './EmployerCabinet.css';

const FIELDS = [
  ['name', 'Назва компанії', 'text'],
  ['city', 'Місто', 'text'],
  ['phone', 'Телефон', 'tel'],
  ['website', 'Вебсайт', 'url'],
];

export default function EmployerCabinet() {
  const navigate = useNavigate();
  const { notify } = useNotification();
  const [user, setUser] = useState(null);
  const [companies, setCompanies] = useState([]);
  const [draft, setDraft] = useState(null); // фірма, яку додаємо або редагуємо
  const [vacancies, setVacancies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(null);

  async function loadVacancies() {
    const data = await getMyVacancies({ page: 1, pageSize: 50 });
    setVacancies(Array.isArray(data) ? data : data?.items || []);
  }

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const current = await getCurrentUser();
        if (!active) return;
        setUser(current);
        setCompanies(loadCompanies(current.email));
        await loadVacancies();
      } catch (err) {
        if (active) setError(err.message || 'Не вдалося завантажити вакансії.');
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  function store(next) {
    setCompanies(next);
    if (!saveCompanies(user.email, next)) notify('Не вдалося зберегти дані.', 'error');
  }

  function saveCompany(event) {
    event.preventDefault();
    const company = { ...draft, name: draft.name.trim() };
    if (!company.name) return;

    store(company.id
      ? companies.map((item) => (item.id === company.id ? company : item))
      : [...companies, { ...company, id: String(Date.now()) }]);
    setDraft(null);
  }

  function removeCompany(id) {
    store(companies.filter((item) => item.id !== id));
    setDraft(null);
  }

  async function changeStatus(id, action) {
    setBusy(id);
    try {
      await action(id);
      await loadVacancies();
    } catch (err) {
      notify(err.message || 'Не вдалося виконати дію.', 'error');
    } finally {
      setBusy(null);
    }
  }

  async function handleLogout() {
    try {
      await logout();
    } finally {
      navigate('/login', { replace: true });
    }
  }

  return (
    <main className="candidate-dashboard cd-page">
      <SiteHeader compact />

      <div className="em-content">
        <div className="em-head">
          <div>
            <h1>Кабінет роботодавця</h1>
            <p data-no-translate>{user && `${user.firstName || ''} ${user.lastName || ''} · ${user.email}`}</p>
          </div>
          <nav>
            <Link to="/employer/reviews">Відгуки кандидатів</Link>
            <button type="button" onClick={handleLogout}>Вийти з акаунту</button>
          </nav>
        </div>

        {error && <p className="cd-error" role="alert">{error}</p>}

        <section>
          <div className="em-title">
            <h2>Мої фірми</h2>
            <button className="cd-continue" type="button" disabled={!user} onClick={() => setDraft({ ...emptyCompany })}>
              Додати фірму
            </button>
          </div>

          {!loading && !companies.length && !draft && (
            <p className="em-empty">Додайте фірму, щоб створювати вакансії від її імені.</p>
          )}

          {companies.map((company) => (
            <article className="em-item" key={company.id}>
              <div>
                <strong data-no-translate>{company.name}</strong>
                <span data-no-translate>{[company.city, company.phone, company.website].filter(Boolean).join(' · ')}</span>
              </div>
              <button type="button" onClick={() => setDraft({ ...company })}>Редагувати</button>
            </article>
          ))}

          {draft && (
            <form className="cd-wizard-card" onSubmit={saveCompany}>
              <div className="cd-two">
                {FIELDS.map(([name, label, type]) => (
                  <input key={name} className="cd-input" type={type} placeholder={label} aria-label={label}
                    required={name === 'name'} maxLength={200} value={draft[name]}
                    onChange={(event) => setDraft({ ...draft, [name]: event.target.value })} />
                ))}
              </div>
              <textarea className="cd-input em-textarea" placeholder="Опис компанії" aria-label="Опис компанії"
                maxLength={1500} value={draft.description}
                onChange={(event) => setDraft({ ...draft, description: event.target.value })} />
              <div className="em-actions">
                <button className="cd-continue" type="submit">Зберегти</button>
                <button className="cd-more" type="button" onClick={() => setDraft(null)}>Скасувати</button>
                {draft.id && (
                  <button className="cd-more" type="button" onClick={() => removeCompany(draft.id)}>Видалити</button>
                )}
              </div>
            </form>
          )}
        </section>

        <section>
          <div className="em-title">
            <h2>Мої вакансії</h2>
            <button className="cd-continue" type="button" onClick={() => navigate('/create-vacancy')}>
              Створити вакансію
            </button>
          </div>

          {loading && <p className="em-empty">Завантаження вакансій...</p>}
          {!loading && !error && !vacancies.length && <p className="em-empty">Вакансій поки немає.</p>}

          {vacancies.map((vacancy) => (
            <article className="em-item" key={vacancy.id}>
              <div>
                <strong data-no-translate>{vacancy.title}</strong>
                <span data-no-translate>{[vacancy.companyName, vacancy.city].filter(Boolean).join(' · ')}</span>
                {vacancy.status != null && <span>{getStatusLabel(vacancy.status)}</span>}
              </div>
              <Link to={`/create-vacancy?edit=${vacancy.id}`}>Редагувати</Link>
              {Number(vacancy.status) === 0 && (
                <button type="button" disabled={busy === vacancy.id} onClick={() => changeStatus(vacancy.id, publishVacancy)}>
                  Опублікувати
                </button>
              )}
              {Number(vacancy.status) === 1 && (
                <button type="button" disabled={busy === vacancy.id} onClick={() => changeStatus(vacancy.id, closeVacancy)}>
                  Закрити
                </button>
              )}
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
