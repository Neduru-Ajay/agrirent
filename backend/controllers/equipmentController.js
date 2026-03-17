const Equipment        = require('../models/Equipment');
const EquipmentBooking = require('../models/EquipmentBooking');
const { sendEmail }    = require('../services/emailService');

const getAllEquipment = async (req, res, next) => {
  try {
    const list = await Equipment.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: list.length, data: list });
  } catch (err) { next(err); }
};

const addEquipment = async (req, res, next) => {
  try {
    const { equipmentName, categoryName, description, pricePerDay, ownerName, ownerEmail, ownerPhone } = req.body;
    if (!equipmentName || !categoryName || !pricePerDay || !ownerName || !ownerEmail || !ownerPhone) {
      return res.status(400).json({ success: false, error: 'Required: equipmentName, categoryName, pricePerDay, ownerName, ownerEmail, ownerPhone.' });
    }
    const eq = new Equipment({ equipmentName, categoryName, description, pricePerDay, ownerName, ownerEmail, ownerPhone });
    await eq.save();
    return res.status(201).json({ success: true, message: 'Equipment listed successfully.', data: eq });
  } catch (err) { next(err); }
};

const bookEquipment = async (req, res, next) => {
  try {
    const {
      userName, phoneNumber, email, bookingDate,
      equipmentName, categoryName, ownerEmail,
      deliveryLocation, additionalDetails
    } = req.body;

    if (!userName || !phoneNumber || !email || !bookingDate || !equipmentName || !categoryName || !ownerEmail) {
      return res.status(400).json({ success: false, error: 'Required: userName, phoneNumber, email, bookingDate, equipmentName, categoryName, ownerEmail.' });
    }

    const booking = new EquipmentBooking({
      fullName: userName,
      equipmentName,
      bookingDate,
      phoneNumber,
      email,
      ownerEmail,
      category: categoryName,
      deliveryLocation: deliveryLocation || '',
      additionalDetails: additionalDetails || '',
      status: 'Booked',
    });
    await booking.save();

    // ── Email to User – booking confirmation ──────────────────────────────────
    await sendEmail(
      email,
      'Equipment Booking Confirmation – AGRIRENT 🚜',
      `Dear ${userName},\n\nYou booked "${equipmentName}" successfully!\n\nBooking Details:\n  Equipment : ${equipmentName}\n  Category  : ${categoryName}\n  Date(s)   : ${bookingDate}\n  Name      : ${userName}\n  Phone     : ${phoneNumber}\n  Email     : ${email}\n\nThank you for choosing AGRIRENT!\n\n– AGRIRENT Team`
    );

    // ── Email to Owner – booking alert ────────────────────────────────────────
    await sendEmail(
      ownerEmail,
      'Equipment Booking Alert – AGRIRENT 🔔',
      `Hello,\n\n"${categoryName}" is booked by:\n\n  Name         : ${userName}\n  Phone Number : ${phoneNumber}\n  Date(s)      : ${bookingDate}\n  Equipment    : ${equipmentName}\n\nPlease prepare the equipment accordingly.\n\n– AGRIRENT Team`
    );

    return res.status(201).json({
      success: true,
      message: 'Equipment booked successfully. Confirmation emails sent.',
      data: booking,
    });
  } catch (err) { next(err); }
};

const confirmCancellation = async (req, res, next) => {
  try {
    const { userEmail, equipmentName } = req.query;
    if (!userEmail || !equipmentName) {
      return res.status(400).send('Invalid confirmation link.');
    }

    // Email to User - cancellation confirmation
    await sendEmail(
      userEmail,
      'Equipment Booking Cancelled – AGRIRENT 🚫',
      `you cancelled the order with name of ${equipmentName} successfully`
    );

    return res.send(`
      <div style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
        <h2 style="color: #10b981;">Cancellation Confirmed ✅</h2>
        <p>The user has been notified of the cancellation for <strong>${equipmentName}</strong>.</p>
      </div>
    `);
  } catch (err) { next(err); }
};

const cancelBooking = async (req, res, next) => {
  try {
    const { email, ownerEmail, equipmentName } = req.body;
    if (!email || !equipmentName || !ownerEmail) {
      return res.status(400).json({ success: false, error: 'Required: email, equipmentName, ownerEmail.' });
    }

    // Update the most recent booking for this user+equipment to 'Cancelled'
    await EquipmentBooking.findOneAndUpdate(
      { email: email.toLowerCase(), equipmentName, status: 'Booked' },
      { status: 'Cancelled' },
      { sort: { createdAt: -1 } }
    );

    const confirmLink = `http://localhost:5000/api/equipment/confirm-cancel?userEmail=${encodeURIComponent(email)}&equipmentName=${encodeURIComponent(equipmentName)}`;

    // Email to Owner - cancellation alert with confirm link
    await sendEmail(
      ownerEmail,
      'Equipment Booking Cancellation Request – AGRIRENT 🚫',
      `A user has requested to cancel their booking for ${equipmentName}. \n\nClick the link below to confirm the cancellation:\n${confirmLink}`
    );

    return res.status(200).json({
      success: true,
      message: 'Cancellation request sent to owner for confirmation.'
    });
  } catch (err) { next(err); }
};

// Equipment price map – mirrors Equipment.jsx (not stored in MongoDB)
const EQUIPMENT_PRICES = {
  'Mahindra Arjun Tractor':       1200,
  'John Deere Harvester':         3500,
  'Sonalika Rotavator':            800,
  'Power Sprayer Machine':         400,
  'Mini Rice Transplanter':        950,
  'Kubota Paddy Thresher':        2200,
  'Seed Drill Machine':            650,
  'Mini Cultivator':               500,
  'Power Tiller':                  750,
  'Brush Cutter':                  350,
  'Combined Harvester':           4500,
  'Disc Plough':                   450,
};

const getUserEquipmentBookings = async (req, res, next) => {
  try {
    const { email } = req.params;
    if (!email) return res.status(400).json({ success: false, error: 'Email is required' });

    const bookings = await EquipmentBooking.find({ email: email.toLowerCase() }).sort({ createdAt: -1 });

    const result = bookings.map(b => ({
      id: b._id.toString().substring(0, 8),
      item: b.equipmentName,
      type: 'vehicle',
      amount: EQUIPMENT_PRICES[b.equipmentName] || 0,
      date: b.bookingDate,
      status: b.status || 'Booked',
    }));

    return res.status(200).json({ success: true, count: result.length, data: result });
  } catch (err) { next(err); }
};

module.exports = { getAllEquipment, addEquipment, bookEquipment, cancelBooking, confirmCancellation, getUserEquipmentBookings };
