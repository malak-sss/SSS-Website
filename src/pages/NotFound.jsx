import '../../app.css';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

export default function NotFoundPage() {
  return (
    <div className="not-found-page">
      <Navbar isVisible />

      <main className="not-found-main">
        <section className="not-found-content" aria-labelledby="not-found-title">
          <div className="not-found-code" aria-hidden="true">
            404
          </div>

          <div className="not-found-copy">
            <span className="not-found-eyebrow">Page unavailable</span>
            <h1 id="not-found-title">Page not found.</h1>
            <p>
              The address may be incorrect, or the page may have moved. Return to the homepage to
              continue browsing Salahuddin Softtech Solutions.
            </p>
            <a className="btn-primary services-solid-btn" href="/">
              Return to Home
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
