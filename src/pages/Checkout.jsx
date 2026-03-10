import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Calendar, Clock, CreditCard, CheckCircle, Shield } from 'lucide-react';
import './Checkout.css';

const Checkout = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { services, addBooking } = useData();
  const navigate = useNavigate();
  const service = services.find(s => s.id === parseInt(id));

  const [step, setStep] = useState(1);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!user) {
    return (
      <div className="container py-xl text-center animate-fade-in">
        <h2>Please Log In</h2>
        <p>You need to be logged in to book a service.</p>
        <button className="btn btn-primary mt-md" onClick={() => navigate('/login')}>Go to Login</button>
      </div>
    );
  }

  if (!service) {
    return <div className="container py-xl text-center">Service not found.</div>;
  }

  const handlePayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      addBooking({
        provider: service.provider,
        providerId: service.providerId,
        serviceId: service.id,
        service: service.title,
        date,
        time,
        amount: service.price,
        customerId: user.id
      });
      setIsProcessing(false);
      setStep(3); // Success step
    }, 2000);
  };

  return (
    <div className="checkout-page animate-fade-in">
      <div className="container pt-xl pb-3xl">
        <div className="checkout-layout">

          <div className="checkout-main">
            {step === 1 && (
              <div className="checkout-step glass-panel">
                <div className="step-header">
                  <span className="step-number">1</span>
                  <h2>Schedule Service</h2>
                </div>
                <div className="step-content">
                  <div className="form-group mb-lg">
                    <label>Select Date</label>
                    <div className="input-with-icon">
                      <Calendar className="input-icon" />
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                  </div>
                  <div className="form-group mb-xl">
                    <label>Select Time</label>
                    <div className="input-with-icon">
                      <Clock className="input-icon" />
                      <select value={time} onChange={(e) => setTime(e.target.value)}>
                        <option value="">Choose a time slot...</option>
                        <option value="09:00">09:00 AM</option>
                        <option value="11:00">11:00 AM</option>
                        <option value="14:00">02:00 PM</option>
                        <option value="16:00">04:00 PM</option>
                      </select>
                    </div>
                  </div>
                  <button
                    className="btn btn-primary w-100"
                    disabled={!date || !time}
                    onClick={() => setStep(2)}
                  >
                    Continue to Payment
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="checkout-step glass-panel">
                <div className="step-header">
                  <span className="step-number">2</span>
                  <h2>Payment Details</h2>
                </div>
                <div className="step-content">
                  <form onSubmit={handlePayment}>
                    <div className="form-group mb-md">
                      <label>Name on Card</label>
                      <input type="text" placeholder={user.name} required />
                    </div>
                    <div className="form-group mb-md">
                      <label>Card Number</label>
                      <div className="input-with-icon">
                        <CreditCard className="input-icon" />
                        <input type="text" placeholder="0000 0000 0000 0000" required maxLength={19} />
                      </div>
                    </div>
                    <div className="form-row mb-xl">
                      <div className="form-group flex-1">
                        <label>Expiry Date</label>
                        <input type="text" placeholder="MM/YY" required maxLength={5} />
                      </div>
                      <div className="form-group flex-1">
                        <label>CVC</label>
                        <input type="text" placeholder="123" required maxLength={4} />
                      </div>
                    </div>

                    <div className="form-actions">
                      <button type="button" className="btn btn-outline" onClick={() => setStep(1)}>Back</button>
                      <button type="submit" className="btn btn-primary" disabled={isProcessing}>
                        {isProcessing ? 'Processing...' : `Pay RM${service.price}.00`}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="checkout-step success-step glass-panel text-center">
                <div className="success-icon-wrapper">
                  <CheckCircle size={64} className="text-secondary" />
                </div>
                <h2>Booking Confirmed!</h2>
                <p className="text-muted mb-xl">
                  Your service has been successfully booked for {date} at {time}.
                  The provider will arrive at your registered address.
                </p>
                <div className="form-actions center">
                  <button className="btn btn-outline" onClick={() => navigate('/services')}>Browse More</button>
                  <button className="btn btn-primary" onClick={() => navigate('/customer-dashboard')}>Go to Dashboard</button>
                </div>
              </div>
            )}
          </div>

          <aside className="checkout-sidebar">
            <div className="order-summary glass-panel">
              <h3>Order Summary</h3>
              <div className="summary-item-card">
                <img src={service.image} alt={service.title} className="summary-img" />
                <div className="summary-details">
                  <h4>{service.title}</h4>
                  <p>{service.provider}</p>
                </div>
              </div>

              <div className="summary-line">
                <span>Service Fee (1 hr)</span>
                <span>RM{service.price}.00</span>
              </div>
              <div className="summary-line">
                <span>Platform Fee</span>
                <span>RM2.50</span>
              </div>
              <div className="summary-line total">
                <span>Total Due</span>
                <span>RM{service.price + 2.50}</span>
              </div>
            </div>

            <div className="guarantee-box glass-panel mt-lg text-center">
              <Shield className="text-primary mb-sm mx-auto" size={32} />
              <h4>Satisfaction Guarantee</h4>
              <p className="text-sm text-muted">Don't pay fully until the job is done perfectly. Cancel hassle-free up to 24 hours before.</p>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
};

export default Checkout;
