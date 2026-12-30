
import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { createVacancy, getVacancyById, updateVacancy } from '../services/vacancyService';
import { getCurrentUser } from '../services/authService';
import { loadCompanies } from '../services/companies';
import SiteHeader from '../components/SiteHeader';
import './CandidateDashboardPage.css';
import './EmployerCabinet.css';
import { useNotification } from '../components/NotificationProvider';

export default function CreateVacancyPage() {
  const navigate = useNavigate();
  const { notify } = useNotification();

  const [searchParams] = useSearchParams();
  const editId = searchParams.get('edit');
  const [companies, setCompanies] = useState([]);
  const [ready, setReady] = useState(!editId);

  const [form, setForm] = useState({
    companyName: '',
    title: '',
    description: '',
    city: '',
    salaryMin: '',
    salaryMax: '',
    currency: '0',
    employmentType: '0',
    workMode: '0',
    category: '0',
    experienceLevel: '0',
    skills: '',
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;

    getCurrentUser()
      .then((user) => active && setCompanies(loadCompanies(user.email)))
      .catch(() => {});

    if (editId) {
      getVacancyById(editId)
        .then((vacancy) => {
          if (!active) return;
          setForm((previous) => {
            const next = { ...previous };
            for (const name of Object.keys(previous)) {
              if (vacancy[name] != null) next[name] = String(vacancy[name]);
            }
            next.skills = (vacancy.skills || []).join(', ');
            return next;
          });
          setReady(true);
        })
        .catch((err) => active && notify(err.message || 'Не вдалося завантажити вакансію.', 'error'));
    }

    return () => {
      active = false;
    };
  }, [editId, notify]);

  // Оновлення значень форми
  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  // Відправлення вакансії на сервер
  async function handleSubmit(e) {
    e.preventDefault();

    const vacancyData = {
      companyName: form.companyName,
      title: form.title.trim(),
      description: form.description.trim(),
      city: form.city.trim(),

      salaryMin: form.salaryMin === '' ? null : Number(form.salaryMin),
      salaryMax: form.salaryMax === '' ? null : Number(form.salaryMax),

      currency: Number(form.currency),
      employmentType: Number(form.employmentType),
      workMode: Number(form.workMode),
      category: Number(form.category),
      experienceLevel: Number(form.experienceLevel),

      skills: form.skills
        .split(',')
        .map((skill) => skill.trim())
        .filter((skill) => skill !== ''),
    };

    if (
      vacancyData.salaryMin !== null &&
      vacancyData.salaryMax !== null &&
      vacancyData.salaryMin > vacancyData.salaryMax
    ) {
      notify(
        'Мінімальна зарплата не може бути більшою за максимальну.',
        'error'
      );
      return;
    }

    setLoading(true);

    try {
      const saved = editId
        ? await updateVacancy(editId, vacancyData)
        : await createVacancy(vacancyData);
      const id = editId || saved?.id;

      if (!id) {
        throw new Error('Сервер не повернув ID створеної вакансії.');
      }

      // перевіряємо, чи сервер справді зберіг вибрану фірму
      const stored = await getVacancyById(id).catch(() => null);
      if (stored?.companyName && stored.companyName !== form.companyName) {
        notify('Вакансію збережено, але сервер залишив назву фірми з акаунту.', 'error');
      } else {
        notify(editId ? 'Зміни успішно збережено.' : 'Вакансію успішно створено!', 'success');
      }
      navigate('/employer');
    } catch (err) {
      notify(err.message || 'Не вдалося створити вакансію.', 'error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="candidate-dashboard cd-page">
      <SiteHeader compact />

      <div className="em-content">
      <div className="em-head">
        <h1>{editId ? 'Редагування вакансії' : 'Створення вакансії'}</h1>
        <Link to="/employer">До кабінету</Link>
      </div>

      <form className="cd-wizard-card em-form" onSubmit={handleSubmit}>
        <label>
          Фірма:
          <select className="cd-input" name="companyName" value={form.companyName} onChange={handleChange} required>
            <option value="">Оберіть фірму</option>
            {form.companyName && !companies.some((item) => item.name === form.companyName) && (
              <option value={form.companyName} data-no-translate>{form.companyName}</option>
            )}
            {companies.map((item) => (
              <option key={item.id} value={item.name} data-no-translate>{item.name}</option>
            ))}
          </select>
          {!companies.length && <Link to="/employer">Спочатку додайте фірму в кабінеті</Link>}
        </label>
        <label>
          Назва посади:
          <input
            className="cd-input"
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Місто:
          <input
            className="cd-input"
            type="text"
            name="city"
            value={form.city}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Опис вакансії:
          <textarea
            className="cd-input em-textarea"
            name="description"
            value={form.description}
            onChange={handleChange}
            onInput={handleChange}
            required
            rows="6"
          />
        </label>

        <label>
          Мінімальна зарплата:
          <input
            className="cd-input"
            type="number"
            name="salaryMin"
            value={form.salaryMin}
            onChange={handleChange}
            min="0"
            step="0.01"
          />
        </label>

        <label>
          Максимальна зарплата:
          <input
            className="cd-input"
            type="number"
            name="salaryMax"
            value={form.salaryMax}
            onChange={handleChange}
            min="0"
            step="0.01"
          />
        </label>

        <label>
          Валюта:
          <select
            className="cd-input"
            name="currency"
            value={form.currency}
            onChange={handleChange}
          >
            <option value="0">PLN</option>
            <option value="1">UAH</option>
            <option value="2">USD</option>
            <option value="3">EUR</option>
          </select>
        </label>

        <label>
          Тип зайнятості:
          <select
            className="cd-input"
            name="employmentType"
            value={form.employmentType}
            onChange={handleChange}
          >
            <option value="0">Повна зайнятість</option>
            <option value="1">Часткова зайнятість</option>
            <option value="2">Контракт</option>
            <option value="3">Стажування</option>
          </select>
        </label>

        <label>
          Формат роботи:
          <select
            className="cd-input"
            name="workMode"
            value={form.workMode}
            onChange={handleChange}
          >
            <option value="0">В офісі</option>
            <option value="1">Віддалено</option>
            <option value="2">Гібридно</option>
          </select>
        </label>

        <label>
          Категорія:
          <select
            className="cd-input"
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option value="0">IT</option>
            <option value="1">Маркетинг</option>
            <option value="2">Продажі</option>
            <option value="3">Фінанси</option>
            <option value="4">Дизайн</option>
            <option value="5">Освіта</option>
            <option value="6">Медицина</option>
            <option value="7">Логістика</option>
            <option value="8">Будівництво</option>
            <option value="9">Сфера послуг</option>
            <option value="10">Інше</option>
          </select>
        </label>

        <label>
          Досвід роботи:
          <select
            className="cd-input"
            name="experienceLevel"
            value={form.experienceLevel}
            onChange={handleChange}
          >
            <option value="0">Без досвіду</option>
            <option value="1">Junior</option>
            <option value="2">Middle</option>
            <option value="3">Senior</option>
            <option value="4">Lead</option>
          </select>
        </label>

        <label>
          Навички:
          <input
            className="cd-input"
            type="text"
            name="skills"
            value={form.skills}
            onChange={handleChange}
            placeholder="Наприклад: C#, SQL, React"
          />
        </label>

        <button className="cd-continue" type="submit" disabled={loading || !ready}>
          {loading ? 'Збереження…' : editId ? 'Зберегти' : 'Створити вакансію'}
        </button>
      </form>
      </div>
    </main>
  );
}
