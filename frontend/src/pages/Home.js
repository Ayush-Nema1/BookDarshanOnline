import React from 'react';
import { Link } from 'react-router-dom';

const FEATURED = [
  { name: 'Tirupati Balaji', location: 'Tirupati, Andhra Pradesh', deity: 'Lord Venkateswara', emoji: '🙏' },
  { name: 'Kashi Vishwanath', location: 'Varanasi, Uttar Pradesh', deity: 'Lord Shiva', emoji: '🔱' },
  { name: 'Vaishno Devi', location: 'Katra, Jammu & Kashmir', deity: 'Mata Vaishno Devi', emoji: '🪔' },
  { name: 'Siddhivinayak', location: 'Mumbai, Maharashtra', deity: 'Lord Ganesha', emoji: '🐘' },
];

const Home = () => (
  <div>
    {/* Hero */}
    <div className="py-5 text-white text-center" style={{ background: 'linear-gradient(135deg, #7F2E2E, #C0392B)' }}>
      <div className="container">
        <div style={{ fontSize: '4rem' }}>🛕</div>
        <h1 className="display-5 fw-bold mb-3">DarshanEase</h1>
        <p className="lead mb-4">Book darshan tickets for your favourite temples — simple, fast, and secure.</p>
        <Link to="/temples" className="btn btn-light btn-lg px-4 me-2">Browse Temples</Link>
        <Link to="/register" className="btn btn-outline-light btn-lg px-4">Get Started</Link>
      </div>
    </div>

    {/* Features */}
    <div className="container py-5">
      <h2 className="text-center fw-bold mb-4">Why DarshanEase?</h2>
      <div className="row g-4 mb-5">
        {[
          { icon: '📱', title: 'Easy Booking', desc: 'Book darshan slots from anywhere in minutes.' },
          { icon: '🔒', title: 'Secure & Safe', desc: 'JWT-protected accounts and safe payments.' },
          { icon: '⏰', title: 'Real-Time Slots', desc: 'Live seat availability across all temples.' },
          { icon: '📋', title: 'Manage Bookings', desc: 'View, track, and cancel bookings anytime.' },
        ].map((f) => (
          <div className="col-md-3 col-6" key={f.title}>
            <div className="card h-100 text-center border-0 shadow-sm p-3">
              <div style={{ fontSize: '2.5rem' }}>{f.icon}</div>
              <h5 className="mt-2 fw-semibold">{f.title}</h5>
              <p className="text-muted small mb-0">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Featured Temples */}
      <h2 className="fw-bold mb-4">Featured Temples</h2>
      <div className="row g-3">
        {FEATURED.map((t) => (
          <div className="col-md-3 col-6" key={t.name}>
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body text-center">
                <div style={{ fontSize: '3rem' }}>{t.emoji}</div>
                <h6 className="fw-bold mt-2 mb-1">{t.name}</h6>
                <p className="text-muted small mb-1">{t.deity}</p>
                <p className="text-muted small mb-2" style={{ fontSize: '0.75rem' }}>{t.location}</p>
                <Link to="/temples" className="btn btn-sm btn-outline-danger">Book Now</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Footer */}
    <footer className="py-4 text-white text-center mt-4" style={{ backgroundColor: '#7F2E2E' }}>
      <p className="mb-0">© 2024 DarshanEase. All rights reserved. 🙏</p>
    </footer>
  </div>
);

export default Home;
