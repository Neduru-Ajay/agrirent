import { useState, useEffect, useCallback } from 'react'

const ADMIN_PASSWORD = 'agrirent'

export default function Admin() {
  const [unlocked, setUnlocked]       = useState(false)
  const [pwInput,  setPwInput]         = useState('')
  const [pwError,  setPwError]         = useState('')
  const [equipBookings, setEquipBookings] = useState([])
  const [fertBookings,  setFertBookings]  = useState([])
  const [loading, setLoading]          = useState(false)

  // ── Fetch all bookings ────────────────────────────────────────────────────
  const fetchData = useCallback(async () => {
    try {
      const [eRes, fRes] = await Promise.all([
        fetch('http://localhost:5000/api/admin/equipment-bookings'),
        fetch('http://localhost:5000/api/admin/fertilizer-bookings'),
      ])
      const eData = await eRes.json()
      const fData = await fRes.json()
      if (eData.success) setEquipBookings(eData.data)
      if (fData.success) setFertBookings(fData.data)
    } catch (err) {
      console.error('Admin fetch error:', err)
    }
  }, [])

  // Auto-refresh every 5 seconds when unlocked
  useEffect(() => {
    if (!unlocked) return
    setLoading(true)
    fetchData().finally(() => setLoading(false))
    const interval = setInterval(fetchData, 5000)
    return () => clearInterval(interval)
  }, [unlocked, fetchData])

  // ── Password check ────────────────────────────────────────────────────────
  const handleUnlock = (e) => {
    e.preventDefault()
    if (pwInput === ADMIN_PASSWORD) {
      setUnlocked(true)
      setPwError('')
    } else {
      setPwError('❌ Incorrect password. Please try again.')
      setPwInput('')
    }
  }

  // ── Styles ────────────────────────────────────────────────────────────────
  const thStyle = {
    padding: '12px 14px',
    textAlign: 'left',
    fontFamily: 'Poppins, sans-serif',
    fontWeight: 700,
    fontSize: '0.78rem',
    color: '#6b7280',
    letterSpacing: 0.5,
    borderBottom: '2px solid #e5e7eb',
    whiteSpace: 'nowrap',
    background: '#f9fafb',
  }
  const tdStyle = {
    padding: '13px 14px',
    fontSize: '0.85rem',
    color: '#374151',
    fontFamily: 'Inter, sans-serif',
    borderBottom: '1px solid #f3f4f6',
    verticalAlign: 'middle',
  }
  const cardStyle = {
    background: '#fff',
    borderRadius: 20,
    padding: '28px 32px',
    boxShadow: '0 4px 24px rgba(0,0,0,0.07)',
    marginBottom: 32,
  }

  // ── Password Gate ─────────────────────────────────────────────────────────
  if (!unlocked) {
    return (
      <div style={{
        background: 'linear-gradient(135deg, #0f1f13 0%, #1a4d2e 100%)',
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '32px',
      }}>
        <div style={{
          background: '#fff', borderRadius: 24, padding: '48px 40px',
          width: '100%', maxWidth: 420, boxShadow: '0 24px 80px rgba(0,0,0,0.4)',
          animation: 'fadeInUp 0.5s ease',
        }}>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div style={{
              width: 72, height: 72, borderRadius: '50%',
              background: 'linear-gradient(135deg, #1a4d2e, #4caf78)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 32, margin: '0 auto 20px', boxShadow: '0 8px 24px rgba(76,175,120,0.4)',
            }}>🔐</div>
            <h1 style={{
              fontFamily: 'Poppins, sans-serif', fontWeight: 800,
              color: '#1a4d2e', fontSize: '1.6rem', margin: 0,
            }}>Admin Access</h1>
            <p style={{ color: '#6b7280', marginTop: 8, fontSize: '0.9rem' }}>
              Enter the admin password to continue
            </p>
          </div>

          <form onSubmit={handleUnlock} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <label style={{
                display: 'block', marginBottom: 6,
                fontFamily: 'Poppins, sans-serif', fontWeight: 600,
                fontSize: '0.875rem', color: '#374151',
              }}>Password</label>
              <input
                type="password"
                value={pwInput}
                onChange={e => setPwInput(e.target.value)}
                placeholder="Enter admin password"
                autoFocus
                required
                style={{
                  width: '100%', padding: '12px 16px',
                  border: `2px solid ${pwError ? '#ef4444' : '#e5e7eb'}`,
                  borderRadius: 12, fontSize: '1rem',
                  fontFamily: 'Inter, sans-serif', outline: 'none',
                  transition: 'border-color 0.25s ease', boxSizing: 'border-box',
                }}
                onFocus={e => { e.target.style.borderColor = '#4caf78' }}
                onBlur={e => { e.target.style.borderColor = pwError ? '#ef4444' : '#e5e7eb' }}
              />
            </div>
            {pwError && (
              <p style={{
                color: '#ef4444', fontSize: '0.85rem',
                fontFamily: 'Poppins, sans-serif', margin: 0,
                background: '#fee2e2', padding: '10px 14px', borderRadius: 10,
              }}>{pwError}</p>
            )}
            <button type="submit" style={{
              padding: '13px',
              background: 'linear-gradient(135deg, #1a4d2e, #2d7a4f)',
              color: '#fff', border: 'none', borderRadius: 12,
              fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '1rem',
              cursor: 'pointer', boxShadow: '0 6px 20px rgba(26,77,46,0.4)',
              transition: 'all 0.25s ease', marginTop: 4,
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 28px rgba(26,77,46,0.5)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(26,77,46,0.4)' }}
            >🔓 Unlock Dashboard</button>
          </form>
        </div>
        <style>{`@keyframes fadeInUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }`}</style>
      </div>
    )
  }

  // ── Admin Dashboard ───────────────────────────────────────────────────────
  const totalEquip      = equipBookings.length
  const totalFert       = fertBookings.length
  const totalAll        = totalEquip + totalFert
  const cancelCount     = equipBookings.filter(b => b.status === 'Cancelled').length
  const equipTotalAmt   = equipBookings.reduce((sum, b) => sum + (Number(b.amount) || 0), 0)
  const fertTotalAmt    = fertBookings.reduce((sum, b) => sum + (Number(b.amount) || 0), 0)
  const grandTotalAmt   = equipTotalAmt + fertTotalAmt

  const fmt = (n) => '₹' + n.toLocaleString('en-IN')

  return (
    <div style={{ background: '#f4f6f8', minHeight: '100vh', padding: '100px 32px 60px' }}>
      <div style={{ maxWidth: 1300, margin: '0 auto' }}>

        {/* ── Header ── */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 36 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
              <div style={{
                width: 48, height: 48, borderRadius: '50%',
                background: 'linear-gradient(135deg, #1a4d2e, #4caf78)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
              }}>🛡️</div>
              <div>
                <h1 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: '1.8rem', color: '#1a4d2e', margin: 0 }}>
                  Admin Dashboard
                </h1>
                <p style={{ color: '#6b7280', fontSize: '0.85rem', margin: 0, fontFamily: 'Inter, sans-serif' }}>
                  AGRIRENT — All Bookings Overview {loading && '· Refreshing…'}
                </p>
              </div>
            </div>
          </div>
          <button
            onClick={() => { setUnlocked(false); setPwInput('') }}
            style={{
              padding: '9px 22px', background: '#fee2e2', color: '#ef4444',
              border: '2px solid #fca5a5', borderRadius: 50,
              fontFamily: 'Poppins, sans-serif', fontWeight: 700,
              fontSize: '0.85rem', cursor: 'pointer',
            }}
          >🚪 Logout</button>
        </div>

        {/* ── Summary Cards ── */}
        {/* Row 1 – Count Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginBottom: 20 }}>
          {[
            { label: 'Equipment Bookings', value: totalEquip,  icon: '🚜', color: '#1a4d2e', bg: '#e8f5ee' },
            { label: 'Cancelled',          value: cancelCount, icon: '🚫', color: '#dc2626', bg: '#fee2e2' },
            { label: 'Fertilizer Orders',  value: totalFert,   icon: '🌿', color: '#d97706', bg: '#fef3c7' },
            { label: 'Total Bookings',     value: totalAll,    icon: '📊', color: '#1d4ed8', bg: '#dbeafe' },
          ].map(card => (
            <div key={card.label} style={{
              background: '#fff', borderRadius: 18, padding: '22px 24px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
              borderLeft: `4px solid ${card.color}`,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ margin: 0, fontFamily: 'Poppins, sans-serif', fontSize: '0.78rem', color: '#6b7280', fontWeight: 600 }}>{card.label}</p>
                  <p style={{ margin: '4px 0 0', fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: '2rem', color: card.color }}>{card.value}</p>
                </div>
                <div style={{
                  width: 52, height: 52, borderRadius: 14,
                  background: card.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24,
                }}>{card.icon}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Row 2 – Total Amount Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 36 }}>
          {[
            { label: 'Equipment Total Amount', value: fmt(equipTotalAmt), sub: `${totalEquip} booking(s)`,  icon: '💰', color: '#1a4d2e', bg: '#e8f5ee', gradient: 'linear-gradient(135deg, #e8f5ee 0%, #c8e6c9 100%)' },
            { label: 'Fertilizer Total Amount', value: fmt(fertTotalAmt),  sub: `${totalFert} order(s)`,    icon: '💵', color: '#92400e', bg: '#fef3c7', gradient: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)' },
            { label: 'Grand Total (All)',        value: fmt(grandTotalAmt), sub: `${totalAll} total entries`, icon: '🏦', color: '#1d4ed8', bg: '#dbeafe', gradient: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)' },
          ].map(card => (
            <div key={card.label} style={{
              background: card.gradient,
              borderRadius: 18, padding: '24px 28px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              border: `1.5px solid ${card.bg}`,
              position: 'relative', overflow: 'hidden',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ margin: 0, fontFamily: 'Poppins, sans-serif', fontSize: '0.78rem', color: card.color, fontWeight: 700, opacity: 0.8 }}>{card.label}</p>
                  <p style={{ margin: '6px 0 2px', fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: '1.6rem', color: card.color, letterSpacing: '-0.5px' }}>{card.value}</p>
                  <p style={{ margin: 0, fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: card.color, opacity: 0.65 }}>{card.sub}</p>
                </div>
                <div style={{
                  width: 58, height: 58, borderRadius: 16,
                  background: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                }}>{card.icon}</div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Equipment Bookings Table ── */}
        <div style={cardStyle}>
          <h2 style={{
            fontFamily: 'Poppins, sans-serif', fontWeight: 700,
            fontSize: '1.15rem', color: '#1a4d2e', marginBottom: 20,
            display: 'flex', alignItems: 'center', gap: 8,
          }}>🚜 Equipment Bookings ({totalEquip})</h2>

          {equipBookings.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: '#9ca3af', fontFamily: 'Inter, sans-serif' }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>📭</div>
              <p>No equipment bookings yet. Submit a booking from the Booking page.</p>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    {['#', 'Full Name', 'Phone', 'Email', 'Delivery Location', 'Equipment', 'Booking Date', 'Additional Details', 'Amount (₹/day)', 'Status', 'Submitted At'].map(h => (
                      <th key={h} style={thStyle}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {equipBookings.map((b, i) => {
                    const isCancelled = b.status === 'Cancelled'
                    return (
                      <tr key={b._id || i}
                        style={{ transition: 'background 0.2s ease' }}
                        onMouseEnter={e => e.currentTarget.style.background = '#f9fafb'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <td style={{ ...tdStyle, fontWeight: 700, color: '#9ca3af' }}>{i + 1}</td>
                        <td style={{ ...tdStyle, fontWeight: 600, color: '#111827' }}>{b.fullName || b.userName || '—'}</td>
                        <td style={tdStyle}>{b.phoneNumber || '—'}</td>
                        <td style={{ ...tdStyle, color: '#2d7a4f' }}>{b.email || '—'}</td>
                        <td style={tdStyle}>{b.deliveryLocation || '—'}</td>
                        <td style={{ ...tdStyle, fontWeight: 600 }}>{b.equipmentName || '—'}</td>
                        <td style={tdStyle}>{b.bookingDate || '—'}</td>
                        <td style={{ ...tdStyle, maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {b.additionalDetails || <span style={{ color: '#d1d5db' }}>—</span>}
                        </td>
                        <td style={{ ...tdStyle, fontWeight: 700, color: '#1a4d2e', whiteSpace: 'nowrap' }}>
                          {b.amount ? fmt(b.amount) : <span style={{ color: '#d1d5db' }}>—</span>}
                        </td>
                        <td style={tdStyle}>
                          <span style={{
                            padding: '4px 12px', borderRadius: 50,
                            fontSize: '0.75rem', fontWeight: 700, fontFamily: 'Poppins, sans-serif',
                            background: isCancelled ? '#fee2e2' : '#d1fae5',
                            color: isCancelled ? '#ef4444' : '#10b981',
                          }}>
                            {isCancelled ? '🚫 Cancelled' : '✅ Booked'}
                          </span>
                        </td>
                        <td style={{ ...tdStyle, whiteSpace: 'nowrap', color: '#9ca3af', fontSize: '0.78rem' }}>
                          {b.createdAt ? new Date(b.createdAt).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' }) : '—'}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* ── Fertilizer Bookings Table ── */}
        <div style={cardStyle}>
          <h2 style={{
            fontFamily: 'Poppins, sans-serif', fontWeight: 700,
            fontSize: '1.15rem', color: '#92400e', marginBottom: 20,
            display: 'flex', alignItems: 'center', gap: 8,
          }}>🌿 Fertilizer Bookings ({totalFert})</h2>

          {fertBookings.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: '#9ca3af', fontFamily: 'Inter, sans-serif' }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>📭</div>
              <p>No fertilizer bookings yet. Submit a booking from the Fertilizer page.</p>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    {['#', 'Full Name', 'Phone', 'Email', 'Date', 'Address', 'Fertilizer', 'Quantity', 'Amount (₹)', 'Submitted At'].map(h => (
                      <th key={h} style={thStyle}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {fertBookings.map((b, i) => (
                    <tr key={b._id || i}
                      style={{ transition: 'background 0.2s ease' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#f9fafb'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <td style={{ ...tdStyle, fontWeight: 700, color: '#9ca3af' }}>{i + 1}</td>
                      <td style={{ ...tdStyle, fontWeight: 600, color: '#111827' }}>{b.userName || '—'}</td>
                      <td style={tdStyle}>{b.phoneNumber || '—'}</td>
                      <td style={{ ...tdStyle, color: '#2d7a4f' }}>{b.email || '—'}</td>
                      <td style={tdStyle}>{b.deliveryDate || '—'}</td>
                      <td style={{ ...tdStyle, maxWidth: 180 }}>{b.address || <span style={{ color: '#d1d5db' }}>—</span>}</td>
                      <td style={{ ...tdStyle, fontWeight: 600 }}>{b.fertilizerName || '—'}</td>
                      <td style={tdStyle}>{b.quantity || '—'}</td>
                      <td style={{ ...tdStyle, fontWeight: 700, color: '#92400e', whiteSpace: 'nowrap' }}>
                        {b.amount ? fmt(b.amount) : <span style={{ color: '#d1d5db' }}>—</span>}
                      </td>
                      <td style={{ ...tdStyle, whiteSpace: 'nowrap', color: '#9ca3af', fontSize: '0.78rem' }}>
                        {b.createdAt ? new Date(b.createdAt).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' }) : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
      <style>{`
        @keyframes fadeInUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @media (max-width: 768px) {
          .admin-cards { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </div>
  )
}
