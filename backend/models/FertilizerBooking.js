const mongoose = require('mongoose');

/**
 * FertilizerBooking Model
 * Stores fertilizer orders placed by users.
 */
const FertilizerBookingSchema = new mongoose.Schema(
  {
    fertilizerName: { type: String, required: true, trim: true },
    userName:       { type: String, required: true, trim: true },
    phoneNumber:    { type: String, required: true, trim: true },
    email:          { type: String, required: true, lowercase: true, trim: true },
    quantity:       { type: String, required: true, trim: true },
    deliveryDate:   { type: String, required: true, trim: true },
    address:        { type: String, trim: true },   // optional
  },
  { timestamps: true, collection: 'fertilizerBookings' }
);

module.exports = mongoose.model('FertilizerBooking', FertilizerBookingSchema);
