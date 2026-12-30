import { useState } from 'react';
import Drawer from './Drawer';
import RichEditor from './RichEditor';
import Icon from './Icon';
import { BirthDate, Checkbox, Currency, Input, Period, Select } from './Fields';
import { joinDate, splitDate } from './dates';
import { sanitize, toText } from './richText';
import {
  EDUCATION_LEVELS, EMPLOYMENT, LANGUAGE_LEVELS, SKILLS, SPHERES, WORK_FORMATS,
} from './options';

// Зменшує фото перед збереженням, щоб воно вмістилося в localStorage
async function readPhoto(file) {
  const image = await createImageBitmap(file);
  const size = Math.min(image.width, image.height);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 320;
  canvas
    .getContext('2d')
    .drawImage(image, (image.width - size) / 2, (image.height - size) / 2, size, size, 0, 0, 320, 320);
  return canvas.toDataURL('image/jpeg', 0.85);
}

function TextList({ values, onChange, label, addLabel, ...props }) {
  return (
    <>
      {values.map((item, index) => (
        <Input
          key={index}
          label={label}
          {...props}
          value={item}
          onChange={(next) => onChange(values.map((old, i) => (i === index ? next : old)))}
        />
      ))}
      <button className="cd-add" type="button" onClick={() => onChange([...values, ''])}>
        <span><Icon name="plus" size={12} /></span> {addLabel}
      </button>
    </>
  );
}

function Skills({ value, onChange }) {
  const [all, setAll] = useState(false);
  const chosen = toText(value).split('\n').map((line) => line.trim());

  return (
    <>
      <RichEditor
        value={value}
        onChange={onChange}
        placeholder="Вкажіть свої ключові навички або оберіть їх зі списку нижче"
      />
      <div className="cd-chips">
        {SKILLS.slice(0, all ? SKILLS.length : 6).map((skill) => (
          <button
            key={skill}
            type="button"
            disabled={chosen.includes(skill)}
            onClick={() => onChange(`${value}<div>${skill}</div>`)}
          >
            {skill}
          </button>
        ))}
      </div>
      {!all && (
        <button className="cd-more" type="button" onClick={() => setAll(true)}>Показати ще</button>
      )}
    </>
  );
}

const emptyItem = {
  experience: {
    position: '', company: '', sphere: '', startMonth: '', startYear: '',
    endMonth: '', endYear: '', current: false, html: '',
  },
  education: { level: '', institution: '', faculty: '', year: '' },
  languages: { title: '', level: '' },
  courses: { title: '', year: '', html: '' },
};

const titles = {
  personal: 'Особиста інформація',
  contacts: 'Контактна інформація',
  position: 'Бажана посада',
  salary: 'Бажана зарплата',
  experience: 'Досвід роботи',
  education: 'Освіта',
  skills: 'Ключові навички',
  languages: 'Володіння мовами',
  courses: 'Курси, тренінги, сертифікати',
  about: 'Додаткова інформація',
};

export default function SectionDrawer({ section, index, resume, profile, onChange, onProfileSave, onClose }) {
  const isList = section in emptyItem;
  const isNew = isList && index === resume[section].length;
  const update = (changes) => onChange({ ...resume, ...changes });

  let initial;
  if (isList) initial = { ...emptyItem[section], ...resume[section][index] };
  else if (section === 'personal') {
    initial = {
      firstName: profile.firstName, lastName: profile.lastName, middleName: resume.middleName,
      gender: resume.gender, birth: splitDate(profile.dateOfBirth), city: resume.city, photo: resume.photo,
    };
  } else if (section === 'contacts') {
    initial = {
      phone: profile.phone, extraPhones: resume.extraPhones,
      contactEmail: resume.contactEmail || profile.email || '',
      telegram: resume.telegram, viber: resume.viber, skype: resume.skype, link: resume.link,
    };
  } else if (section === 'about') {
    const same = toText(resume.aboutHtml) === (profile.about || '').trim();
    initial = {
      aboutTitle: resume.aboutTitle,
      aboutHtml: same ? resume.aboutHtml : sanitize(profile.about.replace(/</g, '&lt;').replace(/\n/g, '<br>')),
    };
  } else initial = resume;

  async function save(value) {
    if (isList) {
      const next = [...resume[section]];
      next[index] = value;
      update({ [section]: next });
    } else if (section === 'personal') {
      const { firstName, lastName, birth, ...rest } = value;
      await onProfileSave({
        firstName: firstName.trim(), lastName: lastName.trim(), dateOfBirth: joinDate(birth),
      });
      update(rest);
    } else if (section === 'contacts') {
      const { phone, extraPhones, ...rest } = value;
      await onProfileSave({ phone: phone.trim() });
      update({ ...rest, extraPhones: extraPhones.filter((item) => item.trim()) });
    } else if (section === 'about') {
      await onProfileSave({ about: toText(value.aboutHtml) });
      update(value);
    } else if (section === 'position') {
      update({
        position: value.position.trim(),
        extraPositions: value.extraPositions.filter((item) => item.trim()),
        employment: value.employment,
        workFormat: value.workFormat,
      });
    } else if (section === 'salary') {
      update({ salary: value.salary, currency: value.currency });
    } else {
      update({ skillsHtml: value.skillsHtml });
    }
  }

  function renderFields(v, set) {
    const toggle = (name, option) => (checked) =>
      set(name)(checked ? [...v[name], option] : v[name].filter((item) => item !== option));

    switch (section) {
      case 'personal':
        return (
          <div className="cd-personal-form">
            <div className="cd-stack">
              <Input label="Ім’я" required maxLength={80} value={v.firstName} onChange={set('firstName')} />
              <Input label="По батькові" maxLength={80} value={v.middleName} onChange={set('middleName')} />
              <Input label="Прізвище" required maxLength={80} value={v.lastName} onChange={set('lastName')} />
              <div className="cd-inline">
                {['Чоловік', 'Жінка'].map((gender) => (
                  <Checkbox key={gender} type="radio" name="gender" label={gender}
                    checked={v.gender === gender} onChange={() => set('gender')(gender)} />
                ))}
              </div>
              <h3>Дата народження</h3>
              <BirthDate value={v.birth} onChange={set('birth')} />
              <h3>Місто, в якому шукаєте роботу</h3>
              <Input label="Місто" maxLength={80} value={v.city} onChange={set('city')} />
            </div>
            <label className="cd-photo-upload">
              {v.photo ? <img src={v.photo} alt="Ваше фото" /> : <><Icon name="camera" size={24} />Додати фото</>}
              <input
                className="visually-hidden"
                type="file"
                accept="image/*"
                onChange={async (event) => {
                  const file = event.target.files?.[0];
                  if (file) set('photo')(await readPhoto(file).catch(() => v.photo));
                }}
              />
            </label>
          </div>
        );

      case 'contacts':
        return (
          <>
            <div className="cd-two">
              <Input label="Телефон" type="tel" required maxLength={30} value={v.phone} onChange={set('phone')} />
              <Input label="Email" type="email" required value={v.contactEmail} onChange={set('contactEmail')} />
            </div>
            <TextList label="Телефон" addLabel="Додати" type="tel" maxLength={30}
              values={v.extraPhones} onChange={set('extraPhones')} />
            <h3>Месенджери</h3>
            <div className="cd-two">
              <Input label="Telegram" value={v.telegram} onChange={set('telegram')} />
              <Input label="Viber" value={v.viber} onChange={set('viber')} />
              <Input label="Skype" value={v.skype} onChange={set('skype')} />
            </div>
            <h3>Посилання та портфоліо</h3>
            <Input label="Посилання" type="url" value={v.link} onChange={set('link')} />
          </>
        );

      case 'position':
        return (
          <>
            <Input label="Ким хочете працювати" required maxLength={120} value={v.position} onChange={set('position')} />
            <TextList label="Ще одна посада" addLabel="Додати посаду" maxLength={120}
              values={v.extraPositions} onChange={set('extraPositions')} />
            <div className="cd-two">
              <div className="cd-stack">
                <h3>Тип зайнятості</h3>
                {EMPLOYMENT.map((item) => (
                  <Checkbox key={item} label={item} checked={v.employment.includes(item)}
                    onChange={toggle('employment', item)} />
                ))}
              </div>
              <div className="cd-stack">
                <h3>Характер роботи</h3>
                {WORK_FORMATS.map((item) => (
                  <Checkbox key={item} label={item} checked={v.workFormat.includes(item)}
                    onChange={toggle('workFormat', item)} />
                ))}
              </div>
            </div>
          </>
        );

      case 'salary':
        return (
          <div className="cd-salary">
            <Input label="Бажана зарплата" type="number" min={0} value={v.salary} onChange={set('salary')} />
            <Currency value={v.currency} onChange={set('currency')} />
          </div>
        );

      case 'experience':
        return (
          <>
            <h3>Попереднє місце роботи</h3>
            <Input label="Посада" required maxLength={120} value={v.position} onChange={set('position')} />
            <div className="cd-two">
              <Input label="Назва компанії" required maxLength={120} value={v.company} onChange={set('company')} />
              <Select label="Сфера компанії" required options={SPHERES} value={v.sphere} onChange={set('sphere')} />
            </div>
            <Period value={v} set={set} />
            <RichEditor value={v.html} onChange={set('html')}
              placeholder="Вкажіть свої обов’язки та досягнення на цій роботі" />
          </>
        );

      case 'education':
        return (
          <div className="cd-two">
            <Select label="Рівень освіти" required options={EDUCATION_LEVELS} value={v.level} onChange={set('level')} />
            <Input label="Назва навчального закладу" required maxLength={200} value={v.institution} onChange={set('institution')} />
            <Input label="Факультет/спеціальність" required maxLength={120} value={v.faculty} onChange={set('faculty')} />
            <Input label="Рік закінчення" required type="number" min={1950} max={2100} value={v.year} onChange={set('year')} />
          </div>
        );

      case 'skills':
        return <Skills value={v.skillsHtml} onChange={set('skillsHtml')} />;

      case 'languages':
        return (
          <div className="cd-two">
            <Input label="Мова" required maxLength={60} value={v.title} onChange={set('title')} />
            <Select label="Рівень" options={LANGUAGE_LEVELS} value={v.level} onChange={set('level')} />
          </div>
        );

      case 'courses':
        return (
          <>
            <Input label="Назва курсу чи сертифікату" required maxLength={160} value={v.title} onChange={set('title')} />
            <Input label="Рік" type="number" min={1950} max={2100} value={v.year} onChange={set('year')} />
            <RichEditor value={v.html} onChange={set('html')} placeholder="Коротко опишіть, чого ви навчилися" />
          </>
        );

      default:
        return (
          <>
            <Input label="Назва розділу" maxLength={120} value={v.aboutTitle} onChange={set('aboutTitle')} />
            <RichEditor value={v.aboutHtml} onChange={set('aboutHtml')} placeholder="Розкажіть про себе" />
          </>
        );
    }
  }

  return (
    <Drawer
      title={titles[section]}
      initial={initial}
      onSave={save}
      onClose={onClose}
      onDelete={isList && !isNew
        ? () => update({ [section]: resume[section].filter((_, i) => i !== index) })
        : undefined}
    >
      {renderFields}
    </Drawer>
  );
}
