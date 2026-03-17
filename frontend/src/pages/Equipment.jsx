import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const equipmentData = [
  { id: 1, name: 'Mahindra Arjun Tractor', category: 'Tractor', price: 1200, emoji: '🚜', available: true, rating: 4.8, reviews: 124, owner: 'Ajay', phone: '+91 78425 83701', email: 'ajayneduru321@gmail.com', place: 'Ludhiana, Punjab' },
  { id: 2, name: 'John Deere Harvester', category: 'Harvester', price: 3500, emoji: '🌾', available: true, rating: 4.9, reviews: 87, owner: 'Damodar', phone: '+91 8328195776', email: 'ajayneduru321@gmail.com', place: 'Karnal, Haryana' },
  { id: 3, name: 'Sonalika Rotavator', category: 'Tractor', price: 800, emoji: '⚙️', available: false, rating: 4.5, reviews: 56, owner: 'Vamshi', phone: '+91 81064 55253', email: 'ajayneduru321@gmail.com', place: 'Nashik, Maharashtra' },
  { id: 4, name: 'Power Sprayer Machine', category: 'Sprayer', price: 400, emoji: '💧', available: true, rating: 4.6, reviews: 203, owner: 'Prajwal', phone: '+91 95026 33020', email: 'ajayneduru321@gmail.com.com', place: 'Guntur, Andhra Pradesh' },
  { id: 5, name: 'Mini Rice Transplanter', category: 'Planter', price: 950, emoji: '🌱', available: true, rating: 4.7, reviews: 45, owner: 'Ajay', phone: '+91 78425 12345', email: 'ajayneduru321@gmail.com', place: 'Thanjavur, Tamil Nadu' },
  { id: 6, name: 'Kubota Paddy Thresher', category: 'Harvester', price: 2200, emoji: '🌾', available: true, rating: 4.8, reviews: 72, owner: 'Gurnam Singh', phone: '+91 43210 98765', email: 'ajayneduru321@gmail.com.com', place: 'Patiala, Punjab' },
  { id: 7, name: 'Seed Drill Machine', category: 'Planter', price: 650, emoji: '🔩', available: false, rating: 4.4, reviews: 38, owner: 'Ramesh Chen', phone: '+91 32109 87654', email: 'ajayneduru321@gmail.com', place: 'Bhopal, Madhya Pradesh' },
  { id: 8, name: 'Mini Cultivator', category: 'Tractor', price: 500, emoji: '🚜', available: true, rating: 4.3, reviews: 91, owner: 'Deepak Jha', phone: '+91 21098 76543', email: 'ajayneduru321@gmail.com.com', place: 'Patna, Bihar' },
  { id: 9, name: 'Power Tiller', category: 'Tractor', price: 750, emoji: '🚜', available: true, rating: 4.6, reviews: 68, owner: 'Mohan Lal', phone: '+91 99887 76655', email: 'ajayneduru321@gmail.com', place: 'Nagpur, Maharashtra' },
  { id: 10, name: 'Brush Cutter', category: 'Sprayer', price: 350, emoji: '✂️', available: true, rating: 4.5, reviews: 112, owner: 'Sita Ram', phone: '+91 88776 65544', email: 'ajayneduru321@gmail.com', place: 'Ranchi, Jharkhand' },
  { id: 11, name: 'Combined Harvester', category: 'Harvester', price: 4500, emoji: '🌾', available: true, rating: 4.9, reviews: 42, owner: 'Harpal Singh', phone: '+91 77665 54433', email: 'ajayneduru321@gmail.com', place: 'Amritsar, Punjab' },
  { id: 12, name: 'Disc Plough', category: 'Tractor', price: 450, emoji: '💿', available: true, rating: 4.2, reviews: 29, owner: 'Vijay Pratap', phone: '+91 66554 43322', email: 'ajayneduru321@gmail.com', place: 'Meerut, Uttar Pradesh' },
]

const categories = ['All', 'Tractor', 'Harvester', 'Sprayer', 'Planter']

const categoryColors = {
  Tractor: { bg: '#e8f5ee', text: '#1a4d2e' },
  Harvester: { bg: '#fef3c7', text: '#92400e' },
  Sprayer: { bg: '#e0f2fe', text: '#075985' },
  Planter: { bg: '#fce7f3', text: '#9d174d' },
}

function Stars({ rating }) {
  return (
    <span style={{ color: '#f59e0b', fontSize: '0.85rem' }}>
      {'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}
      <span style={{ color: '#6b7280', marginLeft: 4, fontSize: '0.8rem' }}>{rating}</span>
    </span>
  )
}

export default function Equipment() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [onlyAvail, setOnlyAvail] = useState(false)
  const [booked, setBooked] = useState(null)
  const [viewEquipment, setViewEquipment] = useState(null)
  const [isListening, setIsListening] = useState(false)
  const navigate = useNavigate()

  const handleVoiceSearch = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) {
      alert('Your browser does not support voice search. Try Chrome or Edge.')
      return
    }
    const recognition = new SpeechRecognition()
    recognition.lang = 'en-US'
    recognition.interimResults = false
    recognition.onstart = () => setIsListening(true)
    recognition.onresult = (e) => setSearch(e.results[0][0].transcript)
    recognition.onerror = (e) => console.error('Voice search error:', e)
    recognition.onend = () => setIsListening(false)
    recognition.start()
  }

  const filtered = equipmentData.filter(e => {
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase())
    const matchCat = category === 'All' || e.category === category
    const matchAvail = !onlyAvail || e.available
    return matchSearch && matchCat && matchAvail
  })

  return (
    <div className="page-wrapper" style={{ background: '#fdf8f0', minHeight: '100vh', padding: '100px 32px 60px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <span className="section-tag">Our Fleet</span>
          <h1 className="section-title">Equipment Listing</h1>
          <p className="section-sub">Browse our wide range of modern agricultural equipment available for rent.</p>
        </div>

        {/* Filters */}
        <div style={{
          background: '#fff', borderRadius: 20, padding: '24px 28px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.06)', marginBottom: 36,
          display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center',
        }}>
          {/* Search */}
          <div style={{ position: 'relative', flex: '1 1 240px', minWidth: 200 }}>
            <span style={{
              position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
              fontSize: 18, pointerEvents: 'none',
            }}>🔍</span>
            <input
              id="equipment-search"
              type="text"
              placeholder={isListening ? 'Listening... Speak now!' : 'Search equipment...'}
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                width: '100%', padding: '11px 44px',
                border: isListening ? '2px solid #ef4444' : '2px solid #e5e7eb',
                borderRadius: 12,
                fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', outline: 'none',
                transition: 'border-color 0.25s ease',
              }}
              onFocus={e => { if (!isListening) e.target.style.borderColor = '#2d7a4f' }}
              onBlur={e => { if (!isListening) e.target.style.borderColor = '#e5e7eb' }}
            />
            <button
              onClick={handleVoiceSearch}
              title="Search by Voice"
              style={{
                position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)',
                border: 'none',
                background: isListening ? '#fef2f2' : 'transparent',
                color: isListening ? '#ef4444' : '#6b7280',
                width: 34, height: 34, borderRadius: '50%',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 18, transition: 'all 0.3s ease',
                animation: isListening ? 'pulse 1.5s infinite' : 'none',
              }}
            >🎤</button>
          </div>

          {/* Category Tabs */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {categories.map(c => (
              <button key={c} id={`cat-${c.toLowerCase()}`} onClick={() => setCategory(c)} style={{
                padding: '9px 18px', borderRadius: 50, border: 'none',
                cursor: 'pointer', fontFamily: 'Poppins, sans-serif',
                fontWeight: 600, fontSize: '0.85rem',
                background: category === c ? '#1a4d2e' : '#f3f4f6',
                color: category === c ? '#fff' : '#4b5563',
                transition: 'all 0.25s ease',
                boxShadow: category === c ? '0 4px 12px rgba(26,77,46,0.3)' : 'none',
              }}>{c}</button>
            ))}
          </div>

          {/* Available Toggle */}
          <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', userSelect: 'none' }}>
            <div onClick={() => setOnlyAvail(p => !p)} style={{
              width: 44, height: 24, borderRadius: 12,
              background: onlyAvail ? '#2d7a4f' : '#d1d5db',
              position: 'relative', transition: 'background 0.3s ease', cursor: 'pointer',
            }}>
              <div style={{
                width: 18, height: 18, borderRadius: '50%', background: '#fff',
                position: 'absolute', top: 3,
                left: onlyAvail ? 23 : 3, transition: 'left 0.3s ease',
                boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
              }} />
            </div>
            <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '0.875rem', color: '#374151' }}>
              Available only
            </span>
          </label>
        </div>

        {/* Results count */}
        <p style={{
          fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '0.9rem',
          color: '#6b7280', marginBottom: 20,
        }}>{filtered.length} equipment found</p>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 24,
        }}>
          {filtered.map((eq, i) => {
            const cc = categoryColors[eq.category] || { bg: '#f3f4f6', text: '#374151' }
            return (
              <div key={eq.id} className="card" style={{
                animation: `fadeInUp 0.5s ease ${i * 0.07}s forwards`,
                opacity: 0, overflow: 'visible',
              }}>
                {/* Image area */}
                <div style={{
                  background: `linear-gradient(135deg, ${cc.bg} 0%, #fff 100%)`,
                  height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 72, position: 'relative',
                }}>
                  {eq.emoji}
                  {/* Available badge */}
                  <span style={{
                    position: 'absolute', top: 14, right: 14,
                    background: eq.available ? '#10b981' : '#ef4444',
                    color: '#fff', borderRadius: 50, padding: '3px 10px',
                    fontSize: '0.72rem', fontWeight: 700, fontFamily: 'Poppins, sans-serif',
                  }}>{eq.available ? '✓ Available' : '✗ Booked'}</span>
                </div>

                <div style={{ padding: '20px 24px 24px' }}>
                  {/* Category Tag */}
                  <span style={{
                    background: cc.bg, color: cc.text, fontSize: '0.72rem',
                    fontWeight: 700, padding: '3px 10px', borderRadius: 50,
                    fontFamily: 'Poppins, sans-serif', letterSpacing: 0.5,
                  }}>{eq.category}</span>

                  <h3 style={{
                    fontFamily: 'Poppins, sans-serif', fontWeight: 700,
                    fontSize: '1.05rem', color: '#1a4d2e', margin: '10px 0 6px',
                  }}>{eq.name}</h3>

                  <Stars rating={eq.rating} />
                  <span style={{ color: '#9ca3af', fontSize: '0.8rem', marginLeft: 4 }}>({eq.reviews})</span>

                  <div style={{
                    display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
                    marginTop: 20, gap: 12, flexWrap: 'wrap',
                  }}>
                    <div>
                      <span style={{
                        fontFamily: 'Poppins, sans-serif', fontWeight: 800,
                        fontSize: '1.25rem', color: '#1a4d2e',
                      }}>₹{eq.price.toLocaleString()}</span>
                      <span style={{ color: '#9ca3af', fontSize: '0.8rem' }}>/day</span>
                    </div>

                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      <button
                        id={`book-${eq.id}`}
                        disabled={!eq.available}
                        onClick={() => {
                          setBooked(eq.name)
                          setTimeout(() => navigate('/booking', {
                            state: {
                              equipmentName: eq.name,
                              ownerPhone: eq.phone,
                              ownerEmail: eq.email,
                              category: eq.category,
                            }
                          }), 1500)
                        }}
                        style={{
                          padding: '10px 18px',
                          background: eq.available
                            ? `linear-gradient(135deg, #1a4d2e, #2d7a4f)`
                            : '#e5e7eb',
                          color: eq.available ? '#fff' : '#9ca3af',
                          border: 'none', borderRadius: 50,
                          fontFamily: 'Poppins, sans-serif',
                          fontWeight: 700, fontSize: '0.82rem',
                          cursor: eq.available ? 'pointer' : 'not-allowed',
                          transition: 'all 0.25s ease',
                          boxShadow: eq.available ? '0 4px 12px rgba(26,77,46,0.3)' : 'none',
                          whiteSpace: 'nowrap',
                        }}>
                        {eq.available ? 'Book Now' : 'Unavailable'}
                      </button>
                      <button
                        id={`view-${eq.id}`}
                        onClick={() => setViewEquipment(eq)}
                        style={{
                          padding: '10px 16px',
                          background: 'rgba(26,77,46,0.05)',
                          color: '#1a4d2e',
                          border: '2px solid #1a4d2e',
                          borderRadius: 50,
                          fontFamily: 'Poppins, sans-serif',
                          fontWeight: 700, fontSize: '0.82rem',
                          cursor: 'pointer',
                          transition: 'all 0.25s ease',
                          whiteSpace: 'nowrap',
                        }}
                        onMouseOver={e => { e.currentTarget.style.background = '#1a4d2e'; e.currentTarget.style.color = '#fff' }}
                        onMouseOut={e => { e.currentTarget.style.background = 'rgba(26,77,46,0.05)'; e.currentTarget.style.color = '#1a4d2e' }}
                      >
                        Side View
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '80px 0', color: '#9ca3af' }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>🔍</div>
            <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '1.1rem' }}>No equipment found</p>
            <p style={{ fontSize: '0.9rem', marginTop: 6 }}>Try a different search or filter.</p>
          </div>
        )}
      </div>

      {/* Side View Modal */}
      {viewEquipment && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 2000, animation: 'fadeIn 0.3s ease',
        }} onClick={() => setViewEquipment(null)}>
          <div style={{
            background: '#fff', width: '100%', maxWidth: 500,
            borderRadius: 28, overflow: 'hidden',
            boxShadow: '0 40px 100px rgba(0,0,0,0.4)',
            animation: 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            position: 'relative',
          }} onClick={e => e.stopPropagation()}>
            {/* Modal Header */}
            <div style={{
              background: 'linear-gradient(135deg, #1a4d2e 0%, #2d7a4f 100%)',
              padding: '40px 32px', textAlign: 'center', position: 'relative',
            }}>
              <button
                onClick={() => setViewEquipment(null)}
                style={{
                  position: 'absolute', top: 16, right: 16,
                  background: 'rgba(255,255,255,0.2)', border: 'none',
                  color: '#fff', width: 32, height: 32, borderRadius: '50%',
                  cursor: 'pointer', fontSize: 18, display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                }}
              >✕</button>
              <div style={{ fontSize: 64, marginBottom: 16 }}>{viewEquipment.emoji}</div>
              <h2 style={{
                fontFamily: 'Poppins, sans-serif', fontWeight: 800,
                fontSize: '1.5rem', color: '#fff', margin: 0,
              }}>{viewEquipment.name}</h2>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem', marginTop: 4 }}>
                Equipment Details &amp; Owner Info
              </p>
            </div>

            {/* Modal Content */}
            <div style={{ padding: '32px' }}>
              <div style={{ display: 'grid', gap: 20 }}>
                {[
                  { label: 'Category', value: viewEquipment.category, icon: '🏷️' },
                  { label: 'Owner Name', value: viewEquipment.owner, icon: '👨‍🌾' },
                  { label: 'Phone Number', value: viewEquipment.phone, icon: '📞' },
                  { label: 'Email', value: viewEquipment.email, icon: '📧' },
                  { label: 'Place', value: viewEquipment.place, icon: '📍' },
                  { label: 'Rent Price', value: `₹${viewEquipment.price.toLocaleString()} / day`, icon: '💰' },
                ].map(item => (
                  <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: 10,
                      background: '#f3f4f6', display: 'flex',
                      alignItems: 'center', justifyContent: 'center', fontSize: 20,
                    }}>{item.icon}</div>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: '#6b7280', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>{item.label}</div>
                      <div style={{ fontSize: '1rem', color: '#1a4d2e', fontWeight: 700 }}>{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setViewEquipment(null)}
                style={{
                  width: '100%', padding: '14px', marginTop: 32,
                  background: 'linear-gradient(135deg, #1a4d2e, #2d7a4f)',
                  color: '#fff', border: 'none', borderRadius: 14,
                  fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '1rem',
                  cursor: 'pointer', transition: 'all 0.3s ease',
                  boxShadow: '0 8px 20px rgba(26,77,46,0.3)',
                }}
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast notification */}
      {booked && (
        <div
          onClick={() => setBooked(null)}
          style={{
            position: 'fixed', bottom: 32, right: 32,
            background: 'linear-gradient(135deg, #1a4d2e, #2d7a4f)',
            color: '#fff', padding: '16px 24px', borderRadius: 16,
            boxShadow: '0 8px 32px rgba(26,77,46,0.4)',
            fontFamily: 'Poppins, sans-serif', fontWeight: 600,
            animation: 'fadeInUp 0.4s ease',
            cursor: 'pointer', zIndex: 1000,
          }}>
          ✅ Booking initiated for <strong>{booked}</strong>!<br />
          <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>Go to Booking page to complete.</span>
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%   { box-shadow: 0 0 0 0 rgba(239,68,68,0.5); }
          70%  { box-shadow: 0 0 0 8px rgba(239,68,68,0); }
          100% { box-shadow: 0 0 0 0 rgba(239,68,68,0); }
        }
      `}</style>
    </div>
  )
}
