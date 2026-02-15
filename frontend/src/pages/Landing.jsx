import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Landing() {
  const { user } = useAuth();

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="badge-icon">♔</span>
              <span>Play Chess Online</span>
            </div>
            
            <h1 className="hero-title">
              Master Chess,
              <span className="gradient-text"> Connect Worldwide</span>
            </h1>
            
            <p className="hero-description">
              Experience the thrill of real-time chess battles. Create rooms, 
              challenge players globally, and climb the leaderboard in the most 
              intuitive chess platform ever built.
            </p>

            {user ? (
              <Link to="/dashboard" className="btn btn-primary btn-hero">
                <span>Go to Dashboard</span>
                <svg className="btn-arrow" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </Link>
            ) : (
              <div className="hero-actions">
                <Link to="/register" className="btn btn-primary btn-hero">
                  <span>Get Started Free</span>
                  <svg className="btn-arrow" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </Link>
                <Link to="/login" className="btn btn-secondary btn-hero">
                  Sign In
                </Link>
              </div>
            )}

            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-icon">👥</div>
                <div className="stat-info">
                  <div className="stat-number">1000+</div>
                  <div className="stat-label">Active Players</div>
                </div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <div className="stat-icon">♟️</div>
                <div className="stat-info">
                  <div className="stat-number">5000+</div>
                  <div className="stat-label">Games Played</div>
                </div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <div className="stat-icon">⚡</div>
                <div className="stat-info">
                  <div className="stat-number">Real-Time</div>
                  <div className="stat-label">Instant Sync</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="hero-decoration">
          <div className="decoration-piece piece-1">♔</div>
          <div className="decoration-piece piece-2">♕</div>
          <div className="decoration-piece piece-3">♖</div>
          <div className="decoration-piece piece-4">♗</div>
        </div>
      </section>

      {/* Features Preview */}
      <section className="features-preview">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <span className="feature-icon">⚡</span>
              </div>
              <h3 className="feature-title">Real-Time Gaming</h3>
              <p className="feature-text">
                Experience instant move synchronization with zero lag
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <span className="feature-icon">🌐</span>
              </div>
              <h3 className="feature-title">Global Players</h3>
              <p className="feature-text">
                Compete with chess enthusiasts from around the world
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <span className="feature-icon">🏆</span>
              </div>
              <h3 className="feature-title">Leaderboards</h3>
              <p className="feature-text">
                Climb the ranks and prove your strategic mastery
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <span className="feature-icon">💬</span>
              </div>
              <h3 className="feature-title">Live Chat</h3>
              <p className="feature-text">
                Communicate with opponents during exciting matches
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Info Links */}
      <section className="info-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Learn More About Us</h2>
            <p className="section-subtitle">
              Discover what makes our platform special
            </p>
          </div>

          <div className="info-grid">
            <Link to="/about" className="info-card">
              <div className="info-icon-wrapper">
                <span className="info-icon">📖</span>
              </div>
              <div className="info-content">
                <h3 className="info-title">About Us</h3>
                <p className="info-description">
                  Learn about our mission, vision, and what drives us to create 
                  the best chess experience
                </p>
              </div>
              <div className="info-arrow">
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
            </Link>

            <Link to="/features" className="info-card">
              <div className="info-icon-wrapper">
                <span className="info-icon">✨</span>
              </div>
              <div className="info-content">
                <h3 className="info-title">Features</h3>
                <p className="info-description">
                  Explore all the powerful features that make our platform stand 
                  out from the rest
                </p>
              </div>
              <div className="info-arrow">
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
            </Link>

            <Link to="/team" className="info-card">
              <div className="info-icon-wrapper">
                <span className="info-icon">👥</span>
              </div>
              <div className="info-content">
                <h3 className="info-title">Our Team</h3>
                <p className="info-description">
                  Meet the passionate developers and students who built this 
                  graduation project
                </p>
              </div>
              <div className="info-arrow">
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!user && (
        <section className="final-cta">
          <div className="container">
            <div className="cta-card">
              <div className="cta-content">
                <h2 className="cta-title">Ready to Start Playing?</h2>
                <p className="cta-description">
                  Join thousands of chess enthusiasts and improve your skills today. 
                  It's completely free to get started.
                </p>
                <Link to="/register" className="btn btn-primary btn-large">
                  Create Free Account
                </Link>
              </div>
              <div className="cta-decoration">
                <div className="chess-piece">♔</div>
              </div>
            </div>
          </div>
        </section>
      )}

      <style>{`
        .landing-page {
          min-height: 100vh;
        }

        /* Hero Section */
        .hero-section {
          position: relative;
          padding: var(--space-12) 0;
          background: linear-gradient(
            135deg,
            var(--color-bg-elevated) 0%,
            rgba(var(--color-sage-rgb), 0.08) 50%,
            var(--color-bg-elevated) 100%
          );
          overflow: hidden;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          text-align: center;
          max-width: 900px;
          margin: 0 auto;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-4);
          background: rgba(var(--color-sage-rgb), 0.15);
          color: var(--color-forest);
          border-radius: var(--radius-full);
          font-size: var(--text-sm);
          font-weight: var(--font-semibold);
          margin-bottom: var(--space-6);
          border: 1px solid rgba(var(--color-sage-rgb), 0.3);
          animation: fadeInUp 0.6s ease;
        }

        .badge-icon {
          font-size: 1.2rem;
        }

        .hero-title {
          font-size: clamp(2.5rem, 6vw, 5rem);
          font-weight: var(--font-bold);
          line-height: 1.1;
          margin-bottom: var(--space-6);
          letter-spacing: -0.03em;
          animation: fadeInUp 0.6s ease 0.1s backwards;
        }

        .gradient-text {
          display: block;
          background: linear-gradient(135deg, var(--color-forest), var(--color-sage));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-description {
          font-size: var(--text-xl);
          color: var(--color-text-muted);
          line-height: 1.7;
          max-width: 700px;
          margin: 0 auto var(--space-8);
          animation: fadeInUp 0.6s ease 0.2s backwards;
        }

        .hero-actions {
          display: flex;
          gap: var(--space-4);
          justify-content: center;
          flex-wrap: wrap;
          margin-bottom: var(--space-12);
          animation: fadeInUp 0.6s ease 0.3s backwards;
        }

        .btn-hero {
          padding: var(--space-4) var(--space-8);
          font-size: var(--text-lg);
          font-weight: var(--font-semibold);
          border-radius: var(--radius-lg);
          display: inline-flex;
          align-items: center;
          gap: var(--space-2);
        }

        .btn-arrow {
          width: 20px;
          height: 20px;
          transition: transform var(--transition);
        }

        .btn-hero:hover .btn-arrow {
          transform: translateX(4px);
        }

        .hero-stats {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: var(--space-6);
          flex-wrap: wrap;
          animation: fadeInUp 0.6s ease 0.4s backwards;
        }

        .stat-item {
          display: flex;
          align-items: center;
          gap: var(--space-3);
        }

        .stat-icon {
          font-size: 2rem;
        }

        .stat-info {
          text-align: left;
        }

        .stat-number {
          font-size: var(--text-lg);
          font-weight: var(--font-bold);
          color: var(--color-forest);
        }

        .stat-label {
          font-size: var(--text-xs);
          color: var(--color-text-muted);
        }

        .stat-divider {
          width: 1px;
          height: 40px;
          background: var(--color-border);
        }

        /* Hero Decoration */
        .hero-decoration {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .decoration-piece {
          position: absolute;
          font-size: 8rem;
          opacity: 0.03;
          color: var(--color-forest);
          animation: float 10s ease-in-out infinite;
        }

        .piece-1 {
          top: 10%;
          right: 10%;
          animation-delay: 0s;
        }

        .piece-2 {
          bottom: 10%;
          left: 10%;
          animation-delay: 2s;
        }

        .piece-3 {
          top: 50%;
          left: 5%;
          animation-delay: 4s;
        }

        .piece-4 {
          top: 30%;
          right: 5%;
          animation-delay: 6s;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(10deg);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Features Preview */
        .features-preview {
          padding: var(--space-12) 0;
          background: var(--color-bg);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: var(--space-6);
        }

        .feature-card {
          background: var(--color-bg-elevated);
          padding: var(--space-8);
          border-radius: var(--radius-xl);
          border: 1px solid var(--color-border);
          text-align: center;
          transition: all var(--transition);
          box-shadow: var(--shadow);
        }

        .feature-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-lg);
          border-color: var(--color-sage);
        }

        .feature-icon-wrapper {
          width: 70px;
          height: 70px;
          background: linear-gradient(135deg, rgba(var(--color-sage-rgb), 0.2), rgba(var(--color-forest-rgb), 0.2));
          border-radius: var(--radius-lg);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin-bottom: var(--space-4);
          border: 2px solid rgba(var(--color-sage-rgb), 0.3);
        }

        .feature-icon {
          font-size: 2rem;
        }

        .feature-title {
          font-size: var(--text-lg);
          font-weight: var(--font-bold);
          margin-bottom: var(--space-2);
          color: var(--color-forest);
        }

        .feature-text {
          font-size: var(--text-sm);
          color: var(--color-text-muted);
          line-height: 1.6;
        }

        /* Info Section */
        .info-section {
          padding: var(--space-12) 0;
          background: var(--color-bg-elevated);
        }

        .section-header {
          text-align: center;
          margin-bottom: var(--space-10);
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

        .info-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: var(--space-8);
        }

        .info-card {
          background: var(--color-bg);
          padding: var(--space-8);
          border-radius: var(--radius-xl);
          border: 2px solid var(--color-border);
          display: flex;
          align-items: flex-start;
          gap: var(--space-4);
          transition: all var(--transition);
          text-decoration: none;
          box-shadow: var(--shadow);
        }

        .info-card:hover {
          transform: translateX(8px);
          border-color: var(--color-sage);
          box-shadow: var(--shadow-md);
        }

        .info-icon-wrapper {
          flex-shrink: 0;
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, rgba(var(--color-sage-rgb), 0.2), rgba(var(--color-forest-rgb), 0.2));
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid rgba(var(--color-sage-rgb), 0.3);
        }

        .info-icon {
          font-size: 2rem;
        }

        .info-content {
          flex: 1;
        }

        .info-title {
          font-size: var(--text-xl);
          font-weight: var(--font-bold);
          margin-bottom: var(--space-2);
          color: var(--color-forest);
        }

        .info-description {
          font-size: var(--text-sm);
          line-height: 1.6;
          color: var(--color-text-muted);
        }

        .info-arrow {
          flex-shrink: 0;
          width: 24px;
          height: 24px;
          color: var(--color-sage);
          transition: transform var(--transition);
        }

        .info-card:hover .info-arrow {
          transform: translateX(4px);
        }

        /* Final CTA */
        .final-cta {
          padding: var(--space-12) 0;
          background: var(--color-bg);
        }

        .cta-card {
          background: linear-gradient(135deg, var(--color-forest), var(--color-sage));
          border-radius: var(--radius-xl);
          padding: var(--space-12);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-8);
          box-shadow: var(--shadow-lg);
          position: relative;
          overflow: hidden;
        }

        .cta-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }

        .cta-content {
          flex: 1;
          position: relative;
        }

        .cta-title {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: var(--font-bold);
          color: white;
          margin-bottom: var(--space-4);
        }

        .cta-description {
          font-size: var(--text-lg);
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: var(--space-6);
          line-height: 1.6;
          max-width: 500px;
        }

        .btn-large {
          padding: var(--space-4) var(--space-10);
          font-size: var(--text-lg);
          font-weight: var(--font-semibold);
          border-radius: var(--radius-lg);
        }

        .cta-content .btn-primary {
          background: white;
          color: var(--color-forest);
        }

        .cta-content .btn-primary:hover {
          background: var(--color-cream);
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
        }

        .cta-decoration {
          position: relative;
        }

        .chess-piece {
          font-size: 12rem;
          color: rgba(255, 255, 255, 0.15);
          animation: float 6s ease-in-out infinite;
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .cta-card {
            flex-direction: column;
            text-align: center;
          }

          .cta-description {
            max-width: 100%;
          }

          .chess-piece {
            font-size: 8rem;
          }
        }

        @media (max-width: 768px) {
          .hero-section {
            padding: var(--space-8) 0;
          }

          .hero-title {
            font-size: 2.5rem;
          }

          .hero-description {
            font-size: var(--text-base);
          }

          .hero-actions {
            flex-direction: column;
          }

          .btn-hero {
            width: 100%;
            justify-content: center;
          }

          .hero-stats {
            flex-direction: column;
            gap: var(--space-4);
          }

          .stat-divider {
            display: none;
          }

          .features-grid,
          .info-grid {
            grid-template-columns: 1fr;
          }

          .info-card:hover {
            transform: translateY(-4px);
          }

          .cta-card {
            padding: var(--space-8);
          }

          .chess-piece {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
