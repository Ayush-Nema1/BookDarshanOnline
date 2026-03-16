import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getTemples } from '../services/api';
import { toast } from 'react-toastify';

const EMOJIS = ['🛕', '🙏', '🔱', '🪔', '🐘', '⛩️'];

const Temples = () => {
  const [temples, setTemples] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchTemples = async (q = '') => {
    setLoading(true);
    try {
      const { data } = await getTemples(q ? { search: q } : {});
      setTemples(data.data);
    } catch {
      toast.error('Failed to load temples');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTemples(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchTemples(search);
  };

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-1">🛕 Browse Temples</h2>
      <p className="text-muted mb-4">Find and book darshan slots at sacred temples across India</p>

      {/* Search */}
      <form onSubmit={handleSearch} className="mb-4">
        <div className="input-group" style={{ maxWidth: 400 }}>
          <input className="form-control" placeholder="Search temples..." value={search}
            onChange={(e) => setSearch(e.target.value)} />
          <button className="btn text-white" style={{ backgroundColor: '#C0392B' }} type="submit">Search</button>
          {search && (
            <button className="btn btn-outline-secondary" type="button" onClick={() => { setSearch(''); fetchTemples(); }}>
              Clear
            </button>
          )}
        </div>
      </form>

      {loading ? (
        <div className="text-center py-5"><div className="spinner-border text-danger" /></div>
      ) : temples.length === 0 ? (
        <div className="alert alert-warning">No temples found. Try a different search.</div>
      ) : (
        <div className="row g-3">
          {temples.map((temple, i) => (
            <div className="col-md-4 col-sm-6" key={temple._id}>
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <div className="d-flex align-items-start gap-3">
                    <span style={{ fontSize: '2.5rem' }}>{EMOJIS[i % EMOJIS.length]}</span>
                    <div>
                      <h5 className="fw-bold mb-1">{temple.name}</h5>
                      <p className="text-muted small mb-1">📍 {temple.location}</p>
                      {temple.deity && <p className="text-muted small mb-1">🙏 {temple.deity}</p>}
                      <p className="text-muted small mb-2">⏰ {temple.openingTime} – {temple.closingTime}</p>
                      {temple.description && (
                        <p className="text-muted small mb-2">{temple.description.slice(0, 80)}...</p>
                      )}
                    </div>
                  </div>
                </div>
                <div className="card-footer bg-transparent border-top-0 pb-3">
                  <Link to={`/temples/${temple._id}`} className="btn w-100 text-white"
                    style={{ backgroundColor: '#C0392B' }}>
                    View Slots & Book
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Temples;
