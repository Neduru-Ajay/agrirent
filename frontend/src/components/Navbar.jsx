import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { label: 'Home',       path: '/' },
  { label: 'Equipment',  path: '/equipment' },
  { label: 'Booking',    path: '/booking' },
  { label: 'Fertilizer', path: '/fertilizer' },
  { label: 'Feedback',   path: '/feedback' },
  { label: 'Account',    path: '/account' },
  { label: 'Admin',      path: '/admin' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      transition: 'all 0.3s ease',
      background: scrolled
        ? 'rgba(15,31,19,0.92)'
        : 'linear-gradient(180deg, rgba(15,31,19,0.85) 0%, transparent 100%)',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(76,175,120,0.2)' : 'none',
      padding: '0 32px',
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 72,
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 42, height: 42, borderRadius: '50%',
            background: 'linear-gradient(135deg, #4caf78 0%, #f59e0b 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20, fontWeight: 800, color: '#fff',
            boxShadow: '0 4px 16px rgba(76,175,120,0.4)',
          }}>🌾</div>
          <span style={{
            fontFamily: 'Poppins, sans-serif', fontWeight: 800,
            fontSize: '1.3rem', color: '#fff', letterSpacing: '-0.5px',
          }}>
            AGRI <span style={{ color: '#f59e0b' }}>RENT</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <ul style={{
          display: 'flex', listStyle: 'none', gap: 4,
          alignItems: 'center',
        }} className="nav-desktop">
          {navLinks.map(link => {
            const active = location.pathname === link.path
            return (
              <li key={link.path}>
                <Link to={link.path} style={{
                  textDecoration: 'none', padding: '8px 16px',
                  borderRadius: 50, fontFamily: 'Poppins, sans-serif',
                  fontSize: '0.875rem', fontWeight: 500,
                  color: active ? '#1a4d2e' : 'rgba(255,255,255,0.85)',
                  background: active ? '#4caf78' : 'transparent',
                  transition: 'all 0.25s ease',
                  display: 'block',
                }}
                onMouseEnter={e => { if (!active) { e.target.style.color = '#fff'; e.target.style.background = 'rgba(255,255,255,0.1)' } }}
                onMouseLeave={e => { if (!active) { e.target.style.color = 'rgba(255,255,255,0.85)'; e.target.style.background = 'transparent' } }}
                >
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Auth Buttons */}
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <Link to="/login" style={{
            textDecoration: 'none', padding: '8px 20px',
            border: '2px solid rgba(255,255,255,0.4)', borderRadius: 50,
            color: '#fff', fontFamily: 'Poppins, sans-serif',
            fontWeight: 600, fontSize: '0.85rem', transition: 'all 0.25s ease',
          }}
          onMouseEnter={e => { e.target.style.background = 'rgba(255,255,255,0.1)'; e.target.style.borderColor = '#fff' }}
          onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.borderColor = 'rgba(255,255,255,0.4)' }}
          >Login</Link>

          <Link to="/register" style={{
            textDecoration: 'none', padding: '8px 20px',
            background: 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)',
            border: 'none', borderRadius: 50,
            color: '#fff', fontFamily: 'Poppins, sans-serif',
            fontWeight: 600, fontSize: '0.85rem', transition: 'all 0.25s ease',
            boxShadow: '0 4px 16px rgba(245,158,11,0.4)',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(245,158,11,0.5)' }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(245,158,11,0.4)' }}
          >Register</Link>

          {/* Hamburger */}
          <button
            id="hamburger-btn"
            onClick={() => setMenuOpen(o => !o)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: '#fff', fontSize: 24, display: 'none', padding: 4,
            }}
            className="hamburger"
          >{menuOpen ? '✕' : '☰'}</button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          background: 'rgba(15,31,19,0.97)', backdropFilter: 'blur(16px)',
          padding: '16px 32px 24px', borderTop: '1px solid rgba(76,175,120,0.2)',
        }}>
          {navLinks.map(link => (
            <Link key={link.path} to={link.path} style={{
              display: 'block', padding: '12px 0',
              color: location.pathname === link.path ? '#4caf78' : 'rgba(255,255,255,0.85)',
              textDecoration: 'none', fontFamily: 'Poppins, sans-serif',
              fontWeight: 600, fontSize: '1rem',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
            }}>{link.label}</Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .nav-desktop { display: none !important; }
          .hamburger   { display: block !important; }
        }
      `}</style>
    </nav>
  )
}
