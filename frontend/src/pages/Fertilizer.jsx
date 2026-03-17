import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const fertilizers = [
  { id: 1, name: 'Urea (46% N)',            category: 'Nitrogen',     emoji: '🌿', price: '₹280/50kg',  color: '#e8f5ee', badge: '#1a4d2e', desc: 'High-nitrogen fertilizer ideal for leafy growth. Boosts vegetative development in paddy, wheat, and sugarcane.', usage: 'Apply 50–60 kg/acre before sowing or as top dressing.', available: true },
  { id: 2, name: 'DAP (Di-Ammonium Phosphate)', category: 'Phosphate', emoji: '🌾', price: '₹1,350/50kg', color: '#fef3c7', badge: '#92400e', desc: 'Rich in phosphorus and nitrogen. Supports root development and flowering in all crops.', usage: 'Apply 25–30 kg/acre as basal dose before sowing.', available: true },
  { id: 3, name: 'Potash (MOP)',             category: 'Potassium',   emoji: '🍅', price: '₹900/50kg',  color: '#fce7f3', badge: '#9d174d', desc: 'Muriate of Potash improves fruit quality, disease resistance, and water regulation in crops.', usage: 'Broadcast 20–25 kg/acre and incorporate into soil.', available: true },
  { id: 4, name: 'NPK 19:19:19',            category: 'NPK Complex',  emoji: '⚗️', price: '₹1,600/50kg', color: '#e0f2fe', badge: '#075985', desc: 'Balanced complex fertilizer for all-round nutrition during vegetative and reproductive stages.', usage: 'Apply via fertigation or soil application at 25 kg/acre.', available: true },
  { id: 5, name: 'Vermicompost',            category: 'Organic',      emoji: '🪱', price: '₹350/30kg',  color: '#f5f3ff', badge: '#5b21b6', desc: 'Rich organic fertilizer from earthworm castings. Improves soil texture, microbial life, and crop health.', usage: 'Mix 2–3 tons/acre into the topsoil before planting.', available: false },
  { id: 6, name: 'Sulphur (Wettable)',      category: 'Micronutrient', emoji: '💛', price: '₹480/25kg',  color: '#fffbeb', badge: '#b45309', desc: 'Controls fungal diseases and provides sulphur nutrition to oilseed and pulse crops.', usage: 'Spray 2–3 g/litre of water on foliage or mix with soil.', available: true },
  { id: 7, name: 'Zinc Sulphate (ZnSO4)',   category: 'Micronutrient', emoji: '🔵', price: '₹520/25kg',  color: '#dbeafe', badge: '#1d4ed8', desc: 'Corrects zinc deficiency in paddy and maize. Enhances enzyme activity and chlorophyll formation.', usage: 'Soil application: 25 kg/acre or foliar spray 0.5%.', available: true },
  { id: 8, name: 'Neem Cake',              category: 'Organic',      emoji: '🌳', price: '₹200/25kg',  color: '#dcfce7', badge: '#166534', desc: 'Natural pest repellent and soil enricher extracted from neem seeds. Safe for all crops.', usage: 'Incorporate 100–150 kg/acre in soil before sowing.', available: true },
]

const categories = ['All','Nitrogen','Phosphate','Potassium','NPK Complex','Organic','Micronutrient']

export default function Fertilizer() {
  const [category, setCategory] = useState('All')
  const [search,   setSearch]   = useState('')
  const [expanded, setExpanded] = useState(null)
  const navigate = useNavigate()

  const filtered = fertilizers.filter(f => {
    const matchCat    = category === 'All' || f.category === category
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase()) || f.category.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  const addToCart = (name) => {
    navigate('/fertilizer-booking', { state: { fertilizerName: name } })
  }

  return (
    <div className="page-wrapper" style={{ background: '#fdf8f0', minHeight: '100vh', padding: '100px 32px 60px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <span className="section-tag">Agri Inputs</span>
          <h1 className="section-title">Fertilizer Store</h1>
          <p className="section-sub">Premium quality fertilizers for every crop need — organic and chemical, sourced from trusted suppliers.</p>
        </div>

        {/* Filters */}
        <div style={{ background: '#fff', borderRadius: 20, padding: '20px 28px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', marginBottom: 36, display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: '1 1 220px' }}>
            <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 16 }}>🔍</span>
            <input
              id="fert-search" type="text" placeholder="Search fertilizers..."
              value={search} onChange={e => setSearch(e.target.value)}
              style={{ width: '100%', padding: '10px 16px 10px 42px', border: '2px solid #e5e7eb', borderRadius: 12, fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', outline: 'none', transition: 'border-color 0.25s ease' }}
              onFocus={e => e.target.style.borderColor = '#2d7a4f'}
              onBlur={e => e.target.style.borderColor = '#e5e7eb'}
            />
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {categories.map(c => (
              <button key={c} id={`fcat-${c}`} onClick={() => setCategory(c)} style={{
                padding: '8px 16px', borderRadius: 50, border: 'none', cursor: 'pointer',
                fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '0.8rem',
                background: category === c ? '#1a4d2e' : '#f3f4f6',
                color: category === c ? '#fff' : '#4b5563',
                transition: 'all 0.25s ease',
                boxShadow: category === c ? '0 4px 12px rgba(26,77,46,0.3)' : 'none',
              }}>{c}</button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: 24 }}>
          {filtered.map((f, i) => (
            <div key={f.id} className="card" style={{ animation: `fadeInUp 0.5s ease ${i * 0.07}s forwards`, opacity: 0 }}>
              <div style={{ background: `linear-gradient(145deg, ${f.color} 0%, #fff 100%)`, height: 170, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                <div style={{ fontSize: 64 }}>{f.emoji}</div>
                {!f.available && (
                  <span style={{ position: 'absolute', top: 14, right: 14, background: '#ef4444', color: '#fff', fontSize: '0.72rem', fontWeight: 700, padding: '3px 10px', borderRadius: 50, fontFamily: 'Poppins, sans-serif' }}>Out of Stock</span>
                )}
              </div>
              <div style={{ padding: '20px 24px 24px' }}>
                <span style={{ display: 'inline-block', background: f.color, color: f.badge, fontSize: '0.72rem', fontWeight: 700, fontFamily: 'Poppins, sans-serif', padding: '3px 10px', borderRadius: 50, marginBottom: 10 }}>{f.category}</span>
                <h3 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '1rem', color: '#1a4d2e', marginBottom: 8 }}>{f.name}</h3>
                <p style={{ color: '#6b7280', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: 12 }}>{f.desc}</p>

                <button onClick={() => setExpanded(expanded === f.id ? null : f.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#2d7a4f', fontWeight: 600, fontSize: '0.82rem', padding: 0, fontFamily: 'Poppins, sans-serif', display: 'flex', alignItems: 'center', gap: 4 }}>
                  {expanded === f.id ? '▼' : '▶'} How to Use
                </button>
                {expanded === f.id && (
                  <div style={{ background: '#e8f5ee', borderRadius: 10, padding: '10px 14px', marginTop: 10, fontSize: '0.82rem', color: '#1a4d2e', fontStyle: 'italic', lineHeight: 1.6, animation: 'fadeInUp 0.3s ease' }}>
                    📋 {f.usage}
                  </div>
                )}

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 18 }}>
                  <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: '1.1rem', color: '#1a4d2e' }}>{f.price}</span>
                  <button id={`fert-buy-${f.id}`} disabled={!f.available} onClick={() => addToCart(f.name)} style={{
                    padding: '8px 18px',
                    background: f.available ? 'linear-gradient(135deg, #f59e0b, #f97316)' : '#e5e7eb',
                    color: f.available ? '#fff' : '#9ca3af',
                    border: 'none', borderRadius: 50,
                    fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '0.82rem',
                    cursor: f.available ? 'pointer' : 'not-allowed',
                    transition: 'all 0.25s ease',
                    boxShadow: f.available ? '0 4px 12px rgba(245,158,11,0.35)' : 'none',
                  }}>{f.available ? '🛒 Add to Cart' : 'Out of Stock'}</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '80px 0', color: '#9ca3af' }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>🔍</div>
            <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '1.1rem' }}>No fertilizers found</p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
