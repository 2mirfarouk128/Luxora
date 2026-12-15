/* ==========================================================================
   LUXORA — Express server
   Serves the frontend/ folder and the REST API (/api/hotels, /api/bookings).
   ========================================================================== */

const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const { PORT, MONGODB_URI } = require('./config');
const { HOME_CARDS, hotelSearchText, hasAmenity } = require('./data');
const Hotel = require('./models/Hotel');
const Booking = require('./models/Booking');

const app = express();
app.use(express.json());

// ---- CORS (lets the frontend work when opened directly via file:// ----
// ---- or served from another static server, e.g. VS Code Live Server) ----
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// ---- Static frontend ----
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// ---- Helpers ----
const asyncRoute = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

function slugify(name) {
  return String(name)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function defaultRoom(hotel) {
  return {
    id: 'standard',
    name: 'Standard Room',
    price: hotel.pricePerNight,
    capacity: 2,
    size: '35 m²',
    image: hotel.images[0],
    description: 'Comfortable standard room with all essential amenities.'
  };
}

function normalizeRooms(rawRooms, hotel) {
  if (!Array.isArray(rawRooms) || rawRooms.length === 0) return [defaultRoom(hotel)];
  return rawRooms.map((room) => ({
    id: String(room.id || slugify(room.name || 'room')),
    name: String(room.name || 'Room'),
    price: Number(room.price),
    capacity: Number(room.capacity || 2),
    size: String(room.size || '35 m²'),
    image: String(room.image || hotel.images[0]),
    description: String(room.description || '')
  }));
}

// ---- Health ----
app.get('/api/health', asyncRoute(async (req, res) => {
  const state = mongoose.connection.readyState; // 1 = connected
  res.json({ status: state === 1 ? 'ok' : 'degraded', database: state === 1 ? 'connected' : 'disconnected' });
}));

// ---- Hotels ----
app.get('/api/hotels', asyncRoute(async (req, res) => {
  const filter = {};
  let featureMatcher = null;

  if (req.query.category) {
    if (!['Hotel', 'Resort', 'Villa'].includes(req.query.category)) {
      return res.status(400).json({ error: 'Invalid category. Use Hotel, Resort or Villa.' });
    }
    filter.category = req.query.category;
  }

  if (req.query.search) {
    const rx = new RegExp(String(req.query.search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ name: rx }, { location: rx }];
  }

  if (req.query.maxPrice) {
    const max = Number(req.query.maxPrice);
    if (Number.isNaN(max) || max < 0) {
      return res.status(400).json({ error: 'maxPrice must be a non-negative number.' });
    }
    filter.pricePerNight = { $lte: max };
  }

  if (req.query.feature) {
    const key = String(req.query.feature).toLowerCase();
    const card = HOME_CARDS.find((c) => c.key === key);
    if (!card) {
      return res.status(400).json({ error: 'Invalid feature. Use: ' + HOME_CARDS.map((c) => c.key).join(', ') + '.' });
    }
    featureMatcher = card.matches;
  }

  const hotels = (await Hotel.find(filter).sort({ rating: -1, pricePerNight: 1 }))
    .filter((hotel) => !featureMatcher || featureMatcher(hotel));
  res.json({ count: hotels.length, data: hotels });
}));

// ---- Homepage category cards (labels/images = presentation config;
// ---- matching counts and hotel ids = live MongoDB hotel data) ----
app.get('/api/home-cards', asyncRoute(async (req, res) => {
  const hotels = await Hotel.find({});
  const cards = HOME_CARDS.map((card) => {
    const matching = hotels.filter((hotel) => card.matches(hotel));
    return {
      key: card.key,
      title: card.title,
      image: card.image,
      exploreUrl: 'explore.html?feature=' + card.key,
      hotelCount: matching.length,
      hotelIds: matching.map((hotel) => hotel._id)
    };
  });
  res.json({ count: cards.length, data: cards });
}));

app.get('/api/hotels/:id', asyncRoute(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid hotel id format.' });
  }
  const hotel = await Hotel.findById(req.params.id);
  if (!hotel) return res.status(404).json({ error: 'Hotel not found.' });
  res.json({ data: hotel });
}));

app.post('/api/hotels', asyncRoute(async (req, res) => {
  const body = req.body || {};

  if (!body.name || !body.location || !body.description) {
    return res.status(400).json({ error: 'Missing required fields: name, location, description.' });
  }
  if (body.pricePerNight === undefined || Number.isNaN(Number(body.pricePerNight)) || Number(body.pricePerNight) < 1) {
    return res.status(400).json({ error: 'pricePerNight must be a number of at least 1.' });
  }
  if (body.rating === undefined || Number.isNaN(Number(body.rating)) || Number(body.rating) < 0 || Number(body.rating) > 5) {
    return res.status(400).json({ error: 'rating must be a number between 0 and 5.' });
  }
  if (!['Hotel', 'Resort', 'Villa'].includes(body.category)) {
    return res.status(400).json({ error: 'category must be Hotel, Resort or Villa.' });
  }

  const images = Array.isArray(body.images) && body.images.length
    ? body.images.map(String)
    : ['assets/images/hotel-1.jpg'];

  const hotel = new Hotel({
    name: body.name,
    slug: body.slug ? slugify(body.slug) : slugify(body.name),
    location: body.location,
    description: body.description,
    pricePerNight: Number(body.pricePerNight),
    rating: Number(body.rating),
    reviews: Number.isInteger(Number(body.reviews)) && Number(body.reviews) >= 0 ? Number(body.reviews) : 0,
    category: body.category,
    amenities: Array.isArray(body.amenities) ? body.amenities.map(String) : [],
    images,
    rooms: normalizeRooms(body.rooms, { pricePerNight: Number(body.pricePerNight), images })
  });

  await hotel.save();
  res.status(201).json({ message: 'Hotel created.', data: hotel });
}));

app.put('/api/hotels/:id', asyncRoute(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid hotel id format.' });
  }
  const hotel = await Hotel.findById(req.params.id);
  if (!hotel) return res.status(404).json({ error: 'Hotel not found.' });

  const body = req.body || {};
  const allowed = ['name', 'location', 'description', 'pricePerNight', 'rating', 'reviews', 'category', 'amenities'];

  for (const field of allowed) {
    if (body[field] !== undefined) hotel[field] = body[field];
  }
  if (body.images !== undefined) {
    if (!Array.isArray(body.images) || body.images.length === 0) {
      return res.status(400).json({ error: 'images must be a non-empty array of paths.' });
    }
    hotel.images = body.images.map(String);
  }
  if (body.rooms !== undefined) {
    hotel.rooms = normalizeRooms(body.rooms, hotel);
  }
  if (body.slug !== undefined && body.slug) {
    hotel.slug = slugify(body.slug);
  }

  await hotel.save(); // runs schema validation; ValidationError -> 400 handler
  res.json({ message: 'Hotel updated.', data: hotel });
}));

app.delete('/api/hotels/:id', asyncRoute(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid hotel id format.' });
  }
  const hotel = await Hotel.findByIdAndDelete(req.params.id);
  if (!hotel) return res.status(404).json({ error: 'Hotel not found.' });
  res.json({ message: 'Hotel deleted.', data: { _id: hotel._id, name: hotel.name } });
}));

// ---- Bookings ----
app.get('/api/bookings', asyncRoute(async (req, res) => {
  const bookings = await Booking.find()
    .populate('hotel', 'name location slug')
    .sort({ createdAt: -1 });
  res.json({ count: bookings.length, data: bookings });
}));

app.post('/api/bookings', asyncRoute(async (req, res) => {
  const body = req.body || {};
  const { hotelId, roomType, checkIn, checkOut, guestName, email, phone } = body;

  const missing = ['hotelId', 'roomType', 'checkIn', 'checkOut', 'guestName', 'email', 'phone']
    .filter((field) => !body[field]);
  if (missing.length) {
    return res.status(400).json({ error: `Missing required fields: ${missing.join(', ')}.` });
  }
  if (!isValidObjectId(hotelId)) {
    return res.status(400).json({ error: 'Invalid hotel id format.' });
  }

  const guests = Number(body.guests);
  if (!Number.isInteger(guests) || guests < 1 || guests > 10) {
    return res.status(400).json({ error: 'guests must be an integer between 1 and 10.' });
  }

  const hotel = await Hotel.findById(hotelId);
  if (!hotel) return res.status(404).json({ error: 'Hotel not found.' });

  const room = hotel.rooms.find((r) => r.id === roomType);
  if (!room) {
    return res.status(400).json({ error: 'Selected room type does not exist for this hotel.' });
  }
  if (guests > room.capacity) {
    return res.status(400).json({ error: `This room sleeps ${room.capacity} guests — reduce guests or choose a larger room.` });
  }

  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);
  if (Number.isNaN(checkInDate.getTime()) || Number.isNaN(checkOutDate.getTime())) {
    return res.status(400).json({ error: 'checkIn and checkOut must be valid dates (YYYY-MM-DD).' });
  }

  const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const nights = Math.round((startOfDay(checkOutDate) - startOfDay(checkInDate)) / 86400000);
  if (nights < 1) {
    return res.status(400).json({ error: 'Check-out must be at least one night after check-in.' });
  }

  const totalPrice = room.price * nights;

  let reference;
  do {
    reference = 'LX-' + Date.now().toString(36).toUpperCase().slice(-6) + Math.floor(Math.random() * 90 + 10);
  } while (await Booking.exists({ reference }));

  const booking = await Booking.create({
    reference,
    guestName,
    email,
    phone,
    hotel: hotel._id,
    roomType: room.id,
    roomName: room.name,
    checkIn: checkInDate,
    checkOut: checkOutDate,
    guests,
    nights,
    totalPrice,
    requests: String(body.requests || ''),
    status: 'confirmed'
  });

  res.status(201).json({
    message: 'Booking created.',
    data: {
      _id: booking._id,
      reference: booking.reference,
      guestName: booking.guestName,
      email: booking.email,
      hotelName: hotel.name,
      roomName: room.name,
      checkIn: booking.checkIn,
      checkOut: booking.checkOut,
      guests: booking.guests,
      nights: booking.nights,
      totalPrice: booking.totalPrice,
      status: booking.status
    }
  });
}));

// ---- 404 for unknown API routes ----
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'API route not found.' });
});

// ---- Error handler ----
app.use((err, req, res, next) => { // eslint-disable-line no-unused-vars
  if (err.name === 'ValidationError') {
    const details = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: 'Validation failed.', details });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid id format.' });
  }
  if (err.code === 11000) {
    return res.status(400).json({ error: 'A record with this unique value already exists.', details: err.keyValue });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON body.' });
  }
  console.error(err);
  res.status(500).json({ error: 'Internal server error.' });
});

// ---- Start ----
async function start() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB:', mongoose.connection.name);
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    console.error('Start MongoDB locally or set MONGODB_URI in backend/.env (see .env.example), then retry.');
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`LUXORA server running at http://localhost:${PORT}`);
  });
}

start();
