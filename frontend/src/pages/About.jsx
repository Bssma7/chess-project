import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="about-page">
      {/* Hero Section with Gradient */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="badge">About Our Platform</div>
            <h1 className="hero-title">
              Empowering Chess Players
              <span className="gradient-text"> Worldwide</span>
            </h1>
            <p className="hero-description">
              A modern, intuitive chess platform designed to connect players, 
              enhance skills, and make the game accessible to everyone.
            </p>
          </div>
        </div>
        <div className="hero-decoration">
          <div className="decoration-circle circle-1"></div>
          <div className="decoration-circle circle-2"></div>
          <div className="decoration-circle circle-3"></div>
        </div>
      </section>

      {/* Mission & Vision Cards */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-card">
              <div className="mission-icon-wrapper">
                <span className="mission-icon">🎯</span>
              </div>
              <h2 className="mission-title">Our Mission</h2>
              <p className="mission-text">
                To create an accessible, engaging, and competitive chess platform 
                that connects players of all skill levels. We believe chess develops 
                strategic thinking, problem-solving skills, and mental agility.
              </p>
            </div>

            <div className="mission-card">
              <div className="mission-icon-wrapper">
                <span className="mission-icon">👁️</span>
              </div>
              <h2 className="mission-title">Our Vision</h2>
              <p className="mission-text">
                A global community where chess enthusiasts connect, compete, and grow 
                together. Making chess accessible and enjoyable for everyone, from 
                beginners to seasoned players.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">What We Offer</h2>
            <p className="section-subtitle">
              Everything you need for the perfect chess experience
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3 className="feature-title">Real-Time Gaming</h3>
              <p className="feature-description">
                Experience smooth, lag-free chess games with real-time WebSocket 
                technology. Every move synchronized instantly.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🌐</div>
              <h3 className="feature-title">Global Community</h3>
              <p className="feature-description">
                Connect with chess players worldwide. Create rooms, share codes, 
                and challenge friends or opponents.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3 className="feature-title">Track Progress</h3>
              <p className="feature-description">
                Monitor improvement with detailed statistics, game history, and 
                performance analytics.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h3 className="feature-title">Interactive Chat</h3>
              <p className="feature-description">
                Communicate during games through built-in chat. Share strategies 
                and make new friends.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3 className="feature-title">Competitive Play</h3>
              <p className="feature-description">
                Participate in ranked matches, climb leaderboards, and prove 
                your skills.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3 className="feature-title">Responsive Design</h3>
              <p className="feature-description">
                Play anywhere, anytime. Works seamlessly on desktop, tablet, 
                and mobile devices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="tech-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Built With Modern Technology</h2>
            <p className="section-subtitle">
              Cutting-edge tools for optimal performance
            </p>
          </div>

          <div className="tech-grid">
            <div className="tech-card">
              <div className="tech-icon">⚛️</div>
              <h3 className="tech-name">React</h3>
              <p className="tech-desc">Modern UI framework</p>
            </div>

            <div className="tech-card">
              <div className="tech-icon">🟢</div>
              <h3 className="tech-name">Node.js</h3>
              <p className="tech-desc">Powerful backend</p>
            </div>

            <div className="tech-card">
              <div className="tech-icon">🔌</div>
              <h3 className="tech-name">Socket.io</h3>
              <p className="tech-desc">Real-time communication</p>
            </div>

            <div className="tech-card">
              <div className="tech-icon">🍃</div>
              <h3 className="tech-name">MongoDB</h3>
              <p className="tech-desc">Flexible database</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <h2 className="cta-title">Ready to Start Playing?</h2>
            <p className="cta-description">
              Join thousands of chess players and start your journey today
            </p>
            <div className="cta-buttons">
              <Link to="/register" className="btn btn-primary btn-large">
                Create Account
              </Link>
              <Link to="/features" className="btn btn-secondary btn-large">
                Explore Features
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .about-page {
          min-height: 100vh;
        }

        /* Hero Section */
        .hero-section {
          position: relative;
          padding: var(--space-12) 0;
          overflow: hidden;
          background: linear-gradient(
            135deg,
            var(--color-bg-elevated) 0%,
            rgba(var(--color-sage-rgb), 0.08) 100%
          );
        }

        .hero-content {
          position: relative;
          z-index: 2;
          text-align: center;
          max-width: 800px;
          margin: 0 auto;
        }

        .badge {
          display: inline-block;
          padding: var(--space-2) var(--space-4);
          background: rgba(var(--color-sage-rgb), 0.15);
          color: var(--color-forest);
          border-radius: var(--radius-full);
          font-size: var(--text-sm);
          font-weight: var(--font-semibold);
          margin-bottom: var(--space-4);
          border: 1px solid rgba(var(--color-sage-rgb), 0.3);
        }

        .hero-title {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: var(--font-bold);
          line-height: 1.1;
          margin-bottom: var(--space-6);
          letter-spacing: -0.03em;
        }

        .gradient-text {
          background: linear-gradient(135deg, var(--color-forest), var(--color-sage));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-description {
          font-size: var(--text-xl);
          color: var(--color-text-muted);
          line-height: 1.7;
          max-width: 600px;
          margin: 0 auto;
        }

        .hero-decoration {
          position: absolute;
          inset: 0;
          z-index: 1;
          overflow: hidden;
          pointer-events: none;
        }

        .decoration-circle {
          position: absolute;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(var(--color-sage-rgb), 0.2), transparent 70%);
        }

        .circle-1 {
          width: 400px;
          height: 400px;
          top: -200px;
          right: -100px;
        }

        .circle-2 {
          width: 300px;
          height: 300px;
          bottom: -150px;
          left: -100px;
        }

        .circle-3 {
          width: 200px;
          height: 200px;
          top: 50%;
          left: 10%;
          opacity: 0.5;
        }

        /* Mission Section */
        .mission-section {
          padding: var(--space-12) 0;
        }

        .mission-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: var(--space-8);
        }

        .mission-card {
          background: var(--color-bg-elevated);
          padding: var(--space-10);
          border-radius: var(--radius-xl);
          border: 1px solid var(--color-border);
          box-shadow: var(--shadow);
          transition: all var(--transition);
          position: relative;
          overflow: hidden;
        }

        .mission-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 5px;
          background: linear-gradient(90deg, var(--color-forest), var(--color-sage));
          transform: scaleX(0);
          transition: transform var(--transition);
        }

        .mission-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-lg);
          border-color: var(--color-sage);
        }

        .mission-card:hover::before {
          transform: scaleX(1);
        }

        .mission-icon-wrapper {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, rgba(var(--color-sage-rgb), 0.2), rgba(var(--color-forest-rgb), 0.2));
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: var(--space-6);
          border: 2px solid rgba(var(--color-sage-rgb), 0.3);
        }

        .mission-icon {
          font-size: 2.5rem;
        }

        .mission-title {
          font-size: var(--text-2xl);
          font-weight: var(--font-bold);
          margin-bottom: var(--space-4);
          color: var(--color-forest);
        }

        .mission-text {
          font-size: var(--text-base);
          line-height: 1.7;
          color: var(--color-text-muted);
        }

        /* Features Section */
        .features-section {
          padding: var(--space-12) 0;
          background: var(--color-bg);
        }

        .section-header {
          text-align: center;
          margin-bottom: var(--space-12);
        }

        .section-title {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: var(--font-bold);
          margin-bottom: var(--space-3);
          color: var(--color-slate);
        }

        .section-subtitle {
          font-size: var(--text-lg);
          color: var(--color-text-muted);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: var(--space-6);
        }

        .feature-card {
          background: var(--color-bg-elevated);
          padding: var(--space-8);
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-border);
          transition: all var(--transition);
          cursor: default;
        }

        .feature-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-md);
          border-color: var(--color-sage);
        }

        .feature-icon {
          font-size: 3rem;
          margin-bottom: var(--space-4);
          display: inline-block;
          filter: grayscale(0.2);
        }

        .feature-title {
          font-size: var(--text-lg);
          font-weight: var(--font-semibold);
          margin-bottom: var(--space-3);
          color: var(--color-slate);
        }

        .feature-description {
          font-size: var(--text-sm);
          line-height: 1.6;
          color: var(--color-text-muted);
        }

        /* Technology Section */
        .tech-section {
          padding: var(--space-12) 0;
          background: var(--color-bg-elevated);
        }

        .tech-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: var(--space-6);
        }

        .tech-card {
          text-align: center;
          padding: var(--space-8);
          background: var(--color-bg);
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-border);
          transition: all var(--transition);
        }

        .tech-card:hover {
          transform: scale(1.05);
          box-shadow: var(--shadow-md);
          border-color: var(--color-sage);
        }

        .tech-icon {
          font-size: 3.5rem;
          margin-bottom: var(--space-3);
          display: inline-block;
        }

        .tech-name {
          font-size: var(--text-xl);
          font-weight: var(--font-bold);
          margin-bottom: var(--space-2);
          color: var(--color-forest);
        }

        .tech-desc {
          font-size: var(--text-sm);
          color: var(--color-text-muted);
        }

        /* CTA Section */
        .cta-section {
          padding: var(--space-12) 0 var(--space-12);
        }

        .cta-card {
          background: linear-gradient(135deg, var(--color-forest), var(--color-sage));
          padding: var(--space-12);
          border-radius: var(--radius-xl);
          text-align: center;
          box-shadow: var(--shadow-lg);
          position: relative;
          overflow: hidden;
        }

        .cta-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
          opacity: 0.3;
        }

        .cta-title {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: var(--font-bold);
          color: white;
          margin-bottom: var(--space-4);
          position: relative;
        }

        .cta-description {
          font-size: var(--text-xl);
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: var(--space-8);
          position: relative;
        }

        .cta-buttons {
          display: flex;
          gap: var(--space-4);
          justify-content: center;
          flex-wrap: wrap;
          position: relative;
        }

        .btn-large {
          padding: var(--space-4) var(--space-10);
          font-size: var(--text-lg);
          font-weight: var(--font-semibold);
          border-radius: var(--radius-lg);
        }

        .cta-buttons .btn-primary {
          background: white;
          color: var(--color-forest);
        }

        .cta-buttons .btn-primary:hover {
          background: var(--color-cream);
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
        }

        .cta-buttons .btn-secondary {
          background: transparent;
          color: white;
          border: 2px solid white;
        }

        .cta-buttons .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: translateY(-2px);
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .hero-section {
            padding: var(--space-8) 0;
          }

          .hero-title {
            font-size: 2rem;
          }

          .hero-description {
            font-size: var(--text-base);
          }

          .mission-grid,
          .features-grid,
          .tech-grid {
            grid-template-columns: 1fr;
          }

          .mission-card {
            padding: var(--space-6);
          }

          .cta-card {
            padding: var(--space-8);
          }

          .cta-buttons {
            flex-direction: column;
          }

          .btn-large {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
