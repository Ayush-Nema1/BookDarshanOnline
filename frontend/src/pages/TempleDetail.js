import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTemple, getSlots, createBooking } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const TempleDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [temple, setTemple] = useState(null);
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [persons, setPersons] = useState(1);
  const [names, setNames] = useState(['']);
  const [booking, setBooking] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const [tRes, sRes] = await Promise.all([
          getTemple(id),
          getSlots({ temple: id, date })
        ]);
        setTemple(tRes.data.data);
        setSlots(sRes.data.data);
      } catch {
        toast.error('Failed to load temple');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id, date]);

  const handlePersonsChange = (n) => {
    setPersons(n);
    setNames(Array(n).fill('').map((_, i) => names[i] || ''));
  };

  const handleBook = async () => {
    if (!user) { navigate('/login'); return; }
    if (!selectedSlot) { toast.warning('Please select a slot'); return; }
    setBooking(true);
    try {
      const { data } = await createBooking({
        slotId: selectedSlot._id,
        numberOfPersons: persons,
        devoteeNames: names.filter(Boolean)
      });
      toast.success(`Booking confirmed! ID: ${data.data.bookingId} 🎉`);
      navigate('/my-bookings');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally {
      setBooking(false);
    }
  };

  if (loading) return <div className="text-center mt-5"><div className="spinner-border text-danger" /></div>;
  if (!temple) return <div className="container mt-4"><div className="alert alert-danger">Temple not found</div></div>;

  const totalAmount = selectedSlot ? selectedSlot.pricePerPerson * persons : 0;

  return (
    <div className="container py-4">
      {/* Temple Header */}
      <div className="card border-0 shadow-sm mb-4" style={{ background: 'linear-gradient(135deg, #7F2E2E, #C0392B)', color: '#fff' }}>
        <div className="card-body p-4">
          <h2 className="fw-bold mb-1">🛕 {temple.name}</h2>
          <p className="mb-1">📍 {temple.location}</p>
          {temple.deity && <p className="mb-1">🙏 {temple.deity}</p>}
          <p className="mb-0 opacity-75 small">⏰ Open: {temple.openingTime} – {temple.closingTime}</p>
        </div>
      </div>

      <div className="row g-4">
        {/* Slots */}
        <div className="col-md-7">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Available Slots</h5>
              <div className="mb-3">
                <label className="form-label fw-semibold">Select Date</label>
                <input type="date" className="form-control" value={date}
                  min={new Date().toISOString().slice(0, 10)}
                  onChange={(e) => { setDate(e.target.value); setSelectedSlot(null); }} />
              </div>
              {slots.length === 0 ? (
                <div className="alert alert-info">No slots available for selected date.</div>
              ) : (
                slots.map((slot) => {
                  const full = slot.availableSeats === 0;
                  const selected = selectedSlot?._id === slot._id;
                  return (
                    <div key={slot._id}
                      className={`p-3 mb-2 rounded border cursor-pointer ${selected ? 'border-danger bg-danger bg-opacity-10' : 'border-light'} ${full ? 'opacity-50' : ''}`}
                      style={{ cursor: full ? 'not-allowed' : 'pointer', transition: 'all 0.2s' }}
                      onClick={() => !full && setSelectedSlot(slot)}>
                      <div className="d-flex justify-content-between align-items-start">
                        <div>
                          <span className="fw-semibold">{slot.startTime} – {slot.endTime}</span>
                          <span className="badge ms-2" style={{ background: '#C0392B', color: '#fff' }}>{slot.poojaType}</span>
                          <p className="mb-0 text-muted small mt-1">
                            {full ? '❌ Fully booked' : `✅ ${slot.availableSeats} / ${slot.totalSeats} seats left`}
                          </p>
                        </div>
                        <div className="text-end">
                          <span className="fw-bold text-danger">
                            {slot.pricePerPerson === 0 ? 'FREE' : `₹${slot.pricePerPerson}`}
                          </span>
                          <p className="mb-0 text-muted small">per person</p>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Booking Panel */}
        <div className="col-md-5">
          <div className="card border-0 shadow-sm sticky-top" style={{ top: 80 }}>
            <div className="card-body">
              <h5 className="fw-bold mb-3">📋 Booking Summary</h5>
              {!selectedSlot ? (
                <p className="text-muted">← Select a slot to continue</p>
              ) : (
                <>
                  <div className="bg-light rounded p-2 mb-3 small">
                    <p className="mb-1"><strong>Slot:</strong> {selectedSlot.startTime} – {selectedSlot.endTime}</p>
                    <p className="mb-1"><strong>Type:</strong> {selectedSlot.poojaType}</p>
                    <p className="mb-0"><strong>Date:</strong> {date}</p>
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Number of Persons</label>
                    <select className="form-select" value={persons}
                      onChange={(e) => handlePersonsChange(Number(e.target.value))}>
                      {[...Array(Math.min(10, selectedSlot.availableSeats))].map((_, i) => (
                        <option key={i + 1} value={i + 1}>{i + 1}</option>
                      ))}
                    </select>
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Devotee Names</label>
                    {names.map((n, i) => (
                      <input key={i} className="form-control mb-1" placeholder={`Devotee ${i + 1} name`}
                        value={n} onChange={(e) => {
                          const arr = [...names]; arr[i] = e.target.value; setNames(arr);
                        }} />
                    ))}
                  </div>

                  <div className="d-flex justify-content-between fw-bold mb-3 border-top pt-2">
                    <span>Total Amount</span>
                    <span className="text-danger">{totalAmount === 0 ? 'FREE' : `₹${totalAmount}`}</span>
                  </div>

                  <button className="btn w-100 text-white fw-semibold" style={{ backgroundColor: '#C0392B' }}
                    onClick={handleBook} disabled={booking}>
                    {booking ? <span className="spinner-border spinner-border-sm" /> : '🙏 Confirm Booking'}
                  </button>
                  {!user && <p className="text-muted small text-center mt-2">You will be asked to login</p>}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TempleDetail;
