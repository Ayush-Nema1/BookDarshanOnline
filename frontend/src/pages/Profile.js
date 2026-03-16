import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateProfile } from '../services/api';
import { toast } from 'react-toastify';

const Profile = () => {
  const { user, logout } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '' });
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile(form);
      toast.success('Profile updated!');
    } catch {
      toast.error('Update failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <div className="text-center mb-4">
                <div className="rounded-circle d-inline-flex align-items-center justify-content-center text-white fw-bold"
                  style={{ width: 72, height: 72, fontSize: 28, backgroundColor: '#C0392B' }}>
                  {user?.name?.[0]?.toUpperCase()}
                </div>
                <h4 className="fw-bold mt-2 mb-0">{user?.name}</h4>
                <p className="text-muted small">{user?.email}</p>
                <span className="badge" style={{ backgroundColor: '#7F2E2E' }}>{user?.role}</span>
              </div>
              <form onSubmit={handleUpdate}>
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input className="form-control" value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="mb-4">
                  <label className="form-label">Phone</label>
                  <input className="form-control" value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
                <button type="submit" className="btn w-100 text-white mb-2" style={{ backgroundColor: '#C0392B' }} disabled={loading}>
                  {loading ? <span className="spinner-border spinner-border-sm" /> : 'Update Profile'}
                </button>
                <button type="button" className="btn btn-outline-danger w-100" onClick={logout}>Logout</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
