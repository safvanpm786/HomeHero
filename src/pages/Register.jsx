import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, ArrowRight, Briefcase } from 'lucide-react';
import './Auth.css';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isProvider, setIsProvider] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const role = isProvider ? 'provider' : 'customer';
    register(email, password, role, name);
    navigate(role === 'provider' ? '/provider-dashboard' : '/customer-dashboard');
  };

  return (
    <div className="auth-container animate-fade-in">
      <div className="auth-card glass-panel">
        <div className="auth-header">
          <h2>Create an Account</h2>
          <p>Join HomeHero today</p>
        </div>

        <div className="role-toggle">
          <button 
            type="button"
            className={`toggle-btn ${!isProvider ? 'active' : ''}`}
            onClick={() => setIsProvider(false)}
          >
            <User className="toggle-icon" />
            I need services
          </button>
          <button 
            type="button"
            className={`toggle-btn ${isProvider ? 'active provider' : ''}`}
            onClick={() => setIsProvider(true)}
          >
            <Briefcase className="toggle-icon" />
            I am a Pro
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Full Name</label>
            <div className="input-with-icon">
              <User className="input-icon" />
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <div className="input-with-icon">
              <Mail className="input-icon" />
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-with-icon">
              <Lock className="input-icon" />
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                minLength={6}
              />
            </div>
          </div>

          <button type="submit" className={`btn auth-submit ${isProvider ? 'provider-btn' : 'btn-primary'}`}>
            {isProvider ? 'Register as Pro' : 'Create Account'} <ArrowRight className="btn-icon" />
          </button>
        </form>

        <div className="auth-footer">
          <p>Already have an account? <Link to="/login">Log in</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Register;
