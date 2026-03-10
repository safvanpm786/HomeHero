import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ProviderDashboard from './pages/ProviderDashboard';
import ServiceBrowser from './pages/ServiceBrowser';
import Checkout from './pages/Checkout';
import CustomerDashboard from './pages/CustomerDashboard';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/provider-dashboard" element={<ProviderDashboard />} />
            <Route path="/customer-dashboard" element={<CustomerDashboard />} />
            <Route path="/services" element={<ServiceBrowser />} />
            <Route path="/book/:id" element={<Checkout />} />
            {/* Add more routes here later */}
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
