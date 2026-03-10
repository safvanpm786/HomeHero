import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Settings, Tag, Calendar, DollarSign, Plus, Edit2, Trash2, Star } from 'lucide-react';
import './Dashboard.css';

const ProviderDashboard = () => {
  const { user } = useAuth();
  const { services, bookings } = useData();
  const [activeTab, setActiveTab] = useState('overview');

  if (!user || user.role !== 'provider') {
    return <div className="container">Please log in as a provider to view this page.</div>;
  }

  // Mock relations logic
  let myServices = services; // In mock, simply display all until tied to user strictly
  let myBookings = bookings;
  
  const totalEarnings = myBookings.filter(b => b.status === 'Completed').reduce((sum, b) => sum + b.amount, 0);

  return (
    <div className="dashboard-container">
      <aside className="dashboard-sidebar glass-panel">
        <div className="provider-profile">
          <img src={user.avatar} alt={user.name} className="profile-img" />
          <h3>{user.name}</h3>
          <p className="pro-badge">Verified Pro</p>
        </div>
        
        <nav className="dashboard-nav">
          <button 
            className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <Settings className="nav-icon" /> Overview
          </button>
          <button 
            className={`nav-item ${activeTab === 'services' ? 'active' : ''}`}
            onClick={() => setActiveTab('services')}
          >
            <Tag className="nav-icon" /> My Services
          </button>
          <button 
            className={`nav-item ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('bookings')}
          >
            <Calendar className="nav-icon" /> Bookings
          </button>
        </nav>
      </aside>

      <main className="dashboard-content">
        {activeTab === 'overview' && (
          <div className="animate-fade-in">
            <h2>Welcome back, {user.name.split(' ')[0]}!</h2>
            
            <div className="stats-grid">
              <div className="stat-card glass-panel">
                <div className="stat-icon-wrapper earnings"><DollarSign /></div>
                <div>
                  <p className="stat-label">Total Earnings</p>
                  <h3 className="stat-value">RM{totalEarnings}</h3>
                </div>
              </div>
              <div className="stat-card glass-panel">
                <div className="stat-icon-wrapper bookings"><Calendar /></div>
                <div>
                  <p className="stat-label">Total Bookings</p>
                  <h3 className="stat-value">{myBookings.length}</h3>
                </div>
              </div>
              <div className="stat-card glass-panel">
                <div className="stat-icon-wrapper services"><Tag /></div>
                <div>
                  <p className="stat-label">Active Services</p>
                  <h3 className="stat-value">{myServices.length}</h3>
                </div>
              </div>
            </div>
            
            <div className="recent-activity glass-panel mt-xl">
              <h3>Recent Bookings</h3>
              <div className="table-responsive">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Service</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myBookings.map(b => (
                      <tr key={b.id}>
                        <td>{b.customerId ? 'Customer' : 'Guest'}</td>
                        <td>{b.service}</td>
                        <td>{b.date}</td>
                        <td><span className={`status-badge ${b.status.toLowerCase()}`}>{b.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="animate-fade-in">
            <div className="page-header">
              <h2>My Services</h2>
              <button className="btn btn-primary"><Plus className="btn-icon-left" size={18}/> Add New Service</button>
            </div>
            
            <div className="services-list glass-panel">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Service Name</th>
                    <th>Category</th>
                    <th>Rating</th>
                    <th>Price</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {myServices.map(s => (
                    <tr key={s.id}>
                      <td>{s.title}</td>
                      <td>{s.category}</td>
                      <td>
                        <div style={{display:'flex', alignItems:'center', gap:'4px'}}>
                          <Star size={14} fill="var(--secondary-color)" color="var(--secondary-color)"/>
                          <strong>{s.rating}</strong>
                          <span className="text-sm text-muted">({s.reviews})</span>
                        </div>
                      </td>
                      <td>RM{s.price}</td>
                      <td>
                        <div className="action-buttons">
                          <button className="btn-icon-only text-primary"><Edit2 size={18} /></button>
                          <button className="btn-icon-only text-danger"><Trash2 size={18} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="animate-fade-in">
            <h2>Manage Bookings</h2>
            <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', marginTop: '1rem' }}>
              <p className="text-secondary">Full booking management interface would go here.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ProviderDashboard;
