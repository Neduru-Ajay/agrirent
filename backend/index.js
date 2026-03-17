require('dotenv').config();
const express      = require('express');
const cors         = require('cors');
const connectDB    = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

// ── Route Imports ─────────────────────────────────────────────────────────────
const authRoutes          = require('./routes/auth');
const equipmentRoutes     = require('./routes/equipment');
const fertilizerRoutes    = require('./routes/fertilizer');
const forgotPasswordRoutes = require('./routes/forgotPassword');
const adminRoutes         = require('./routes/admin');


const app  = express();
const PORT = process.env.PORT || 5000;

// ── Connect to MongoDB Atlas ──────────────────────────────────────────────────
connectDB();

// ── Global Middleware ─────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Health Check ──────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ message: 'AGRERENT API is running ✅', timestamp: new Date().toISOString() });
});

// ── API Routes ────────────────────────────────────────────────────────────────
app.use('/api/auth',       authRoutes);
app.use('/api/auth',       forgotPasswordRoutes);
app.use('/api/equipment',  equipmentRoutes);
app.use('/api/fertilizer', fertilizerRoutes);
app.use('/api/admin',      adminRoutes);


// ── 404 Handler ───────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, error: `Route not found: ${req.method} ${req.originalUrl}` });
});

// ── Global Error Handler (must be last) ───────────────────────────────────────
app.use(errorHandler);

// ── Start Server ──────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log('====================================');
  console.log(`🚀 AGRERENT Server running on port ${PORT}`);
  console.log(`   API Base: http://localhost:${PORT}/api`);
  console.log('====================================');
});
