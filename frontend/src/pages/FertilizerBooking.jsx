import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function FertilizerBooking() {
  const location = useLocation();
  const navigate = useNavigate();
  // Fertilizer name passed from Fertilizer page via navigation state
  const fertilizerName = location.state?.fertilizerName || 'Fertilizer';

  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    date: '',
    address: ''
  });
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/fertilizer/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fertilizerName,
          userName: formData.fullName,
          phoneNumber: formData.phoneNumber,
          email: formData.email,
          quantity: formData.quantity || '1 unit',
          deliveryDate: formData.date,
          address: formData.address,
        }),
      });
      const data = await response.json();
      if (response.ok) {
        alert(`Booking confirmed for ${fertilizerName}!\nName: ${formData.fullName}\nPhone: ${formData.phoneNumber}\nDate: ${formData.date}\nAddress: ${formData.address}\n\nA confirmation email has been sent to ${formData.email}.`);
        navigate('/fertilizer');
      } else {
        alert(data.message || data.error || 'Booking failed');
      }
    } catch (error) {
      console.error(error);
      alert('Error connecting to server.');
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    border: '2px solid #e5e7eb',
    borderRadius: 12,
    fontFamily: 'Inter, sans-serif',
    fontSize: '1rem',
    outline: 'none',
    transition: 'border-color 0.25s ease',
    boxSizing: 'border-box',
  };

  const labelStyle = {
    display: 'block',
    marginBottom: 8,
    fontWeight: 600,
    color: '#4b5563',
    fontFamily: 'Poppins, sans-serif',
  };

  return (
    <div className="page-wrapper" style={{ background: '#fdf8f0', minHeight: '100vh', padding: '100px 32px 60px' }}>
      <div style={{ maxWidth: 600, margin: '0 auto', background: '#fff', borderRadius: 20, padding: '40px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <span className="section-tag" style={{ display: 'inline-block', padding: '6px 16px', background: '#e8f5ee', color: '#1a4d2e', borderRadius: '50px', fontSize: '0.85rem', fontWeight: 700, fontFamily: 'Poppins, sans-serif', marginBottom: 16 }}>Booking</span>
          <h1 className="section-title" style={{ fontSize: '2rem', color: '#1a4d2e', marginBottom: 12, fontFamily: 'Poppins, sans-serif', fontWeight: 800 }}>Book {fertilizerName}</h1>
          <p className="section-sub" style={{ color: '#6b7280', fontSize: '1rem', lineHeight: 1.6 }}>Please fill in your details to confirm your order.</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

          {/* Full Name */}
          <div>
            <label style={labelStyle}>Full Name</label>
            <input
              type="text"
              name="fullName"
              required
              value={formData.fullName}
              onChange={handleChange}
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = '#2d7a4f'}
              onBlur={e => e.target.style.borderColor = '#e5e7eb'}
              placeholder="Enter your full name"
            />
          </div>

          {/* Phone Number */}
          <div>
            <label style={labelStyle}>Phone Number</label>
            <input
              type="tel"
              name="phoneNumber"
              required
              value={formData.phoneNumber}
              onChange={handleChange}
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = '#2d7a4f'}
              onBlur={e => e.target.style.borderColor = '#e5e7eb'}
              placeholder="Enter your phone number"
            />
          </div>

          {/* Email Address */}
          <div>
            <label style={labelStyle}>Email Address</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = '#2d7a4f'}
              onBlur={e => e.target.style.borderColor = '#e5e7eb'}
              placeholder="your@email.com"
            />
          </div>

          {/* Date */}
          <div>
            <label style={labelStyle}>Date</label>
            <input
              type="date"
              name="date"
              required
              value={formData.date}
              onChange={handleChange}
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = '#2d7a4f'}
              onBlur={e => e.target.style.borderColor = '#e5e7eb'}
            />
          </div>

          {/* Address */}
          <div>
            <label style={labelStyle}>Address</label>
            <textarea
              name="address"
              required
              value={formData.address}
              onChange={handleChange}
              rows="3"
              style={{ ...inputStyle, resize: 'vertical' }}
              onFocus={e => e.target.style.borderColor = '#2d7a4f'}
              onBlur={e => e.target.style.borderColor = '#e5e7eb'}
              placeholder="Enter your full address"
            />
          </div>

          {/* ── Terms & Conditions ── */}
          <div style={{
            border: '1.5px solid #e5e7eb', borderRadius: 14,
            overflow: 'hidden',
          }}>
            {/* Header / toggle */}
            <button
              type="button"
              onClick={() => setTermsOpen(o => !o)}
              style={{
                width: '100%', display: 'flex', alignItems: 'center',
                justifyContent: 'space-between', padding: '12px 16px',
                background: termsOpen ? '#f0fdf4' : '#f9fafb',
                border: 'none', cursor: 'pointer',
                fontFamily: 'Poppins, sans-serif', fontWeight: 700,
                fontSize: '0.9rem', color: '#1a4d2e',
                transition: 'background 0.2s',
              }}
            >
              <span>🌱 Fertilizer Booking – Terms &amp; Conditions</span>
              <span style={{ fontSize: '1rem', transition: 'transform 0.3s', transform: termsOpen ? 'rotate(180deg)' : 'none' }}>▼</span>
            </button>

            {/* Expandable body */}
            {termsOpen && (
              <div style={{
                padding: '16px 18px',
                background: '#fff',
                borderTop: '1px solid #e5e7eb',
                fontSize: '0.82rem',
                color: '#374151',
                fontFamily: 'Poppins, sans-serif',
                lineHeight: 1.7,
                maxHeight: 300,
                overflowY: 'auto',
              }}>
                {[
                  { title: '1. Product Availability', body: 'All fertilizer bookings are subject to stock availability. If the selected product becomes unavailable, the booking may be modified or cancelled with prior notice.' },
                  { title: '2. Accurate Information', body: 'Customers must provide correct details such as name, contact number, delivery location, and quantity while placing the order.' },
                  { title: '3. Usage Responsibility', body: 'Fertilizers should be used only for agricultural purposes and according to the recommended usage guidelines.' },
                  { title: '4. Offline Payment Confirmation', body: 'Customers need to pay via offline payment at the time of delivery or pickup. By placing the order, the customer agrees to make the full payment to the supplier when the fertilizer is delivered or collected.' },
                  { title: '5. Delivery & Pickup', body: 'Delivery or pickup timelines may vary depending on location, supplier availability, and transportation conditions.' },
                  { title: '6. Order Cancellation', body: 'Orders can be cancelled before dispatch. Once the fertilizer is shipped or ready for pickup, cancellation may not be possible.' },
                  { title: '7. Quality Assurance', body: 'We ensure fertilizers are sourced from trusted suppliers. Any quality issues must be reported within 24 hours of delivery.' },
                  { title: '8. Agreement to Terms', body: 'By proceeding with the booking, the user confirms that they have read and agreed to all terms and conditions listed above.' },
                ].map(item => (
                  <div key={item.title} style={{ marginBottom: 12 }}>
                    <strong style={{ color: '#1a4d2e', fontSize: '0.83rem' }}>{item.title}</strong>
                    <p style={{ margin: '2px 0 0 0' }}>{item.body}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Checkbox */}
            <label style={{
              display: 'flex', alignItems: 'flex-start', gap: 10,
              padding: '12px 16px',
              background: termsAccepted ? '#f0fdf4' : '#fff',
              borderTop: '1px solid #e5e7eb',
              cursor: 'pointer',
              transition: 'background 0.2s',
            }}>
              <input
                type="checkbox"
                id="fertilizer-terms-checkbox"
                checked={termsAccepted}
                onChange={e => setTermsAccepted(e.target.checked)}
                style={{ marginTop: 3, width: 16, height: 16, accentColor: '#1a4d2e', cursor: 'pointer', flexShrink: 0 }}
              />
              <span style={{
                fontFamily: 'Poppins, sans-serif', fontSize: '0.82rem',
                color: '#374151', lineHeight: 1.5,
              }}>
                I have read and agree to the{' '}
                <span
                  onClick={e => { e.preventDefault(); setTermsOpen(true); }}
                  style={{ color: '#1a4d2e', fontWeight: 700, textDecoration: 'underline', cursor: 'pointer' }}
                >Fertilizer Booking Terms &amp; Conditions</span>{' '}
                and confirm that the information provided is accurate.
              </span>
            </label>
          </div>

          <button type="submit" disabled={!termsAccepted} style={{
            padding: '14px',
            background: termsAccepted
              ? 'linear-gradient(135deg, #f59e0b, #f97316)'
              : '#d1d5db',
            color: '#fff',
            border: 'none',
            borderRadius: 50,
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 700,
            fontSize: '1rem',
            cursor: termsAccepted ? 'pointer' : 'not-allowed',
            transition: 'all 0.25s ease',
            boxShadow: termsAccepted ? '0 4px 12px rgba(245,158,11,0.35)' : 'none',
            marginTop: 12
          }}>
            🚀 Confirm Booking
          </button>
        </form>
      </div>
    </div>
  );
}
