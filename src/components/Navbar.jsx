import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home, Menu, LogOut, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar glass-panel">
      <div className="container nav-content">
        <Link to="/" className="nav-brand">
          <Home className="brand-icon" />
          <span>HomeHero</span>
        </Link>
        
        <nav className="desktop-nav">
          <Link to="/services" className="nav-link">Find Services</Link>
          {!user || user?.role === 'customer' ? (
            <Link to="/provider" className="nav-link">Become a Pro</Link>
          ) : null}
          
          <div className="nav-actions">
            {user ? (
              <div className="user-menu">
                <Link to={user.role === 'provider' ? '/provider-dashboard' : '/customer-dashboard'} className="user-profile-link">
                  <img src={user.avatar} alt={user.name} className="user-avatar" />
                  <span className="user-name">{user.name}</span>
                </Link>
                <button onClick={handleLogout} className="btn-icon-only text-muted" aria-label="Log out">
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline">Log in</Link>
                <Link to="/register" className="btn btn-primary">Sign up</Link>
              </>
            )}
          </div>
        </nav>

        <button className="mobile-menu-btn">
          <Menu />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
