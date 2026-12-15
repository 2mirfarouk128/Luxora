const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    reference: { type: String, required: true, unique: true },
    guestName: { type: String, required: [true, 'Guest name is required'], trim: true },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, 'Email is not valid']
    },
    phone: { type: String, required: [true, 'Phone is required'], trim: true },
    hotel: { type: mongoose.Schema.Types.ObjectId, ref: 'Hotel', required: true },
    roomType: { type: String, required: [true, 'Room type is required'] },
    roomName: { type: String, default: '' },
    checkIn: { type: Date, required: [true, 'Check-in date is required'] },
    checkOut: { type: Date, required: [true, 'Check-out date is required'] },
    guests: { type: Number, required: true, min: 1, max: 10 },
    nights: { type: Number, required: true, min: 1 },
    totalPrice: { type: Number, required: true, min: 0 },
    requests: { type: String, default: '' },
    status: { type: String, enum: ['confirmed', 'cancelled'], default: 'confirmed' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
