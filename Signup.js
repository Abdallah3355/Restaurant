import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from "../api/api";

function Signup() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      setError('Please provide an email and password.');
      return;
    }

    try {
      await API.post("/auth/signup", {
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password
      });

      // Signup success → go to login
      navigate('/login');
    } catch (err) {
      console.log("SIGNUP ERROR:", err.response);
      setError(err.response?.data?.message || err.response?.data || "Signup failed");
    }
  };

  return (
    <div className="container" style={{ maxWidth: 540 }}>
      <h1 className="text-center mb-4">Sign Up</h1>

      <form
        className="p-4"
        onSubmit={handleSubmit}
        autoComplete="off"
        style={{
          background: 'linear-gradient(135deg, #232526 0%, #1a1919 100%)',
          borderRadius: '20px',
          boxShadow: '0 6px 24px 0 rgba(0,0,0,0.7)',
          border: '1px solid #333'
        }}
      >
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <div className="mb-3">
          <label htmlFor="name" className="form-label" style={{ color: '#ffbe33', fontWeight: 500 }}>
            Full Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            className="form-control"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            style={{ background: '#181818', color: '#fff' }}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label" style={{ color: '#ffbe33', fontWeight: 500 }}>
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className="form-control"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
            style={{ background: '#181818', color: '#fff' }}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="form-label" style={{ color: '#ffbe33', fontWeight: 500 }}>
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            className="form-control"
            value={form.password}
            onChange={handleChange}
            placeholder="Choose a password"
            required
            style={{ background: '#181818', color: '#fff' }}
          />
        </div>

        <div className="d-grid mt-4">
          <button
            type="submit"
            className="btn"
            style={{
              background: 'linear-gradient(90deg, #ffbe33 0%, #ff8c24 100%)',
              color: '#151515',
              fontWeight: 'bold',
              border: 'none',
              padding: '12px 0',
              borderRadius: '8px',
              fontSize: '1.1rem',
              boxShadow: '0 2px 12px 0 #000a'
            }}
          >
            Create Account
          </button>
        </div>

        <div className="text-center mt-3" style={{ color: '#fff' }}>
          Already have an account? <Link to="/login">Login</Link>
        </div>
      </form>
    </div>
  );
}

export default Signup;
