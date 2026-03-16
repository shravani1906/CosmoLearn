//home.jsx
import Hero from "../components/Hero";
import About from "../components/About";
import Newsletter from "../components/Newsletter";

function Home() {
  return (
    <div>
      <Hero />
      {/* PLANET PREVIEW SECTION */}

      <section className="planet-preview">
        <h2>Discover Our Solar System</h2>

        <div className="planet-preview-grid">
          <video src="/earth.mp4" autoPlay muted loop />

          <video src="/mars.mp4" autoPlay muted loop />

          <video src="/jupiter.mp4" autoPlay muted loop />

          <img src="/saturn.gif" />
        </div>
      </section>

      <About />

      <Newsletter />
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <h2>COSMO LEARN</h2>
            <p>
              Learn about planets, galaxies and the mysteries of the universe
              through interactive exploration.
            </p>
          </div>

          <div className="footer-links">
            <h4>Platform</h4>
            <a href="#">Planets</a>
            <a href="#">Exploration</a>
            <a href="#">Solar System</a>
          </div>

          <div className="footer-links">
            <h4>Legal</h4>
            <a href="#">Terms</a>
            <a href="#">Privacy</a>
            <a href="#">Policy</a>
          </div>

          <div className="footer-social">
            <h4>Follow Us</h4>

            <div className="social-icons">
              <a>🌍</a>
              <a>🚀</a>
              <a>🛰</a>
              <a>🌌</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Cosmo Learn • All rights reserved</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
