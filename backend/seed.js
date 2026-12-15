/* ==========================================================================
   LUXORA — Database seed script (repeatable, idempotent)
   - Upserts the ten demo hotels by slug; existing documents are never
     overwritten, so Manage-page edits and user-created hotels survive.
   - Bookings are never deleted.
   ========================================================================== */

const mongoose = require('mongoose');
const { MONGODB_URI } = require('./config');
const Hotel = require('./models/Hotel');
const Booking = require('./models/Booking');
const { HOTELS } = require('./data');

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB.');

  let inserted = 0;
  let existing = 0;

  for (const hotelData of HOTELS) {
    const result = await Hotel.updateOne(
      { slug: hotelData.slug },
      { $setOnInsert: hotelData },
      { upsert: true }
    );
    if (result.upsertedCount) inserted++;
    else existing++;
  }

  const totalHotels = await Hotel.countDocuments();
  const totalBookings = await Booking.countDocuments();

  console.log(`Seed complete: ${inserted} hotel(s) inserted, ${existing} already existed.`);
  console.log(`Hotels in database: ${totalHotels}`);
  console.log(`Bookings in database: ${totalBookings} (untouched by seed)`);

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err.message);
  console.error('Check that MongoDB is running and MONGODB_URI in backend/.env is correct.');
  process.exitCode = 1;
});
