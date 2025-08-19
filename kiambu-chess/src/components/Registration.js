import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Registration.css';

const Registration = () => {
  const navigate = useNavigate();
  
  // Static event data
  const currentEvent = {
    id: 'event-2024-01',
    title: 'Kiambu Chess Championship 2024',
    date: '2024-12-15',
    location: 'Kiambu County Hall',
    registration_fee: 1000,
    description: 'Annual chess championship for players of all levels',
    categories: ['Open', 'Under 16', 'Under 12', 'Women']
  };
  
  const [formData, setFormData] = useState({
    player_name: '',
    player_age: '',
    school_club: '',
    email: '',
    phone: '',
    category: '',
    rating: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.player_name.trim()) newErrors.player_name = 'Full name is required';
    if (!formData.player_age) {
      newErrors.player_age = 'Age is required';
    } else if (isNaN(formData.player_age) || formData.player_age < 5 || formData.player_age > 120) {
      newErrors.player_age = 'Please enter a valid age (5-120)';
    }
    if (!formData.school_club.trim()) newErrors.school_club = 'School/Club is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[0-9]{10,15}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (!formData.category) newErrors.category = 'Please select a category';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      console.log('Registration data:', {
        ...formData,
        player_age: parseInt(formData.player_age, 10),
        event_id: currentEvent.id,
        registration_date: new Date().toISOString()
      });
      
      // Navigate to payment page
      navigate('/payment');
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="registration-container">
      <div className="event-info">
        <h2>Register for: {currentEvent.title}</h2>
        <p className="event-date">
          {new Date(currentEvent.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </p>
        <p><strong>Location:</strong> {currentEvent.location}</p>
        <p><strong>Registration Fee:</strong> KES {currentEvent.registration_fee}</p>
        <div className="event-description">
          <h4>About the Event</h4>
          <p>{currentEvent.description}</p>
        </div>
      </div>

      <div className="registration-form-container">
        <form onSubmit={handleSubmit} className="registration-form">
          {errors.submit && <div className="error-message">{errors.submit}</div>}
          
          <div className="form-group">
            <label htmlFor="player_name">Full Name *</label>
            <input
              type="text"
              id="player_name"
              name="player_name"
              value={formData.player_name}
              onChange={handleChange}
              className={errors.player_name ? 'error' : ''}
              placeholder="Enter your full name"
            />
            {errors.player_name && <span className="error-text">{errors.player_name}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="player_age">Age *</label>
              <input
                type="number"
                id="player_age"
                name="player_age"
                value={formData.player_age}
                onChange={handleChange}
                min="5"
                max="120"
                className={errors.player_age ? 'error' : ''}
                placeholder="Age"
              />
              {errors.player_age && <span className="error-text">{errors.player_age}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={errors.category ? 'error' : ''}
              >
                <option value="">Select category</option>
                {currentEvent.categories.map((cat, index) => (
                  <option key={index} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.category && <span className="error-text">{errors.category}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="school_club">School/Club/Organization *</label>
            <input
              type="text"
              id="school_club"
              name="school_club"
              value={formData.school_club}
              onChange={handleChange}
              className={errors.school_club ? 'error' : ''}
              placeholder="Enter your school, club, or organization"
            />
            {errors.school_club && <span className="error-text">{errors.school_club}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'error' : ''}
                placeholder="your@email.com"
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={errors.phone ? 'error' : ''}
                placeholder="e.g., 0712345678"
              />
              {errors.phone && <span className="error-text">{errors.phone}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="rating">FIDE Rating (if any)</label>
            <input
              type="number"
              id="rating"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              min="0"
              placeholder="Enter your FIDE rating (optional)"
            />
          </div>

          <div className="form-footer">
            <button
              type="submit"
              className="submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Processing...' : 'Proceed to Payment'}
            </button>
            <p className="fee-notice">
              Registration Fee: <strong>KES {currentEvent.registration_fee}</strong>
            </p>
            <p className="terms-notice">
              By registering, you agree to our <a href="/terms" target="_blank" rel="noopener noreferrer">Terms & Conditions</a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Registration;
