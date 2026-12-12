import SiteHeader from '../components/SiteHeader';

export default function ContactPage() {
  return (
    <div className="info-page">
      <SiteHeader />

      <main className="info-page-content">
        <p className="info-page-kicker">JellyJob</p>
        <h1>Зв’язатися з нами</h1>
        <p className="info-page-lead">
          Маєте запитання або пропозиції щодо роботи платформи? Ми будемо раді
          отримати ваш відгук.
        </p>

        <section className="info-page-section">
          <h2>Контактна інформація</h2>
          <p>
            Контактні дані команди JellyJob будуть додані після їх узгодження.
          </p>
        </section>
      </main>
    </div>
  );
}
