import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';
import API from '../api/api';

function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  // 🔴 MUST BE async
  const handleSubmit = async (e) => {
    e.preventDefault();

    const { email, password } = form;

    // 🔴 MUST await
    const result = await login(email.trim(), password);

    if (!result.ok) {
      setError(result.message || 'Login failed');
      return;
    }

    navigate(from, { replace: true });
  };

  return (
    <div className="container" style={{ maxWidth: 540 }}>
      <h1 className="text-center mb-4">Login</h1>

      <form className="p-4" onSubmit={handleSubmit} autoComplete="off">
        {error && (
          <div className="alert alert-danger">{error}</div>
        )}

        <div className="mb-3">
          <label>Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Password</label>
          <input
            type="password"
            name="password"
            className="form-control"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>

        <button className="btn btn-warning w-100">Login</button>

        <div className="text-center mt-3">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </div>
      </form>
    </div>
  );
}

export default Login;
