import React, { useState } from 'react';
import { Search, MapPin, Star, Shield, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import './ServiceBrowser.css';

const CATEGORIES = ['All', 'Plumbing', 'Cleaning', 'Moving', 'Repair', 'Chef', 'Makeup', 'Physiotherapy'];

const ServiceBrowser = () => {
  const { services } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const navigate = useNavigate();

  const filteredServices = services.filter(service => {
    const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.provider.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || service.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="browser-page">
      <div className="browser-header">
        <div className="container">
          <h2>Find the Perfect Professional</h2>
          <div className="search-filters glass-panel">
            <div className="search-input-group">
              <Search className="icon" />
              <input
                type="text"
                placeholder="What service do you need?"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="divider"></div>
            <div className="search-input-group location">
              <MapPin className="icon" />
              <input type="text" placeholder="Zip code or city" defaultValue="Kuala Lumpur, Malaysia" />
            </div>
            <button className="btn btn-primary search-action-btn">Search</button>
          </div>

          <div className="category-pills">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`pill ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container py-xl">
        <div className="results-header">
          <h3>{filteredServices.length} professionals found</h3>
          <button className="btn btn-outline"><Filter size={18} className="btn-icon-left" /> Sort & Filter</button>
        </div>

        <div className="services-grid">
          {filteredServices.map(service => (
            <div key={service.id} className="service-card glass-panel">
              <div className="card-img-wrapper">
                <img src={service.image} alt={service.title} className="card-img" />
                {service.badge && <span className="card-badge">{service.badge}</span>}
              </div>
              <div className="card-content">
                <div className="card-header">
                  <span className="category-label">{service.category}</span>
                  <div className="rating">
                    <Star className="star-icon" fill="currentColor" />
                    <span className="score">{service.rating}</span>
                    <span className="reviews">({service.reviews})</span>
                  </div>
                </div>
                <h4 className="service-title">{service.title}</h4>
                <div className="provider-info">
                  <Shield className="shield-icon" size={16} />
                  <span>{service.provider}</span>
                </div>
                <div className="card-footer">
                  <div className="price">
                    <span className="price-amount">RM{service.price}</span>
                    <span className="price-unit">/hr</span>
                  </div>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => navigate(`/book/${service.id}`)}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="no-results glass-panel">
            <Search size={48} className="text-muted" />
            <h3>No services found</h3>
            <p>Try adjusting your search or filters to find what you're looking for.</p>
            <button className="btn btn-outline mt-md" onClick={() => { setSearchTerm(''); setActiveCategory('All'); }}>Clear Filters</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ServiceBrowser;
