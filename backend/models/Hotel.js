const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: [1, 'Room price must be positive'] },
    capacity: { type: Number, required: true, min: 1, max: 10 },
    size: { type: String, required: true },
    image: { type: String, required: true },
    description: { type: String, default: '' }
  },
  { _id: false }
);

const hotelSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Hotel name is required'], trim: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    location: { type: String, required: [true, 'Location is required'], trim: true },
    description: { type: String, required: [true, 'Description is required'], trim: true },
    pricePerNight: {
      type: Number,
      required: [true, 'Price per night is required'],
      min: [1, 'Price per night must be a positive number']
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: [0, 'Rating must be between 0 and 5'],
      max: [5, 'Rating must be between 0 and 5']
    },
    reviews: { type: Number, required: true, min: 0, default: 0 },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: { values: ['Hotel', 'Resort', 'Villa'], message: 'Category must be Hotel, Resort or Villa' }
    },
    amenities: { type: [String], default: [] },
    images: {
      type: [String],
      required: [true, 'At least one image is required'],
      validate: {
        validator: (v) => Array.isArray(v) && v.length > 0,
        message: 'At least one image is required'
      }
    },
    rooms: { type: [roomSchema], default: [] }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Hotel', hotelSchema);
