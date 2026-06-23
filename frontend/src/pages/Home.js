import { useNavigate } from "react-router-dom";

export default function Home() {
  const nav = useNavigate();

  return (
    <div className="home-page">
      {/* HERO SECTION */}
      <section className="hero">
        <h1>🔐 Secure Password Vault</h1>
        <p className="subtitle">
          One secure place to store, manage, and protect all your passwords with
          military-grade encryption.
        </p>

        <div className="hero-buttons">
          <button onClick={() => nav("/register")}>Get Started Free</button>
          <button className="secondary" onClick={() => nav("/login")}>
            Login
          </button>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features">
        <h2>Why Choose Secure Password Vault?</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>🔐 Encrypted Vault</h3>
            <p>
              All your passwords are securely encrypted and stored safely. Only
              you can access them.
            </p>
          </div>

          <div className="feature-card">
            <h3>📊 Strength Analysis</h3>
            <p>
              Instantly check how strong your passwords are and get tips to
              improve security.
            </p>
          </div>

          <div className="feature-card">
            <h3>🚨 Breach Detection</h3>
            <p>
              Know whether your password has been exposed in data breaches and
              stay protected.
            </p>
          </div>

          <div className="feature-card">
            <h3>⚙️ Smart Password Generator</h3>
            <p>
              Generate strong, unique passwords tailored to your security needs.
            </p>
          </div>

          <div className="feature-card">
            <h3>⏳ Expiry Alerts</h3>
            <p>
              Get timely alerts when your passwords are due for renewal and stay
              one step ahead.
            </p>
          </div>

          <div className="feature-card">
            <h3>🛡️ Zero-Knowledge Security</h3>
            <p>
              Your data is private. Even we cannot see or access your stored
              passwords.
            </p>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta">
        <h2>Take Control of Your Online Security</h2>
        <p>
          Stop reusing weak passwords. Start protecting your digital identity
          today.
        </p>
        <button onClick={() => nav("/register")}>Create Your Secure Vault</button>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 Secure Password Vault. All rights reserved.</p>
      </footer>
    </div>
  );
}
