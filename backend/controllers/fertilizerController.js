const FertilizerBooking = require('../models/FertilizerBooking');
const { sendEmail }     = require('../services/emailService');

const bookFertilizer = async (req, res, next) => {
  try {
    const { fertilizerName, userName, phoneNumber, email, quantity, deliveryDate, address } = req.body;
    if (!fertilizerName || !userName || !phoneNumber || !email || !quantity || !deliveryDate) {
      return res.status(400).json({ success: false, error: 'Required: fertilizerName, userName, phoneNumber, email, quantity, deliveryDate.' });
    }
    const booking = new FertilizerBooking({
      fertilizerName,
      userName,
      phoneNumber,
      email,
      quantity,
      deliveryDate,
      address: address || '',
    });
    await booking.save();

    await sendEmail(
      email,
      'Fertilizer Booking Confirmation – AGRIRENT',
      `you booked ${fertilizerName} successfully , delivered on ${deliveryDate}`
    );

    return res.status(201).json({ success: true, message: 'Fertilizer booked successfully. Confirmation email sent.', data: booking });
  } catch (err) { next(err); }
};

// Fertilizer price map – mirrors Fertilizer.jsx product list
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

const getUserFertilizerBookings = async (req, res, next) => {
  try {
    const { email } = req.params;
    if (!email) return res.status(400).json({ success: false, error: 'Email is required' });

    const bookings = await FertilizerBooking.find({ email: email.toLowerCase() }).sort({ createdAt: -1 });

    const result = bookings.map(b => ({
      id: b._id.toString().substring(0, 8),
      item: b.fertilizerName,
      type: 'fertilizer',
      amount: FERTILIZER_PRICES[b.fertilizerName] || 0,
      date: b.deliveryDate,
      status: 'Processing',
    }));

    return res.status(200).json({ success: true, count: result.length, data: result });
  } catch (err) { next(err); }
};

module.exports = { bookFertilizer, getUserFertilizerBookings };
