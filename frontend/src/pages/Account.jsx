import { useState, useEffect, useCallback } from 'react'

/* ── Helpers ── */
const fmt = (n) => `₹${n.toLocaleString('en-IN')}`

const statusStyle = {
  Completed:  { bg: '#d1fae5', color: '#065f46' },
  Delivered:  { bg: '#d1fae5', color: '#065f46' },
  Booked:     { bg: '#dbeafe', color: '#1e40af' },
  Active:     { bg: '#dbeafe', color: '#1e40af' },
  Processing: { bg: '#fef3c7', color: '#92400e' },
  Cancelled:  { bg: '#fee2e2', color: '#991b1b' },
}

const TABS = ['Overview', 'Vehicles', 'Fertilizers', 'All Orders']

export default function Account() {
  const [activeTab, setActiveTab]         = useState('Overview')
  const [vehicleOrders, setVehicleOrders] = useState([])
  const [fertilizerOrders, setFertilizerOrders] = useState([])
  const [loading, setLoading]             = useState(true)
  const [refreshing, setRefreshing]       = useState(false)
  const [loggedUser, setLoggedUser]       = useState(null)

  // Fetch orders – reusable so interval can call it too
  const fetchOrders = useCallback(async (isInitial = false) => {
    try {
      const storedUser = localStorage.getItem('user')
      if (!storedUser) { setLoading(false); return }
      const user = JSON.parse(storedUser)
      if (!user.email) { setLoading(false); return }

      setLoggedUser(user)
      if (!isInitial) setRefreshing(true)

      const [eqRes, frtRes] = await Promise.all([
        fetch(`http://localhost:5000/api/equipment/user-bookings/${encodeURIComponent(user.email)}`),
        fetch(`http://localhost:5000/api/fertilizer/user-bookings/${encodeURIComponent(user.email)}`)
      ])
      const eqData  = await eqRes.json()
      const frtData = await frtRes.json()
      if (eqData.success)  setVehicleOrders(eqData.data)
      if (frtData.success) setFertilizerOrders(frtData.data)
    } catch (err) {
      console.error('Failed to load orders', err)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [])

  useEffect(() => {
    fetchOrders(true)
    // Auto-refresh every 5 seconds
    const interval = setInterval(() => fetchOrders(false), 5000)
    return () => clearInterval(interval)
  }, [fetchOrders])

  const allOrders = [...vehicleOrders, ...fertilizerOrders]
    .sort((a, b) => new Date(b.date) - new Date(a.date))

  /* ── Spending totals ── */
  const vehicleSpend = vehicleOrders.filter(o => o.status !== 'Cancelled').reduce((s, o) => s + o.amount, 0)
  const fertilizerSpend = fertilizerOrders.filter(o => o.status !== 'Cancelled').reduce((s, o) => s + o.amount, 0)
  const totalSpend = vehicleSpend + fertilizerSpend

  /* ── Order counts ── */
  const vehicleCount = vehicleOrders.length
  const fertilizerCount = fertilizerOrders.length
  const totalCount = vehicleCount + fertilizerCount
  const completedCount = allOrders.filter(o => ['Completed', 'Delivered'].includes(o.status)).length
  const activeCount = allOrders.filter(o => ['Active', 'Processing'].includes(o.status)).length
  const cancelledCount = allOrders.filter(o => o.status === 'Cancelled').length

  /* ── Filtered rows for tabs ── */
  const tabRows = {
    Vehicles: vehicleOrders,
    Fertilizers: fertilizerOrders,
    'All Orders': allOrders,
  }
  const rows = tabRows[activeTab] ?? []

  // ── Not logged in guard ───────────────────────────────────────────────────
  if (!loading && !loggedUser) {
    return (
      <div style={{ background: 'var(--cream)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px' }}>
        <div style={{ textAlign: 'center', background: '#fff', borderRadius: 24, padding: '48px 40px', boxShadow: '0 8px 40px rgba(0,0,0,0.1)', maxWidth: 420 }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>🔒</div>
          <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, color: '#1a4d2e', marginBottom: 10 }}>Please Login</h2>
          <p style={{ color: '#6b7280', marginBottom: 24 }}>You need to be logged in to view your account dashboard.</p>
          <a href="/login" style={{
            display: 'inline-block', padding: '12px 32px',
            background: 'linear-gradient(135deg, #1a4d2e, #2d7a4f)',
            color: '#fff', borderRadius: 50, textDecoration: 'none',
            fontFamily: 'Poppins, sans-serif', fontWeight: 700,
          }}>Go to Login</a>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div style={{ background: 'var(--cream)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 48, marginBottom: 16, animation: 'spin 1s linear infinite', display: 'inline-block' }}>🌾</div>
          <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, color: '#1a4d2e' }}>Loading your dashboard…</p>
        </div>
        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </div>
    )
  }

  return (
    <div className="page-wrapper" style={{ background: 'var(--cream)', minHeight: '100vh', padding: '100px 32px 60px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* ── Page Header ── */}
        <div style={{ marginBottom: 40, display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
          <div style={{
            width: 72, height: 72, borderRadius: '50%',
            background: 'linear-gradient(135deg, #1a4d2e 0%, #4caf78 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 34, boxShadow: '0 8px 24px rgba(26,77,46,0.35)',
            flexShrink: 0,
          }}>👤</div>
          <div style={{ flex: 1 }}>
            <span className="section-tag" style={{ marginBottom: 6 }}>My Account</span>
            <h1 className="section-title" style={{ margin: 0 }}>
              {loggedUser?.name ? `Welcome, ${loggedUser.name}` : 'Account Dashboard'}
            </h1>
            <p style={{ color: 'var(--gray-600)', fontSize: '0.9rem', marginTop: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
              {loggedUser?.email || 'Track your orders, spending, and activity in one place.'}
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 4,
                background: '#d1fae5', color: '#065f46',
                padding: '2px 10px', borderRadius: 50,
                fontSize: '0.72rem', fontWeight: 700, fontFamily: 'Poppins, sans-serif',
              }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: refreshing ? '#f59e0b' : '#10b981', display: 'inline-block' }} />
                {refreshing ? 'Refreshing…' : '● Live'}
              </span>
            </p>
          </div>
          <button
            className="btn-secondary"
            style={{ color: '#ef4444', borderColor: '#ef4444', padding: '10px 24px' }}
            onClick={() => { localStorage.removeItem('user'); window.location.href = '/login' }}
          >
            Logout
          </button>
        </div>


        {/* ════════════════════════════════════════════
            DASHBOARD 1 — SPENDING SUMMARY
        ════════════════════════════════════════════ */}
        <section style={{ marginBottom: 36 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'linear-gradient(135deg, #f59e0b, #f97316)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, boxShadow: '0 4px 12px rgba(245,158,11,0.35)',
            }}>💰</div>
            <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '1.25rem', color: 'var(--green-deep)' }}>
              Total Spending Dashboard
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>

            {/* Total Spend */}
            <SpendCard
              emoji="🏦"
              label="Total Amount Spent"
              value={fmt(totalSpend)}
              gradient="linear-gradient(135deg, #1a4d2e 0%, #2d7a4f 100%)"
              shadow="rgba(26,77,46,0.4)"
              light={false}
            />

            {/* Vehicle Spend */}
            <SpendCard
              emoji="🚜"
              label="Vehicle / Equipment"
              value={fmt(vehicleSpend)}
              gradient="linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)"
              shadow="rgba(29,78,216,0.35)"
              light={false}
              sub={`${vehicleOrders.filter(o => o.status !== 'Cancelled').length} bookings`}
            />

            {/* Fertilizer Spend */}
            <SpendCard
              emoji="🌿"
              label="Fertilizer Purchases"
              value={fmt(fertilizerSpend)}
              gradient="linear-gradient(135deg, #f59e0b 0%, #f97316 100%)"
              shadow="rgba(245,158,11,0.4)"
              light={false}
              sub={`${fertilizerOrders.filter(o => o.status !== 'Cancelled').length} purchases`}
            />

            {/* Avg per order */}
            <SpendCard
              emoji="📊"
              label="Avg. Per Order"
              value={fmt(Math.round(totalSpend / (completedCount || 1)))}
              gradient="linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%)"
              shadow="rgba(124,58,237,0.35)"
              light={false}
              sub="average basket size"
            />
          </div>
        </section>

        {/* ════════════════════════════════════════════
            DASHBOARD 2 — ORDER COUNT SUMMARY
        ════════════════════════════════════════════ */}
        <section style={{ marginBottom: 36 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'linear-gradient(135deg, #2d7a4f, #4caf78)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, boxShadow: '0 4px 12px rgba(45,122,79,0.35)',
            }}>📦</div>
            <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '1.25rem', color: 'var(--green-deep)' }}>
              No. of Orders Dashboard
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16 }}>
            <CountCard emoji="📋" label="Total Orders" count={totalCount} bg="#e8f5ee" color="#1a4d2e" accent="#2d7a4f" />
            <CountCard emoji="🚜" label="Vehicle Bookings" count={vehicleCount} bg="#dbeafe" color="#1e40af" accent="#3b82f6" />
            <CountCard emoji="🌿" label="Fertilizer Orders" count={fertilizerCount} bg="#fef3c7" color="#92400e" accent="#f59e0b" />
            <CountCard emoji="✅" label="Completed" count={completedCount} bg="#d1fae5" color="#065f46" accent="#10b981" />
            <CountCard emoji="⏳" label="Active / Processing" count={activeCount} bg="#e0e7ff" color="#3730a3" accent="#6366f1" />
            <CountCard emoji="❌" label="Cancelled" count={cancelledCount} bg="#fee2e2" color="#991b1b" accent="#ef4444" />
          </div>
        </section>

        {/* ── Tabs ── */}
        <div style={{ background: '#fff', borderRadius: 24, boxShadow: '0 4px 24px rgba(0,0,0,0.07)', overflow: 'hidden' }}>

          {/* Tab Bar */}
          <div style={{
            display: 'flex', borderBottom: '2px solid var(--gray-100)',
            background: 'var(--gray-50)', flexWrap: 'wrap',
          }}>
            {TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '16px 24px',
                  background: 'none', border: 'none', cursor: 'pointer',
                  fontFamily: 'var(--font-head)', fontWeight: 600, fontSize: '0.875rem',
                  color: activeTab === tab ? '#1a4d2e' : '#6b7280',
                  borderBottom: activeTab === tab ? '2px solid #1a4d2e' : '2px solid transparent',
                  marginBottom: -2, transition: 'all 0.2s ease',
                  whiteSpace: 'nowrap',
                }}
              >{tab}</button>
            ))}
          </div>

          {/* Overview Tab */}
          {activeTab === 'Overview' && (
            <div style={{ padding: 32 }}>
              <h3 style={{
                fontFamily: 'var(--font-head)', fontWeight: 700,
                color: 'var(--green-deep)', fontSize: '1rem', marginBottom: 24,
              }}>Recent Activity</h3>
              <OrderTable rows={allOrders.slice(0, 5)} />
            </div>
          )}

          {/* Other Tabs */}
          {activeTab !== 'Overview' && (
            <div style={{ padding: 32 }}>
              <h3 style={{
                fontFamily: 'var(--font-head)', fontWeight: 700,
                color: 'var(--green-deep)', fontSize: '1rem', marginBottom: 24,
              }}>{activeTab}</h3>
              <OrderTable rows={rows} />
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

/* ── Sub-components ── */

function SpendCard({ emoji, label, value, gradient, shadow, sub }) {
  return (
    <div style={{
      background: gradient,
      borderRadius: 20, padding: '28px 24px',
      boxShadow: `0 8px 28px ${shadow}`,
      color: '#fff',
      transition: 'transform 0.25s ease, box-shadow 0.25s ease',
      cursor: 'default',
      animation: 'fadeInUp 0.5s ease forwards',
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)' }}
    >
      <div style={{ fontSize: 32, marginBottom: 12 }}>{emoji}</div>
      <p style={{ fontSize: '0.8rem', fontFamily: 'Inter, sans-serif', opacity: 0.85, marginBottom: 6 }}>{label}</p>
      <p style={{ fontSize: '1.8rem', fontFamily: 'Poppins, sans-serif', fontWeight: 800, lineHeight: 1 }}>{value}</p>
      {sub && <p style={{ fontSize: '0.75rem', opacity: 0.75, marginTop: 8, fontFamily: 'Inter, sans-serif' }}>{sub}</p>}
    </div>
  )
}

function CountCard({ emoji, label, count, bg, color, accent }) {
  return (
    <div style={{
      background: bg, borderRadius: 18, padding: '24px 20px',
      border: `2px solid ${accent}33`,
      transition: 'transform 0.25s ease, box-shadow 0.25s ease',
      cursor: 'default',
      animation: 'fadeInUp 0.5s ease forwards',
      textAlign: 'center',
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 8px 24px ${accent}40` }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
    >
      <div style={{ fontSize: 28, marginBottom: 10 }}>{emoji}</div>
      <p style={{
        fontSize: '2.5rem', fontFamily: 'Poppins, sans-serif', fontWeight: 900,
        color: color, lineHeight: 1, marginBottom: 8,
      }}>{count}</p>
      <p style={{ fontSize: '0.78rem', fontFamily: 'Poppins, sans-serif', fontWeight: 600, color: color, opacity: 0.8 }}>{label}</p>
    </div>
  )
}

function OrderTable({ rows }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f9fafb' }}>
            {['Order ID', 'Item', 'Type', 'Date', 'Amount', 'Status'].map(h => (
              <th key={h} style={{
                padding: '12px 16px', textAlign: 'left',
                fontFamily: 'Poppins, sans-serif', fontWeight: 700,
                fontSize: '0.78rem', color: '#6b7280', letterSpacing: 0.5,
                borderBottom: '2px solid #f3f4f6', whiteSpace: 'nowrap',
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => {
            const ss = statusStyle[r.status] ?? { bg: '#f3f4f6', color: '#374151' }
            return (
              <tr key={r.id}
                style={{
                  borderBottom: '1px solid #f3f4f6',
                  animation: `fadeInUp 0.4s ease ${i * 0.06}s forwards`,
                  opacity: 0,
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#f9fafb'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <td style={{ padding: '14px 16px', fontFamily: 'Poppins, sans-serif', fontWeight: 700, color: '#2d7a4f', fontSize: '0.82rem' }}>{r.id}</td>
                <td style={{ padding: '14px 16px', fontWeight: 600, fontSize: '0.88rem', color: '#1f2937', minWidth: 160 }}>{r.item}</td>
                <td style={{ padding: '14px 16px' }}>
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', gap: 5,
                    background: r.type === 'vehicle' ? '#dbeafe' : '#d1fae5',
                    color: r.type === 'vehicle' ? '#1e40af' : '#065f46',
                    padding: '3px 12px', borderRadius: 50,
                    fontSize: '0.75rem', fontWeight: 700, fontFamily: 'Poppins, sans-serif',
                  }}>
                    {r.type === 'vehicle' ? '🚜' : '🌿'} {r.type === 'vehicle' ? 'Vehicle' : 'Fertilizer'}
                  </span>
                </td>
                <td style={{ padding: '14px 16px', fontSize: '0.85rem', color: '#6b7280' }}>{r.date}</td>
                <td style={{ padding: '14px 16px', fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: '1rem', color: '#1a4d2e' }}>₹{r.amount.toLocaleString('en-IN')}</td>
                <td style={{ padding: '14px 16px' }}>
                  <span style={{
                    background: ss.bg, color: ss.color,
                    padding: '4px 12px', borderRadius: 50,
                    fontSize: '0.75rem', fontWeight: 700, fontFamily: 'Poppins, sans-serif',
                  }}>{r.status}</span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
