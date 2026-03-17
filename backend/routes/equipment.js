const express = require('express');
const router  = express.Router();
const { getAllEquipment, addEquipment, bookEquipment, cancelBooking, confirmCancellation, getUserEquipmentBookings } = require('../controllers/equipmentController');

router.get('/',      getAllEquipment);
router.post('/',     addEquipment);
router.post('/book', bookEquipment);
router.post('/cancel', cancelBooking);
router.get('/confirm-cancel', confirmCancellation);
router.get('/user-bookings/:email', getUserEquipmentBookings);

module.exports = router;
