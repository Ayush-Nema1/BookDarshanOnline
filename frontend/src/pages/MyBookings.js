import React, { useEffect, useState } from 'react';
import { getMyBookings, cancelBooking } from '../services/api';
import { toast } from 'react-toastify';

const STATUS_COLORS = { CONFIRMED: 'success', CANCELLED: 'danger', PENDING: 'warning' };

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      const { data } = await getMyBookings();
      setBookings(data.data);
    } catch {
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      await cancelBooking(id);
      toast.success('Booking cancelled');
      fetchBookings();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel');
    }
  };

  if (loading) return <div className="text-center mt-5"><div className="spinner-border text-danger" /></div>;

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-1">📋 My Bookings</h2>
      <p className="text-muted mb-4">All your darshan bookings in one place</p>

      {bookings.length === 0 ? (
        <div className="text-center py-5">
          <span style={{ fontSize: '4rem' }}>🛕</span>
          <h4 className="mt-3">No bookings yet</h4>
          <p className="text-muted">Browse temples and book your darshan</p>
          <a href="/temples" className="btn text-white" style={{ backgroundColor: '#C0392B' }}>Browse Temples</a>
        </div>
      ) : (
        <div className="row g-3">
          {bookings.map((b) => (
            <div className="col-md-6" key={b._id}>
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="fw-bold mb-0">{b.temple?.name}</h5>
                    <span className={`badge bg-${STATUS_COLORS[b.status]}`}>{b.status}</span>
                  </div>
                  <p className="text-muted small mb-1">📍 {b.temple?.location}</p>
                  <p className="text-muted small mb-1">⏰ {b.slot?.startTime} – {b.slot?.endTime}</p>
                  <p className="text-muted small mb-1">📅 {b.slot?.date ? new Date(b.slot.date).toLocaleDateString('en-IN') : ''}</p>
                  <p className="text-muted small mb-1">🙏 {b.slot?.poojaType}</p>
                  <p className="text-muted small mb-2">👥 {b.numberOfPersons} person(s)</p>
                  <div className="d-flex justify-content-between align-items-center border-top pt-2">
                    <div>
                      <span className="badge bg-secondary me-1 small">{b.bookingId}</span>
                      <span className="fw-bold text-danger">{b.totalAmount === 0 ? 'FREE' : `₹${b.totalAmount}`}</span>
                    </div>
                    {b.status === 'CONFIRMED' && (
                      <button className="btn btn-sm btn-outline-danger"
                        onClick={() => handleCancel(b._id)}>Cancel</button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
