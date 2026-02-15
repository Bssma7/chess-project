import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();
  const avatarInputRef = useRef(null);

  const handleAvatarSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('Avatar file size must be less than 5MB');
        return;
      }
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    
    try {
      // Register user first
      const { data } = await api.post('/auth/register', { name, email, password });
      
      if (data.success) {
        login(data.token, data.user);
        
        // Upload avatar if selected
        if (avatarFile) {
          const formData = new FormData();
          formData.append('avatar', avatarFile);
          
          try {
            await api.post('/auth/upload-avatar', formData, {
              headers: { 'Content-Type': 'multipart/form-data' }
            });
          } catch (err) {
            console.error('Avatar upload failed:', err);
          }
        }
        
        navigate('/dashboard');
      } else {
        setError(data.message || 'Registration failed');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-logo">
              <span className="logo-icon">♔</span>
            </div>
            <h2 className="auth-title">Create Account</h2>
            <p className="auth-subtitle">Join the chess community today</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {error && (
              <div className="alert alert-error">
                <svg className="alert-icon" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {error}
              </div>
            )}

            {/* Avatar Upload */}
            <div className="avatar-upload-section">
              <label className="avatar-label">Profile Picture (Optional)</label>
              <div className="avatar-upload-wrapper">
                <div className="avatar-preview-circle">
                  {avatarPreview ? (
                    <img src={avatarPreview} alt="Avatar preview" />
                  ) : (
                    <div className="avatar-empty">
                      <svg viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
                <input
                  ref={avatarInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarSelect}
                  style={{ display: 'none' }}
                />
                <button 
                  type="button"
                  onClick={() => avatarInputRef.current?.click()}
                  className="btn-select-avatar"
                >
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                  </svg>
                  {avatarFile ? 'Change Photo' : 'Add Photo'}
                </button>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <div className="input-with-icon">
                <svg className="input-icon" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  autoComplete="name"
                  placeholder="Enter your name"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-with-icon">
                <svg className="input-icon" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-with-icon">
                <svg className="input-icon" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  autoComplete="new-password"
                  placeholder="Min. 6 characters"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    {showPassword ? (
                      <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
                    ) : (
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    )}
                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <div className="input-with-icon">
                <svg className="input-icon" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={6}
                  autoComplete="new-password"
                  placeholder="Re-enter password"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    {showConfirmPassword ? (
                      <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
                    ) : (
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    )}
                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>

            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Creating Account...
                </>
              ) : (
                <>
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    <path d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6zM16 7a1 1 0 10-2 0v1h-1a1 1 0 100 2h1v1a1 1 0 102 0v-1h1a1 1 0 100-2h-1V7z" />
                  </svg>
                  Create Account
                </>
              )}
            </button>

            <div className="auth-footer">
              <p className="footer-text">
                Already have an account? 
                <Link to="/login" className="footer-link">Sign in</Link>
              </p>
            </div>
          </form>
        </div>

        <div className="auth-decoration">
          <div className="decoration-piece">♔</div>
          <div className="decoration-piece">♕</div>
          <div className="decoration-piece">♖</div>
        </div>
      </div>

      <style>{`
        .auth-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--space-8) var(--space-4);
          background: linear-gradient(135deg, var(--color-bg-elevated) 0%, rgba(var(--color-sage-rgb), 0.08) 100%);
          position: relative;
          overflow: hidden;
        }

        .auth-container {
          width: 100%;
          max-width: 520px;
          position: relative;
          z-index: 2;
        }

        .auth-card {
          background: var(--color-bg-elevated);
          border-radius: var(--radius-xl);
          border: 2px solid var(--color-border);
          padding: var(--space-10);
          box-shadow: var(--shadow-lg);
          animation: fadeInUp 0.5s ease;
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

        .auth-header {
          text-align: center;
          margin-bottom: var(--space-8);
        }

        .auth-logo {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, var(--color-forest), var(--color-sage));
          border-radius: var(--radius-xl);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto var(--space-6);
          box-shadow: var(--shadow-md);
        }

        .logo-icon {
          font-size: 3rem;
          filter: brightness(10);
        }

        .auth-title {
          font-size: var(--text-3xl);
          font-weight: var(--font-bold);
          margin: 0 0 var(--space-2);
          color: var(--color-slate);
        }

        .auth-subtitle {
          font-size: var(--text-base);
          color: var(--color-text-muted);
          margin: 0;
        }

        /* Avatar Upload Section */
        .avatar-upload-section {
          margin-bottom: var(--space-6);
          padding: var(--space-6);
          background: rgba(var(--color-sage-rgb), 0.05);
          border-radius: var(--radius-lg);
          border: 1px dashed var(--color-border);
        }

        .avatar-label {
          display: block;
          font-size: var(--text-sm);
          font-weight: var(--font-semibold);
          color: var(--color-slate);
          margin-bottom: var(--space-4);
          text-align: center;
        }

        .avatar-upload-wrapper {
          display: flex;
          align-items: center;
          gap: var(--space-4);
        }

        .avatar-preview-circle {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          overflow: hidden;
          border: 3px solid var(--color-border);
          flex-shrink: 0;
          background: var(--color-bg);
        }

        .avatar-preview-circle img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .avatar-empty {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, rgba(var(--color-sage-rgb), 0.2), rgba(var(--color-forest-rgb), 0.2));
        }

        .avatar-empty svg {
          width: 40px;
          height: 40px;
          color: var(--color-forest);
          opacity: 0.5;
        }

        .btn-select-avatar {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-2);
          padding: var(--space-3) var(--space-5);
          background: var(--color-bg-elevated);
          border: 2px solid var(--color-border);
          border-radius: var(--radius-lg);
          font-size: var(--text-sm);
          font-weight: var(--font-semibold);
          cursor: pointer;
          transition: all var(--transition);
          color: var(--color-text);
        }

        .btn-select-avatar:hover {
          border-color: var(--color-sage);
          background: var(--color-bg-soft);
        }

        .btn-select-avatar svg {
          width: 18px;
          height: 18px;
        }

        /* Form */
        .auth-form {
          display: flex;
          flex-direction: column;
          gap: var(--space-5);
        }

        .alert {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-4);
          border-radius: var(--radius-lg);
          font-size: var(--text-sm);
          font-weight: var(--font-medium);
        }

        .alert-error {
          background: rgba(239, 68, 68, 0.1);
          border: 2px solid rgba(239, 68, 68, 0.3);
          color: #dc2626;
        }

        .alert-icon {
          width: 20px;
          height: 20px;
          flex-shrink: 0;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }

        .form-group label {
          font-size: var(--text-sm);
          font-weight: var(--font-semibold);
          color: var(--color-slate);
        }

        .input-with-icon {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: var(--space-4);
          width: 20px;
          height: 20px;
          color: var(--color-text-muted);
          pointer-events: none;
        }

        .input-with-icon input {
          width: 100%;
          padding: var(--space-4) var(--space-4) var(--space-4) calc(var(--space-4) + 20px + var(--space-3));
          background: var(--color-bg);
          border: 2px solid var(--color-border);
          border-radius: var(--radius-lg);
          font-size: var(--text-base);
          color: var(--color-text);
          transition: all var(--transition);
          font-family: var(--font-sans);
        }

        .input-with-icon input[type="password"] {
          padding-right: calc(var(--space-4) + 40px);
        }

        .input-with-icon input:focus {
          outline: none;
          border-color: var(--color-forest);
          box-shadow: 0 0 0 3px rgba(var(--color-forest-rgb), 0.1);
        }

        .password-toggle {
          position: absolute;
          right: var(--space-3);
          width: 36px;
          height: 36px;
          background: transparent;
          border: none;
          border-radius: var(--radius);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: var(--color-text-muted);
          transition: all var(--transition);
        }

        .password-toggle:hover {
          background: var(--color-bg-soft);
          color: var(--color-forest);
        }

        .password-toggle svg {
          width: 20px;
          height: 20px;
        }

        .btn-submit {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-2);
          padding: var(--space-4) var(--space-6);
          background: linear-gradient(135deg, var(--color-forest), var(--color-sage));
          color: white;
          border: none;
          border-radius: var(--radius-lg);
          font-size: var(--text-lg);
          font-weight: var(--font-bold);
          cursor: pointer;
          transition: all var(--transition);
          box-shadow: var(--shadow-md);
          margin-top: var(--space-2);
        }

        .btn-submit:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
        }

        .btn-submit:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .btn-submit svg {
          width: 20px;
          height: 20px;
        }

        .spinner {
          width: 20px;
          height: 20px;
          border: 3px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .auth-footer {
          margin-top: var(--space-4);
          padding-top: var(--space-6);
          border-top: 1px solid var(--color-border);
          text-align: center;
        }

        .footer-text {
          font-size: var(--text-sm);
          color: var(--color-text-muted);
          margin: 0;
        }

        .footer-link {
          color: var(--color-forest);
          font-weight: var(--font-semibold);
          margin-left: var(--space-2);
        }

        .footer-link:hover {
          color: var(--color-primary-hover);
          text-decoration: underline;
        }

        /* Decoration */
        .auth-decoration {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
          z-index: 1;
        }

        .decoration-piece {
          position: absolute;
          font-size: 15rem;
          opacity: 0.02;
          color: var(--color-forest);
        }

        .decoration-piece:nth-child(1) {
          top: -50px;
          right: -50px;
          animation: float1 15s ease-in-out infinite;
        }

        .decoration-piece:nth-child(2) {
          bottom: -50px;
          left: -50px;
          animation: float2 20s ease-in-out infinite;
        }

        .decoration-piece:nth-child(3) {
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          animation: float3 25s ease-in-out infinite;
        }

        @keyframes float1 {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(-30px, 30px) rotate(15deg); }
        }

        @keyframes float2 {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(30px, -30px) rotate(-15deg); }
        }

        @keyframes float3 {
          0%, 100% { transform: translate(-50%, -50%) rotate(0deg); }
          50% { transform: translate(-50%, -50%) rotate(180deg); }
        }

        /* Responsive */
        @media (max-width: 768px) {
          .auth-page {
            padding: var(--space-4);
          }

          .auth-card {
            padding: var(--space-6);
          }

          .auth-logo {
            width: 60px;
            height: 60px;
          }

          .logo-icon {
            font-size: 2rem;
          }

          .avatar-upload-wrapper {
            flex-direction: column;
            text-align: center;
          }

          .avatar-preview-circle {
            margin: 0 auto;
          }

          .btn-select-avatar {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
