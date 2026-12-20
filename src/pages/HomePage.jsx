import { Link, useNavigate } from 'react-router-dom';

import SiteHeader from '../components/SiteHeader';

import './HomePage.css';


const companies = [
  { name: 'Нова Пошта', variant: 'red' },
  { name: 'SoftServe', variant: 'plain' },
  { name: 'Rozetka', variant: 'green' },
  { name: 'Ajax', variant: 'dark' },
  { name: 'Uklon', variant: 'plain' },
  { name: 'Сільпо', variant: 'orange' },
];

const TEAM_PHOTO = null;

export default function HomePage() {
  const navigate = useNavigate();

  const goToJobs = () => navigate('/jobs');

  const scrollToCompanies = () => {
    document
      .getElementById('home-companies')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="home-page">
      <SiteHeader />

      <div className="home-wrap">

        {/* Hero */}
        <section className="home-hero">
          <div className="home-hero-content">
            <h1>
              Знайди роботу,
              <br />
              яка тобі підходить
            </h1>

            <p className="home-hero-sub">
              Знайди свою наступну роботу мрії у сфері
              <span className="home-chip">маркетинг</span>
            </p>

            <div className="home-hero-actions">
              <button
                type="button"
                className="home-btn home-btn-dark"
                onClick={goToJobs}
              >
                Знайти роботу
              </button>

              <button
                type="button"
                className="home-btn home-btn-outline"
                onClick={scrollToCompanies}
              >
                Переглянути компанії
              </button>
            </div>
          </div>
        </section>

        {/* Пошук */}
        <section className="home-section home-match">
          <h2>
            Нарешті пошук роботи, який
            <br />
            працює для тебе
          </h2>

          <button
            type="button"
            className="home-btn home-btn-lime home-btn-small"
            onClick={goToJobs}
          >
            Знайти роботу
          </button>

          <div className="home-match-art">
            <div className="home-window" aria-hidden="true">
              <img
                src="/jellyjob-mark.svg"
                alt=""
                className="home-mascot home-mascot-top"
              />

              <div className="home-window-bar home-window-bar-back" />
              <div className="home-window-bar home-window-bar-mid" />

              <div className="home-window-card">
                <span className="home-badge">A</span>
                <div className="home-window-lines">
                  <i /><i /><i />
                </div>
              </div>

              <div className="home-window-actions">
                <span className="home-round home-round-like">♥</span>
                <span className="home-round home-round-dot" />
                <span className="home-round home-round-dislike">✕</span>
              </div>
            </div>

            <article className="home-note">
              <h3>
                Шукаєш роботу, яка тобі підходить?
              </h3>
              <strong>Знайди свій метч!</strong>
              <p>
                Розкажи нам про себе та свої побажання, а про все інше
                подбаємо ми. Отримуй рекомендації вакансій, які справді
                тобі підходять, — без нескінченного гортання стрічки.
              </p>
            </article>
          </div>
        </section>

        {/* Профіль для роботодавців */}
        <section className="home-profile">
          <div className="home-profile-art" aria-hidden="true">
            <div className="home-chip-card home-chip-card-top">
              <span className="home-chip-logo">H</span>
              <div>
                <strong>Менеджер із продажів</strong>
                <small>Hyatt Конкорд Бейні</small>
              </div>
            </div>

            <div className="home-chip-card home-chip-card-bottom">
              <span className="home-chip-logo home-chip-logo-blue">N</span>
              <div>
                <strong>NovaTech</strong>
                <small>Product Designer</small>
              </div>
            </div>

            <div className="home-profile-card">
              <span className="home-profile-avatar">ОБ</span>
              <strong>Олександр Беннет</strong>
              <small>Маркетолог · 3 роки досвіду</small>

              <div className="home-profile-skills">
                <i>SEO</i>
                <i>Analytics</i>
                <i>Content</i>
              </div>
            </div>

            <div className="home-bubble">Тебе помітять роботодавці</div>

            <img
              src="/jellyjob-mark.svg"
              alt=""
              className="home-mascot home-mascot-profile"
            />

            <span className="home-profile-label">Ваш профіль</span>
          </div>

          <article className="home-profile-note">
            <h3>
              А що, якби роботодавці самі знаходили тебе?
            </h3>
            <strong>Тепер це можливо!</strong>
            <p>
              Заповни свій профіль, щоб роботодавці могли знаходити тебе
              за навичками, досвідом і побажаннями. А ти тим часом
              відкривай цікаві вакансії та знаходь роботу, яка тобі
              підходить.
            </p>
          </article>
        </section>

        {/* Компанії */}
        <section className="home-companies" id="home-companies">
          <h2>
            Обери компанію, яка
            <br />
            створена саме для тебе
          </h2>

          <p>
            Пізнайся з компаніями, дізнайся їхню історію, познайомся з
            командами та відчуй корпоративну культуру. Адже коли знайдеш
            своє місце — ти одразу це зрозумієш.
          </p>

          <div className="home-logos">
            {companies.map((company) => (
              <div
                key={company.name}
                className={`home-logo home-logo-${company.variant}`}
              >
                {company.logo ? (
                  <img src={company.logo} alt={company.name} />
                ) : (
                  <span>{company.name}</span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Статистика та історії */}
        <section className="home-section home-stats">
          <h2>100 000 людей знайшли своє місце.</h2>

          <p className="home-stats-lead">
            <strong>Тепер твоя черга.</strong> Розпочни пошук роботи та
            знайди компанію, у якій почуватимешся на своєму місці.
          </p>

          <div className="home-stats-art">
            <div
              className={`home-photo${TEAM_PHOTO ? '' : ' home-photo-empty'}`}
            >
              {TEAM_PHOTO ? (
                <img src={TEAM_PHOTO} alt="Команда JellyJob" />
              ) : (
                <img
                  src="/jellyjob-mark.svg"
                  alt=""
                  className="home-photo-mark"
                />
              )}
            </div>

            <article className="home-story">
              <span className="home-story-tag">
                <i>JJ</i> Історія Марії
              </span>
              <p>
                «Я шукала не просто роботу, а місце, де зможу
                розвиватися, бути собою та відчувати, що моя думка
                справді важлива».
              </p>
              <button type="button" className="home-btn home-btn-dark home-btn-small">
                Читати більше
              </button>
            </article>

            <article className="home-fact home-fact-blue">
              <h3>Щохвилини</h3>
              <p>На нашому сайті з’являється нова вакансія.</p>
            </article>

            <article className="home-fact home-fact-violet">
              <h3>82%</h3>
              <p>
                користувачів знаходять відповідні вакансії вже
                протягом першого тижня пошуку.
              </p>
            </article>

            <article className="home-fact home-fact-green">
              <h3>Можливості</h3>
              <p>
                Керуй своєю кар’єрою, знаходь вакансії та обирай своє
                майбутнє.
              </p>
            </article>
          </div>
        </section>

        {/* Твій старт */}
        <section className="home-cta">
          <h2>Твій старт</h2>

          <p>
            Не бійся змінювати напрямок і пробувати нове. Знайди
            вакансію, яка стане початком чогось більшого.
          </p>

          <button
            type="button"
            className="home-btn home-btn-dark home-btn-small"
            onClick={goToJobs}
          >
            Знайти роботу
          </button>
        </section>

        {/* Футер */}
        <footer className="home-footer">
          <div className="home-footer-top">
            <Link to="/home" className="home-footer-brand">
              <img src="/jellyjob-mark.svg" alt="" />
              <span>JellyJob</span>
            </Link>

            <nav className="about-footer-columns" aria-label="Футер">
              <div>
                <h4>Кандидатам</h4>
                <button type="button">Пошук вакансій</button>
                <button type="button">Компанії</button>
                <button type="button">Кар’єрні поради</button>
              </div>

              <div>
                <h4>Кандидатам</h4>
                <button type="button">Допомога</button>
                <button type="button">Поширені запитання</button>
                <button type="button">Підтримка</button>
                <button type="button">Зворотний зв’язок</button>
              </div>

              <div>
                <h4>Про нас</h4>
                <button type="button">Наша історія</button>
                <Link to="/contact">Контакти</Link>
                <button type="button">Блог</button>

                <div className="about-footer-socials">
                  {/* Додати посилання на соцмережі, коли їх узгодять */}
                  <button type="button" aria-label="Facebook">
                    <SocialIcon name="facebook" />
                  </button>
                  <button type="button" aria-label="Instagram">
                    <SocialIcon name="instagram" />
                  </button>
                  <button type="button" aria-label="LinkedIn">
                    <SocialIcon name="linkedin" />
                  </button>
                  <button type="button" aria-label="TikTok">
                    <SocialIcon name="tiktok" />
                  </button>
                </div>
              </div>
            </nav>
          </div>

          <div className="about-footer-bottom">
            <div className="about-footer-legal">
              <button type="button">Політика конфіденційності</button>
              <button type="button">Умови використання</button>
              <button type="button">Cookies</button>
            </div>

            <span>© 2026 JellyJob. Усі права захищені.</span>
          </div>
        </footer>

      </div>
    </div>
  );
}
