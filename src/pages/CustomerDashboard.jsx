import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Settings, Calendar, Heart, Shield, Star, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const CustomerDashboard = () => {
  const { user } = useAuth();
  const { bookings, addReview } = useData();
  const [activeTab, setActiveTab] = useState('bookings');
  
  const [reviewModal, setReviewModal] = useState({ isOpen: false, booking: null, rating: 5 });

  if (!user || user.role !== 'customer') {
    return <div className="container">Please log in as a customer to view this page.</div>;
  }

  // Find bookings specific to the logged in customer (or fall back to all mocks if none found, for demo)
  let customerBookings = bookings.filter(b => b.customerId === user.id);
  if (customerBookings.length === 0) {
    // If the mock customer doesn't have local bookings, just surface them all to show the review UI
    customerBookings = bookings;
  }

  const handleReviewSubmit = () => {
    addReview(reviewModal.booking.id, reviewModal.booking.serviceId, reviewModal.rating);
    setReviewModal({ isOpen: false, booking: null, rating: 5 });
  };

  return (
    <div className="dashboard-container">
      {reviewModal.isOpen && (
        <div className="modal-overlay" style={{position:'fixed', top:0, left:0, right:0, bottom:0, background:'rgba(0,0,0,0.5)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000}}>
          <div className="glass-panel animate-fade-in" style={{background:'var(--surface-color)', padding:'2rem', borderRadius:'var(--border-radius-lg)', width:'400px'}}>
            <div style={{display:'flex', justifyContent:'space-between', marginBottom:'1rem'}}>
              <h3>Rate this Service</h3>
              <button onClick={() => setReviewModal({ isOpen: false, booking: null, rating: 5 })} className="btn-icon-only text-muted"><X size={20}/></button>
            </div>
            <p className="text-secondary" style={{marginBottom: '1rem'}}>How was your experience with <strong>{reviewModal.booking.service}</strong> by {reviewModal.booking.provider}?</p>
            <div style={{display:'flex', gap:'0.5rem', margin:'1.5rem 0', justifyContent:'center'}}>
              {[1, 2, 3, 4, 5].map(star => (
                <Star 
                  key={star} 
                  size={42} 
                  fill={star <= reviewModal.rating ? 'var(--secondary-color)' : 'none'}
                  color={star <= reviewModal.rating ? 'var(--secondary-color)' : 'var(--text-muted)'}
                  style={{cursor:'pointer', transition: 'all 0.2s ease'}}
                  onClick={() => setReviewModal({...reviewModal, rating: star})}
                />
              ))}
            </div>
            <button className="btn btn-primary w-100" style={{marginTop: '1rem'}} onClick={handleReviewSubmit}>Submit Rating</button>
          </div>
        </div>
      )}

      <aside className="dashboard-sidebar glass-panel">
        <div className="provider-profile">
          <img src={user.avatar} alt={user.name} className="profile-img" />
          <h3>{user.name}</h3>
          <p className="text-muted text-sm mt-xs">Member since 2026</p>
        </div>
        
        <nav className="dashboard-nav">
          <button 
            className={`nav-item ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('bookings')}
          >
            <Calendar className="nav-icon" /> My Bookings
          </button>
          <button 
            className={`nav-item ${activeTab === 'saved' ? 'active' : ''}`}
            onClick={() => setActiveTab('saved')}
          >
            <Heart className="nav-icon" /> Saved Pros
          </button>
          <button 
            className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            <Settings className="nav-icon" /> Account Settings
          </button>
        </nav>
      </aside>

      <main className="dashboard-content">
        {activeTab === 'bookings' && (
          <div className="animate-fade-in">
            <div className="page-header">
              <h2>My Bookings</h2>
              <Link to="/services" className="btn btn-primary">Find a Service</Link>
            </div>
            
            <div className="services-list glass-panel">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Service & Pro</th>
                    <th>Date & Time</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {customerBookings.map(b => (
                    <tr key={b.id}>
                      <td>
                        <div style={{fontWeight: 600}}>{b.service}</div>
                        <div className="text-secondary text-sm">{b.provider}</div>
                      </td>
                      <td>
                        <div style={{fontWeight: 500}}>{b.date}</div>
                        <div className="text-secondary text-sm">{b.time}</div>
                      </td>
                      <td style={{fontWeight: 600}}>RM{b.amount}</td>
                      <td>
                        <span className={`status-badge ${b.status === 'Completed' ? 'active' : 'pending'}`}>
                          {b.status}
                        </span>
                      </td>
                      <td>
                        {b.status === 'Upcoming' && (
                           <button className="btn btn-outline btn-sm">Reschedule</button>
                        )}
                        {b.status === 'Completed' && !b.reviewed && (
                           <button className="btn btn-primary btn-sm" onClick={() => setReviewModal({ isOpen: true, booking: b, rating: 5 })}>
                             <Star size={14} className="btn-icon-left"/> Leave Review
                           </button>
                        )}
                        {b.status === 'Completed' && b.reviewed && (
                           <span className="text-muted text-sm" style={{display:'flex', alignItems:'center', gap:'4px'}}>
                             <CheckCircle size={14} className="text-accent" /> Reviewed
                           </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Other tabs omitted for brevity */}
        {activeTab !== 'bookings' && (
          <div className="animate-fade-in glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
            <Shield size={48} className="text-muted mx-auto mb-md" />
            <h3 className="text-secondary">This section is under construction.</h3>
          </div>
        )}
      </main>
    </div>
  );
};

export default CustomerDashboard;
