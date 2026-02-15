import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', { email, password });
      if (data.success) {
        login(data.token, data.user);
        navigate('/dashboard');
      } else setError(data.message || 'Login failed');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="card card-hero">
          <h2 className="auth-title">Login</h2>
          <p className="auth-desc">Welcome back. Sign in to continue.</p>
          <form onSubmit={handleSubmit}>
            {error && <p className="error-message">{error}</p>}
            <div className="form-group">
              <label htmlFor="email">Email</label>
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
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                placeholder="••••••••"
              />
            </div>
            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
            <p className="auth-footer">
              <Link to="/forgot-password">Forgot password?</Link>
            </p>
            <p className="auth-footer auth-footer-muted">
              No account? <Link to="/register">Register</Link>
            </p>
          </form>
        </div>
      </div>
      <style>{`
        .auth-title { margin-bottom: var(--space-2); }
        .auth-desc { color: var(--color-text-muted); margin-bottom: var(--space-6); font-size: var(--text-sm); }
        .auth-footer { margin-top: var(--space-4); font-size: var(--text-sm); }
        .auth-footer-muted { color: var(--color-text-muted); margin-top: var(--space-2); }
        .btn-block { width: 100%; padding: var(--space-4); margin-top: var(--space-2); }
      `}</style>
    </div>
  );
}
