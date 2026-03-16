import React, { useEffect, useState } from 'react';
import { getAllBookings, getAllDonations, getTemples, createTemple, createSlot } from '../services/api';
import { toast } from 'react-toastify';

const Admin = () => {
  const [tab, setTab] = useState('bookings');
  const [bookings, setBookings] = useState([]);
  const [donations, setDonations] = useState([]);
  const [temples, setTemples] = useState([]);
  const [tForm, setTForm] = useState({ name: '', location: '', state: '', deity: '', description: '' });
  const [sForm, setSForm] = useState({ temple: '', date: '', startTime: '', endTime: '', poojaType: 'General Darshan', totalSeats: 50, availableSeats: 50, pricePerPerson: 0 });

  useEffect(() => {
    getAllBookings().then((r) => setBookings(r.data.data)).catch(() => {});
    getAllDonations().then((r) => setDonations(r.data.data)).catch(() => {});
    getTemples().then((r) => setTemples(r.data.data)).catch(() => {});
  }, []);

  const handleAddTemple = async (e) => {
    e.preventDefault();
    try {
      await createTemple(tForm);
      toast.success('Temple added!');
      setTForm({ name: '', location: '', state: '', deity: '', description: '' });
      const r = await getTemples();
      setTemples(r.data.data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  const handleAddSlot = async (e) => {
    e.preventDefault();
    try {
      await createSlot({ ...sForm, availableSeats: sForm.totalSeats });
      toast.success('Slot created!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  const TABS = ['bookings', 'donations', 'addTemple', 'addSlot'];

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-1">⚙️ Admin Panel</h2>
      <p className="text-muted mb-4">Manage temples, slots, bookings, and donations</p>

      {/* Stats */}
      <div className="row g-3 mb-4">
        {[
          { label: 'Total Bookings', val: bookings.length, color: '#C0392B' },
          { label: 'Total Donations', val: donations.length, color: '#7F2E2E' },
          { label: 'Total Temples', val: temples.length, color: '#9B59B6' },
          { label: 'Donation Revenue', val: `₹${donations.reduce((s, d) => s + d.amount, 0)}`, color: '#27AE60' },
        ].map((s) => (
          <div className="col-6 col-md-3" key={s.label}>
            <div className="card border-0 shadow-sm text-white" style={{ backgroundColor: s.color }}>
              <div className="card-body text-center py-3">
                <h3 className="fw-bold mb-0">{s.val}</h3>
                <p className="mb-0 small opacity-75">{s.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ul className="nav nav-tabs mb-4 flex-wrap">
        {[['bookings', 'All Bookings'], ['donations', 'All Donations'], ['addTemple', 'Add Temple'], ['addSlot', 'Add Slot']].map(([k, v]) => (
          <li className="nav-item" key={k}>
            <button className={`nav-link ${tab === k ? 'active text-danger' : ''}`} onClick={() => setTab(k)}>{v}</button>
          </li>
        ))}
      </ul>

      {tab === 'bookings' && (
        <div className="table-responsive">
          <table className="table table-hover small">
            <thead className="table-dark">
              <tr><th>ID</th><th>User</th><th>Temple</th><th>Date</th><th>Persons</th><th>Amount</th><th>Status</th></tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b._id}>
                  <td><code>{b.bookingId}</code></td>
                  <td>{b.user?.name}<br /><small className="text-muted">{b.user?.email}</small></td>
                  <td>{b.temple?.name}</td>
                  <td>{b.slot?.date ? new Date(b.slot.date).toLocaleDateString('en-IN') : '-'}</td>
                  <td>{b.numberOfPersons}</td>
                  <td>{b.totalAmount === 0 ? 'FREE' : `₹${b.totalAmount}`}</td>
                  <td><span className={`badge bg-${b.status === 'CONFIRMED' ? 'success' : b.status === 'CANCELLED' ? 'danger' : 'warning'}`}>{b.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'donations' && (
        <div className="table-responsive">
          <table className="table table-hover small">
            <thead className="table-dark">
              <tr><th>ID</th><th>User</th><th>Temple</th><th>Purpose</th><th>Amount</th><th>Date</th></tr>
            </thead>
            <tbody>
              {donations.map((d) => (
                <tr key={d._id}>
                  <td><code>{d.donationId}</code></td>
                  <td>{d.user?.name}</td>
                  <td>{d.temple?.name}</td>
                  <td>{d.purpose}</td>
                  <td className="text-danger fw-bold">₹{d.amount}</td>
                  <td>{new Date(d.createdAt).toLocaleDateString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'addTemple' && (
        <div className="col-md-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-3">Add New Temple</h5>
              <form onSubmit={handleAddTemple}>
                {[['name','Temple Name','text'],['location','City, State','text'],['state','State','text'],['deity','Deity Name','text']].map(([n,p,t]) => (
                  <div className="mb-3" key={n}>
                    <label className="form-label text-capitalize">{n}</label>
                    <input type={t} className="form-control" placeholder={p}
                      value={tForm[n]} onChange={(e) => setTForm({ ...tForm, [n]: e.target.value })} required={n !== 'deity'} />
                  </div>
                ))}
                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea className="form-control" rows={2} value={tForm.description}
                    onChange={(e) => setTForm({ ...tForm, description: e.target.value })} />
                </div>
                <button type="submit" className="btn text-white w-100" style={{ backgroundColor: '#C0392B' }}>Add Temple</button>
              </form>
            </div>
          </div>
        </div>
      )}

      {tab === 'addSlot' && (
        <div className="col-md-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-3">Create Darshan Slot</h5>
              <form onSubmit={handleAddSlot}>
                <div className="mb-3">
                  <label className="form-label">Temple</label>
                  <select className="form-select" value={sForm.temple}
                    onChange={(e) => setSForm({ ...sForm, temple: e.target.value })} required>
                    <option value="">-- Select Temple --</option>
                    {temples.map((t) => <option key={t._id} value={t._id}>{t.name}</option>)}
                  </select>
                </div>
                {[['date','Date','date'],['startTime','Start Time','time'],['endTime','End Time','time']].map(([n,l,t]) => (
                  <div className="mb-3" key={n}>
                    <label className="form-label">{l}</label>
                    <input type={t} className="form-control" value={sForm[n]}
                      onChange={(e) => setSForm({ ...sForm, [n]: e.target.value })} required />
                  </div>
                ))}
                <div className="mb-3">
                  <label className="form-label">Pooja Type</label>
                  <select className="form-select" value={sForm.poojaType}
                    onChange={(e) => setSForm({ ...sForm, poojaType: e.target.value })}>
                    {['General Darshan','Special Darshan','VIP Darshan','Abhishek','Aarti'].map((p) => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div className="row g-2 mb-3">
                  <div className="col">
                    <label className="form-label">Total Seats</label>
                    <input type="number" className="form-control" value={sForm.totalSeats}
                      onChange={(e) => setSForm({ ...sForm, totalSeats: +e.target.value, availableSeats: +e.target.value })} min="1" required />
                  </div>
                  <div className="col">
                    <label className="form-label">Price/Person (₹)</label>
                    <input type="number" className="form-control" value={sForm.pricePerPerson}
                      onChange={(e) => setSForm({ ...sForm, pricePerPerson: +e.target.value })} min="0" />
                  </div>
                </div>
                <button type="submit" className="btn text-white w-100" style={{ backgroundColor: '#C0392B' }}>Create Slot</button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
