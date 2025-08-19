import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Payment.css';

const Payment = () => {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('mpesa');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    phone: '',
    email: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  // Static event data
  const currentEvent = {
    title: 'Kiambu Chess Championship 2024',
    date: '2024-12-15',
    registration_fee: '1000',
    location: 'Kiambu County Hall'
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      // Navigate to success page
      navigate('/registration/success');
    }, 2000);
  };

  return (
    <div className="payment-container">
      <div className="payment-header">
        <h2>Complete Your Registration</h2>
        <p>Please complete your payment to secure your spot</p>
      </div>

      <div className="payment-summary">
        <h3>Registration Summary</h3>
        <div className="summary-details">
          <div className="summary-row">
            <span>Event:</span>
            <span>{currentEvent.title}</span>
          </div>
          <div className="summary-row">
            <span>Date:</span>
            <span>{new Date(currentEvent.date).toLocaleDateString()}</span>
          </div>
          <div className="summary-row">
            <span>Location:</span>
            <span>{currentEvent.location}</span>
          </div>
          <div className="summary-row total">
            <span>Amount Due:</span>
            <span>KES {currentEvent.registration_fee}</span>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="payment-form">
        <h3>Payment Method</h3>
        
        <div className="payment-methods">
          <label className={`payment-option ${paymentMethod === 'mpesa' ? 'selected' : ''}`}>
            <input
              type="radio"
              name="paymentMethod"
              value="mpesa"
              checked={paymentMethod === 'mpesa'}
              onChange={() => setPaymentMethod('mpesa')}
            />
            <div className="payment-option-content">
              <div className="payment-logo mpesa-logo">M-Pesa</div>
              <p>Pay via M-Pesa</p>
            </div>
          </label>

          <label className={`payment-option ${paymentMethod === 'card' ? 'selected' : ''}`}>
            <input
              type="radio"
              name="paymentMethod"
              value="card"
              checked={paymentMethod === 'card'}
              onChange={() => setPaymentMethod('card')}
            />
            <div className="payment-option-content">
              <div className="payment-logo card-logo">Card</div>
              <p>Credit/Debit Card</p>
            </div>
          </label>
        </div>

        {paymentMethod === 'mpesa' && (
          <div className="form-group">
            <label>M-Pesa Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="e.g., 0712345678"
              required
            />
            <small className="hint">Enter your M-Pesa registered phone number</small>
          </div>
        )}

        {paymentMethod === 'card' && (
          <div className="card-details">
            <div className="form-group">
              <label>Card Number</label>
              <input
                type="text"
                name="cardNumber"
                value={formData.cardNumber}
                onChange={handleChange}
                placeholder="1234 5678 9012 3456"
                required
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Expiry Date</label>
                <input
                  type="text"
                  name="expiry"
                  value={formData.expiry}
                  onChange={handleChange}
                  placeholder="MM/YY"
                  required
                />
              </div>
              <div className="form-group">
                <label>CVV</label>
                <input
                  type="text"
                  name="cvv"
                  value={formData.cvv}
                  onChange={handleChange}
                  placeholder="123"
                  required
                />
              </div>
            </div>
          </div>
        )}

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your@email.com"
            required
          />
        </div>

        {error && <div className="error-message">{error}</div>}

        <button
          type="submit"
          className="submit-btn"
          disabled={isProcessing}
        >
          {isProcessing ? 'Processing...' : `Pay KES ${currentEvent.registration_fee}`}
        </button>

        <p className="disclaimer">
          By completing this payment, you agree to our Terms of Service and Privacy Policy.
          All payments are secure and encrypted.
        </p>

        <div className="security-notice">
          <span className="lock-icon">🔒</span>
          <span>Your payment is secure and encrypted</span>
        </div>
      </form>
    </div>
  );
};

export default Payment;
