import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader';
import Icon from '../components/candidate/Icon';
import { getVacancies, getVacancyById } from '../services/vacancyService';
import { HIDDEN, SAVED, readList, setInList } from '../services/vacancyLists';
import './CandidateDashboardPage.css';
import './JobsPage.css';

const currencies = { 0: 'zł', 1: '₴', 2: '$', 3: '€' };
const employmentTypes = ['Повна зайнятість', 'Часткова зайнятість', 'Контракт', 'Стажування'];
const workModes = ['В офісі', 'Віддалено', 'Гібридно'];
const experienceLevels = ['Без досвіду', 'Junior', 'Middle', 'Senior', 'Lead'];
const categories = [
  'IT', 'Маркетинг', 'Продажі', 'Фінанси', 'Дизайн', 'Освіта', 'Медицина',
  'Логістика', 'Будівництво', 'Сфера послуг', 'Інше',
];
const currencyNames = ['PLN', 'UAH', 'USD', 'EUR'];

const PAGE_SIZE = 10;

function formatSalary({ salaryMin, salaryMax, currency }) {
  const values = [salaryMin, salaryMax]
    .filter((value) => value != null)
    .map((value) => Number(value).toLocaleString('uk-UA'));
  if (!values.length) return 'Зарплату не вказано';
  return `${[...new Set(values)].join(' – ')} ${currencies[currency] ?? ''}`;
}

function VacancyDeckCard({ vacancy }) {
  const [expanded, setExpanded] = useState(false);
  const [full, setFull] = useState(null);

  // у списку пошуку дані можуть бути неповними
  useEffect(() => {
    let active = true;
    getVacancyById(vacancy.id)
      .then((data) => active && setFull(data))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [vacancy.id]);

  const data = { ...vacancy, ...full };
  const logo = data.companyLogoUrl || data.logoUrl;
  const conditions = [
    ['Місто', data.city],
    ['Формат', workModes[data.workMode]],
    ['Зайнятість', employmentTypes[data.employmentType]],
    ['Досвід', experienceLevels[data.experienceLevel]],
  ].filter(([, value]) => value);

  return (
    <article className="jobs-card">
      <div className="jobs-logo">
        {logo ? <img src={logo} alt="" /> : (data.companyName || data.title || '?').charAt(0).toUpperCase()}
      </div>
      <h1>{data.title}</h1>

      <ul className="jobs-meta">
        <li><Icon name="pin" /> {data.city || 'Місто не вказано'}</li>
        <li><Icon name="company" /> {data.companyName}</li>
        <li><Icon name="money" /> {formatSalary(data)}</li>
      </ul>

      <div className="jobs-body">
        <p className={expanded ? '' : 'jobs-clamp'}>{data.description || 'Опис відсутній.'}</p>

        {expanded && (
          <>
            {data.skills?.length > 0 && (
              <>
                <h2>Що ми очікуємо від тебе</h2>
                <ul>{data.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              </>
            )}
            {conditions.length > 0 && (
              <>
                <h2>Умови роботи</h2>
                {conditions.map(([name, value]) => (
                  <p key={name}><b>{name}:</b> {value}</p>
                ))}
              </>
            )}
            <Link className="jobs-apply" to={`/jobs/${data.id}`}>Відгукнутися</Link>
          </>
        )}
      </div>

      <button className="jobs-toggle" type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        {expanded ? 'Згорнути' : 'Детальніше'}
      </button>
    </article>
  );
}

// Вакансії по одній
function Deck({ params }) {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [index, setIndex] = useState(0);
  const [loadedPage, setLoadedPage] = useState(0);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  const [saved, setSaved] = useState(() => readList(SAVED));
  const [hidden] = useState(() => readList(HIDDEN));
  const [blocked, setBlocked] = useState([]);

  useEffect(() => {
    let active = true;
    const query = new URLSearchParams(params);
    const get = (name) => query.get(name) ?? '';

    async function load() {
      setError('');
      try {
        const data = await getVacancies({
          search: get('query'),
          city: get('city'),
          category: get('category'),
          workMode: get('workMode'),
          employmentType: get('employmentType'),
          experienceLevel: get('experienceLevel'),
          salaryFrom: get('salaryFrom'),
          currency: get('currency'),
          skills: get('skills'),
          sortBy: query.get('sortBy') ?? 0,
          desc: query.get('desc') !== 'false',
          page,
          pageSize: PAGE_SIZE,
        });
        if (!active) return;
        setItems((current) => {
          const known = new Set(current.map((item) => item.id));
          return [...current, ...(data?.items || []).filter((item) => !known.has(item.id))];
        });
        setTotalPages(data?.totalPages || 1);
        setLoadedPage(page);
      } catch (err) {
        if (active) setError(err.message || 'Не вдалося завантажити вакансії');
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [params, page, retry]);

  const visible = items.filter(
    (item) => !hidden.includes(String(item.id)) && !blocked.includes(String(item.id))
  );
  const vacancy = visible[index];
  // наступна порція, коли поточні вакансії закінчились
  const needMore = !vacancy && !error && loadedPage === page && page < totalPages;
  if (needMore) setPage(page + 1);
  const loading = loadedPage !== page && !error;

  if (!vacancy) {
    return (
      <div className="cd-nothing">
        {loading || needMore ? (
          <p>Завантаження вакансій...</p>
        ) : error ? (
          <>
            <p role="alert">{error}</p>
            <button className="cd-button" type="button" onClick={() => { setError(''); setRetry(retry + 1); }}>Спробувати ще</button>
          </>
        ) : (
          <>
            <h2>Тут поки що порожньо</h2>
            <h3>{visible.length ? 'Ви переглянули всі вакансії.' : 'Вакансій не знайдено.'}</h3>
            {visible.length > 0 && (
              <button className="cd-button" type="button" onClick={() => setIndex(0)}>Переглянути ще раз</button>
            )}
          </>
        )}
      </div>
    );
  }

  const id = String(vacancy.id);
  const isSaved = saved.includes(id);
  const next = () => {
    setIndex(index + 1);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="jobs-deck">
      <button className="jobs-round jobs-prev" type="button" aria-label="Попередня вакансія"
        disabled={index === 0} onClick={() => setIndex(index - 1)}>
        <Icon name="back" />
      </button>
      <button className="jobs-round jobs-star" type="button" aria-label="В обране" aria-pressed={isSaved}
        onClick={() => setSaved(setInList(SAVED, id, !isSaved))}>
        <Icon name="star" />
      </button>

      <VacancyDeckCard key={id} vacancy={vacancy} />

      <div className="jobs-actions">
        <button className="jobs-like" type="button" aria-label="Подобається"
          onClick={() => {
            setSaved(setInList(SAVED, id, true));
            next();
          }}>
          <Icon name="heart" size={28} />
        </button>
        <button className="jobs-dislike" type="button" aria-label="Не подобається" onClick={next}>
          <Icon name="dislike" size={28} />
        </button>
      </div>

      <button className="jobs-block" type="button"
        onClick={() => {
          setInList(HIDDEN, id, true);
          setSaved(setInList(SAVED, id, false));
          setBlocked([...blocked, id]);
          window.scrollTo({ top: 0 });
        }}>
        Заблокувати анкету
      </button>
    </div>
  );
}

const filterFields = [
  ['category', 'Категорія', categories],
  ['workMode', 'Формат роботи', workModes],
  ['employmentType', 'Тип зайнятості', employmentTypes],
  ['experienceLevel', 'Досвід', experienceLevels],
  ['currency', 'Валюта', currencyNames],
];

function Filters({ params, onApply }) {
  const [values, setValues] = useState(() => Object.fromEntries(new URLSearchParams(params)));
  const set = (name) => (event) => setValues({ ...values, [name]: event.target.value });
  const input = (name, label, type = 'text') => (
    <input className="cd-input" type={type} aria-label={label} placeholder={label}
      value={values[name] ?? ''} onChange={set(name)} />
  );

  return (
    <form
      className="jobs-filters"
      onSubmit={(event) => {
        event.preventDefault();
        onApply(Object.fromEntries(Object.entries(values).filter(([, value]) => value.trim() !== '')));
      }}
    >
      {input('query', 'Посада або компанія')}
      {input('city', 'Місто')}
      {filterFields.map(([name, label, options]) => (
        <select className="cd-input" key={name} aria-label={label} value={values[name] ?? ''} onChange={set(name)}>
          <option value="">{label}</option>
          {options.map((option, value) => <option key={option} value={value}>{option}</option>)}
        </select>
      ))}
      {input('salaryFrom', 'Мінімальна зарплата', 'number')}
      {input('skills', 'Навички через кому')}
      <select className="cd-input" aria-label="Сортування"
        value={`${values.sortBy ?? '0'}_${values.desc ?? 'true'}`}
        onChange={(event) => {
          const [sortBy, desc] = event.target.value.split('_');
          setValues({ ...values, sortBy, desc });
        }}>
        <option value="0_true">Найновіші</option>
        <option value="0_false">Найстаріші</option>
        <option value="1_true">Зарплата за спаданням</option>
        <option value="1_false">Зарплата за зростанням</option>
      </select>
      <button className="cd-button" type="submit">Знайти</button>
      <button className="cd-button cd-button-ghost" type="button" onClick={() => onApply({})}>Скинути</button>
    </form>
  );
}

export default function JobsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const params = searchParams.toString();

  return (
    <main className="candidate-dashboard cd-page">
      <SiteHeader compact onSearch={() => setFiltersOpen((open) => !open)} />
      {filtersOpen && (
        <Filters
          key={params}
          params={params}
          onApply={(values) => {
            setSearchParams(values);
            setFiltersOpen(false);
          }}
        />
      )}
      <Deck key={params} params={params} />
    </main>
  );
}
