import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Login() {

  const [form, setForm] = useState({
    email: '',
    password: ''
  })

  const [submitted, setSubmitted] = useState(false)
  const [showPass, setShowPass] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

try {
  const response = await fetch('http://localhost:5000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form),
  })

  const data = await response.json()

  if (response.ok) {
    setSubmitted(true)

    localStorage.setItem(
      'user',
      JSON.stringify({
        userId: data.user?.id,
        role: data.user?.role,
        email: data.user?.email,
        fullName: data.user?.fullName
      })
    )

    alert('Login Successful')

    setTimeout(() => {
      window.location.href = '/home'
    }, 1000)

  } else {
    alert(data.message || 'Invalid Email or Password')
  }

} catch (error) {
  console.error(error)
  alert('Error connecting to server.')
}

  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f1f13 0%, #1a4d2e 50%, #2d7a4f 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '100px 24px 60px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >

      {/* Card */}
      <div
        style={{
          width: '100%',
          maxWidth: 460,
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: 28,
          padding: '52px 44px',
          boxShadow: '0 40px 80px rgba(0,0,0,0.4)',
        }}
      >

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #4caf78, #f59e0b)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28,
              margin: '0 auto 16px',
            }}
          >
            🌾
          </div>

          <h1 style={{ color: '#fff' }}>Welcome Back!</h1>

          <p style={{ color: 'rgba(255,255,255,0.6)' }}>
            Sign in to your AGRO RENT account
          </p>
        </div>

        {/* FORM START */}
        <form onSubmit={handleSubmit}>

          {/* Email */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ color: '#fff' }}>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, email: e.target.value }))
              }
              required
              style={{
                width: '100%',
                padding: '13px 16px',
                marginTop: 8,
                borderRadius: 10,
                border: '1px solid rgba(255,255,255,0.2)',
                background: 'rgba(255,255,255,0.08)',
                color: '#fff',
              }}
            />
          </div>

          {/* Password */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ color: '#fff' }}>Password</label>

            <div style={{ position: 'relative' }}>
              <input
                type={showPass ? 'text' : 'password'}
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, password: e.target.value }))
                }
                required
                style={{
                  width: '100%',
                  padding: '13px 40px 13px 16px',
                  marginTop: 8,
                  borderRadius: 10,
                  border: '1px solid rgba(255,255,255,0.2)',
                  background: 'rgba(255,255,255,0.08)',
                  color: '#fff',
                }}
              />

              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                style={{
                  position: 'absolute',
                  right: 10,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  border: 'none',
                  background: 'none',
                  cursor: 'pointer',
                  fontSize: 18,
                }}
              >
                {showPass ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {/* Forgot Password */}
          <div style={{ textAlign: 'right', marginBottom: 20 }}>
            <Link
              to="/forgot-password"
              style={{ color: '#4caf78', fontSize: 14 }}
            >
              Forgot Password?
            </Link>
          </div>

          {/* Submit */}
          <button
            type="submit"
            style={{
              width: '100%',
              padding: 14,
              borderRadius: 12,
              border: 'none',
              fontWeight: 'bold',
              background:
                submitted
                  ? 'linear-gradient(135deg, #10b981, #059669)'
                  : 'linear-gradient(135deg, #f59e0b, #f97316)',
              color: '#fff',
              cursor: 'pointer',
            }}
          >
            {submitted ? '✅ Signed In!' : '🔑 Sign In'}
          </button>

        </form>
        {/* FORM END */}

        <p
          style={{
            textAlign: 'center',
            color: 'rgba(255,255,255,0.7)',
            marginTop: 25,
          }}
        >
          Don't have an account?{" "}
          <Link
            to="/register"
            style={{ color: '#4caf78', fontWeight: 'bold' }}
          >
            Create Account →
          </Link>
        </p>

      </div>
    </div>
  )
}
