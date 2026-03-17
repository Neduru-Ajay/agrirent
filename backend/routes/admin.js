const express  = require('express');
const router   = express.Router();
const EquipmentBooking  = require('../models/EquipmentBooking');
const FertilizerBooking = require('../models/FertilizerBooking');

// ── Equipment price map (matches Equipment.jsx hardcoded data, ₹/day) ─────────
const EQUIPMENT_PRICES = {
  'Mahindra Arjun Tractor':      1200,
  'John Deere Harvester':        3500,
  'Sonalika Rotavator':           800,
  'Power Sprayer Machine':        400,
  'Mini Rice Transplanter':       950,
  'Kubota Paddy Thresher':       2200,
  'Seed Drill Machine':           650,
  'Mini Cultivator':              500,
  'Power Tiller':                 750,
  'Brush Cutter':                 350,
  'Combined Harvester':          4500,
  'Disc Plough':                  450,
};

// ── Fertilizer price map (matches Fertilizer.jsx data, ₹/pack) ───────────────
const FERTILIZER_PRICES = {
  'Urea (46% N)':                280,
  'DAP (Di-Ammonium Phosphate)': 1350,
  'Potash (MOP)':                900,
  'NPK 19:19:19':               1600,
  'Vermicompost':                350,
  'Sulphur (Wettable)':          480,
  'Zinc Sulphate (ZnSO4)':       520,
  'Neem Cake':                   200,
};

// GET /api/admin/equipment-bookings  –  all equipment bookings with amount
router.get('/equipment-bookings', async (req, res) => {
  try {
    const bookings = await EquipmentBooking.find().sort({ createdAt: -1 });

    const enriched = bookings.map((b) => {
      const obj = b.toObject();
      // Look up price from the frontend price map; default 0 if unknown
      obj.amount = EQUIPMENT_PRICES[b.equipmentName] || 0;
      return obj;
    });

    return res.status(200).json({ success: true, count: enriched.length, data: enriched });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/admin/fertilizer-bookings  –  all fertilizer bookings with amount
router.get('/fertilizer-bookings', async (req, res) => {
  try {
    const bookings = await FertilizerBooking.find().sort({ createdAt: -1 });

    const enriched = bookings.map((b) => {
      const obj = b.toObject();
      obj.amount = FERTILIZER_PRICES[b.fertilizerName] || 0;
      return obj;
    });

    return res.status(200).json({ success: true, count: enriched.length, data: enriched });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
