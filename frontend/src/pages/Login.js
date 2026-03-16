import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form);
      toast.success('Welcome back! 🙏');
      navigate('/temples');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-4">
          <div className="card shadow border-0">
            <div className="card-body p-4">
              <div className="text-center mb-4">
                <span style={{ fontSize: '3rem' }}>🛕</span>
                <h3 className="fw-bold mt-2">Login</h3>
                <p className="text-muted small">Welcome back to DarshanEase</p>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input name="email" type="email" className="form-control" value={form.email}
                    onChange={handleChange} placeholder="you@example.com" required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input name="password" type="password" className="form-control" value={form.password}
                    onChange={handleChange} placeholder="••••••" required />
                </div>
                <button type="submit" className="btn w-100 text-white fw-semibold"
                  style={{ backgroundColor: '#C0392B' }} disabled={loading}>
                  {loading ? <span className="spinner-border spinner-border-sm" /> : 'Login'}
                </button>
              </form>
              <p className="text-center mt-3 mb-0 small">
                No account? <Link to="/register" className="text-danger">Register here</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
