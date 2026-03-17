import { useState } from 'react'
import { Link } from 'react-router-dom'

// Step: 'form' → 'otp' → 'done'
export default function Register() {
  const [userType, setUserType] = useState('Farmer')
  const [form, setForm]         = useState({ name: '', email: '', phone: '', password: '' })
  const [step, setStep]         = useState('form')   // 'form' | 'otp' | 'done'
  const [otp, setOtp]           = useState('')
  const [loading, setLoading]   = useState(false)

  const handleChange = (e) => setForm(p => ({ ...p, [e.target.id]: e.target.value }))

  // ── Step 1: Send OTP to email ──────────────────────────────────────────────
  const handleGetOTP = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.phone || !form.password) {
      return alert('Please fill in all fields before requesting an OTP.')
    }
    setLoading(true)
    try {
      const res  = await fetch('http://localhost:5000/api/auth/send-register-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.email }),
      })
      const data = await res.json()
      if (res.ok) {
        setStep('otp')
        alert(`OTP sent to ${form.email}! Please check your inbox.`)
      } else {
        alert(data.error || data.message || 'Failed to send OTP.')
      }
    } catch {
      alert('Error connecting to server.')
    } finally {
      setLoading(false)
    }
  }

  // ── Step 2: Verify OTP + Register ─────────────────────────────────────────
  const handleRegister = async (e) => {
    e.preventDefault()
    if (!otp) return alert('Please enter the OTP sent to your email.')
    setLoading(true)
    try {
      const res  = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullname: form.name,
          email:    form.email,
          phone:    form.phone,
          password: form.password,
          role:     userType.toLowerCase(),
          otp,
        }),
      })
      const data = await res.json()
      if (res.ok) {
        setStep('done')
        setTimeout(() => window.location.href = '/login', 2500)
      } else {
        alert(data.error || data.message || 'Registration failed.')
      }
    } catch {
      alert('Error connecting to server.')
    } finally {
      setLoading(false)
    }
  }

  const commonFields = [
    { id: 'name',     label: 'Full Name',     type: 'text',     placeholder: 'Enter your full name' },
    { id: 'email',    label: 'Email Address', type: 'email',    placeholder: 'example@email.com' },
    { id: 'phone',    label: 'Phone Number',  type: 'tel',      placeholder: '+91 98765 43210' },
    { id: 'password', label: 'Password',      type: 'password', placeholder: 'Create a strong password' },
  ]

  return (
    <div className="page-wrapper" style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #e8f5ee 0%, #fdf8f0 50%, #fef3c7 100%)',
      display: 'flex', alignItems: 'center',
      padding: '100px 24px 60px',
    }}>
      <div style={{
        maxWidth: 900, width: '100%', margin: '0 auto',
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0,
        borderRadius: 28, overflow: 'hidden',
        boxShadow: '0 30px 80px rgba(26,77,46,0.18)',
      }} className="register-grid">

        {/* ── Left Panel ── */}
        <div style={{
          background: 'linear-gradient(145deg, #1a4d2e 0%, #2d7a4f 100%)',
          padding: '60px 40px', display: 'flex', flexDirection: 'column',
          justifyContent: 'space-between',
        }}>
          <div>
            <div style={{ fontSize: 48, marginBottom: 20 }}>🌾</div>
            <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: '1.8rem', color: '#fff', marginBottom: 16 }}>
              Join AGRI RENT
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.8, fontSize: '0.95rem' }}>
              Create your free account to access hundreds of agricultural equipment and fertilizer products across India.
            </p>
            <div style={{ marginTop: 40 }}>
              {[
                { icon: '✅', text: 'Free account, no hidden fees' },
                { icon: '🔒', text: 'Email OTP verified registration' },
                { icon: '📧', text: 'Instant booking confirmations' },
                { icon: '🚜', text: 'Access 850+ equipment' },
              ].map(({ icon, text }) => (
                <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16, color: 'rgba(255,255,255,0.85)', fontSize: '0.9rem' }}>
                  <span style={{ fontSize: 18 }}>{icon}</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ marginTop: 40 }}>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem' }}>
              Already have an account?{' '}
              <Link to="/login" style={{ color: '#4caf78', fontWeight: 600, textDecoration: 'none' }}>Sign In →</Link>
            </p>
          </div>
        </div>

        {/* ── Right Panel ── */}
        <div style={{ background: '#fff', padding: '60px 40px' }}>

          {/* ── DONE state ── */}
          {step === 'done' && (
            <div style={{ textAlign: 'center', paddingTop: 60 }}>
              <div style={{ fontSize: 72, marginBottom: 20 }}>✅</div>
              <h3 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, color: '#1a4d2e', fontSize: '1.5rem', marginBottom: 12 }}>
                Account Created!
              </h3>
              <p style={{ color: '#6b7280', fontSize: '0.95rem', lineHeight: 1.7 }}>
                Welcome to AGRIRENT! A confirmation email has been sent to <strong>{form.email}</strong>.<br />
                Redirecting to login...
              </p>
            </div>
          )}

          {/* ── OTP step ── */}
          {step === 'otp' && (
            <>
              <h3 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: '1.5rem', color: '#1a4d2e', marginBottom: 6 }}>
                Verify Your Email
              </h3>
              <p style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: 28 }}>
                An OTP was sent to <strong>{form.email}</strong>. Enter it below to complete registration.
              </p>
              <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div className="form-group">
                  <label className="form-label">Enter OTP</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="6-digit OTP"
                    value={otp}
                    onChange={e => setOtp(e.target.value)}
                    maxLength={6}
                    required
                    style={{ letterSpacing: '8px', textAlign: 'center', fontSize: '1.4rem', fontFamily: 'monospace' }}
                  />
                  <p style={{ color: '#9ca3af', fontSize: '0.78rem', marginTop: 6 }}>⏱ OTP is valid for 10 minutes</p>
                </div>

                <button type="submit" disabled={loading} style={{
                  width: '100%', padding: '14px',
                  background: 'linear-gradient(135deg, #1a4d2e, #2d7a4f)',
                  color: '#fff', border: 'none', borderRadius: 14,
                  fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '1rem',
                  cursor: 'pointer', boxShadow: '0 6px 20px rgba(26,77,46,0.35)',
                }}>
                  {loading ? 'Verifying...' : '✅ Verify & Create Account'}
                </button>
                <p style={{ textAlign: 'center', color: '#6b7280', fontSize: '0.85rem', marginTop: 4 }}>
                  Didn't receive it?{' '}
                  <button type="button" onClick={() => { setStep('form'); setOtp('') }} style={{
                    background: 'none', border: 'none', color: '#2d7a4f',
                    fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem',
                  }}>Resend OTP</button>
                </p>
              </form>
            </>
          )}

          {/* ── Form step ── */}
          {step === 'form' && (
            <>
              <h3 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: '1.5rem', color: '#1a4d2e', marginBottom: 6 }}>
                Create Account
              </h3>
              <p style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: 28 }}>
                Select your role and fill in your details. An OTP will be sent to verify your email.
              </p>

              {/* Role Toggle */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', background: '#f3f4f6', borderRadius: 14, padding: 4, marginBottom: 28 }}>
                {[
                  { key: 'Farmer', label: '🌱 Farmer', desc: 'I want to rent equipment' },
                  { key: 'Owner',  label: '🚜 Owner',  desc: 'I own equipment to list' },
                ].map(opt => (
                  <button key={opt.key} onClick={() => setUserType(opt.key)} style={{
                    padding: '12px 16px', borderRadius: 10, border: 'none', cursor: 'pointer',
                    background: userType === opt.key ? '#1a4d2e' : 'transparent',
                    color: userType === opt.key ? '#fff' : '#6b7280',
                    fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '0.9rem',
                    boxShadow: userType === opt.key ? '0 4px 12px rgba(26,77,46,0.3)' : 'none',
                    transition: 'all 0.25s ease',
                  }}>
                    <div>{opt.label}</div>
                    <div style={{ fontSize: '0.72rem', fontWeight: 400, opacity: 0.8, marginTop: 2 }}>{opt.desc}</div>
                  </button>
                ))}
              </div>

              <form onSubmit={handleGetOTP} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {commonFields.map(f => (
                  <div className="form-group" key={f.id} style={{ margin: 0 }}>
                    <label className="form-label" htmlFor={f.id}>{f.label}</label>
                    <input
                      id={f.id} type={f.type} placeholder={f.placeholder}
                      className="form-input" value={form[f.id]} onChange={handleChange} required
                    />
                  </div>
                ))}

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginTop: 4 }}>
                  <input type="checkbox" id="terms" required style={{ marginTop: 3, accentColor: '#2d7a4f', width: 16, height: 16 }} />
                  <label htmlFor="terms" style={{ fontSize: '0.83rem', color: '#6b7280', lineHeight: 1.5 }}>
                    I agree to the{' '}
                    <a href="#" style={{ color: '#2d7a4f', fontWeight: 600 }}>Terms of Service</a>{' '}and{' '}
                    <a href="#" style={{ color: '#2d7a4f', fontWeight: 600 }}>Privacy Policy</a>
                  </label>
                </div>

                <button type="submit" disabled={loading} style={{
                  width: '100%', padding: '14px', marginTop: 8,
                  background: 'linear-gradient(135deg, #1a4d2e, #2d7a4f)',
                  color: '#fff', border: 'none', borderRadius: 14,
                  fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '1rem',
                  cursor: 'pointer', boxShadow: '0 6px 20px rgba(26,77,46,0.35)',
                  transition: 'all 0.3s ease',
                }}>
                  {loading ? 'Sending OTP...' : `📧 Get OTP & Create ${userType} Account`}
                </button>
              </form>
            </>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 700px) {
          .register-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
