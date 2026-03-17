import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function ForgotPassword() {
  const [email, setEmail]           = useState('')
  const [otp, setOtp]               = useState('')
  const [showOtpField, setShowOtpField] = useState(false)
  const [loading, setLoading]       = useState(false)
  const [verified, setVerified]     = useState(false)
  const navigate = useNavigate()

  // ── Step 1: Send OTP to Email ────────────────────────────────────────────────
  const handleGetOTP = async () => {
    if (!email) return alert('Please enter your registered email address')
    setLoading(true)
    try {
      const response = await fetch('http://localhost:5000/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await response.json()
      if (response.ok) {
        setShowOtpField(true)
        alert(`OTP sent successfully to ${email}! Please check your inbox.`)
      } else {
        alert(data.error || data.message || 'Error sending OTP')
      }
    } catch (error) {
      console.error(error)
      alert('Error connecting to server.')
    } finally {
      setLoading(false)
    }
  }

  // ── Step 2: Verify OTP ───────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!otp) return alert('Please enter the OTP')
    setLoading(true)
    try {
      const response = await fetch('http://localhost:5000/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      })
      const data = await response.json()
      if (response.ok) {
        setVerified(true)
        setTimeout(() => navigate('/login'), 2500)
      } else {
        alert(data.error || data.message || 'Invalid OTP')
      }
    } catch (error) {
      console.error(error)
      alert('Error connecting to server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f1f13 0%, #1a4d2e 50%, #2d7a4f 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '100px 24px 60px',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Background orbs */}
      <div style={{
        position: 'absolute', top: '10%', right: '10%',
        width: 350, height: 350, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(76,175,120,0.15) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '10%', left: '5%',
        width: 280, height: 280, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(245,158,11,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        width: '100%', maxWidth: 460,
        background: 'rgba(255,255,255,0.05)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.12)',
        borderRadius: 28, padding: '52px 44px',
        boxShadow: '0 40px 80px rgba(0,0,0,0.4)',
        animation: 'fadeInUp 0.5s ease forwards',
      }}>

        {/* ── Success State ── */}
        {verified ? (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 64, marginBottom: 20 }}>✅</div>
            <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, color: '#4caf78', fontSize: '1.5rem', marginBottom: 12 }}>
              OTP Verified!
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', lineHeight: 1.7 }}>
              Your identity has been confirmed.<br />Redirecting to login...
            </p>
          </div>
        ) : (
          <>
            {/* Logo */}
            <div style={{ textAlign: 'center', marginBottom: 36 }}>
              <div style={{
                width: 64, height: 64, borderRadius: '50%',
                background: 'linear-gradient(135deg, #4caf78, #f59e0b)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 28, margin: '0 auto 16px',
                boxShadow: '0 8px 24px rgba(76,175,120,0.4)',
              }}>🌾</div>
              <h1 style={{
                fontFamily: 'Poppins, sans-serif', fontWeight: 800,
                fontSize: '1.7rem', color: '#fff', marginBottom: 6,
              }}>Forgot Password</h1>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
                {showOtpField
                  ? `OTP sent to ${email}`
                  : 'Enter your registered email to receive a 6-digit OTP'}
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              {/* ── Email Field ── */}
              <div className="form-group" style={{ marginBottom: 20 }}>
                <label style={{
                  fontFamily: 'Poppins, sans-serif', fontWeight: 600,
                  fontSize: '0.875rem', color: 'rgba(255,255,255,0.85)',
                  display: 'block', marginBottom: 8,
                }}>Email Address</label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <input
                    type="email"
                    placeholder="Enter your registered email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    disabled={showOtpField}
                    style={{
                      flex: 1, padding: '13px 16px',
                      background: 'rgba(255,255,255,0.08)',
                      border: '2px solid rgba(255,255,255,0.15)',
                      borderRadius: 12, color: '#fff', fontSize: '0.95rem',
                      fontFamily: 'Inter, sans-serif', outline: 'none',
                      transition: 'all 0.25s ease',
                      opacity: showOtpField ? 0.6 : 1,
                    }}
                    onFocus={e => { if (!showOtpField) e.target.style.borderColor = '#4caf78' }}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
                  />
                  {!showOtpField && (
                    <button
                      type="button"
                      onClick={handleGetOTP}
                      disabled={loading}
                      style={{
                        padding: '0 20px',
                        background: 'linear-gradient(135deg, #f59e0b, #f97316)',
                        color: '#fff', border: 'none', borderRadius: 12,
                        fontFamily: 'Poppins, sans-serif', fontWeight: 600,
                        fontSize: '0.85rem', cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 4px 12px rgba(245,158,11,0.3)',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {loading ? '...' : 'Get OTP'}
                    </button>
                  )}
                </div>
              </div>

              {/* ── OTP Field (shown after email is sent) ── */}
              {showOtpField && (
                <>
                  <div className="form-group" style={{ marginBottom: 24, animation: 'fadeInUp 0.4s ease' }}>
                    <label style={{
                      fontFamily: 'Poppins, sans-serif', fontWeight: 600,
                      fontSize: '0.875rem', color: 'rgba(255,255,255,0.85)',
                      display: 'block', marginBottom: 8,
                    }}>Enter OTP</label>
                    <input
                      type="text"
                      placeholder="Enter 6-digit OTP"
                      value={otp}
                      onChange={e => setOtp(e.target.value)}
                      maxLength={6}
                      required
                      style={{
                        width: '100%', padding: '13px 16px',
                        background: 'rgba(255,255,255,0.08)',
                        border: '2px solid rgba(255,255,255,0.15)',
                        borderRadius: 12, color: '#fff', fontSize: '1.2rem',
                        fontFamily: 'monospace', outline: 'none',
                        transition: 'border-color 0.25s ease',
                        letterSpacing: '6px', textAlign: 'center',
                        boxSizing: 'border-box',
                      }}
                      onFocus={e => e.target.style.borderColor = '#4caf78'}
                      onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
                    />
                    <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.78rem', marginTop: 8 }}>
                      ⏱ OTP is valid for 10 minutes
                    </p>
                  </div>

                  <button type="submit" disabled={loading} style={{
                    width: '100%', padding: '14px',
                    background: 'linear-gradient(135deg, #4caf78, #2d7a4f)',
                    color: '#fff', border: 'none', borderRadius: 14,
                    fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '1rem',
                    cursor: 'pointer', transition: 'all 0.3s ease',
                    boxShadow: '0 6px 20px rgba(76,175,120,0.4)',
                  }}>
                    {loading ? 'Verifying...' : '✅ Verify OTP'}
                  </button>

                  {/* Resend OTP */}
                  <p style={{ textAlign: 'center', marginTop: 16, color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>
                    Didn't receive it?{' '}
                    <button
                      type="button"
                      onClick={() => { setShowOtpField(false); setOtp('') }}
                      style={{
                        background: 'none', border: 'none', color: '#f59e0b',
                        fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem',
                        fontFamily: 'Poppins, sans-serif',
                      }}
                    >Resend OTP</button>
                  </p>
                </>
              )}
            </form>

            <div style={{ textAlign: 'center', marginTop: 32 }}>
              <Link to="/login" style={{
                color: 'rgba(255,255,255,0.6)',
                fontSize: '0.9rem', textDecoration: 'none', fontWeight: 500,
                transition: 'color 0.2s ease',
              }}
                onMouseOver={e => e.target.style.color = '#4caf78'}
                onMouseOut={e => e.target.style.color = 'rgba(255,255,255,0.6)'}
              >
                ← Back to Sign In
              </Link>
            </div>
          </>
        )}
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        input::placeholder { color: rgba(255,255,255,0.35) !important; }
        button:hover:not(:disabled) { transform: translateY(-2px); filter: brightness(1.1); }
        button:active:not(:disabled) { transform: translateY(0); }
        button:disabled { opacity: 0.7; cursor: not-allowed !important; transform: none !important; }
      `}</style>
    </div>
  )
}
