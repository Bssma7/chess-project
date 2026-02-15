import { Link } from 'react-router-dom';

export default function Features() {
  const features = [
    {
      icon: '♟️',
      title: 'Real-Time Multiplayer',
      description: 'Play chess in real-time with players worldwide using advanced WebSocket technology.',
      highlights: [
        'Instant move synchronization',
        'Low latency gameplay',
        'Stable connections',
        'Automatic reconnection'
      ],
      gradient: 'linear-gradient(135deg, #8b7355, #a68968)'
    },
    {
      icon: '🎮',
      title: 'Custom Game Rooms',
      description: 'Create private rooms with unique codes and invite friends for personalized chess.',
      highlights: [
        'Generate unique room codes',
        'Share with friends easily',
        'Set game time limits',
        'Private or public rooms'
      ],
      gradient: 'linear-gradient(135deg, #6b8e23, #7fa533)'
    },
    {
      icon: '💬',
      title: 'Live Chat System',
      description: 'Communicate with opponents during games through integrated chat.',
      highlights: [
        'Real-time messaging',
        'Emoji support',
        'Chat history',
        'Friendly communication'
      ],
      gradient: 'linear-gradient(135deg, #4682b4, #5a9bd5)'
    },
    {
      icon: '📊',
      title: 'Game Statistics',
      description: 'Track performance with comprehensive statistics and game history.',
      highlights: [
        'Win/loss/draw records',
        'Game history archive',
        'Performance analytics',
        'Progress tracking'
      ],
      gradient: 'linear-gradient(135deg, #9370db, #a88ae8)'
    },
    {
      icon: '🏆',
      title: 'Ranking System',
      description: 'Compete with players and climb the global leaderboard.',
      highlights: [
        'ELO rating system',
        'Global leaderboard',
        'Ranking updates',
        'Competitive matchmaking'
      ],
      gradient: 'linear-gradient(135deg, #ff8c00, #ffa333)'
    },
    {
      icon: '👤',
      title: 'User Profiles',
      description: 'Create and customize your player profile with achievements.',
      highlights: [
        'Profile customization',
        'Achievement badges',
        'Statistics display',
        'Personal settings'
      ],
      gradient: 'linear-gradient(135deg, #20b2aa, #48d1ca)'
    },
    {
      icon: '🔒',
      title: 'Secure Authentication',
      description: 'Protected with industry-standard security measures.',
      highlights: [
        'Encrypted passwords',
        'Secure login system',
        'Password recovery',
        'Session management'
      ],
      gradient: 'linear-gradient(135deg, #dc143c, #e84a5f)'
    },
    {
      icon: '📱',
      title: 'Responsive Design',
      description: 'Play seamlessly across all devices - desktop, tablet, and mobile.',
      highlights: [
        'Mobile-friendly interface',
        'Touch controls support',
        'Adaptive layout',
        'Cross-platform compatible'
      ],
      gradient: 'linear-gradient(135deg, #32cd32, #50e050)'
    }
  ];

  return (
    <div className="features-page">
      {/* Hero Section */}
      <section className="features-hero">
        <div className="container">
          <div className="hero-content">
            <div className="badge">Platform Features</div>
            <h1 className="hero-title">
              Everything You Need for the
              <span className="gradient-text"> Perfect Chess Experience</span>
            </h1>
            <p className="hero-description">
              Discover powerful features designed to enhance your gameplay, 
              connect with players, and track your progress
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="features-showcase">
        <div className="container">
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card" style={{ '--feature-gradient': feature.gradient }}>
                <div className="feature-icon-wrapper">
                  <span className="feature-icon">{feature.icon}</span>
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
                <ul className="feature-highlights">
                  {feature.highlights.map((highlight, idx) => (
                    <li key={idx}>
                      <svg className="check-icon" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">Get started in three simple steps</p>
          </div>

          <div className="steps-wrapper">
            <div className="step-card">
              <div className="step-number">01</div>
              <div className="step-icon">📝</div>
              <h3 className="step-title">Create an Account</h3>
              <p className="step-description">
                Sign up with your email and create your player profile in seconds. 
                It's free and takes less than a minute.
              </p>
            </div>

            <div className="step-connector">
              <svg viewBox="0 0 100 20" fill="none">
                <path d="M0 10h95M95 10l-5-5M95 10l-5 5" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>

            <div className="step-card">
              <div className="step-number">02</div>
              <div className="step-icon">🎯</div>
              <h3 className="step-title">Create or Join Room</h3>
              <p className="step-description">
                Start a new game room or join an existing one using a room code. 
                Invite friends or play with random opponents.
              </p>
            </div>

            <div className="step-connector">
              <svg viewBox="0 0 100 20" fill="none">
                <path d="M0 10h95M95 10l-5-5M95 10l-5 5" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>

            <div className="step-card">
              <div className="step-number">03</div>
              <div className="step-icon">🎉</div>
              <h3 className="step-title">Play & Enjoy</h3>
              <p className="step-description">
                Make your moves, chat with opponents, and climb the leaderboard. 
                Track your progress and improve your skills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <h2 className="cta-title">Ready to Experience These Features?</h2>
            <p className="cta-description">
              Join our platform today and start playing with thousands of chess enthusiasts
            </p>
            <div className="cta-buttons">
              <Link to="/register" className="btn btn-primary btn-large">
                Get Started Free
              </Link>
              <Link to="/about" className="btn btn-secondary btn-large">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .features-page {
          min-height: 100vh;
        }

        /* Hero Section */
        .features-hero {
          padding: var(--space-12) 0;
          background: linear-gradient(
            135deg,
            var(--color-bg-elevated) 0%,
            rgba(var(--color-sage-rgb), 0.08) 100%
          );
        }

        .hero-content {
          text-align: center;
          max-width: 900px;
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
          max-width: 700px;
          margin: 0 auto;
        }

        /* Features Showcase */
        .features-showcase {
          padding: var(--space-12) 0;
          background: var(--color-bg);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: var(--space-8);
        }

        .feature-card {
          background: var(--color-bg-elevated);
          padding: var(--space-8);
          border-radius: var(--radius-xl);
          border: 1px solid var(--color-border);
          box-shadow: var(--shadow);
          transition: all var(--transition);
          position: relative;
          overflow: hidden;
        }

        .feature-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 5px;
          background: var(--feature-gradient);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform var(--transition);
        }

        .feature-card:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: var(--shadow-lg);
          border-color: var(--color-sage);
        }

        .feature-card:hover::before {
          transform: scaleX(1);
        }

        .feature-icon-wrapper {
          width: 70px;
          height: 70px;
          background: var(--feature-gradient);
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: var(--space-5);
          box-shadow: var(--shadow-md);
        }

        .feature-icon {
          font-size: 2.5rem;
          filter: brightness(1.2);
        }

        .feature-title {
          font-size: var(--text-xl);
          font-weight: var(--font-bold);
          margin-bottom: var(--space-3);
          color: var(--color-slate);
        }

        .feature-description {
          font-size: var(--text-base);
          line-height: 1.6;
          color: var(--color-text-muted);
          margin-bottom: var(--space-5);
        }

        .feature-highlights {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .feature-highlights li {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) 0;
          font-size: var(--text-sm);
          color: var(--color-text-muted);
        }

        .check-icon {
          width: 18px;
          height: 18px;
          color: var(--color-forest);
          flex-shrink: 0;
        }

        /* How It Works */
        .how-it-works {
          padding: var(--space-12) 0;
          background: var(--color-bg-elevated);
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

        .steps-wrapper {
          display: flex;
          align-items: center;
          gap: var(--space-6);
          max-width: 1200px;
          margin: 0 auto;
        }

        .step-card {
          flex: 1;
          background: var(--color-bg);
          padding: var(--space-8);
          border-radius: var(--radius-xl);
          border: 2px solid var(--color-border);
          text-align: center;
          transition: all var(--transition);
          position: relative;
        }

        .step-card:hover {
          transform: translateY(-8px);
          border-color: var(--color-sage);
          box-shadow: var(--shadow-lg);
        }

        .step-number {
          position: absolute;
          top: var(--space-4);
          right: var(--space-4);
          font-size: var(--text-lg);
          font-weight: var(--font-bold);
          color: var(--color-sage);
          opacity: 0.5;
        }

        .step-icon {
          font-size: 4rem;
          margin-bottom: var(--space-4);
        }

        .step-title {
          font-size: var(--text-xl);
          font-weight: var(--font-bold);
          margin-bottom: var(--space-3);
          color: var(--color-forest);
        }

        .step-description {
          font-size: var(--text-sm);
          line-height: 1.6;
          color: var(--color-text-muted);
        }

        .step-connector {
          flex-shrink: 0;
          width: 100px;
          color: var(--color-sage);
        }

        .step-connector svg {
          width: 100%;
          height: auto;
        }

        /* CTA Section */
        .cta-section {
          padding: var(--space-12) 0;
          background: var(--color-bg);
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
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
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
        @media (max-width: 1024px) {
          .steps-wrapper {
            flex-direction: column;
          }

          .step-connector {
            transform: rotate(90deg);
            width: 60px;
          }

          .step-card {
            width: 100%;
            max-width: 500px;
          }
        }

        @media (max-width: 768px) {
          .features-hero {
            padding: var(--space-8) 0;
          }

          .hero-title {
            font-size: 2rem;
          }

          .hero-description {
            font-size: var(--text-base);
          }

          .features-grid {
            grid-template-columns: 1fr;
            gap: var(--space-6);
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
