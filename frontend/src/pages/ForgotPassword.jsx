import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);
    try {
      const { data } = await api.post('/auth/forgot-password', { email });
      setMessage(data.message || 'If the email exists, a reset link would be sent.');
    } catch (err) {
      setMessage('Request failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="card card-hero">
          <h2 className="auth-title">Forgot Password</h2>
          <p className="auth-desc">Enter your email and we’ll send a reset link.</p>
          <form onSubmit={handleSubmit}>
            {message && <p className="success-message">{message}</p>}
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
            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? 'Sending...' : 'Send reset link'}
            </button>
            <p className="auth-footer">
              <Link to="/login">Back to Login</Link>
            </p>
          </form>
        </div>
      </div>
      <style>{`
        .auth-title { margin-bottom: var(--space-2); }
        .auth-desc { color: var(--color-text-muted); margin-bottom: var(--space-6); font-size: var(--text-sm); }
        .auth-footer { margin-top: var(--space-4); font-size: var(--text-sm); }
        .btn-block { width: 100%; padding: var(--space-4); margin-top: var(--space-2); }
      `}</style>
    </div>
  );
}
