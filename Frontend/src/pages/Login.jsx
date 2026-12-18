
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css';

const API_URL = 'http://10.1.50.140:8080/api/auth';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password || !role) {
      alert('Please enter your details and select your role.');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: email,
          password: password,
          role: role
        })
      });

      const text = await response.text();

      let result;

      try {
        result = JSON.parse(text);
      } catch {
        result = text;
      }

      if (!response.ok) {
        alert(
          'Login failed: ' +
          (typeof result === 'string'
            ? result
            : 'Invalid email, password, or role.')
        );
        return;
      }

      // Verify that the backend returned the selected role
      if (!result.role || result.role !== role) {
        alert('Selected role does not match your account.');
        return;
      }

      // Store JWT token
      localStorage.setItem('token', result.token);

      // Store user information
      localStorage.setItem(
        'user',
        JSON.stringify({
          userId: result.userId,
          fullName: result.fullName,
          email: result.email,
          role: result.role
        })
      );

      alert('Login successful!');

      // Navigate according to the user's actual role
      if (result.role === 'REPORTER') {
        navigate('/reporter-dashboard');
      } else if (result.role === 'TECHNICIAN') {
        navigate('/technician-dashboard');
      } else if (result.role === 'COORDINATOR') {
        navigate('/coordinator-dashboard');
      } else {
        alert('Invalid user role.');
      }

    } catch (error) {
      console.error('Login error:', error);
      alert('Unable to connect to backend. Check whether the backend is running.');
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-bubbles" aria-hidden="true">
        <span className="auth-bubble"></span>
        <span className="auth-bubble"></span>
        <span className="auth-bubble"></span>
        <span className="auth-bubble"></span>
        <span className="auth-bubble"></span>
        <span className="auth-bubble"></span>
        <span className="auth-bubble"></span>
        <span className="auth-bubble"></span>
        <span className="auth-bubble"></span>
        <span className="auth-bubble"></span>
      </div>

      <svg
        className="auth-waves"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="rgba(2,132,199,0.22)"
          d="M-60,60 C240,130 480,0 780,70 C1080,140 1260,30 1500,80 L1500,160 L-60,160 Z"
        />
        <path
          fill="rgba(6,182,212,0.25)"
          d="M-60,95 C260,30 520,145 820,85 C1120,25 1300,120 1500,75 L1500,160 L-60,160 Z"
        />
      </svg>

      <main className="auth-card">

        <div className="auth-brand">
          <div className="auth-logo">💧</div>

          <div>
            <div className="auth-logo">AquaSentinel</div>

            <div className="auth-brand-tag">
              Water Intelligence & Monitoring
            </div>
          </div>
        </div>

        <h1 className="auth-title">Welcome Back</h1>

        <p className="auth-subtitle">
          Sign in to report and monitor water issues.
        </p>

        <form onSubmit={handleLogin}>

          {/* Email */}
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email Address
            </label>

            <input
              id="email"
              type="email"
              className="form-control"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          {/* Role Selection */}
          <div className="mb-3">
            <label htmlFor="role" className="form-label">
              Select Your Role
            </label>

            <select
              id="role"
              className="form-control"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            >
              <option value="">Select Your Role</option>
              <option value="REPORTER">Reporter</option>
              <option value="TECHNICIAN">Technician</option>
              <option value="COORDINATOR">Coordinator</option>
            </select>
          </div>

          {/* Password */}
          <div className="mb-3">

            <div className="d-flex justify-content-between align-items-center">
              <label htmlFor="password" className="form-label">
                Password
              </label>

              <Link
                to="/forgot-password"
                className="auth-link small mb-2"
              >
                Forgot password?
              </Link>
            </div>

            <div className="auth-input-wrap">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                className="form-control"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="auth-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>

          </div>

          {/* Login Button */}
          <button type="submit" className="auth-btn">
            Sign In
          </button>

        </form>

        <div className="auth-footer">
          New to AquaSentinel?{' '}

          <Link to="/register" className="auth-link">
            Create an account
          </Link>
        </div>

      </main>
    </div>
  );
}

export default Login;
