import React, { useEffect, useState } from 'react';
import { getTemples, makeDonation, getMyDonations } from '../services/api';
import { toast } from 'react-toastify';

const AMOUNTS = [51, 101, 251, 501, 1001, 2100];
const PURPOSES = ['General Donation', 'Temple Renovation', 'Anna Daan', 'Lamp Donation', 'Festival Celebration'];

const Donations = () => {
  const [temples, setTemples] = useState([]);
  const [donations, setDonations] = useState([]);
  const [form, setForm] = useState({ temple: '', amount: '', purpose: 'General Donation' });
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState('donate');

  useEffect(() => {
    getTemples().then((r) => setTemples(r.data.data));
    getMyDonations().then((r) => setDonations(r.data.data)).catch(() => {});
  }, []);

  const handleDonate = async (e) => {
    e.preventDefault();
    if (!form.temple) return toast.warning('Select a temple');
    if (!form.amount || form.amount <= 0) return toast.warning('Enter a valid amount');
    setLoading(true);
    try {
      await makeDonation(form);
      toast.success('Donation successful! 🙏 Thank you!');
      setForm({ temple: '', amount: '', purpose: 'General Donation' });
      const r = await getMyDonations();
      setDonations(r.data.data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Donation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-1">🪔 Donations</h2>
      <p className="text-muted mb-4">Make a sacred contribution to temples</p>

      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button className={`nav-link ${tab === 'donate' ? 'active text-danger' : ''}`}
            onClick={() => setTab('donate')}>Make Donation</button>
        </li>
        <li className="nav-item">
          <button className={`nav-link ${tab === 'history' ? 'active text-danger' : ''}`}
            onClick={() => setTab('history')}>My Donations</button>
        </li>
      </ul>

      {tab === 'donate' ? (
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                <form onSubmit={handleDonate}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Select Temple</label>
                    <select className="form-select" value={form.temple}
                      onChange={(e) => setForm({ ...form, temple: e.target.value })} required>
                      <option value="">-- Choose Temple --</option>
                      {temples.map((t) => <option key={t._id} value={t._id}>{t.name}</option>)}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Amount (₹)</label>
                    <div className="d-flex flex-wrap gap-2 mb-2">
                      {AMOUNTS.map((a) => (
                        <button key={a} type="button"
                          className={`btn btn-sm ${form.amount == a ? 'text-white' : 'btn-outline-danger'}`}
                          style={form.amount == a ? { backgroundColor: '#C0392B' } : {}}
                          onClick={() => setForm({ ...form, amount: a })}>
                          ₹{a}
                        </button>
                      ))}
                    </div>
                    <input type="number" className="form-control" placeholder="Or enter custom amount"
                      value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} min="1" />
                  </div>
                  <div className="mb-4">
                    <label className="form-label fw-semibold">Purpose</label>
                    <select className="form-select" value={form.purpose}
                      onChange={(e) => setForm({ ...form, purpose: e.target.value })}>
                      {PURPOSES.map((p) => <option key={p}>{p}</option>)}
                    </select>
                  </div>
                  <button type="submit" className="btn w-100 text-white fw-semibold"
                    style={{ backgroundColor: '#C0392B' }} disabled={loading}>
                    {loading ? <span className="spinner-border spinner-border-sm" /> : '🙏 Donate Now'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div>
          {donations.length === 0 ? (
            <p className="text-muted">No donations yet.</p>
          ) : (
            <div className="row g-3">
              {donations.map((d) => (
                <div className="col-md-4" key={d._id}>
                  <div className="card border-0 shadow-sm">
                    <div className="card-body">
                      <h6 className="fw-bold">{d.temple?.name}</h6>
                      <p className="text-muted small mb-1">Purpose: {d.purpose}</p>
                      <p className="text-muted small mb-1">Date: {new Date(d.createdAt).toLocaleDateString('en-IN')}</p>
                      <div className="d-flex justify-content-between align-items-center border-top pt-2 mt-2">
                        <span className="badge bg-secondary small">{d.donationId}</span>
                        <span className="fw-bold text-danger">₹{d.amount}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Donations;
