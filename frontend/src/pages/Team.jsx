import { Link } from 'react-router-dom';

export default function Team() {
  // Team members - can be updated with actual names
  const teamMembers = [
    {
      name: 'Team Member 1',
      role: 'Full Stack Developer',
      bio: 'Specialized in backend development and database design',
      avatar: '👨‍💻',
      skills: ['Node.js', 'MongoDB', 'Express', 'API Design'],
      color: '#90AB8B'
    },
    {
      name: 'Team Member 2',
      role: 'Frontend Developer',
      bio: 'Expert in creating beautiful and responsive user interfaces',
      avatar: '👩‍💻',
      skills: ['React', 'CSS', 'UI/UX', 'Responsive Design'],
      color: '#5A7863'
    },
    {
      name: 'Team Member 3',
      role: 'Full Stack Developer',
      bio: 'Focused on real-time features and WebSocket implementation',
      avatar: '👨‍💻',
      skills: ['Socket.io', 'Real-time Systems', 'React', 'Node.js'],
      color: '#8b7355'
    },
    {
      name: 'Team Member 4',
      role: 'Backend Developer',
      bio: 'Specialized in authentication and security systems',
      avatar: '👩‍💻',
      skills: ['Security', 'Authentication', 'Database', 'API'],
      color: '#6b8e23'
    },
    {
      name: 'Team Member 5',
      role: 'Frontend Developer',
      bio: 'Expert in chess logic and game mechanics implementation',
      avatar: '👨‍💻',
      skills: ['Chess.js', 'Game Logic', 'React', 'JavaScript'],
      color: '#4682b4'
    }
  ];

  const technologies = {
    frontend: ['React 18', 'React Router', 'Socket.io Client', 'Chess.js', 'Axios', 'CSS3'],
    backend: ['Node.js', 'Express.js', 'Socket.io', 'MongoDB', 'Mongoose', 'JWT Auth'],
    tools: ['Git & GitHub', 'Vite', 'Postman', 'VS Code', 'npm', 'RESTful API']
  };

  return (
    <div className="team-page">
      {/* Hero Section */}
      <section className="team-hero">
        <div className="container">
          <div className="hero-content">
            <div className="badge">Meet The Team</div>
            <h1 className="hero-title">
              Developed by Passionate
              <span className="gradient-text"> Computer Science Students</span>
            </h1>
            <p className="hero-description">
              A graduation project showcasing modern web development practices, 
              real-time technologies, and software engineering excellence
            </p>
          </div>
        </div>
      </section>

      {/* Project Info Cards */}
      <section className="project-info-section">
        <div className="container">
          <div className="info-grid">
            <div className="info-card">
              <div className="info-icon">🎓</div>
              <h3 className="info-title">Academic Project</h3>
              <p className="info-text">University graduation requirement demonstrating full-stack capabilities</p>
            </div>

            <div className="info-card">
              <div className="info-icon">💻</div>
              <h3 className="info-title">Full Stack Development</h3>
              <p className="info-text">Complete implementation of frontend, backend, and database systems</p>
            </div>

            <div className="info-card">
              <div className="info-icon">🚀</div>
              <h3 className="info-title">Modern Technologies</h3>
              <p className="info-text">Built with React, Node.js, Socket.io, and MongoDB</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="team-members-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Development Team</h2>
            <p className="section-subtitle">The talented individuals behind this project</p>
          </div>

          <div className="members-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="member-card" style={{ '--member-color': member.color }}>
                <div className="member-avatar-wrapper">
                  <div className="member-avatar">{member.avatar}</div>
                </div>
                <h3 className="member-name">{member.name}</h3>
                <div className="member-role">{member.role}</div>
                <p className="member-bio">{member.bio}</p>
                <div className="member-skills">
                  {member.skills.map((skill, idx) => (
                    <span key={idx} className="skill-badge">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="technologies-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Technologies & Tools</h2>
            <p className="section-subtitle">The tech stack powering this platform</p>
          </div>

          <div className="tech-grid">
            <div className="tech-category">
              <div className="tech-category-header">
                <div className="tech-category-icon">⚛️</div>
                <h3>Frontend</h3>
              </div>
              <div className="tech-list">
                {technologies.frontend.map((tech, idx) => (
                  <div key={idx} className="tech-item">
                    <svg className="tech-check" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>{tech}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="tech-category">
              <div className="tech-category-header">
                <div className="tech-category-icon">🟢</div>
                <h3>Backend</h3>
              </div>
              <div className="tech-list">
                {technologies.backend.map((tech, idx) => (
                  <div key={idx} className="tech-item">
                    <svg className="tech-check" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>{tech}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="tech-category">
              <div className="tech-category-header">
                <div className="tech-category-icon">🛠️</div>
                <h3>Tools & Others</h3>
              </div>
              <div className="tech-list">
                {technologies.tools.map((tech, idx) => (
                  <div key={idx} className="tech-item">
                    <svg className="tech-check" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>{tech}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Stats */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">5</div>
              <div className="stat-label">Team Members</div>
              <div className="stat-bar"></div>
            </div>

            <div className="stat-card">
              <div className="stat-value">3</div>
              <div className="stat-label">Months Development</div>
              <div className="stat-bar"></div>
            </div>

            <div className="stat-card">
              <div className="stat-value">1000+</div>
              <div className="stat-label">Lines of Code</div>
              <div className="stat-bar"></div>
            </div>

            <div className="stat-card">
              <div className="stat-value">100%</div>
              <div className="stat-label">Dedication</div>
              <div className="stat-bar"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <h2 className="cta-title">Experience Our Platform</h2>
            <p className="cta-description">
              See the result of our hard work and dedication in action
            </p>
            <div className="cta-buttons">
              <Link to="/register" className="btn btn-primary btn-large">
                Create Account
              </Link>
              <Link to="/features" className="btn btn-secondary btn-large">
                View Features
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .team-page {
          min-height: 100vh;
        }

        /* Hero Section */
        .team-hero {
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

        /* Project Info Section */
        .project-info-section {
          padding: var(--space-12) 0;
          background: var(--color-bg);
        }

        .info-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: var(--space-6);
        }

        .info-card {
          background: var(--color-bg-elevated);
          padding: var(--space-8);
          border-radius: var(--radius-xl);
          border: 1px solid var(--color-border);
          text-align: center;
          transition: all var(--transition);
          box-shadow: var(--shadow);
        }

        .info-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-lg);
          border-color: var(--color-sage);
        }

        .info-icon {
          font-size: 4rem;
          margin-bottom: var(--space-4);
        }

        .info-title {
          font-size: var(--text-xl);
          font-weight: var(--font-bold);
          margin-bottom: var(--space-3);
          color: var(--color-forest);
        }

        .info-text {
          font-size: var(--text-base);
          line-height: 1.6;
          color: var(--color-text-muted);
        }

        /* Team Members Section */
        .team-members-section {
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

        .members-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: var(--space-8);
        }

        .member-card {
          background: var(--color-bg);
          padding: var(--space-8);
          border-radius: var(--radius-xl);
          border: 2px solid var(--color-border);
          text-align: center;
          transition: all var(--transition);
          position: relative;
          overflow: hidden;
        }

        .member-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 5px;
          background: var(--member-color);
          transform: scaleX(0);
          transition: transform var(--transition);
        }

        .member-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-lg);
          border-color: var(--member-color);
        }

        .member-card:hover::before {
          transform: scaleX(1);
        }

        .member-avatar-wrapper {
          margin-bottom: var(--space-6);
        }

        .member-avatar {
          width: 120px;
          height: 120px;
          background: linear-gradient(135deg, rgba(var(--color-sage-rgb), 0.2), rgba(var(--color-forest-rgb), 0.2));
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 4rem;
          border: 4px solid var(--member-color);
          box-shadow: var(--shadow-md);
          transition: all var(--transition);
        }

        .member-card:hover .member-avatar {
          transform: scale(1.1) rotate(5deg);
        }

        .member-name {
          font-size: var(--text-xl);
          font-weight: var(--font-bold);
          margin-bottom: var(--space-2);
          color: var(--color-slate);
        }

        .member-role {
          font-size: var(--text-base);
          font-weight: var(--font-semibold);
          color: var(--member-color);
          margin-bottom: var(--space-3);
        }

        .member-bio {
          font-size: var(--text-sm);
          line-height: 1.6;
          color: var(--color-text-muted);
          margin-bottom: var(--space-5);
        }

        .member-skills {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-2);
          justify-content: center;
        }

        .skill-badge {
          padding: var(--space-1) var(--space-3);
          background: rgba(var(--color-sage-rgb), 0.15);
          color: var(--color-forest);
          border-radius: var(--radius-full);
          font-size: var(--text-xs);
          font-weight: var(--font-medium);
          border: 1px solid rgba(var(--color-sage-rgb), 0.3);
        }

        /* Technologies Section */
        .technologies-section {
          padding: var(--space-12) 0;
          background: var(--color-bg);
        }

        .tech-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: var(--space-8);
        }

        .tech-category {
          background: var(--color-bg-elevated);
          border-radius: var(--radius-xl);
          border: 1px solid var(--color-border);
          overflow: hidden;
          transition: all var(--transition);
          box-shadow: var(--shadow);
        }

        .tech-category:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-md);
        }

        .tech-category-header {
          background: linear-gradient(135deg, var(--color-forest), var(--color-sage));
          padding: var(--space-6);
          display: flex;
          align-items: center;
          gap: var(--space-3);
        }

        .tech-category-icon {
          font-size: 2.5rem;
        }

        .tech-category-header h3 {
          font-size: var(--text-xl);
          font-weight: var(--font-bold);
          color: white;
          margin: 0;
        }

        .tech-list {
          padding: var(--space-6);
        }

        .tech-item {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) 0;
          font-size: var(--text-sm);
          color: var(--color-text);
          border-bottom: 1px solid var(--color-border);
        }

        .tech-item:last-child {
          border-bottom: none;
        }

        .tech-check {
          width: 18px;
          height: 18px;
          color: var(--color-forest);
          flex-shrink: 0;
        }

        /* Stats Section */
        .stats-section {
          padding: var(--space-12) 0;
          background: var(--color-bg-elevated);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: var(--space-6);
        }

        .stat-card {
          text-align: center;
          padding: var(--space-8);
          background: var(--color-bg);
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-border);
          transition: all var(--transition);
          position: relative;
          overflow: hidden;
        }

        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-md);
          border-color: var(--color-sage);
        }

        .stat-value {
          font-size: 3.5rem;
          font-weight: var(--font-bold);
          color: var(--color-forest);
          margin-bottom: var(--space-2);
        }

        .stat-label {
          font-size: var(--text-base);
          color: var(--color-text-muted);
          margin-bottom: var(--space-4);
        }

        .stat-bar {
          height: 4px;
          background: linear-gradient(90deg, var(--color-forest), var(--color-sage));
          border-radius: var(--radius-full);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.8s ease;
        }

        .stat-card:hover .stat-bar {
          transform: scaleX(1);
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
          inset: 0;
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
          .team-hero {
            padding: var(--space-8) 0;
          }

          .hero-title {
            font-size: 2rem;
          }

          .hero-description {
            font-size: var(--text-base);
          }

          .info-grid,
          .members-grid,
          .tech-grid,
          .stats-grid {
            grid-template-columns: 1fr;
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
