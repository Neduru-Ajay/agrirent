const mongoose = require('mongoose');

const EquipmentBookingSchema = new mongoose.Schema({
  fullName:          { type: String },          // booker's full name
  equipmentName:     { type: String, required: true },
  bookingDate:       { type: String },
  deliveryLocation:  { type: String },           // delivery address
  additionalDetails: { type: String },           // additional notes / message
  phoneNumber:       { type: String, required: true },
  email:             { type: String },           // booker's email
  ownerEmail:        { type: String },           // equipment owner's email
  ownerPhone:        { type: String },           // equipment owner's phone
  category:          { type: String },           // equipment category
  status:            { type: String, default: 'Booked' }, // 'Booked' | 'Cancelled'
}, { timestamps: true, collection: 'equipmentBookings' });

module.exports = mongoose.model('EquipmentBooking', EquipmentBookingSchema);
