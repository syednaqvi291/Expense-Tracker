import React from 'react';
import { useNavigate } from 'react-router-dom';

function Overview() {
  const navigate = useNavigate();

  return (
    <div className="landing-wrapper">
      {/* 🌐 PREMIUM HEADER / NAVBAR */}
      <nav className="landing-nav">
        <div className="nav-logo">💰 SmartSpend<span>.ai</span></div>
        <button className="nav-login-btn" onClick={() => navigate('/login')}>Sign In</button>
      </nav>

      {/* 🚀 HERO SECTION (BHARA-BHARA LOOK) */}
      <header className="hero-section">
        <div className="hero-badge">🔥 Next-Gen Financial Companion</div>
        <h1 className="hero-main-title">
          Stop Guessing Where Your <span className="gradient-text">Money Goes</span>
        </h1>
        <p className="hero-desc">
          Create a dynamic income pool, log daily expenses seamlessly, and let our 
          <strong> Smart Aggregation Engine</strong> generate instant rule-based tips to skyrocket your monthly savings.
        </p>
        <div className="hero-action-div">
          <button className="cta-primary-btn" onClick={() => navigate('/login')}>
            Start Tracking Free &rarr;
          </button>
          <span className="cta-subtext">⚡ No credit card required. Setup in 2 minutes.</span>
        </div>
      </header>

      {/* 📊 LIVE STATS BLOCK (MAKES PAGE LOOK BULKY & PROFESSIONAL) */}
      <section className="stats-section">
        <div className="stat-card">
          <h2>₹0-Fee</h2>
          <p>100% Free Open Source</p>
        </div>
        <div className="stat-card">
          <h2>Real-Time</h2>
          <p>MongoDB Aggregation</p>
        </div>
        <div className="stat-card">
          <h2>Automated</h2>
          <p>Budget Spike Alerts</p>
        </div>
      </section>

      {/* 🛠️ HOW IT WORKS SECTION */}
      <section className="workflow-section">
        <h2 className="section-title">How It Works in 3 Simple Steps</h2>
        <div className="workflow-grid">
          <div className="work-step">
            <div className="step-num">1</div>
            <h3>Create Your Income Pool</h3>
            <p>Log your salary, pocket money, or freelancing earnings to create a central wallet balance.</p>
          </div>
          <div className="work-step">
            <div className="step-num">2</div>
            <h3>Track Smartly on the Go</h3>
            <p>Input expenses under food, travel, rent, or utilities with zero clutter input forms.</p>
          </div>
          <div className="work-step">
            <div className="step-num">3</div>
            <h3>Get Triggered Insights</h3>
            <p>Watch the app auto-deduct funds and flash instant alerts if your food or movie budgets cross the limit.</p>
          </div>
        </div>
      </section>

      {/* 💡 THE CORE CORE FEATURES GRID */}
      <section className="features-section">
        <h2 className="section-title">Packed with High-Tech Features</h2>
        <div className="extended-features-grid">
          <div className="ex-feature-box">
            <div className="icon">🛡️</div>
            <h3>Secure Multi-User Auth</h3>
            <p>Bcrypt password hashing and JWT token storage ensures your budget data belongs only to you.</p>
          </div>
          <div className="ex-feature-box">
            <div className="icon">⚡</div>
            <h3>Instant Auto-Deduction</h3>
            <p>The moment you log an expense, the Net Balance auto-updates across the global state smoothly.</p>
          </div>
          <div className="ex-feature-box">
            <div className="icon">🧠</div>
            <h3>Rule-Based Guardrails</h3>
            <p>Smart thresholds prevent you from spending more than your total monthly earnings pool.</p>
          </div>
        </div>
      </section>

      {/* 🏁 BOTTOM CTA BANNER */}
      <section className="bottom-cta-banner">
        <h2>Ready to Master Your Personal Finances?</h2>
        <p>Join thousands of users tracking budgets with zero headaches.</p>
        <button className="cta-secondary-btn" onClick={() => navigate('/login')}>
          Get Your Dashboard Now
        </button>
      </section>

      {/* 🔏 CLEAN FOOTER */}
      <footer className="landing-footer">
        <p>© 2026 SmartSpend.ai Dashboard App. Built for peak financial performance.</p>
      </footer>
    </div>
  );
}

export default Overview;