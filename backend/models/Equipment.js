const mongoose = require('mongoose');

const EquipmentSchema = new mongoose.Schema(
  {
    equipmentName: { type: String, required: true, trim: true },
    categoryName:  { type: String, required: true, trim: true },
    description:   { type: String, trim: true },
    pricePerDay:   { type: Number, required: true },
    ownerName:     { type: String, required: true, trim: true },
    ownerEmail:    { type: String, required: true, lowercase: true, trim: true },
    ownerPhone:    { type: String, required: true, trim: true },
  },
  { timestamps: true, collection: 'equipment' }
);

module.exports = mongoose.model('Equipment', EquipmentSchema);
