import { useState } from 'react';
import RichEditor from './RichEditor';
import { BirthDate, Currency, Input, Period, Select } from './Fields';
import { joinDate, splitDate } from './dates';
import { CITIES, EDUCATION_LEVELS, SPHERES } from './options';
import { createResume } from '../../services/resumeStorage';

// Створення анкети у 2 кроки
export default function ResumeWizard({ profile, onSubmit, onCancel }) {
  const [step, setStep] = useState(1);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [hasExperience, setHasExperience] = useState(true);
  const [main, setMain] = useState(() => ({
    firstName: profile.firstName, lastName: profile.lastName === profile.firstName ? '' : profile.lastName, position: '', city: '',
    phone: profile.phone, salary: '', currency: '₴', birth: splitDate(profile.dateOfBirth),
  }));
  const [job, setJob] = useState({
    position: '', company: '', sphere: '', startMonth: '', startYear: '',
    endMonth: '', endYear: '', current: false, html: '',
  });
  const [school, setSchool] = useState({ level: '', institution: '', faculty: '', year: '' });

  const setter = (update) => (name) => (value) => update((current) => ({ ...current, [name]: value }));
  const setM = setter(setMain);
  const setJ = setter(setJob);
  const setS = setter(setSchool);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    try {
      const dateOfBirth = joinDate(main.birth);
      if (step === 1) {
        setStep(2);
        window.scrollTo({ top: 0 });
        return;
      }
      setSaving(true);
      const { firstName, lastName, phone, position, city, salary, currency } = main;
      await onSubmit(
        { firstName: firstName.trim(), lastName: lastName.trim(), phone: phone.trim(), dateOfBirth },
        {
          ...createResume(),
          position: position.trim(), city, salary, currency, hasExperience,
          experience: hasExperience ? [job] : [],
          education: hasExperience ? [] : [school],
        }
      );
    } catch (err) {
      setError(err.message || 'Не вдалося зберегти анкету.');
      setSaving(false);
    }
  }

  return (
    <div className="cd-wizard">
      <ol className={`cd-steps cd-step-${step}`} aria-label={`Крок ${step} з 2`}>
        <li>1</li>
        <li>2</li>
      </ol>

      {step === 1 && <h1>Створіть анкету у 2 прості кроки</h1>}

      <form className="cd-wizard-card" key={step} onSubmit={handleSubmit}>
        {step === 1 ? (
          <>
            <h3>Особиста інформація</h3>
            <div className="cd-two">
              <Input label="Ім’я" required maxLength={80} value={main.firstName} onChange={setM('firstName')} />
              <Input label="Прізвище" required maxLength={80} value={main.lastName} onChange={setM('lastName')} />
              <Input label="Бажана посада" required maxLength={120} value={main.position} onChange={setM('position')} />
              <Select label="Виберіть місто" required options={CITIES} value={main.city} onChange={setM('city')} />
            </div>
            <label className="cd-floating">
              <span>Телефон*</span>
              <Input label="Телефон" type="tel" required maxLength={30} placeholder="+380 (0" value={main.phone} onChange={setM('phone')} />
            </label>
            <h3>Зарплата</h3>
            <div className="cd-salary">
              <Input label="Бажана зарплата" type="number" min={0} value={main.salary} onChange={setM('salary')} />
              <Currency value={main.currency} onChange={setM('currency')} />
            </div>
            <h3>Дата народження</h3>
            <BirthDate value={main.birth} onChange={setM('birth')} />
          </>
        ) : (
          <>
            <div className="cd-between">
              <h3>{hasExperience ? 'Попереднє місце роботи' : 'Освіта'}</h3>
              <label className="cd-switch">
                {hasExperience ? 'Маю досвід роботи' : 'Не маю досвіду роботи'}
                <input type="checkbox" role="switch" checked={hasExperience}
                  onChange={(event) => setHasExperience(event.target.checked)} />
              </label>
            </div>
            {hasExperience ? (
              <div className="cd-stack cd-fade" key="job">
                <Input label="Посада" required maxLength={120} value={job.position} onChange={setJ('position')} />
                <div className="cd-two">
                  <Input label="Назва компанії" required maxLength={120} value={job.company} onChange={setJ('company')} />
                  <Select label="Сфера компанії" required options={SPHERES} value={job.sphere} onChange={setJ('sphere')} />
                </div>
                <Period value={job} set={setJ} />
                <RichEditor value={job.html} onChange={setJ('html')}
                  placeholder="Вкажіть свої обов’язки та досягнення на цій роботі" />
              </div>
            ) : (
              <div className="cd-two cd-fade" key="school">
                <Select label="Рівень освіти" required options={EDUCATION_LEVELS} value={school.level} onChange={setS('level')} />
                <Input label="Назва навчального закладу" required maxLength={200} value={school.institution} onChange={setS('institution')} />
                <Input label="Факультет/спеціальність" required maxLength={120} value={school.faculty} onChange={setS('faculty')} />
                <Input label="Рік закінчення" required type="number" min={1950} max={2100} value={school.year} onChange={setS('year')} />
              </div>
            )}
          </>
        )}

        {error && <p className="cd-error" role="alert">{error}</p>}

        <button className="cd-continue" type="submit" disabled={saving}>
          {saving ? 'Збереження…' : 'Продовжити'}
        </button>
        <button className="cd-more cd-wizard-back" type="button" onClick={step === 1 ? onCancel : () => setStep(1)}>
          Назад
        </button>
      </form>
    </div>
  );
}
