import { Link, useNavigate } from 'react-router-dom';

import SiteHeader from '../components/SiteHeader';

import './AboutPage.css';

// Заглушки
const MISSION_PHOTO_TOP = null;
const MISSION_PHOTO_BOTTOM = null;
const STORY_PHOTO = null;

const stats = [
  { value: '10K+', label: 'Кандидатів на старті' },
  { value: '500+', label: 'Компаній на платформі' },
  { value: '1500+', label: 'Опублікованих вакансій' },
  { value: '5+', label: 'Відгуків щохвилини' },
  { value: '100+', label: 'Нових вакансій щомісяця' },
  { value: '24/7', label: 'Можливість шукати роботу' },
];

function Photo({ src, className, alt = '' }) {
  return (
    <div className={`about-photo ${className} ${src ? '' : 'about-photo-empty'}`}>
      {src ? (
        <img src={src} alt={alt} />
      ) : (
        <img src="/jellyjob-mark.svg" alt="" className="about-photo-mark" />
      )}
    </div>
  );
}

export default function AboutPage() {
  const navigate = useNavigate();

  return (
    <div className="about-page">
      <SiteHeader />

      <div className="about-wrap">
        {/* Місія */}
        <section className="about-mission">
          <div className="about-mission-text">
            <h1>Твій шлях — наша місія.</h1>

            <p>
              Пошук роботи — це не лише резюме, вакансії та співбесіди.
              Це пошук місця, де тебе почують, оцінять і дадуть можливість
              розвиватися.
            </p>
            <p>
              Ми віримо, що з кожним професійним досягненням стоять люди,
              їхні ідеї, цінності та прагнення. Саме тому прагнемо зробити
              працевлаштування більш відкритим і людяним.
            </p>
            <p>
              Ми допомагаємо компаніям знаходити таланти, а людям —
              команди, у яких вони зможуть бути собою, зростати та
              створювати щось більше.
            </p>
            <p>
              <strong>Твоя наступна можливість починається зі знайомства.</strong>
            </p>
          </div>

          <div className="about-mission-art" aria-hidden="true">
            <Photo src={MISSION_PHOTO_TOP} className="about-photo-top" />
            <Photo src={MISSION_PHOTO_BOTTOM} className="about-photo-bottom" />

            <span className="about-sticker about-sticker-a">Знайди</span>
            <span className="about-sticker about-sticker-b">своїх</span>
            <span className="about-sticker about-sticker-c">людей</span>

            <img
              src="/jellyjob-mark.svg"
              alt=""
              className="about-mascot about-mascot-top"
            />
            <img
              src="/jellyjob-mark.svg"
              alt=""
              className="about-mascot about-mascot-bottom"
            />
          </div>
        </section>

        {/* Історія */}
        <section className="about-story" id="our-story">
          <div className="about-story-art">
            <div className="about-story-title" aria-hidden="true">
              <span>Наша історія</span>
              <span>Наша історія</span>
              <span>Наша історія</span>
              <span>Наша історія</span>
            </div>

            <Photo
              src={STORY_PHOTO}
              className="about-story-photo"
              alt="Анна та Єва, засновниці JellyJob"
            />

            <div className="about-story-badge">
              <span>by</span>
              <span>Anna</span>
              <span>and</span>
              <span>Eva</span>
            </div>
          </div>

          <div className="about-story-text">
            <h2>Усе почалося з пошуку роботи.</h2>
            <strong>А закінчилося створенням чогось більшого.</strong>

            <p>
              Ми просто хотіли знайти свою першу роботу. Але, як виявилося,
              це було не так просто. Вакансії без досвіду — рідкість,
              відповіді від роботодавців — ще більша рідкість, а серед
              пропозицій іноді ховається те, чого краще взагалі не
              знаходити. Знайомо?
            </p>
            <p>
              У якийсь момент ми зрозуміли: проблема не в нас. Просто
              пошуку роботи давно бракує чогось важливого — чесності,
              простоти та людяності. Нам захотілося створити місце, де
              знайти роботу було б не випробуванням, а початком чогось
              хорошого.
            </p>
            <p>
              Так народився <span className="about-accent">JellyJob</span> —
              дружній простір для пошуку роботи, де можливості знаходяться
              ближче, а перший професійний крок стає трохи простішим.
            </p>
            <p>Спочатку була лише ідея, якою ми поділилися…</p>

            <button type="button" className="about-link">
              Читати більше
            </button>
          </div>
        </section>
      </div>

      {/* Темна смуга з картками */}
      <section className="about-audience">
        <div className="about-audience-inner">
          <article className="about-card">
            <h3>Шукаєте працівників?</h3>
            <strong>
              Допомагаємо швидше знаходити людей, які підходять саме ваші
              компанії.
            </strong>
            <p>
              Ми допомагаємо розкрити сильні сторони вашого бренду
              роботодавця, залучити зацікавлених кандидатів і знайти
              фахівців, які поділяють ваші цінності. Завдяки сучасним
              інструментам підбору та якісній презентації компанії пошук
              потрібних людей стає простішим та ефективнішим.
            </p>
            <button
              type="button"
              className="about-btn"
              onClick={() => navigate('/create-vacancy')}
            >
              Шукати кандидатів
            </button>
          </article>

          <article className="about-card">
            <h3>Шукаєш нову роботу?</h3>
            <strong>Твоя майбутня робота ближче, ніж здається.</strong>
            <p>
              Ми знаємо, що пошук роботи може бути непростим. Саме тому
              допомагаємо знаходити компанії, які відповідають твоїм
              цінностям, інтересам і професійним амбіціям. Не просто
              вакансії за досвідом у резюме, а можливості, які справді
              надихають.
            </p>
            <button
              type="button"
              className="about-btn"
              onClick={() => navigate('/jobs')}
            >
              Переглянути вакансії
            </button>
          </article>
        </div>
      </section>

      {/* Статистика */}
      <section className="about-stats">
        <h2>Твій шлях — наша місія.</h2>

        <div className="about-stats-grid">
          {stats.map((item) => (
            <div key={item.label} className="about-stat">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Футер */}
      <div className="about-wrap about-wrap-footer">
        <footer className="about-footer" id="about-footer">
          <div className="about-footer-top">
            <Link to="/home" className="about-footer-brand">
              <img src="/jellyjob-mark.svg" alt="" />
              <span>JellyJob</span>
            </Link>

            <nav className="about-footer-columns" aria-label="Футер">
              <div>
                <h4>Кандидатам</h4>
                <Link to="/jobs">Знайти роботу</Link>
                <Link to="/my-applications">Мої відгуки</Link>
                <Link to="/dashboard-candidate">Мій профіль</Link>
              </div>

              <div>
                <h4>Роботодавцям</h4>
                <Link to="/create-vacancy">Створити вакансію</Link>
                <Link to="/employer">Кабінет роботодавця</Link>
                <Link to="/employer/reviews">Відгуки на вакансії</Link>
              </div>

              <div>
                <h4>Про нас</h4>
                <a href="#our-story">Наша історія</a>
                <span className="about-footer-socials" aria-label="Соцмережі">
                  {/* Посилання на соцмережі додати, коли їх узгодять */}
                  <i /><i /><i /><i />
                </span>
              </div>
            </nav>
          </div>

          <div className="about-footer-bottom">
            <div className="about-footer-legal">
              <a href="/privacy">Політика конфіденційності</a>
              <a href="/terms">Умови користування</a>
              <a href="/cookies">Cookies</a>
            </div>

            <span>© 2026 JellyJob. Всі права захищені.</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
