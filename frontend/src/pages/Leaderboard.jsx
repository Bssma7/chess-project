import { useState, useEffect } from 'react';
import api from '../services/api';

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('wins');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchLeaderboard();
  }, [sortBy]);

  const fetchLeaderboard = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get(`/auth/leaderboard?sortBy=${sortBy}&limit=100`);
      if (data.success) {
        setLeaderboard(data.leaderboard);
      }
    } catch (err) {
      setError('Failed to load leaderboard');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getMedalIcon = (rank) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  const getMedalClass = (rank) => {
    if (rank === 1) return 'gold';
    if (rank === 2) return 'silver';
    if (rank === 3) return 'bronze';
    return '';
  };

  if (loading) {
    return (
      <div className="leaderboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading leaderboard...</p>

        <style>{`
          .leaderboard-loading {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 60vh;
            gap: var(--space-4);
          }

          .loading-spinner {
            width: 60px;
            height: 60px;
            border: 4px solid var(--color-border);
            border-top-color: var(--color-forest);
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
          }

          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div className="leaderboard-error">
        <div className="error-icon">⚠️</div>
        <h2>{error}</h2>
        <button onClick={fetchLeaderboard} className="btn btn-primary">
          Try Again
        </button>

        <style>{`
          .leaderboard-error {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 60vh;
            gap: var(--space-4);
          }

          .error-icon {
            font-size: 5rem;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="leaderboard-page">
      <div className="container">
        {/* Header */}
        <div className="leaderboard-header">
          <div className="header-content">
            <h1 className="page-title">
              <span className="title-icon">🏆</span>
              Leaderboard
            </h1>
            <p className="page-subtitle">
              Top players competing for glory and dominance
            </p>
          </div>

          {/* Sort Options */}
          <div className="sort-container">
            <label className="sort-label">Sort by:</label>
            <div className="sort-buttons">
              <button
                className={`sort-btn ${sortBy === 'wins' ? 'active' : ''}`}
                onClick={() => setSortBy('wins')}
              >
                <svg className="sort-icon" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                Most Wins
              </button>
              <button
                className={`sort-btn ${sortBy === 'level' ? 'active' : ''}`}
                onClick={() => setSortBy('level')}
              >
                <svg className="sort-icon" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                </svg>
                Highest Level
              </button>
              <button
                className={`sort-btn ${sortBy === 'exp' ? 'active' : ''}`}
                onClick={() => setSortBy('exp')}
              >
                <svg className="sort-icon" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
                Most XP
              </button>
            </div>
          </div>
        </div>

        {/* Top 3 Podium */}
        {leaderboard.length >= 3 && (
          <div className="podium-section">
            <div className="podium-container">
              {/* 2nd Place */}
              <div className="podium-item second">
                <div className="podium-card">
                  <div className="podium-rank">
                    <span className="medal">🥈</span>
                    <span className="rank-number">#2</span>
                  </div>
                  <div className="podium-avatar">
                    {leaderboard[1].avatar ? (
                      <img src={`http://localhost:5000${leaderboard[1].avatar}`} alt={leaderboard[1].name} />
                    ) : (
                      <div className="avatar-placeholder">
                        {leaderboard[1].name.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>
                  <h3 className="podium-name">{leaderboard[1].name}</h3>
                  <div className="podium-stats">
                    <div className="stat-item">
                      <span className="stat-icon">🏆</span>
                      <span className="stat-value">{leaderboard[1].wins}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-icon">⭐</span>
                      <span className="stat-value">Lv {leaderboard[1].level}</span>
                    </div>
                  </div>
                </div>
                <div className="podium-stand second-stand">
                  <span className="stand-text">2nd</span>
                </div>
              </div>

              {/* 1st Place */}
              <div className="podium-item first">
                <div className="podium-card">
                  <div className="crown-icon">👑</div>
                  <div className="podium-rank">
                    <span className="medal">🥇</span>
                    <span className="rank-number">#1</span>
                  </div>
                  <div className="podium-avatar champion">
                    {leaderboard[0].avatar ? (
                      <img src={`http://localhost:5000${leaderboard[0].avatar}`} alt={leaderboard[0].name} />
                    ) : (
                      <div className="avatar-placeholder">
                        {leaderboard[0].name.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>
                  <h3 className="podium-name">{leaderboard[0].name}</h3>
                  <div className="podium-stats">
                    <div className="stat-item">
                      <span className="stat-icon">🏆</span>
                      <span className="stat-value">{leaderboard[0].wins}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-icon">⭐</span>
                      <span className="stat-value">Lv {leaderboard[0].level}</span>
                    </div>
                  </div>
                </div>
                <div className="podium-stand first-stand">
                  <span className="stand-text">1st</span>
                </div>
              </div>

              {/* 3rd Place */}
              <div className="podium-item third">
                <div className="podium-card">
                  <div className="podium-rank">
                    <span className="medal">🥉</span>
                    <span className="rank-number">#3</span>
                  </div>
                  <div className="podium-avatar">
                    {leaderboard[2].avatar ? (
                      <img src={`http://localhost:5000${leaderboard[2].avatar}`} alt={leaderboard[2].name} />
                    ) : (
                      <div className="avatar-placeholder">
                        {leaderboard[2].name.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>
                  <h3 className="podium-name">{leaderboard[2].name}</h3>
                  <div className="podium-stats">
                    <div className="stat-item">
                      <span className="stat-icon">🏆</span>
                      <span className="stat-value">{leaderboard[2].wins}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-icon">⭐</span>
                      <span className="stat-value">Lv {leaderboard[2].level}</span>
                    </div>
                  </div>
                </div>
                <div className="podium-stand third-stand">
                  <span className="stand-text">3rd</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Full Leaderboard Table */}
        <div className="leaderboard-table-section">
          <h2 className="section-title">
            <span className="section-icon">📊</span>
            Full Rankings
          </h2>

          <div className="table-container">
            <table className="leaderboard-table">
              <thead>
                <tr>
                  <th className="rank-col">Rank</th>
                  <th className="player-col">Player</th>
                  <th className="stats-col">Level</th>
                  <th className="stats-col">XP</th>
                  <th className="stats-col">Wins</th>
                  <th className="stats-col">Losses</th>
                  <th className="stats-col">Draws</th>
                  <th className="stats-col">Win Rate</th>
                  <th className="stats-col">Gems</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((player) => (
                  <tr key={player.id} className={`player-row ${getMedalClass(player.rank)}`}>
                    <td className="rank-cell">
                      <span className="rank-badge">{getMedalIcon(player.rank)}</span>
                    </td>
                    <td className="player-cell">
                      <div className="player-info">
                        <div className="player-avatar-small">
                          {player.avatar ? (
                            <img src={`http://localhost:5000${player.avatar}`} alt={player.name} />
                          ) : (
                            <div className="avatar-placeholder-small">
                              {player.name.charAt(0).toUpperCase()}
                            </div>
                          )}
                        </div>
                        <span className="player-name">{player.name}</span>
                      </div>
                    </td>
                    <td className="stats-cell">
                      <span className="stat-badge level-badge">Lv {player.level}</span>
                    </td>
                    <td className="stats-cell">{player.exp.toLocaleString()}</td>
                    <td className="stats-cell">
                      <span className="stat-highlight wins">{player.wins}</span>
                    </td>
                    <td className="stats-cell">
                      <span className="stat-highlight losses">{player.losses}</span>
                    </td>
                    <td className="stats-cell">{player.draws}</td>
                    <td className="stats-cell">
                      <span className="stat-badge winrate-badge">{player.winRate}%</span>
                    </td>
                    <td className="stats-cell">
                      <span className="gems-value">💎 {player.gems.toLocaleString()}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {leaderboard.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">📊</div>
              <h3>No players yet</h3>
              <p>Be the first to appear on the leaderboard!</p>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .leaderboard-page {
          min-height: 100vh;
          background: var(--color-bg);
          padding: var(--space-8) 0 var(--space-12);
        }

        /* Header */
        .leaderboard-header {
          margin-bottom: var(--space-12);
        }

        .header-content {
          text-align: center;
          margin-bottom: var(--space-8);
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
          animation: bounce 2s ease-in-out infinite;
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .page-subtitle {
          font-size: var(--text-lg);
          color: var(--color-text-muted);
        }

        /* Sort Container */
        .sort-container {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-4);
          flex-wrap: wrap;
        }

        .sort-label {
          font-size: var(--text-base);
          font-weight: var(--font-semibold);
          color: var(--color-slate);
        }

        .sort-buttons {
          display: flex;
          gap: var(--space-3);
          flex-wrap: wrap;
        }

        .sort-btn {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-3) var(--space-5);
          background: var(--color-bg-elevated);
          border: 2px solid var(--color-border);
          border-radius: var(--radius-lg);
          font-size: var(--text-sm);
          font-weight: var(--font-semibold);
          cursor: pointer;
          transition: all var(--transition);
          font-family: var(--font-sans);
          color: var(--color-text);
        }

        .sort-btn:hover {
          border-color: var(--color-sage);
          transform: translateY(-2px);
          box-shadow: var(--shadow);
        }

        .sort-btn.active {
          background: linear-gradient(135deg, var(--color-forest), var(--color-sage));
          border-color: var(--color-forest);
          color: white;
        }

        .sort-icon {
          width: 18px;
          height: 18px;
        }

        /* Podium Section */
        .podium-section {
          margin-bottom: var(--space-16);
        }

        .podium-container {
          display: flex;
          align-items: flex-end;
          justify-content: center;
          gap: var(--space-6);
          max-width: 900px;
          margin: 0 auto;
        }

        .podium-item {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          max-width: 280px;
        }

        .podium-card {
          background: var(--color-bg-elevated);
          border-radius: var(--radius-xl);
          border: 2px solid var(--color-border);
          padding: var(--space-6);
          width: 100%;
          text-align: center;
          position: relative;
          transition: all var(--transition);
          box-shadow: var(--shadow);
        }

        .podium-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-lg);
        }

        .first .podium-card {
          border-color: #ffd700;
          box-shadow: 0 8px 24px rgba(255, 215, 0, 0.3);
        }

        .second .podium-card {
          border-color: #c0c0c0;
        }

        .third .podium-card {
          border-color: #cd7f32;
        }

        .crown-icon {
          position: absolute;
          top: -30px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 3rem;
          animation: float 3s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(-10px); }
        }

        .podium-rank {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-2);
          margin-bottom: var(--space-4);
        }

        .medal {
          font-size: 2.5rem;
        }

        .rank-number {
          font-size: var(--text-lg);
          font-weight: var(--font-bold);
          color: var(--color-forest);
        }

        .podium-avatar {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          margin: 0 auto var(--space-4);
          overflow: hidden;
          border: 4px solid var(--color-border);
          box-shadow: var(--shadow-md);
        }

        .podium-avatar.champion {
          width: 120px;
          height: 120px;
          border-color: #ffd700;
          border-width: 5px;
          box-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
        }

        .podium-avatar img,
        .avatar-placeholder {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .avatar-placeholder {
          background: linear-gradient(135deg, rgba(var(--color-sage-rgb), 0.3), rgba(var(--color-forest-rgb), 0.3));
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.5rem;
          font-weight: var(--font-bold);
          color: var(--color-forest);
        }

        .champion .avatar-placeholder {
          font-size: 3rem;
        }

        .podium-name {
          font-size: var(--text-lg);
          font-weight: var(--font-bold);
          margin-bottom: var(--space-4);
          color: var(--color-slate);
        }

        .podium-stats {
          display: flex;
          justify-content: center;
          gap: var(--space-4);
        }

        .stat-item {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }

        .stat-icon {
          font-size: 1.2rem;
        }

        .stat-value {
          font-size: var(--text-base);
          font-weight: var(--font-semibold);
          color: var(--color-forest);
        }

        /* Podium Stand */
        .podium-stand {
          width: 100%;
          padding: var(--space-4);
          margin-top: var(--space-4);
          border-radius: var(--radius-lg);
          text-align: center;
          font-weight: var(--font-bold);
          color: white;
        }

        .first-stand {
          background: linear-gradient(135deg, #ffd700, #ffed4e);
          height: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .second-stand {
          background: linear-gradient(135deg, #c0c0c0, #e8e8e8);
          height: 90px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .third-stand {
          background: linear-gradient(135deg, #cd7f32, #e89e66);
          height: 70px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .stand-text {
          font-size: var(--text-2xl);
        }

        /* Table Section */
        .leaderboard-table-section {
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

        .table-container {
          background: var(--color-bg-elevated);
          border-radius: var(--radius-xl);
          border: 1px solid var(--color-border);
          overflow: hidden;
          box-shadow: var(--shadow);
        }

        .leaderboard-table {
          width: 100%;
          border-collapse: collapse;
        }

        .leaderboard-table thead {
          background: linear-gradient(135deg, rgba(var(--color-sage-rgb), 0.2), rgba(var(--color-forest-rgb), 0.1));
        }

        .leaderboard-table th {
          padding: var(--space-4);
          text-align: left;
          font-size: var(--text-sm);
          font-weight: var(--font-semibold);
          color: var(--color-forest);
          border-bottom: 2px solid var(--color-border);
        }

        .leaderboard-table td {
          padding: var(--space-4);
          border-bottom: 1px solid var(--color-border);
        }

        .player-row {
          transition: all var(--transition);
        }

        .player-row:hover {
          background: rgba(var(--color-sage-rgb), 0.05);
        }

        .player-row.gold {
          background: rgba(255, 215, 0, 0.05);
        }

        .player-row.silver {
          background: rgba(192, 192, 192, 0.05);
        }

        .player-row.bronze {
          background: rgba(205, 127, 50, 0.05);
        }

        .rank-col {
          width: 80px;
        }

        .player-col {
          min-width: 200px;
        }

        .stats-col {
          min-width: 100px;
          text-align: center;
        }

        .rank-cell {
          text-align: center;
        }

        .rank-badge {
          display: inline-block;
          padding: var(--space-2) var(--space-3);
          background: var(--color-bg);
          border-radius: var(--radius-lg);
          font-weight: var(--font-bold);
          font-size: var(--text-base);
        }

        .player-info {
          display: flex;
          align-items: center;
          gap: var(--space-3);
        }

        .player-avatar-small {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          overflow: hidden;
          border: 2px solid var(--color-border);
          flex-shrink: 0;
        }

        .player-avatar-small img,
        .avatar-placeholder-small {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .avatar-placeholder-small {
          background: linear-gradient(135deg, rgba(var(--color-sage-rgb), 0.3), rgba(var(--color-forest-rgb), 0.3));
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: var(--text-base);
          font-weight: var(--font-bold);
          color: var(--color-forest);
        }

        .player-name {
          font-weight: var(--font-semibold);
          color: var(--color-slate);
        }

        .stats-cell {
          text-align: center;
          color: var(--color-text-muted);
        }

        .stat-badge {
          display: inline-block;
          padding: var(--space-1) var(--space-3);
          border-radius: var(--radius-full);
          font-size: var(--text-xs);
          font-weight: var(--font-semibold);
        }

        .level-badge {
          background: rgba(var(--color-sage-rgb), 0.2);
          color: var(--color-forest);
        }

        .winrate-badge {
          background: rgba(34, 197, 94, 0.15);
          color: #22c55e;
        }

        .stat-highlight {
          font-weight: var(--font-bold);
        }

        .stat-highlight.wins {
          color: #22c55e;
        }

        .stat-highlight.losses {
          color: #ef4444;
        }

        .gems-value {
          color: var(--color-forest);
          font-weight: var(--font-semibold);
        }

        /* Empty State */
        .empty-state {
          text-align: center;
          padding: var(--space-12);
        }

        .empty-icon {
          font-size: 5rem;
          margin-bottom: var(--space-4);
          opacity: 0.5;
        }

        .empty-state h3 {
          font-size: var(--text-xl);
          margin-bottom: var(--space-2);
          color: var(--color-slate);
        }

        .empty-state p {
          color: var(--color-text-muted);
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .podium-container {
            flex-direction: column;
            align-items: center;
          }

          .podium-item {
            max-width: 100%;
            width: 100%;
          }

          .first {
            order: 1;
          }

          .second {
            order: 2;
          }

          .third {
            order: 3;
          }

          .table-container {
            overflow-x: auto;
          }

          .leaderboard-table {
            min-width: 800px;
          }
        }

        @media (max-width: 768px) {
          .leaderboard-page {
            padding: var(--space-6) 0;
          }

          .sort-container {
            flex-direction: column;
          }

          .sort-buttons {
            width: 100%;
          }

          .sort-btn {
            flex: 1;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
}
