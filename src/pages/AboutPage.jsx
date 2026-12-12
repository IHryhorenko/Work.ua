import SiteHeader from '../components/SiteHeader';

export default function AboutPage() {
  return (
    <div className="info-page">
      <SiteHeader />

      <main className="info-page-content">
        <p className="info-page-kicker">JellyJob</p>
        <h1>Про нас</h1>
        <p className="info-page-lead">
          JellyJob — платформа, яка допомагає кандидатам знаходити роботу,
          а роботодавцям — талановитих людей.
        </p>

        <section className="info-page-section">
          <h2>Наша мета</h2>
          <p>
            Ми прагнемо зробити пошук роботи та підбір працівників зрозумілим
            і зручним процесом, об’єднуючи кандидатів і роботодавців в одному місці.
          </p>
        </section>
      </main>
    </div>
  );
}
