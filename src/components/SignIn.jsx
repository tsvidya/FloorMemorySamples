import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function SignIn({ onSwitchToSignUp }) {
  const { signInWithEmail, signInWithMobile } = useAuth();
  const [method, setMethod] = useState('email'); // 'email' or 'mobile'
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (method === 'email') {
        await signInWithEmail({
          email_id: email,
          pass_code: password,
          login_type: '1', // Password-based login
        });
      } else {
        await signInWithMobile({
          mobile_number: mobile,
          pass_code: password,
          login_type: '1', // Password-based login
        });
      }
      // Success - AuthContext will update and App will show the main interface
    } catch (err) {
      setError(err.message || 'Sign in failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Welcome Back</h1>
          <p>Sign in to your xFloor account</p>
        </div>

        <div className="auth-method-toggle">
          <button
            type="button"
            className={method === 'email' ? 'active' : ''}
            onClick={() => setMethod('email')}
          >
            Email
          </button>
          <button
            type="button"
            className={method === 'mobile' ? 'active' : ''}
            onClick={() => setMethod('mobile')}
          >
            Mobile
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-input-transition">
            {method === 'email' ? (
              <div className="form-group fade-slide-in" key="email-input">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                />
              </div>
            ) : (
              <div className="form-group fade-slide-in" key="mobile-input">
                <label htmlFor="mobile">Mobile Number</label>
                <input
                  id="mobile"
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="9876543210"
                  required
                />
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          {error && (
            <div className="auth-error">
              {error}
            </div>
          )}

          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Don't have an account?{' '}
            <button
              type="button"
              onClick={onSwitchToSignUp}
              className="auth-link"
            >
              Sign Up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
