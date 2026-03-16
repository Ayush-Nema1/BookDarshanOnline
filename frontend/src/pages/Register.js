import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters');
    setLoading(true);
    try {
      await register(form);
      toast.success('Registered successfully! 🙏');
      navigate('/temples');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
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
                <h3 className="fw-bold mt-2">Register</h3>
                <p className="text-muted small">Create your DarshanEase account</p>
              </div>
              <form onSubmit={handleSubmit}>
                {[
                  { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Ramesh Sharma' },
                  { name: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
                  { name: 'phone', label: 'Phone (optional)', type: 'tel', placeholder: '9876543210' },
                  { name: 'password', label: 'Password', type: 'password', placeholder: '••••••' },
                ].map((f) => (
                  <div className="mb-3" key={f.name}>
                    <label className="form-label">{f.label}</label>
                    <input name={f.name} type={f.type} className="form-control"
                      value={form[f.name]} onChange={handleChange} placeholder={f.placeholder}
                      required={f.name !== 'phone'} />
                  </div>
                ))}
                <button type="submit" className="btn w-100 text-white fw-semibold"
                  style={{ backgroundColor: '#C0392B' }} disabled={loading}>
                  {loading ? <span className="spinner-border spinner-border-sm" /> : 'Create Account'}
                </button>
              </form>
              <p className="text-center mt-3 mb-0 small">
                Already have an account? <Link to="/login" className="text-danger">Login</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
