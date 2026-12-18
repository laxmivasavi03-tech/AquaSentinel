
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import './Auth.css';

function Register() {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('');

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    if (password.length < 8) {
      alert('Password must contain at least 8 characters');
      return;
    }

    if (!role) {
      alert('Please select your role');
      return;
    }

    try {

      const response = await fetch(
        'http://10.1.50.140:8080/api/auth/register',
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json'
          },

          body: JSON.stringify({
            fullName: name,
            email: email,
            password: password,
            role: role
          })
        }
      );

      const result = await response.text();

      if (!response.ok) {
        alert('Registration failed: ' + result);
        return;
      }

      alert('Registration successful!');
      navigate('/');

    } catch (error) {

      console.error('Registration error:', error);
      alert('Unable to connect to the backend. Check whether the backend is running.');

    }
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        <h2 className="auth-logo">AquaSentinel</h2>

        <p className="auth-subtitle">
          Water Issue Reporting Portal
        </p>

        <h4 className="text-center mb-4">Create Account</h4>

        <form onSubmit={handleRegister}>

          <div className="mb-3">
            <label htmlFor="name" className="form-label">
              Full Name
            </label>

            <input
              id="name"
              type="text"
              className="form-control"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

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
              required
            />
          </div>

          {/* Role Selection */}
          <div className="mb-3">
            <label htmlFor="role" className="form-label">
              Register As
            </label>

            <select
              id="role"
              className="form-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            >
              <option value="">Select Your Role</option>
              <option value="REPORTER">Reporter</option>
              <option value="TECHNICIAN">Technician</option>
            </select>
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Password
            </label>

            <input
              id="password"
              type="password"
              className="form-control"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={8}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="confirmPassword" className="form-label">
              Confirm Password
            </label>

            <input
              id="confirmPassword"
              type="password"
              className="form-control"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              minLength={8}
              required
            />
          </div>

          <button type="submit" className="auth-btn">
            Create Account
          </button>

        </form>

        <p className="text-center mt-3 mb-0">
          Already have an account?{' '}
          <Link to="/" className="auth-link">
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Register;
