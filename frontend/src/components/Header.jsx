import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';

export default function Header() {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  // Close modal on Escape key and prevent body scroll when open
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') setLogoutModalOpen(false);
    };
    if (logoutModalOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [logoutModalOpen]);

  const handleConfirmLogout = () => {
    logout();
    setLogoutModalOpen(false);
  };

  return (
    <>
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="header-logo">
          <span className="header-logo-icon">♔</span>
          Chess Platform
        </Link>
        
        {/* Mobile Menu Toggle */}
        <button 
          className="mobile-menu-toggle" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>

        <nav className={`header-nav ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          {user ? (
            <>
              <Link to="/dashboard" className="header-link" onClick={() => setMobileMenuOpen(false)}>
                Dashboard
              </Link>
              <Link to="/leaderboard" className="header-link" onClick={() => setMobileMenuOpen(false)}>
                Leaderboard
              </Link>
              <Link to="/profile" className="header-link" onClick={() => setMobileMenuOpen(false)}>
                Profile
              </Link>
              <span className="header-gems">💎 {user.gems || 0}</span>
              <span className="header-user">{user.name}</span>
              <button 
                type="button" 
                className="btn btn-secondary btn-sm" 
                onClick={() => {
                  setLogoutModalOpen(true);
                  setMobileMenuOpen(false);
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/about" className="header-link" onClick={() => setMobileMenuOpen(false)}>
                About
              </Link>
              <Link to="/features" className="header-link" onClick={() => setMobileMenuOpen(false)}>
                Features
              </Link>
              <Link to="/team" className="header-link" onClick={() => setMobileMenuOpen(false)}>
                Team
              </Link>
              <Link to="/leaderboard" className="header-link" onClick={() => setMobileMenuOpen(false)}>
                Leaderboard
              </Link>
              <div className="header-divider"></div>
              <Link to="/login" className="header-link" onClick={() => setMobileMenuOpen(false)}>
                Login
              </Link>
              <Link to="/register" className="btn btn-primary" onClick={() => setMobileMenuOpen(false)}>
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
      <style>{`
        .header {
          background: var(--color-bg-elevated);
          border-bottom: 1px solid var(--color-border);
          padding: var(--space-3) var(--space-4);
          position: sticky;
          top: 0;
          z-index: 100;
          backdrop-filter: blur(12px);
        }
        .header-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .header-logo {
          display: inline-flex;
          align-items: center;
          gap: var(--space-2);
          font-weight: var(--font-bold);
          font-size: var(--text-lg);
          color: var(--color-forest);
          text-decoration: none;
          letter-spacing: -0.02em;
        }
        .header-logo:hover { color: var(--color-primary-hover); }
        .header-logo-icon {
          font-size: 1.5rem;
          line-height: 1;
        }
        
        /* Mobile Menu Toggle */
        .mobile-menu-toggle {
          display: none;
          background: none;
          border: none;
          font-size: var(--text-2xl);
          color: var(--color-text);
          cursor: pointer;
          padding: var(--space-2);
          z-index: 101;
        }
        
        .header-nav {
          display: flex;
          gap: var(--space-4);
          align-items: center;
        }
        .header-link {
          font-weight: var(--font-medium);
          font-size: var(--text-sm);
          color: var(--color-text);
          position: relative;
          transition: color 0.2s ease;
        }
        .header-link:hover { 
          color: var(--color-forest); 
        }
        .header-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--color-forest);
          transform: scaleX(0);
          transition: transform 0.2s ease;
        }
        .header-link:hover::after {
          transform: scaleX(1);
        }
        .header-divider {
          width: 1px;
          height: 24px;
          background: var(--color-border);
          margin: 0 var(--space-2);
        }
        .header-gems {
          color: var(--color-forest);
          font-size: var(--text-sm);
          font-weight: var(--font-semibold);
        }
        .header-user {
          color: var(--color-text-muted);
          font-size: var(--text-sm);
        }
        .btn-sm { 
          padding: var(--space-2) var(--space-4); 
          font-size: var(--text-xs); 
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .mobile-menu-toggle {
            display: block;
          }
          
          .header-nav {
            position: fixed;
            top: 0;
            right: -100%;
            height: 100vh;
            width: 280px;
            background: var(--color-bg-elevated);
            border-left: 1px solid var(--color-border);
            flex-direction: column;
            padding: var(--space-16) var(--space-6) var(--space-6);
            transition: right 0.3s ease;
            box-shadow: -4px 0 12px rgba(0, 0, 0, 0.1);
            gap: var(--space-3);
            align-items: stretch;
          }
          
          .header-nav.mobile-open {
            right: 0;
          }
          
          .header-link {
            padding: var(--space-3);
            border-radius: var(--radius-md);
            text-align: center;
          }
          
          .header-link:hover {
            background: var(--color-surface);
          }
          
          .header-link::after {
            display: none;
          }
          
          .header-divider {
            width: 100%;
            height: 1px;
            margin: var(--space-2) 0;
          }
          
          .header-gems,
          .header-user {
            text-align: center;
            padding: var(--space-2);
          }
          
          .btn-primary,
          .btn-secondary {
            width: 100%;
            justify-content: center;
          }
        }

        /* Logout modal overlay */
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(var(--color-slate-rgb), 0.4);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: var(--space-4);
          animation: modalFadeIn 0.2s ease;
        }
        @keyframes modalFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .modal-content {
          background: var(--color-bg-elevated);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: var(--space-6);
          max-width: 360px;
          width: 100%;
          box-shadow: var(--shadow-lg);
          animation: modalSlideIn 0.25s ease;
        }
        @keyframes modalSlideIn {
          from { 
            opacity: 0; 
            transform: scale(0.95) translateY(-10px);
          }
          to { 
            opacity: 1; 
            transform: scale(1) translateY(0);
          }
        }

        .modal-title {
          margin: 0 0 var(--space-3);
          font-size: var(--text-xl);
          font-weight: var(--font-semibold);
          color: var(--color-slate);
        }

        .modal-message {
          margin: 0 0 var(--space-5);
          font-size: var(--text-sm);
          color: var(--color-text-muted);
          line-height: 1.5;
        }

        .modal-actions {
          display: flex;
          gap: var(--space-3);
          justify-content: flex-end;
        }
      `}</style>
    </header>

    {/* Logout confirmation modal */}
    {logoutModalOpen && (
      <div 
        className="modal-overlay" 
        onClick={() => setLogoutModalOpen(false)}
        role="dialog"
        aria-modal="true"
        aria-labelledby="logout-modal-title"
      >
        <div 
          className="modal-content" 
          onClick={(e) => e.stopPropagation()}
        >
          <h3 id="logout-modal-title" className="modal-title">Logout</h3>
          <p className="modal-message">Are you sure you want to logout?</p>
          <div className="modal-actions">
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={() => setLogoutModalOpen(false)}
            >
              Cancel
            </button>
            <button 
              type="button" 
              className="btn btn-primary"
              onClick={handleConfirmLogout}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    )}
    </>
  );
}
