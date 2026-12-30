import { useState } from 'react';
import Icon from './Icon';
import SectionDrawer from './SectionDrawer';
import { sanitize, toText } from './richText';

function getAge(dateOfBirth) {
  if (!dateOfBirth) return null;
  const birth = new Date(dateOfBirth);
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  if (
    now.getMonth() < birth.getMonth() ||
    (now.getMonth() === birth.getMonth() && now.getDate() < birth.getDate())
  ) {
    age -= 1;
  }
  return age >= 0 ? age : null;
}

function yearsWord(age) {
  const last = age % 10;
  const lastTwo = age % 100;
  if (lastTwo >= 11 && lastTwo <= 14) return 'років';
  if (last === 1) return 'рік';
  if (last >= 2 && last <= 4) return 'роки';
  return 'років';
}

function Row({ icon, children }) {
  return (
    <p className="cd-row">
      <Icon name={icon} />
      <span>{children}</span>
    </p>
  );
}

function Html({ value, clamp }) {
  return (
    <div
      className={`cd-text${clamp ? ' cd-clamp' : ''}`}
      dangerouslySetInnerHTML={{ __html: sanitize(value) }}
    />
  );
}

export default function ResumeDetail({
  resume, profile, initials, onChange, onProfileSave, onBack, onDelete, cvCard,
}) {
  const [drawer, setDrawer] = useState(null);
  const open = (section, index) => () => setDrawer({ section, index });
  const age = getAge(profile.dateOfBirth);
  const aboutRich = toText(resume.aboutHtml) === profile.about.trim();

  const editLink = (section) => (
    <button className="cd-link" type="button" onClick={open(section)}>
      <Icon name="pencil" size={16} /> Редагувати
    </button>
  );

  const addLink = (section, index) => (
    <button className="cd-link" type="button" onClick={open(section, index)}>
      <span className="cd-plus"><Icon name="plus" size={12} /></span> Додати
    </button>
  );

  const card = (title, filled, children) => (
    <section className={`cd-card${filled ? '' : ' cd-card-empty'}`}>
      <h2>{title}</h2>
      {children}
    </section>
  );

  const items = (section, render) =>
    resume[section].map((item, index) => (
      <div className="cd-item" key={index}>
        <div>{render(item)}</div>
        <button className="cd-icon-button" type="button" aria-label="Редагувати" onClick={open(section, index)}>
          <Icon name="pencil" />
        </button>
      </div>
    ));

  return (
    <>
      <div className="cd-detail">
        <button className="cd-back" type="button" onClick={onBack}>
          <span><Icon name="back" size={20} /></span> До списку анкет
        </button>

        <div className="cd-grid">
          {card('Особиста інформація', true, (
            <>
              <div className="cd-personal">
                <div>
                  <strong>{`${profile.firstName} ${profile.lastName}`.trim() || 'Ім’я не вказано'}</strong>
                  {age !== null && <Row icon="user">{age} {yearsWord(age)}</Row>}
                  {resume.city && <Row icon="pin">{resume.city}</Row>}
                </div>
                <div className="cd-initials">
                  {resume.photo ? <img src={resume.photo} alt="" /> : initials}
                </div>
              </div>
              {editLink('personal')}
            </>
          ))}

          {card('Контактна інформація', true, (
            <>
              <button
                className="cd-visibility"
                type="button"
                aria-pressed={resume.contactsHidden}
                onClick={() => onChange({ ...resume, contactsHidden: !resume.contactsHidden })}
              >
                <Icon name={resume.contactsHidden ? 'eyeOff' : 'eye'} size={15} />
                Контактна інформація {resume.contactsHidden ? 'прихована' : 'видима'}
              </button>
              <Row icon="phone">{[profile.phone, ...resume.extraPhones].filter(Boolean).join(', ') || 'Телефон не вказано'}</Row>
              <Row icon="mail">{resume.contactEmail || profile.email || 'Email не вказано'}</Row>
              {['telegram', 'viber', 'skype', 'link'].filter((key) => resume[key]).map((key) => (
                <p className="cd-text" key={key}>
                  {key === 'link' ? resume[key] : `${key[0].toUpperCase()}${key.slice(1)}: ${resume[key]}`}
                </p>
              ))}
              {editLink('contacts')}
            </>
          ))}

          {card('Бажана посада', true, (
            <>
              <strong>{[resume.position, ...resume.extraPositions].filter(Boolean).join(', ') || 'Не вказано'}</strong>
              {resume.employment.length > 0 && <Row icon="calendar">{resume.employment.join(', ')}</Row>}
              {resume.workFormat.length > 0 && <Row icon="pin">{resume.workFormat.join(', ')}</Row>}
              {editLink('position')}
            </>
          ))}

          {card('Бажана зарплата', true, (
            <>
              <Row icon="money">
                {resume.salary ? `${Number(resume.salary).toLocaleString('uk-UA')}${resume.currency}` : 'Не вказано'}
              </Row>
              {editLink('salary')}
            </>
          ))}

          {card('Досвід роботи', true, (
            <>
              <label className="cd-switch">
                Маю досвід роботи
                <input
                  type="checkbox"
                  role="switch"
                  checked={resume.hasExperience}
                  onChange={(event) => onChange({ ...resume, hasExperience: event.target.checked })}
                />
              </label>
              {resume.hasExperience && (
                <>
                  {items('experience', (item) => (
                    <>
                      <strong>{item.company || item.title}</strong>
                      {item.html
                        ? <Html value={item.html} clamp />
                        : item.description && <p className="cd-text cd-clamp">{item.description}</p>}
                    </>
                  ))}
                  {addLink('experience', resume.experience.length)}
                </>
              )}
            </>
          ))}

          {card('Освіта', resume.education.length, (
            <>
              {items('education', (item) => (
                <>
                  <strong>{item.institution || item.title}</strong>
                  <Row icon="cap">
                    {[item.faculty || item.description, item.level?.toLowerCase()].filter(Boolean).join(', ')}
                  </Row>
                  {item.year && <Row icon="calendar">{item.year}</Row>}
                </>
              ))}
              {addLink('education', resume.education.length)}
            </>
          ))}

          {card('Ключові навички', resume.skillsHtml, (
            <>
              {resume.skillsHtml && <Html value={resume.skillsHtml} />}
              {resume.skillsHtml ? editLink('skills') : addLink('skills')}
            </>
          ))}

          {card('Володіння мовами', resume.languages.length, (
            <>
              {items('languages', (item) => (
                <>
                  <strong>{item.title}</strong>
                  {(item.level || item.description) && <p className="cd-text">{item.level || item.description}</p>}
                </>
              ))}
              {addLink('languages', resume.languages.length)}
            </>
          ))}

          {card('Курси, тренінги, сертифікати', resume.courses.length, (
            <>
              {items('courses', (item) => (
                <>
                  <strong>{item.title}</strong>
                  {item.html && <Html value={item.html} clamp />}
                  {item.year && <Row icon="calendar">{item.year}</Row>}
                </>
              ))}
              {addLink('courses', resume.courses.length)}
            </>
          ))}

          {card('Додаткова інформація', profile.about, (
            <>
              {aboutRich && resume.aboutTitle && <strong>{resume.aboutTitle}</strong>}
              {profile.about && (aboutRich
                ? <Html value={resume.aboutHtml} />
                : <p className="cd-text">{profile.about}</p>)}
              {profile.about ? editLink('about') : addLink('about')}
            </>
          ))}

          {cvCard}
        </div>
      </div>

      <footer className="cd-publish">
        <div>
          <span>Опубліковано: {new Date(resume.publishedAt).toLocaleDateString('uk-UA')}</span>
          <button type="button" onClick={() => onChange({ ...resume, publishedAt: new Date().toISOString() })}>
            Підняти у пошуку
          </button>
          <button type="button" className="cd-publish-delete" onClick={onDelete}>Видалити анкету</button>
        </div>
      </footer>

      {drawer && (
        <SectionDrawer
          {...drawer}
          resume={resume}
          profile={profile}
          onChange={onChange}
          onProfileSave={onProfileSave}
          onClose={() => setDrawer(null)}
        />
      )}
    </>
  );
}
