const express = require('express');
const router  = express.Router();
const { bookFertilizer, getUserFertilizerBookings } = require('../controllers/fertilizerController');

router.post('/book', bookFertilizer);
router.get('/user-bookings/:email', getUserFertilizerBookings);

module.exports = router;
