import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function Profile() {
  const { user: authUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/auth/me');
      if (data.success) setProfile(data.user);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="profile-loading-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p className="loading-text">Loading your profile...</p>
        </div>

        <style>{`
          .profile-loading-page {
            min-height: 60vh;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .loading-container {
            text-align: center;
          }

          .loading-spinner {
            width: 60px;
            height: 60px;
            border: 4px solid var(--color-border);
            border-top-color: var(--color-forest);
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
            margin: 0 auto var(--space-4);
          }

          @keyframes spin {
            to { transform: rotate(360deg); }
          }

          .loading-text {
            color: var(--color-text-muted);
            font-size: var(--text-lg);
          }
        `}</style>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="profile-error-page">
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <h2 className="error-title">Oops! Something went wrong</h2>
          <p className="error-message">{error || 'Profile not found'}</p>
          <button onClick={fetchProfile} className="btn-retry">
            Try Again
          </button>
        </div>

        <style>{`
          .profile-error-page {
            min-height: 60vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: var(--space-8);
          }

          .error-container {
            text-align: center;
            max-width: 400px;
          }

          .error-icon {
            font-size: 5rem;
            margin-bottom: var(--space-4);
          }

          .error-title {
            font-size: var(--text-2xl);
            font-weight: var(--font-bold);
            margin-bottom: var(--space-3);
            color: var(--color-slate);
          }

          .error-message {
            color: var(--color-text-muted);
            margin-bottom: var(--space-6);
            line-height: 1.6;
          }

          .btn-retry {
            padding: var(--space-3) var(--space-8);
            background: var(--color-forest);
            color: white;
            border: none;
            border-radius: var(--radius-lg);
            font-size: var(--text-base);
            font-weight: var(--font-semibold);
            cursor: pointer;
            transition: all var(--transition);
          }

          .btn-retry:hover {
            background: var(--color-primary-hover);
            transform: translateY(-2px);
            box-shadow: var(--shadow-md);
          }
        `}</style>
      </div>
    );
  }

  const totalGames = profile.wins + profile.losses + profile.draws;
  const winRate = totalGames > 0 ? ((profile.wins / totalGames) * 100).toFixed(1) : 0;
  
  // Calculate level progress
  const currentLevelExp = profile.level * 1000; // Example: Level 1 = 1000 XP, Level 2 = 2000 XP
  const nextLevelExp = (profile.level + 1) * 1000;
  const expProgress = totalGames > 0 ? ((profile.exp % 1000) / 1000) * 100 : 0;

  return (
    <div className="profile-page">
      <div className="container">
        {/* Header */}
        <div className="profile-header">
          <div className="header-content">
            <h1 className="page-title">
              <span className="title-icon">👤</span>
              Player Profile
            </h1>
            <p className="page-subtitle">View your stats and achievements</p>
          </div>
          <Link to="/settings" className="btn-settings">
            <svg className="btn-icon" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
            </svg>
            Edit Profile
          </Link>
        </div>

        {/* Main Profile Card */}
        <div className="profile-main-card">
          {/* Profile Banner */}
          <div className="profile-banner">
            {profile.coverImage ? (
              <img 
                src={`http://localhost:5000${profile.coverImage}`} 
                alt="Cover" 
                className="cover-image"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextElementSibling.style.display = 'block';
                }}
              />
            ) : null}
            <div className="banner-decoration" style={{ display: profile.coverImage ? 'none' : 'block' }}>
              <div className="banner-pattern"></div>
            </div>
          </div>

          {/* Profile Content */}
          <div className="profile-content">
            {/* Avatar Section */}
            <div className="profile-avatar-section">
              <div className="avatar-wrapper">
                {profile.avatar ? (
                  <img 
                    src={`http://localhost:5000${profile.avatar}`} 
                    alt={profile.name} 
                    className="avatar-image"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextElementSibling.style.display = 'flex';
                    }}
                  />
                ) : null}
                <div className="avatar-placeholder" style={{ display: profile.avatar ? 'none' : 'flex' }}>
                  {profile.name.charAt(0).toUpperCase()}
                </div>
                <div className="avatar-ring"></div>
              </div>
              
              <div className="level-badge">
                <span className="level-icon">⭐</span>
                <span className="level-text">Level {profile.level}</span>
              </div>
            </div>

            {/* Profile Info */}
            <div className="profile-info-section">
              <h2 className="profile-name">{profile.name}</h2>
              <p className="profile-email">{profile.email}</p>
              
              {/* Level Progress Bar */}
              <div className="level-progress-container">
                <div className="level-progress-header">
                  <span className="progress-label">Experience Progress</span>
                  <span className="progress-value">{profile.exp.toLocaleString()} XP</span>
                </div>
                <div className="level-progress-bar">
                  <div 
                    className="level-progress-fill" 
                    style={{ width: `${expProgress}%` }}
                  ></div>
                </div>
                <p className="progress-next-level">
                  {(1000 - (profile.exp % 1000)).toLocaleString()} XP to Level {profile.level + 1}
                </p>
              </div>

              {/* Quick Stats */}
              <div className="quick-stats">
                <div className="quick-stat">
                  <div className="quick-stat-icon">💎</div>
                  <div className="quick-stat-info">
                    <div className="quick-stat-value">{profile.gems.toLocaleString()}</div>
                    <div className="quick-stat-label">Gems</div>
                  </div>
                </div>

                <div className="quick-stat">
                  <div className="quick-stat-icon">🎮</div>
                  <div className="quick-stat-info">
                    <div className="quick-stat-value">{totalGames}</div>
                    <div className="quick-stat-label">Total Games</div>
                  </div>
                </div>

                <div className="quick-stat">
                  <div className="quick-stat-icon">📊</div>
                  <div className="quick-stat-info">
                    <div className="quick-stat-value">{winRate}%</div>
                    <div className="quick-stat-label">Win Rate</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="stats-section">
          <h3 className="section-title">
            <span className="section-icon">📈</span>
            Game Statistics
          </h3>

          <div className="stats-grid">
            {/* Wins Card */}
            <div className="stat-card wins-card">
              <div className="stat-card-header">
                <div className="stat-icon-wrapper">
                  <span className="stat-icon">🏆</span>
                </div>
                <div className="stat-badge win-badge">Victory</div>
              </div>
              <div className="stat-value">{profile.wins}</div>
              <div className="stat-label">Total Wins</div>
              <div className="stat-chart">
                <div 
                  className="stat-chart-fill wins-fill" 
                  style={{ width: totalGames > 0 ? `${(profile.wins / totalGames) * 100}%` : '0%' }}
                ></div>
              </div>
            </div>

            {/* Losses Card */}
            <div className="stat-card losses-card">
              <div className="stat-card-header">
                <div className="stat-icon-wrapper">
                  <span className="stat-icon">💔</span>
                </div>
                <div className="stat-badge loss-badge">Defeat</div>
              </div>
              <div className="stat-value">{profile.losses}</div>
              <div className="stat-label">Total Losses</div>
              <div className="stat-chart">
                <div 
                  className="stat-chart-fill losses-fill" 
                  style={{ width: totalGames > 0 ? `${(profile.losses / totalGames) * 100}%` : '0%' }}
                ></div>
              </div>
            </div>

            {/* Draws Card */}
            <div className="stat-card draws-card">
              <div className="stat-card-header">
                <div className="stat-icon-wrapper">
                  <span className="stat-icon">🤝</span>
                </div>
                <div className="stat-badge draw-badge">Draw</div>
              </div>
              <div className="stat-value">{profile.draws}</div>
              <div className="stat-label">Total Draws</div>
              <div className="stat-chart">
                <div 
                  className="stat-chart-fill draws-fill" 
                  style={{ width: totalGames > 0 ? `${(profile.draws / totalGames) * 100}%` : '0%' }}
                ></div>
              </div>
            </div>

            {/* Experience Card */}
            <div className="stat-card exp-card">
              <div className="stat-card-header">
                <div className="stat-icon-wrapper">
                  <span className="stat-icon">⭐</span>
                </div>
                <div className="stat-badge exp-badge">Experience</div>
              </div>
              <div className="stat-value">{profile.exp.toLocaleString()}</div>
              <div className="stat-label">Total XP Earned</div>
              <div className="stat-chart">
                <div 
                  className="stat-chart-fill exp-fill" 
                  style={{ width: `${expProgress}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Overview */}
        <div className="performance-section">
          <h3 className="section-title">
            <span className="section-icon">🎯</span>
            Performance Overview
          </h3>

          <div className="performance-grid">
            <div className="performance-card">
              <div className="performance-chart">
                <svg viewBox="0 0 200 200" className="donut-chart">
                  <circle cx="100" cy="100" r="80" fill="none" stroke="var(--color-border)" strokeWidth="20" />
                  <circle 
                    cx="100" 
                    cy="100" 
                    r="80" 
                    fill="none" 
                    stroke="var(--color-forest)" 
                    strokeWidth="20"
                    strokeDasharray={`${(profile.wins / totalGames) * 502.4 || 0} 502.4`}
                    transform="rotate(-90 100 100)"
                    style={{ transition: 'stroke-dasharray 0.5s ease' }}
                  />
                  <text x="100" y="95" textAnchor="middle" fontSize="32" fontWeight="bold" fill="var(--color-forest)">
                    {winRate}%
                  </text>
                  <text x="100" y="120" textAnchor="middle" fontSize="14" fill="var(--color-text-muted)">
                    Win Rate
                  </text>
                </svg>
              </div>
            </div>

            <div className="performance-details">
              <div className="performance-item">
                <div className="performance-item-header">
                  <span className="performance-bullet wins-bullet"></span>
                  <span className="performance-label">Wins</span>
                </div>
                <div className="performance-stats">
                  <span className="performance-count">{profile.wins}</span>
                  <span className="performance-percent">
                    {totalGames > 0 ? ((profile.wins / totalGames) * 100).toFixed(1) : 0}%
                  </span>
                </div>
              </div>

              <div className="performance-item">
                <div className="performance-item-header">
                  <span className="performance-bullet losses-bullet"></span>
                  <span className="performance-label">Losses</span>
                </div>
                <div className="performance-stats">
                  <span className="performance-count">{profile.losses}</span>
                  <span className="performance-percent">
                    {totalGames > 0 ? ((profile.losses / totalGames) * 100).toFixed(1) : 0}%
                  </span>
                </div>
              </div>

              <div className="performance-item">
                <div className="performance-item-header">
                  <span className="performance-bullet draws-bullet"></span>
                  <span className="performance-label">Draws</span>
                </div>
                <div className="performance-stats">
                  <span className="performance-count">{profile.draws}</span>
                  <span className="performance-percent">
                    {totalGames > 0 ? ((profile.draws / totalGames) * 100).toFixed(1) : 0}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .profile-page {
          min-height: 100vh;
          background: var(--color-bg);
          padding: var(--space-8) 0 var(--space-12);
        }

        /* Header */
        .profile-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--space-10);
          gap: var(--space-4);
          flex-wrap: wrap;
        }

        .header-content {
          flex: 1;
          text-align: center;
        }

        .btn-settings {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-3) var(--space-6);
          background: var(--color-forest);
          color: white;
          border-radius: var(--radius-lg);
          font-size: var(--text-base);
          font-weight: var(--font-semibold);
          text-decoration: none;
          transition: all var(--transition);
          box-shadow: var(--shadow);
        }

        .btn-settings:hover {
          background: var(--color-primary-hover);
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .btn-settings .btn-icon {
          width: 20px;
          height: 20px;
        }

        .page-title {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-3);
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: var(--font-bold);
          margin-bottom: var(--space-3);
          color: var(--color-slate);
        }

        .title-icon {
          font-size: 1.3em;
        }

        .page-subtitle {
          font-size: var(--text-lg);
          color: var(--color-text-muted);
        }

        /* Main Profile Card */
        .profile-main-card {
          background: var(--color-bg-elevated);
          border-radius: var(--radius-xl);
          border: 1px solid var(--color-border);
          box-shadow: var(--shadow-lg);
          overflow: hidden;
          margin-bottom: var(--space-10);
        }

        .profile-banner {
          height: 180px;
          background: linear-gradient(135deg, var(--color-forest), var(--color-sage));
          position: relative;
          overflow: hidden;
        }

        .cover-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .banner-decoration {
          position: absolute;
          inset: 0;
        }

        .banner-pattern {
          width: 100%;
          height: 100%;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }

        .profile-content {
          padding: 0 var(--space-8) var(--space-8);
          margin-top: -80px;
          position: relative;
          display: grid;
          grid-template-columns: auto 1fr;
          gap: var(--space-8);
          align-items: start;
        }

        /* Avatar Section */
        .profile-avatar-section {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-4);
        }

        .avatar-wrapper {
          position: relative;
          width: 160px;
          height: 160px;
        }

        .avatar-image,
        .avatar-placeholder {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          border: 6px solid var(--color-bg-elevated);
          box-shadow: var(--shadow-lg);
        }

        .avatar-placeholder {
          background: linear-gradient(135deg, rgba(var(--color-sage-rgb), 0.3), rgba(var(--color-forest-rgb), 0.3));
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 4rem;
          font-weight: var(--font-bold);
          color: var(--color-forest);
        }

        .avatar-image {
          object-fit: cover;
        }

        .avatar-ring {
          position: absolute;
          inset: -8px;
          border-radius: 50%;
          border: 3px solid transparent;
          background: linear-gradient(135deg, var(--color-forest), var(--color-sage)) border-box;
          -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
          mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          animation: rotate 10s linear infinite;
        }

        @keyframes rotate {
          to { transform: rotate(360deg); }
        }

        .level-badge {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-3) var(--space-6);
          background: linear-gradient(135deg, var(--color-forest), var(--color-sage));
          color: white;
          border-radius: var(--radius-full);
          font-weight: var(--font-bold);
          font-size: var(--text-lg);
          box-shadow: var(--shadow-md);
        }

        .level-icon {
          font-size: 1.5rem;
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }

        /* Profile Info Section */
        .profile-info-section {
          padding-top: var(--space-8);
        }

        .profile-name {
          font-size: var(--text-3xl);
          font-weight: var(--font-bold);
          margin: 0 0 var(--space-2);
          color: var(--color-slate);
        }

        .profile-email {
          font-size: var(--text-base);
          color: var(--color-text-muted);
          margin: 0 0 var(--space-6);
        }

        /* Level Progress */
        .level-progress-container {
          background: var(--color-bg);
          padding: var(--space-5);
          border-radius: var(--radius-lg);
          margin-bottom: var(--space-6);
        }

        .level-progress-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--space-3);
        }

        .progress-label {
          font-size: var(--text-sm);
          font-weight: var(--font-semibold);
          color: var(--color-slate);
        }

        .progress-value {
          font-size: var(--text-sm);
          font-weight: var(--font-bold);
          color: var(--color-forest);
        }

        .level-progress-bar {
          height: 12px;
          background: var(--color-border);
          border-radius: var(--radius-full);
          overflow: hidden;
          margin-bottom: var(--space-2);
        }

        .level-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--color-forest), var(--color-sage));
          border-radius: var(--radius-full);
          transition: width 0.5s ease;
          box-shadow: 0 0 10px rgba(var(--color-sage-rgb), 0.5);
        }

        .progress-next-level {
          font-size: var(--text-xs);
          color: var(--color-text-muted);
          margin: 0;
          text-align: right;
        }

        /* Quick Stats */
        .quick-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-4);
        }

        .quick-stat {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-4);
          background: var(--color-bg);
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-border);
          transition: all var(--transition);
        }

        .quick-stat:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow);
          border-color: var(--color-sage);
        }

        .quick-stat-icon {
          font-size: 2.5rem;
        }

        .quick-stat-info {
          flex: 1;
        }

        .quick-stat-value {
          display: block;
          font-size: var(--text-xl);
          font-weight: var(--font-bold);
          color: var(--color-forest);
          line-height: 1.2;
          margin-bottom: var(--space-1);
        }

        .quick-stat-label {
          display: block;
          font-size: var(--text-xs);
          color: var(--color-text-muted);
        }

        /* Stats Section */
        .stats-section {
          margin-bottom: var(--space-10);
        }

        .section-title {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          font-size: var(--text-2xl);
          font-weight: var(--font-bold);
          margin-bottom: var(--space-6);
          color: var(--color-slate);
        }

        .section-icon {
          font-size: 1.5rem;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: var(--space-6);
        }

        .stat-card {
          background: var(--color-bg-elevated);
          border-radius: var(--radius-xl);
          border: 1px solid var(--color-border);
          padding: var(--space-6);
          box-shadow: var(--shadow);
          transition: all var(--transition);
        }

        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-md);
        }

        .stat-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--space-5);
        }

        .stat-icon-wrapper {
          width: 50px;
          height: 50px;
          background: var(--color-bg);
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.8rem;
        }

        .stat-badge {
          padding: var(--space-1) var(--space-3);
          border-radius: var(--radius-full);
          font-size: var(--text-xs);
          font-weight: var(--font-semibold);
        }

        .win-badge {
          background: rgba(34, 197, 94, 0.15);
          color: #22c55e;
        }

        .loss-badge {
          background: rgba(239, 68, 68, 0.15);
          color: #ef4444;
        }

        .draw-badge {
          background: rgba(var(--color-sage-rgb), 0.2);
          color: var(--color-forest);
        }

        .exp-badge {
          background: rgba(234, 179, 8, 0.15);
          color: #eab308;
        }

        .stat-value {
          font-size: 3rem;
          font-weight: var(--font-bold);
          color: var(--color-forest);
          line-height: 1;
          margin-bottom: var(--space-2);
        }

        .stat-label {
          font-size: var(--text-sm);
          color: var(--color-text-muted);
          margin-bottom: var(--space-4);
        }

        .stat-chart {
          height: 8px;
          background: var(--color-border);
          border-radius: var(--radius-full);
          overflow: hidden;
        }

        .stat-chart-fill {
          height: 100%;
          border-radius: var(--radius-full);
          transition: width 0.5s ease;
        }

        .wins-fill {
          background: linear-gradient(90deg, #22c55e, #10b981);
          box-shadow: 0 0 8px rgba(34, 197, 94, 0.5);
        }

        .losses-fill {
          background: linear-gradient(90deg, #ef4444, #dc2626);
          box-shadow: 0 0 8px rgba(239, 68, 68, 0.5);
        }

        .draws-fill {
          background: linear-gradient(90deg, var(--color-sage), var(--color-forest));
          box-shadow: 0 0 8px rgba(var(--color-sage-rgb), 0.5);
        }

        .exp-fill {
          background: linear-gradient(90deg, #eab308, #f59e0b);
          box-shadow: 0 0 8px rgba(234, 179, 8, 0.5);
        }

        /* Performance Section */
        .performance-section {
          margin-bottom: var(--space-10);
        }

        .performance-grid {
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: var(--space-8);
          background: var(--color-bg-elevated);
          border-radius: var(--radius-xl);
          border: 1px solid var(--color-border);
          padding: var(--space-8);
          box-shadow: var(--shadow);
        }

        .performance-card {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .donut-chart {
          max-width: 250px;
          height: auto;
        }

        .performance-details {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: var(--space-6);
        }

        .performance-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--space-4);
          background: var(--color-bg);
          border-radius: var(--radius-lg);
        }

        .performance-item-header {
          display: flex;
          align-items: center;
          gap: var(--space-3);
        }

        .performance-bullet {
          width: 12px;
          height: 12px;
          border-radius: 50%;
        }

        .wins-bullet {
          background: #22c55e;
        }

        .losses-bullet {
          background: #ef4444;
        }

        .draws-bullet {
          background: var(--color-sage);
        }

        .performance-label {
          font-size: var(--text-base);
          font-weight: var(--font-semibold);
          color: var(--color-slate);
        }

        .performance-stats {
          display: flex;
          align-items: center;
          gap: var(--space-4);
        }

        .performance-count {
          font-size: var(--text-xl);
          font-weight: var(--font-bold);
          color: var(--color-forest);
        }

        .performance-percent {
          font-size: var(--text-sm);
          color: var(--color-text-muted);
          background: var(--color-bg-elevated);
          padding: var(--space-1) var(--space-3);
          border-radius: var(--radius-full);
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .performance-grid {
            grid-template-columns: 1fr;
          }

          .performance-card {
            justify-content: center;
          }
        }

        @media (max-width: 768px) {
          .profile-page {
            padding: var(--space-6) 0;
          }

          .profile-content {
            grid-template-columns: 1fr;
            text-align: center;
            margin-top: -60px;
          }

          .profile-avatar-section {
            margin: 0 auto;
          }

          .avatar-wrapper {
            width: 120px;
            height: 120px;
          }

          .profile-info-section {
            padding-top: 0;
          }

          .quick-stats {
            grid-template-columns: 1fr;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .level-progress-header {
            flex-direction: column;
            align-items: flex-start;
            gap: var(--space-2);
          }

          .btn-settings {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
}
