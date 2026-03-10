import React from 'react';
import { Search, Shield, Clock, Star } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page animate-fade-in">
      <section className="hero-section">
        <div className="container hero-content">
          <h1>Reliable Home Services <br/><span className="highlight">At Your Fingertips</span></h1>
          <p className="hero-subtitle">
            Book trusted professionals for plumbing, cleaning, moving, repairs, and more. 
            Instant booking and satisfaction guaranteed.
          </p>
          
          <div className="search-bar glass-panel">
            <Search className="search-icon" />
            <input 
              type="text" 
              placeholder="What do you need help with? (e.g. Plumbing, Cleaning)" 
              className="search-input"
            />
            <button className="btn btn-primary search-btn">Search</button>
          </div>
        </div>
      </section>

      <section className="features-section container">
        <div className="feature">
          <div className="feature-icon"><Shield /></div>
          <h3>Verified Pros</h3>
          <p>Every provider is background checked and verified.</p>
        </div>
        <div className="feature">
          <div className="feature-icon"><Clock /></div>
          <h3>Instant Booking</h3>
          <p>Book instantly for when you need it most.</p>
        </div>
        <div className="feature">
          <div className="feature-icon"><Star /></div>
          <h3>Honest Reviews</h3>
          <p>Read real reviews from genuine customers.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
