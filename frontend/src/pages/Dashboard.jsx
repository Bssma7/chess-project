import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const BET_AMOUNTS = [
  { value: 0, label: 'Free', icon: '🎮' },
  { value: 5, label: '5', icon: '💎' },
  { value: 25, label: '25', icon: '💎' },
  { value: 250, label: '250', icon: '💎' },
  { value: 5000, label: '5K', icon: '💎' },
  { value: 50000, label: '50K', icon: '💎' },
  { value: 500000, label: '500K', icon: '💎' },
  { value: 5000000, label: '5M', icon: '💎' },
];

const GAME_TYPES = [
  { value: 'standard', label: 'Standard', icon: '♟️', time: '30 min' },
  { value: 'blitz', label: 'Blitz', icon: '⚡', time: '5 min' },
  { value: 'rapid', label: 'Rapid', icon: '⏱️', time: '15 min' },
  { value: 'bullet', label: 'Bullet', icon: '🔥', time: '1 min' },
];

export default function Dashboard() {
  const [createLoading, setCreateLoading] = useState(false);
  const [joinCode, setJoinCode] = useState('');
  const [joinLoading, setJoinLoading] = useState(false);
  const [joinError, setJoinError] = useState('');
  const [rooms, setRooms] = useState([]);
  const [roomsLoading, setRoomsLoading] = useState(true);
  const [joiningCode, setJoiningCode] = useState(null);
  
  // Create room options
  const [betAmount, setBetAmount] = useState(0);
  const [visibility, setVisibility] = useState('public');
  const [gameType, setGameType] = useState('standard');

  // Filter state
  const [filterType, setFilterType] = useState('all');
  const [filterBet, setFilterBet] = useState('all');

  const navigate = useNavigate();

  const fetchRooms = useCallback(async () => {
    setRoomsLoading(true);
    try {
      const params = {};
      if (filterType !== 'all') params.gameType = filterType;
      if (filterBet !== 'all') params.betAmount = filterBet;

      const { data } = await api.get('/rooms', { params });
      if (data.success) setRooms(data.rooms || []);
    } catch (err) {
      console.error(err);
    } finally {
      setRoomsLoading(false);
    }
  }, [filterType, filterBet]);

  useEffect(() => {
    fetchRooms();
  }, [fetchRooms]);

  const handleCreateRoom = async () => {
    setCreateLoading(true);
    try {
      const { data } = await api.post('/rooms', { betAmount, visibility, gameType });
      if (data.success && data.game) {
        navigate(`/game/${data.game._id}`);
      }
    } catch (err) {
      setJoinError(err.response?.data?.message || 'Failed to create room');
    } finally {
      setCreateLoading(false);
    }
  };

  const handleJoinRoom = async (e) => {
    e.preventDefault();
    if (!joinCode.trim()) return;
    setJoinError('');
    setJoinLoading(true);
    try {
      const { data } = await api.post('/rooms/join', { code: joinCode.trim() });
      if (data.success && data.game) {
        navigate(`/game/${data.game._id}`);
      } else setJoinError(data.message || 'Could not join room');
    } catch (err) {
      setJoinError(err.response?.data?.message || 'Could not join room');
    } finally {
      setJoinLoading(false);
    }
  };

  const handleJoinFromList = async (code) => {
    if (!code) return;
    setJoinError('');
    setJoiningCode(code);
    try {
      const { data } = await api.post('/rooms/join', { code });
      if (data.success && data.game) {
        navigate(`/game/${data.game._id}`);
      } else setJoinError(data.message || 'Could not join room');
    } catch (err) {
      setJoinError(err.response?.data?.message || 'Could not join room');
    } finally {
      setJoiningCode(null);
    }
  };

  const selectedGameType = GAME_TYPES.find(t => t.value === gameType);

  return (
    <div className="dashboard-page">
      <div className="container">
        {/* Header Section */}
        <div className="dashboard-header">
          <div className="dashboard-header-content">
            <h1 className="dashboard-title">
              <span className="title-icon">♔</span>
              Game Dashboard
            </h1>
            <p className="dashboard-subtitle">
              Create your own tournament or join exciting battles from players worldwide
            </p>
          </div>
        </div>

        {/* Main Action Cards */}
        <div className="action-cards">
          {/* Create Tournament Card */}
          <div className="action-card create-card">
            <div className="card-header">
              <div className="card-icon">
                <span>✨</span>
              </div>
              <div className="card-header-text">
                <h3 className="card-title">Create Tournament</h3>
                <p className="card-description">Set up your own game with custom settings</p>
              </div>
            </div>

            <div className="card-body">
              {/* Game Type Selection */}
              <div className="form-section">
                <label className="form-label">
                  <span className="label-icon">🎯</span>
                  Game Type
                </label>
                <div className="game-type-grid">
                  {GAME_TYPES.map((type) => (
                    <button
                      key={type.value}
                      className={`game-type-btn ${gameType === type.value ? 'active' : ''}`}
                      onClick={() => setGameType(type.value)}
                    >
                      <span className="game-type-icon">{type.icon}</span>
                      <span className="game-type-label">{type.label}</span>
                      <span className="game-type-time">{type.time}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Entry Gems Selection */}
              <div className="form-section">
                <label className="form-label">
                  <span className="label-icon">💎</span>
                  Entry Gems
                </label>
                <div className="gems-grid">
                  {BET_AMOUNTS.slice(0, 6).map((bet) => (
                    <button
                      key={bet.value}
                      className={`gems-btn ${betAmount === bet.value ? 'active' : ''}`}
                      onClick={() => setBetAmount(bet.value)}
                    >
                      <span className="gems-icon">{bet.icon}</span>
                      <span className="gems-label">{bet.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Visibility Toggle */}
              <div className="form-section">
                <label className="form-label">
                  <span className="label-icon">🔒</span>
                  Visibility
                </label>
                <div className="visibility-toggle">
                  <button
                    className={`visibility-btn ${visibility === 'public' ? 'active' : ''}`}
                    onClick={() => setVisibility('public')}
                  >
                    <svg className="visibility-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                    </svg>
                    Public
                  </button>
                  <button
                    className={`visibility-btn ${visibility === 'private' ? 'active' : ''}`}
                    onClick={() => setVisibility('private')}
                  >
                    <svg className="visibility-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                    Private
                  </button>
                </div>
              </div>

              {/* Create Button */}
              <button
                className="btn-create"
                onClick={handleCreateRoom}
                disabled={createLoading}
              >
                {createLoading ? (
                  <>
                    <span className="btn-spinner"></span>
                    Creating Tournament...
                  </>
                ) : (
                  <>
                    <span>Create Tournament</span>
                    <svg className="btn-arrow" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Join with Code Card */}
          <div className="action-card join-card">
            <div className="card-header">
              <div className="card-icon">
                <span>🔑</span>
              </div>
              <div className="card-header-text">
                <h3 className="card-title">Join with Code</h3>
                <p className="card-description">Enter a 6-character room code to join</p>
              </div>
            </div>

            <div className="card-body">
              <form onSubmit={handleJoinRoom} className="join-form">
                <div className="code-input-wrapper">
                  <input
                    type="text"
                    value={joinCode}
                    onChange={(e) => setJoinCode(e.target.value.toUpperCase().slice(0, 6))}
                    maxLength={6}
                    className="code-input"
                    aria-label="Room code"
                  />
                  <div className="code-input-decoration" aria-hidden="true">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div key={i} className={`code-slot ${joinCode.length > i ? 'filled' : ''}`}>
                        {joinCode[i] || ''}
                      </div>
                    ))}
                  </div>
                </div>

                <button type="submit" className="btn-join" disabled={joinLoading || joinCode.length !== 6}>
                  {joinLoading ? (
                    <>
                      <span className="btn-spinner"></span>
                      Joining...
                    </>
                  ) : (
                    <>
                      <svg className="btn-icon" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
                      </svg>
                      Join Tournament
                    </>
                  )}
                </button>

                {joinError && (
                  <div className="error-banner">
                    <svg className="error-icon" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {joinError}
                  </div>
                )}
              </form>

              {/* Quick Tips */}
              <div className="tips-section">
                <h4 className="tips-title">💡 Quick Tips</h4>
                <ul className="tips-list">
                  <li>Ask your friend for their room code</li>
                  <li>Codes are 6 characters (letters & numbers)</li>
                  <li>Codes expire after 30 minutes of inactivity</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Available Tournaments Section */}
        <div className="tournaments-section">
          <div className="section-header">
            <div className="section-header-content">
              <h2 className="section-title">
                <span className="section-icon">🏆</span>
                Available Tournaments
              </h2>
              <p className="section-subtitle">Join ongoing games or wait for new ones</p>
            </div>
            <button 
              className="btn-refresh" 
              onClick={fetchRooms} 
              disabled={roomsLoading}
            >
              <svg className="refresh-icon" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
              </svg>
              {roomsLoading ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>

          {/* Filters */}
          <div className="filters-container">
            <div className="filter-group">
              <label className="filter-label">Game Type:</label>
              <div className="filter-buttons">
                <button
                  className={`filter-btn ${filterType === 'all' ? 'active' : ''}`}
                  onClick={() => setFilterType('all')}
                >
                  All
                </button>
                {GAME_TYPES.map((type) => (
                  <button
                    key={type.value}
                    className={`filter-btn ${filterType === type.value ? 'active' : ''}`}
                    onClick={() => setFilterType(type.value)}
                  >
                    <span>{type.icon}</span>
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <label className="filter-label">Entry Gems:</label>
              <div className="filter-buttons">
                <button
                  className={`filter-btn ${filterBet === 'all' ? 'active' : ''}`}
                  onClick={() => setFilterBet('all')}
                >
                  All
                </button>
                {BET_AMOUNTS.slice(0, 5).map((bet) => (
                  <button
                    key={bet.value}
                    className={`filter-btn ${filterBet === bet.value ? 'active' : ''}`}
                    onClick={() => setFilterBet(bet.value)}
                  >
                    <span>{bet.icon}</span>
                    {bet.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Rooms List */}
          <div className="rooms-list">
            {roomsLoading ? (
              <div className="loading-state">
                <div className="loading-spinner"></div>
                <p>Loading tournaments...</p>
              </div>
            ) : rooms.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🎮</div>
                <h3 className="empty-title">No Tournaments Available</h3>
                <p className="empty-description">
                  Be the first to create a tournament and invite other players to join!
                </p>
              </div>
            ) : (
              <div className="rooms-grid">
                {rooms.map((room) => {
                  const roomGameType = GAME_TYPES.find(t => t.value === room.gameType);
                  return (
                    <div key={room._id} className="room-card">
                      <div className="room-header">
                        <div className="room-code-badge">
                          <span className="room-code-label">CODE:</span>
                          <span className="room-code-value">{room.code}</span>
                        </div>
                        <div className="room-type-badge">
                          <span>{roomGameType?.icon || '♟️'}</span>
                          {roomGameType?.label || room.gameType}
                        </div>
                      </div>

                      <div className="room-info">
                        <div className="room-bet">
                          <span className="room-bet-icon">💎</span>
                          <span className="room-bet-value">
                            {room.betAmount === 0 ? 'Free Entry' : `${room.betAmount.toLocaleString()} Gems`}
                          </span>
                        </div>
                        <div className="room-creator">
                          <span className="creator-label">Created by</span>
                          <span className="creator-name">
                            {room.createdBy?.name || 'Unknown'}
                          </span>
                          <span className="creator-level">Lv {room.createdBy?.level || 1}</span>
                        </div>
                      </div>

                      <button
                        className="room-join-btn"
                        onClick={() => handleJoinFromList(room.code)}
                        disabled={joiningCode !== null}
                      >
                        {joiningCode === room.code ? (
                          <>
                            <span className="btn-spinner small"></span>
                            Joining...
                          </>
                        ) : (
                          <>
                            <svg className="btn-icon" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
                            </svg>
                            Join Game
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .dashboard-page {
          min-height: 100vh;
          background: var(--color-bg);
          padding: var(--space-8) 0 var(--space-12);
        }

        /* Header */
        .dashboard-header {
          margin-bottom: var(--space-10);
          text-align: center;
        }

        .dashboard-header-content {
          max-width: 700px;
          margin: 0 auto;
        }

        .dashboard-title {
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
          filter: drop-shadow(0 2px 4px rgba(0,0,0,0.1));
        }

        .dashboard-subtitle {
          font-size: var(--text-lg);
          color: var(--color-text-muted);
          line-height: 1.6;
        }

        /* Action Cards */
        .action-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
          gap: var(--space-8);
          margin-bottom: var(--space-12);
        }

        .action-card {
          background: var(--color-bg-elevated);
          border-radius: var(--radius-xl);
          border: 1px solid var(--color-border);
          box-shadow: var(--shadow);
          overflow: hidden;
          transition: all var(--transition);
        }

        .action-card:hover {
          box-shadow: var(--shadow-md);
          transform: translateY(-4px);
        }

        .card-header {
          display: flex;
          align-items: flex-start;
          gap: var(--space-4);
          padding: var(--space-8);
          background: linear-gradient(135deg, rgba(var(--color-sage-rgb), 0.1), rgba(var(--color-forest-rgb), 0.05));
          border-bottom: 1px solid var(--color-border);
        }

        .card-icon {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, var(--color-forest), var(--color-sage));
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          box-shadow: var(--shadow-md);
          flex-shrink: 0;
        }

        .card-header-text {
          flex: 1;
        }

        .card-title {
          font-size: var(--text-xl);
          font-weight: var(--font-bold);
          margin: 0 0 var(--space-2);
          color: var(--color-slate);
        }

        .card-description {
          font-size: var(--text-sm);
          color: var(--color-text-muted);
          margin: 0;
          line-height: 1.5;
        }

        .card-body {
          padding: var(--space-8);
        }

        /* Form Sections */
        .form-section {
          margin-bottom: var(--space-6);
        }

        .form-section:last-of-type {
          margin-bottom: var(--space-8);
        }

        .form-label {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--text-base);
          font-weight: var(--font-semibold);
          color: var(--color-slate);
          margin-bottom: var(--space-4);
        }

        .label-icon {
          font-size: 1.2rem;
        }

        /* Game Type Grid */
        .game-type-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--space-3);
        }

        .game-type-btn {
          padding: var(--space-4);
          background: var(--color-bg);
          border: 2px solid var(--color-border);
          border-radius: var(--radius-lg);
          cursor: pointer;
          transition: all var(--transition);
          text-align: center;
          font-family: var(--font-sans);
        }

        .game-type-btn:hover {
          border-color: var(--color-sage);
          transform: translateY(-2px);
          box-shadow: var(--shadow);
        }

        .game-type-btn.active {
          background: linear-gradient(135deg, var(--color-forest), var(--color-sage));
          border-color: var(--color-forest);
          color: white;
        }

        .game-type-icon {
          display: block;
          font-size: 2rem;
          margin-bottom: var(--space-2);
        }

        .game-type-label {
          display: block;
          font-size: var(--text-base);
          font-weight: var(--font-semibold);
          margin-bottom: var(--space-1);
        }

        .game-type-time {
          display: block;
          font-size: var(--text-xs);
          opacity: 0.8;
        }

        /* Gems Grid */
        .gems-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-3);
        }

        .gems-btn {
          padding: var(--space-3) var(--space-4);
          background: var(--color-bg);
          border: 2px solid var(--color-border);
          border-radius: var(--radius-lg);
          cursor: pointer;
          transition: all var(--transition);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-2);
          font-family: var(--font-sans);
          font-weight: var(--font-semibold);
        }

        .gems-btn:hover {
          border-color: var(--color-sage);
          transform: scale(1.05);
        }

        .gems-btn.active {
          background: var(--color-forest);
          border-color: var(--color-forest);
          color: white;
        }

        .gems-icon {
          font-size: 1.2rem;
        }

        /* Visibility Toggle */
        .visibility-toggle {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-3);
        }

        .visibility-btn {
          padding: var(--space-4);
          background: var(--color-bg);
          border: 2px solid var(--color-border);
          border-radius: var(--radius-lg);
          cursor: pointer;
          transition: all var(--transition);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-2);
          font-family: var(--font-sans);
          font-weight: var(--font-semibold);
        }

        .visibility-btn:hover {
          border-color: var(--color-sage);
        }

        .visibility-btn.active {
          background: var(--color-forest);
          border-color: var(--color-forest);
          color: white;
        }

        .visibility-icon {
          width: 20px;
          height: 20px;
        }

        /* Create Button */
        .btn-create {
          width: 100%;
          padding: var(--space-4) var(--space-6);
          background: linear-gradient(135deg, var(--color-forest), var(--color-sage));
          color: white;
          border: none;
          border-radius: var(--radius-lg);
          font-size: var(--text-lg);
          font-weight: var(--font-bold);
          cursor: pointer;
          transition: all var(--transition);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-2);
          box-shadow: var(--shadow-md);
        }

        .btn-create:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
        }

        .btn-create:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .btn-arrow {
          width: 20px;
          height: 20px;
          transition: transform var(--transition);
        }

        .btn-create:hover .btn-arrow {
          transform: translateX(4px);
        }

        /* Join Card Specific */
        .join-form {
          display: flex;
          flex-direction: column;
          gap: var(--space-6);
        }

        .code-input-wrapper {
          position: relative;
          min-height: 80px;
        }

        /* Input first in stack - receives focus/clicks, text fully hidden */
        .code-input {
          position: absolute;
          inset: 0;
          width: 100%;
          padding: var(--space-5);
          background: transparent;
          border: 2px solid var(--color-border);
          border-radius: var(--radius-lg);
          font-size: var(--text-2xl);
          font-weight: var(--font-bold);
          text-align: center;
          letter-spacing: 0.5em;
          text-transform: uppercase;
          color: transparent;
          -webkit-text-fill-color: transparent;
          caret-color: var(--color-forest);
          font-family: monospace;
          z-index: 0;
        }

        .code-input::placeholder {
          color: transparent;
        }

        .code-input:focus {
          outline: none;
          border-color: var(--color-forest);
          box-shadow: 0 0 0 3px rgba(var(--color-forest-rgb), 0.2);
        }

        /* Decoration on top - displays typed chars in slots, blocks any input text bleed */
        .code-input-decoration {
          position: absolute;
          inset: 0;
          display: flex;
          gap: var(--space-2);
          padding: var(--space-5);
          pointer-events: none;
          justify-content: center;
          align-items: center;
          z-index: 1;
        }

        .code-slot {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--color-bg);
          border: 2px solid var(--color-border);
          border-radius: var(--radius);
          font-size: var(--text-xl);
          font-weight: var(--font-bold);
          color: var(--color-forest);
          font-family: monospace;
          transition: all var(--transition);
        }

        .code-slot.filled {
          border-color: var(--color-forest);
          background: rgba(var(--color-sage-rgb), 0.1);
        }

        .btn-join {
          width: 100%;
          padding: var(--space-4) var(--space-6);
          background: var(--color-forest);
          color: white;
          border: none;
          border-radius: var(--radius-lg);
          font-size: var(--text-lg);
          font-weight: var(--font-semibold);
          cursor: pointer;
          transition: all var(--transition);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-2);
        }

        .btn-join:hover:not(:disabled) {
          background: var(--color-primary-hover);
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .btn-join:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .btn-icon {
          width: 20px;
          height: 20px;
        }

        .error-banner {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-3) var(--space-4);
          background: rgba(185, 28, 28, 0.1);
          border: 1px solid rgba(185, 28, 28, 0.3);
          border-radius: var(--radius-lg);
          color: #b91c1c;
          font-size: var(--text-sm);
        }

        .error-icon {
          width: 18px;
          height: 18px;
          flex-shrink: 0;
        }

        /* Tips Section */
        .tips-section {
          margin-top: var(--space-6);
          padding: var(--space-5);
          background: rgba(var(--color-sage-rgb), 0.08);
          border-radius: var(--radius-lg);
          border: 1px solid rgba(var(--color-sage-rgb), 0.2);
        }

        .tips-title {
          font-size: var(--text-base);
          font-weight: var(--font-semibold);
          margin: 0 0 var(--space-3);
          color: var(--color-forest);
        }

        .tips-list {
          margin: 0;
          padding-left: var(--space-5);
          font-size: var(--text-sm);
          color: var(--color-text-muted);
          line-height: 1.8;
        }

        /* Tournaments Section */
        .tournaments-section {
          margin-top: var(--space-12);
        }

        .section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: var(--space-8);
          gap: var(--space-4);
          flex-wrap: wrap;
        }

        .section-header-content {
          flex: 1;
        }

        .section-title {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          font-size: var(--text-2xl);
          font-weight: var(--font-bold);
          margin: 0 0 var(--space-2);
          color: var(--color-slate);
        }

        .section-icon {
          font-size: 1.5rem;
        }

        .section-subtitle {
          font-size: var(--text-base);
          color: var(--color-text-muted);
          margin: 0;
        }

        .btn-refresh {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-3) var(--space-5);
          background: var(--color-bg-elevated);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          font-size: var(--text-sm);
          font-weight: var(--font-medium);
          cursor: pointer;
          transition: all var(--transition);
          color: var(--color-text);
        }

        .btn-refresh:hover:not(:disabled) {
          border-color: var(--color-sage);
          background: var(--color-bg-soft);
        }

        .btn-refresh:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .refresh-icon {
          width: 18px;
          height: 18px;
        }

        /* Filters */
        .filters-container {
          background: var(--color-bg-elevated);
          padding: var(--space-6);
          border-radius: var(--radius-xl);
          border: 1px solid var(--color-border);
          margin-bottom: var(--space-8);
          display: flex;
          flex-direction: column;
          gap: var(--space-6);
        }

        .filter-group {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }

        .filter-label {
          font-size: var(--text-sm);
          font-weight: var(--font-semibold);
          color: var(--color-slate);
        }

        .filter-buttons {
          display: flex;
          gap: var(--space-2);
          flex-wrap: wrap;
        }

        .filter-btn {
          padding: var(--space-2) var(--space-4);
          background: var(--color-bg);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          font-size: var(--text-sm);
          font-weight: var(--font-medium);
          cursor: pointer;
          transition: all var(--transition);
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-family: var(--font-sans);
        }

        .filter-btn:hover {
          border-color: var(--color-sage);
          background: var(--color-bg-soft);
        }

        .filter-btn.active {
          background: var(--color-forest);
          border-color: var(--color-forest);
          color: white;
        }

        /* Rooms List */
        .rooms-list {
          min-height: 200px;
        }

        .loading-state,
        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: var(--space-12);
          text-align: center;
        }

        .loading-spinner,
        .btn-spinner {
          width: 24px;
          height: 24px;
          border: 3px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        .btn-spinner.small {
          width: 16px;
          height: 16px;
          border-width: 2px;
        }

        .loading-spinner {
          border-color: var(--color-border);
          border-top-color: var(--color-forest);
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .loading-state p,
        .empty-description {
          color: var(--color-text-muted);
          margin-top: var(--space-4);
        }

        .empty-icon {
          font-size: 5rem;
          margin-bottom: var(--space-4);
          opacity: 0.5;
        }

        .empty-title {
          font-size: var(--text-xl);
          font-weight: var(--font-bold);
          margin: 0 0 var(--space-3);
          color: var(--color-slate);
        }

        .empty-description {
          max-width: 400px;
          line-height: 1.6;
        }

        /* Rooms Grid */
        .rooms-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: var(--space-6);
        }

        .room-card {
          background: var(--color-bg-elevated);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-xl);
          padding: var(--space-6);
          transition: all var(--transition);
          box-shadow: var(--shadow);
        }

        .room-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-md);
          border-color: var(--color-sage);
        }

        .room-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--space-5);
          padding-bottom: var(--space-4);
          border-bottom: 1px solid var(--color-border);
        }

        .room-code-badge {
          display: flex;
          flex-direction: column;
          gap: var(--space-1);
        }

        .room-code-label {
          font-size: var(--text-xs);
          color: var(--color-text-muted);
          font-weight: var(--font-medium);
        }

        .room-code-value {
          font-size: var(--text-xl);
          font-weight: var(--font-bold);
          color: var(--color-forest);
          letter-spacing: 0.1em;
          font-family: monospace;
        }

        .room-type-badge {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-4);
          background: rgba(var(--color-sage-rgb), 0.15);
          border-radius: var(--radius-full);
          font-size: var(--text-sm);
          font-weight: var(--font-semibold);
          color: var(--color-forest);
        }

        .room-info {
          margin-bottom: var(--space-5);
        }

        .room-bet {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          margin-bottom: var(--space-3);
        }

        .room-bet-icon {
          font-size: 1.5rem;
        }

        .room-bet-value {
          font-size: var(--text-base);
          font-weight: var(--font-semibold);
          color: var(--color-slate);
        }

        .room-creator {
          display: flex;
          flex-direction: column;
          gap: var(--space-1);
          padding: var(--space-3);
          background: var(--color-bg);
          border-radius: var(--radius);
        }

        .creator-label {
          font-size: var(--text-xs);
          color: var(--color-text-muted);
        }

        .creator-name {
          font-size: var(--text-base);
          font-weight: var(--font-semibold);
          color: var(--color-slate);
        }

        .creator-level {
          font-size: var(--text-xs);
          color: var(--color-forest);
          font-weight: var(--font-medium);
        }

        .room-join-btn {
          width: 100%;
          padding: var(--space-3) var(--space-5);
          background: var(--color-forest);
          color: white;
          border: none;
          border-radius: var(--radius-lg);
          font-size: var(--text-base);
          font-weight: var(--font-semibold);
          cursor: pointer;
          transition: all var(--transition);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-2);
        }

        .room-join-btn:hover:not(:disabled) {
          background: var(--color-primary-hover);
          transform: translateY(-2px);
          box-shadow: var(--shadow);
        }

        .room-join-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .dashboard-page {
            padding: var(--space-6) 0;
          }

          .action-cards {
            grid-template-columns: 1fr;
          }

          .game-type-grid {
            grid-template-columns: 1fr;
          }

          .gems-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .rooms-grid {
            grid-template-columns: 1fr;
          }

          .section-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .btn-refresh {
            width: 100%;
            justify-content: center;
          }

          .filter-buttons {
            overflow-x: auto;
            flex-wrap: nowrap;
            padding-bottom: var(--space-2);
          }

          .filter-btn {
            white-space: nowrap;
          }
        }
      `}</style>
    </div>
  );
}
