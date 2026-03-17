import { useState } from 'react'
import { useLocation } from 'react-router-dom'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

const bookedDates = [5, 6, 12, 18, 19, 25]

const rentalHistory = [
  { id: 'RNT-001', equipment: 'Mahindra Tractor', from: '2026-02-01', to: '2026-02-05', days: 4, total: '₹4,800', status: 'Completed' },
  { id: 'RNT-002', equipment: 'Power Sprayer', from: '2026-01-15', to: '2026-01-18', days: 3, total: '₹1,200', status: 'Completed' },
  { id: 'RNT-003', equipment: 'John Deere Harvester', from: '2026-02-20', to: '2026-02-22', days: 2, total: '₹7,000', status: 'Cancelled' },
  { id: 'RNT-004', equipment: 'Seed Drill Machine', from: '2026-03-10', to: '2026-03-12', days: 2, total: '₹1,300', status: 'Active' },
]

const statusColor = { Completed: '#10b981', Cancelled: '#ef4444', Active: '#3b82f6' }
const statusBg = { Completed: '#d1fae5', Cancelled: '#fee2e2', Active: '#dbeafe' }

export default function Booking() {
  const location = useLocation()
  // Pre-fill from Equipment page "Book Now" click
  const passedEquipment = location.state?.equipmentName || ''
  const ownerPhone = location.state?.ownerPhone || ''
  const ownerEmail = location.state?.ownerEmail || ''
  const category = location.state?.category || ''

  const today = new Date(2026, 2, 11)  // March 2026
  const [curMonth, setCurMonth] = useState(today.getMonth())
  const [curYear, setCurYear] = useState(today.getFullYear())
  const [selected, setSelected] = useState([])
  const [form, setForm] = useState({
    name: '', phone: '', email: '', location: '',
    equipment: passedEquipment, message: ''
  })
  const [confirmed, setConfirmed] = useState(false)
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [termsOpen, setTermsOpen] = useState(false)

  const firstDay = new Date(curYear, curMonth, 1).getDay()
  const daysInMonth = new Date(curYear, curMonth + 1, 0).getDate()

  const toggleDate = (day) => {
    if (bookedDates.includes(day)) return
    setSelected(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    )
  }

  const prevMonth = () => { if (curMonth === 0) { setCurMonth(11); setCurYear(y => y - 1) } else setCurMonth(m => m - 1) }
  const nextMonth = () => { if (curMonth === 11) { setCurMonth(0); setCurYear(y => y + 1) } else setCurMonth(m => m + 1) }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (selected.length === 0) return alert('Please select at least one date on the calendar.')

    try {
      const bookingDate = `${selected.sort((a, b) => a - b).join(', ')} ${MONTHS[curMonth]} ${curYear}`
      const response = await fetch('http://localhost:5000/api/equipment/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userName: form.name || 'Guest',
          phoneNumber: form.phone,
          email: form.email,
          bookingDate,
          equipmentName: form.equipment,
          categoryName: category || 'Equipment',
          ownerEmail: ownerEmail || 'support@agrirent.com',
          deliveryLocation: form.location,
          additionalDetails: form.message,
        }),
      })
      const data = await response.json()
      if (response.ok) {
        setConfirmed(true)
      } else {
        alert(data.message || data.error || 'Booking failed')
      }
    } catch (error) {
      console.error(error)
      alert('Error connecting to server.')
    }
  }

  return (
    <div className="page-wrapper" style={{ background: '#fdf8f0', minHeight: '100vh', padding: '100px 32px 60px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <span className="section-tag">Book Now</span>
          <h1 className="section-title">Equipment Booking &amp; Rental</h1>
          <p className="section-sub">Check availability, book your equipment online, and track all your rentals in one place.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, marginBottom: 40 }} className="booking-top">

          {/* ── Availability Calendar ── */}
          <div style={{
            background: '#fff', borderRadius: 24, padding: 32,
            boxShadow: '0 4px 24px rgba(0,0,0,0.07)',
          }}>
            <h2 style={{
              fontFamily: 'Poppins, sans-serif', fontWeight: 700,
              fontSize: '1.2rem', color: '#1a4d2e', marginBottom: 20,
              display: 'flex', alignItems: 'center', gap: 8,
            }}>📅 Availability Calendar</h2>

            {/* Month nav */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
              <button onClick={prevMonth} style={{
                background: '#f3f4f6', border: 'none', borderRadius: 10,
                width: 36, height: 36, cursor: 'pointer', fontSize: 16,
              }}>←</button>
              <strong style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1rem', color: '#1a4d2e' }}>
                {MONTHS[curMonth]} {curYear}
              </strong>
              <button onClick={nextMonth} style={{
                background: '#f3f4f6', border: 'none', borderRadius: 10,
                width: 36, height: 36, cursor: 'pointer', fontSize: 16,
              }}>→</button>
            </div>

            {/* Day headers */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, marginBottom: 8 }}>
              {DAYS.map(d => (
                <div key={d} style={{
                  textAlign: 'center', fontSize: '0.72rem', fontWeight: 700,
                  color: '#9ca3af', fontFamily: 'Poppins, sans-serif', padding: '4px 0',
                }}>{d}</div>
              ))}
            </div>

            {/* Day cells */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
              {Array(firstDay).fill(null).map((_, i) => <div key={`e${i}`} />)}
              {Array(daysInMonth).fill(null).map((_, i) => {
                const day = i + 1
                const isBooked = bookedDates.includes(day)
                const isSelected = selected.includes(day)
                const isToday = day === today.getDate() && curMonth === today.getMonth() && curYear === today.getFullYear()
                return (
                  <button key={day} onClick={() => toggleDate(day)} style={{
                    width: '100%', aspectRatio: '1', borderRadius: 10, border: 'none',
                    cursor: isBooked ? 'not-allowed' : 'pointer',
                    fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '0.85rem',
                    transition: 'all 0.2s ease',
                    background: isBooked ? '#fee2e2'
                      : isSelected ? '#1a4d2e'
                        : isToday ? '#e8f5ee'
                          : '#f9fafb',
                    color: isBooked ? '#ef4444'
                      : isSelected ? '#fff'
                        : isToday ? '#1a4d2e'
                          : '#374151',
                    boxShadow: isSelected ? '0 4px 12px rgba(26,77,46,0.35)' : 'none',
                    outline: isToday && !isSelected ? '2px solid #4caf78' : 'none',
                  }}>{day}</button>
                )
              })}
            </div>

            {/* Legend */}
            <div style={{ display: 'flex', gap: 20, marginTop: 20, flexWrap: 'wrap' }}>
              {[
                { color: '#fee2e2', text: '#ef4444', label: 'Already Booked' },
                { color: '#1a4d2e', text: '#fff', label: 'Your Selection' },
                { color: '#e8f5ee', text: '#1a4d2e', label: 'Today' },
              ].map(l => (
                <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{
                    width: 16, height: 16, borderRadius: 4,
                    background: l.color, border: `1px solid ${l.text}22`,
                  }} />
                  <span style={{ fontSize: '0.78rem', color: '#6b7280', fontFamily: 'Poppins, sans-serif' }}>{l.label}</span>
                </div>
              ))}
            </div>
            {selected.length > 0 && (
              <p style={{
                marginTop: 16, fontFamily: 'Poppins, sans-serif', fontWeight: 600,
                fontSize: '0.875rem', color: '#2d7a4f',
              }}>✅ {selected.length} day(s) selected: {selected.sort((a, b) => a - b).join(', ')} {MONTHS[curMonth].slice(0, 3)}</p>
            )}
          </div>

          {/* ── Booking Request Form ── */}
          <div style={{
            background: '#fff', borderRadius: 24, padding: 32,
            boxShadow: '0 4px 24px rgba(0,0,0,0.07)',
          }}>
            <h2 style={{
              fontFamily: 'Poppins, sans-serif', fontWeight: 700,
              fontSize: '1.2rem', color: '#1a4d2e', marginBottom: 20,
              display: 'flex', alignItems: 'center', gap: 8,
            }}>📋 Online Booking Request</h2>

            {confirmed ? (
              <div style={{
                textAlign: 'center', padding: '40px 20px',
                animation: 'fadeInUp 0.5s ease',
              }}>
                <div style={{ fontSize: 64, marginBottom: 16 }}>✅</div>
                <h3 style={{
                  fontFamily: 'Poppins, sans-serif', fontWeight: 800,
                  color: '#1a4d2e', fontSize: '1.3rem', marginBottom: 10,
                }}>Booking Confirmed!</h3>
                <p style={{ color: '#6b7280', lineHeight: 1.7, fontSize: '0.9rem' }}>
                  Your booking request has been submitted. A confirmation email has been sent to <strong>{form.email}</strong>.
                </p>
                <div style={{
                  background: '#e8f5ee', borderRadius: 16, padding: '16px 24px',
                  marginTop: 24, textAlign: 'left',
                }}>
                  <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '0.875rem', color: '#1a4d2e' }}>
                    📅 Dates: {selected.sort((a, b) => a - b).join(', ')} {MONTHS[curMonth]}<br />
                    🚜 Equipment: {form.equipment}<br />
                    👤 Name: {form.name}<br />
                    📧 Email: {form.email}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 24 }}>
                  <button onClick={() => {
                    setConfirmed(false)
                    setSelected([])
                    setForm({ name: '', phone: '', email: '', location: '', equipment: passedEquipment, message: '' })
                    setTermsAccepted(false)
                    setTermsOpen(false)
                  }} style={{
                    padding: '10px 28px',
                    background: 'linear-gradient(135deg, #1a4d2e, #2d7a4f)',
                    color: '#fff', border: 'none', borderRadius: 50,
                    fontFamily: 'Poppins, sans-serif', fontWeight: 700,
                    cursor: 'pointer', fontSize: '0.9rem',
                  }}>Book Another</button>

                  <button onClick={async () => {
                    if (window.confirm('Are you sure you want to cancel this booking?')) {
                      try {
                        const response = await fetch('http://localhost:5000/api/equipment/cancel', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ email: form.email, equipmentName: form.equipment, ownerEmail: ownerEmail || 'support@agrirent.com' })
                        });
                        const data = await response.json();
                        if (response.ok) {
                          alert('Cancellation request sent to owner! You will receive an email once they confirm.');
                          setConfirmed(false);
                          setSelected([]);
                          setForm({ name: '', phone: '', email: '', location: '', equipment: passedEquipment, message: '' });
                          setTermsAccepted(false);
                          setTermsOpen(false);
                        } else {
                          alert(data.error || 'Failed to cancel booking');
                        }
                      } catch (err) {
                        console.error(err);
                        alert('Error connecting to server.');
                      }
                    }
                  }} style={{
                    padding: '10px 28px',
                    background: '#ef4444',
                    color: '#fff', border: 'none', borderRadius: 50,
                    fontFamily: 'Poppins, sans-serif', fontWeight: 700,
                    cursor: 'pointer', fontSize: '0.9rem',
                  }}>Cancel Booking</button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {[
                  { id: 'name', label: 'Full Name', type: 'text', placeholder: 'Your full name' },
                  { id: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+91 98765 43210' },
                  { id: 'email', label: 'Email Address', type: 'email', placeholder: 'your@email.com' },
                  { id: 'location', label: 'Delivery Location', type: 'text', placeholder: 'Enter your full address' },
                ].map(f => (
                  <div key={f.id} className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">{f.label}</label>
                    <input
                      id={`book-${f.id}`} type={f.type} placeholder={f.placeholder}
                      className="form-input" required
                      value={form[f.id]} onChange={e => setForm(p => ({ ...p, [f.id]: e.target.value }))}
                    />
                  </div>
                ))}

                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Select Equipment</label>
                  <select
                    id="book-equipment"
                    className="form-input"
                    value={form.equipment}
                    onChange={e => setForm(p => ({ ...p, equipment: e.target.value }))}
                    required
                    style={{ cursor: 'pointer' }}
                  >
                    <option value="">-- Choose Equipment --</option>
                    <option>Mahindra Arjun Tractor</option>
                    <option>John Deere Harvester</option>
                    <option>Power Sprayer Machine</option>
                    <option>Mini Rice Transplanter</option>
                    <option>Kubota Paddy Thresher</option>
                    <option>Mini Cultivator</option>
                    <option>Power Tiller</option>
                    <option>Brush Cutter</option>
                    <option>Combined Harvester</option>
                    <option>Disc Plough</option>
                  </select>
                </div>

                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Additional Notes</label>
                  <textarea
                    id="book-message"
                    placeholder="Any special requirements..."
                    className="form-input"
                    rows={3}
                    value={form.message}
                    onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                    style={{ resize: 'none' }}
                  />
                </div>

                {/* ── Terms & Conditions ── */}
                <div style={{
                  border: '1.5px solid #e5e7eb', borderRadius: 14,
                  overflow: 'hidden', marginTop: 4,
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
                    <span>📜 Terms &amp; Conditions for Equipment Booking</span>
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
                      maxHeight: 320,
                      overflowY: 'auto',
                    }}>
                      {[
                        { title: '1. Booking Confirmation', body: 'By confirming this booking, you agree to rent the selected equipment for the specified date and duration.' },
                        { title: '2. Equipment Responsibility', body: 'The renter (farmer/user) is responsible for the proper and safe use of the equipment during the rental period.' },
                        { title: '3. Damage or Loss', body: 'Any damage, loss, or malfunction caused due to improper handling during the rental period will be the responsibility of the renter.' },
                        { title: '4. Timely Return', body: 'The equipment must be returned on or before the agreed return time. Late returns may result in additional charges.' },
                        { title: '5. Cancellation Policy', body: "Bookings can be cancelled before the scheduled rental time. Late cancellations may incur cancellation charges depending on the owner's policy." },
                        { title: '6. Availability', body: 'All bookings are subject to equipment availability and confirmation by the equipment owner.' },
                        { title: '7. Identity & Contact Information', body: 'The renter must provide accurate contact details and may be required to verify identity before booking confirmation.' },
                        { title: '8. Usage Compliance', body: 'Equipment must only be used for agricultural purposes and in accordance with safety guidelines.' },
                        { title: '9. Dispute Resolution', body: 'Any disputes between renter and equipment owner will be handled through the platform support team.' },
                        { title: '10. Agreement', body: 'By clicking "Confirm Booking", you acknowledge that you have read, understood, and agreed to these Terms & Conditions.' },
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
                      id="terms-checkbox"
                      checked={termsAccepted}
                      onChange={e => setTermsAccepted(e.target.checked)}
                      style={{ marginTop: 3, width: 16, height: 16, accentColor: '#1a4d2e', cursor: 'pointer', flexShrink: 0 }}
                    />
                    <span style={{
                      fontFamily: 'Poppins, sans-serif', fontSize: '0.82rem',
                      color: '#374151', lineHeight: 1.5,
                    }}>
                      I have read and agree to the <span
                        onClick={e => { e.preventDefault(); setTermsOpen(true); }}
                        style={{ color: '#1a4d2e', fontWeight: 700, textDecoration: 'underline', cursor: 'pointer' }}
                      >Terms &amp; Conditions</span> of the equipment rental.
                    </span>
                  </label>
                </div>

                <button id="booking-submit" type="submit" disabled={!termsAccepted} style={{
                  padding: '14px', marginTop: 4,
                  background: termsAccepted
                    ? 'linear-gradient(135deg, #f59e0b, #f97316)'
                    : '#d1d5db',
                  color: '#fff', border: 'none', borderRadius: 14,
                  fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '1rem',
                  cursor: termsAccepted ? 'pointer' : 'not-allowed',
                  boxShadow: termsAccepted ? '0 6px 20px rgba(245,158,11,0.4)' : 'none',
                  transition: 'all 0.25s ease',
                }}>
                  🚀 Confirm Booking
                </button>
              </form>
            )}
          </div>
        </div>

        {/* ── Rental History ── */}
        <div style={{
          background: '#fff', borderRadius: 24, padding: '32px',
          boxShadow: '0 4px 24px rgba(0,0,0,0.07)',
        }}>
          <h2 style={{
            fontFamily: 'Poppins, sans-serif', fontWeight: 700,
            fontSize: '1.2rem', color: '#1a4d2e', marginBottom: 24,
            display: 'flex', alignItems: 'center', gap: 8,
          }}>📂 Rental History</h2>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f9fafb' }}>
                  {['Booking ID', 'Equipment', 'From', 'To', 'Days', 'Total', 'Status', 'Action'].map(h => (
                    <th key={h} style={{
                      padding: '12px 16px', textAlign: 'left',
                      fontFamily: 'Poppins, sans-serif', fontWeight: 700,
                      fontSize: '0.82rem', color: '#6b7280', letterSpacing: 0.5,
                      borderBottom: '2px solid #f3f4f6', whiteSpace: 'nowrap',
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rentalHistory.map((r, i) => (
                  <tr key={r.id} style={{
                    borderBottom: '1px solid #f3f4f6',
                    transition: 'background 0.2s ease',
                    animation: `fadeInUp 0.4s ease ${i * 0.08}s forwards`,
                    opacity: 0,
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = '#f9fafb'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '16px', fontFamily: 'Poppins, sans-serif', fontWeight: 700, color: '#2d7a4f', fontSize: '0.85rem' }}>{r.id}</td>
                    <td style={{ padding: '16px', fontWeight: 600, fontSize: '0.9rem', color: '#1f2937' }}>{r.equipment}</td>
                    <td style={{ padding: '16px', fontSize: '0.85rem', color: '#6b7280' }}>{r.from}</td>
                    <td style={{ padding: '16px', fontSize: '0.85rem', color: '#6b7280' }}>{r.to}</td>
                    <td style={{ padding: '16px', fontWeight: 600, fontSize: '0.9rem', color: '#374151', textAlign: 'center' }}>{r.days}</td>
                    <td style={{ padding: '16px', fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: '1rem', color: '#1a4d2e' }}>{r.total}</td>
                    <td style={{ padding: '16px' }}>
                      <span style={{
                        background: statusBg[r.status], color: statusColor[r.status],
                        padding: '4px 12px', borderRadius: 50,
                        fontSize: '0.78rem', fontWeight: 700, fontFamily: 'Poppins, sans-serif',
                      }}>{r.status}</span>
                    </td>
                    <td style={{ padding: '16px' }}>
                      {r.status === 'Active' && (
                        <button style={{
                          padding: '6px 16px', background: '#fee2e2', color: '#ef4444',
                          border: 'none', borderRadius: 50, fontFamily: 'Poppins, sans-serif',
                          fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer',
                        }}>Cancel</button>
                      )}
                      {r.status === 'Completed' && (
                        <button style={{
                          padding: '6px 16px', background: '#e8f5ee', color: '#2d7a4f',
                          border: 'none', borderRadius: 50, fontFamily: 'Poppins, sans-serif',
                          fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer',
                        }}>Rebook</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 768px) {
          .booking-top { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
