const router = require('express').Router();
const EquipmentBooking = require('../models/EquipmentBooking');
const FertilizerBooking = require('../models/FertilizerBooking');

// Create Equipment Booking
router.post('/equipment', async (req, res) => {
  try {
    const newBooking = new EquipmentBooking(req.body);
    const savedBooking = await newBooking.save();
    res.status(201).json({ message: 'Equipment booked successfully', booking: savedBooking });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all Equipment Bookings
router.get('/equipment', async (req, res) => {
  try {
    const bookings = await EquipmentBooking.find();
    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create Fertilizer Booking
router.post('/fertilizer', async (req, res) => {
  try {
    const newBooking = new FertilizerBooking(req.body);
    const savedBooking = await newBooking.save();
    res.status(201).json({ message: 'Fertilizer booked successfully', booking: savedBooking });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all Fertilizer Bookings
router.get('/fertilizer', async (req, res) => {
  try {
    const bookings = await FertilizerBooking.find();
    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
