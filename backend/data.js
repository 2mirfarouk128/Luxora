/* ==========================================================================
   LUXORA — Seed data (fictional demo hotels, sample prices only)
   The first seven hotels come from the Phase 1 frontend (js/hotels-data.js);
   three additional fictional hotels bring the total to ten.
   All image paths are relative to the frontend/ folder and must exist there.
   ========================================================================== */

const HOTELS = [
  {
    name: 'Azure Bay Resort',
    slug: 'azure-bay-resort',
    location: 'Sharm El Sheikh, Egypt',
    category: 'Resort',
    rating: 4.9,
    reviews: 412,
    pricePerNight: 240,
    images: ['assets/images/hotel-1.jpg', 'assets/images/cat-pool.jpg', 'assets/images/island-resort.jpg'],
    description: 'A serene Red Sea escape where turquoise water meets golden sand. Azure Bay pairs spacious sea-view suites with quiet pools, palm gardens, and a private beach promenade made for slow, sunlit days.',
    amenities: ['Wi-Fi', 'Pool', 'Spa', 'Breakfast', 'Gym', 'Shuttle', 'Concierge', 'Dining'],
    rooms: [
      { id: 'deluxe', name: 'Deluxe Sea View Room', price: 240, capacity: 2, size: '42 m²', image: 'assets/images/room-1.jpg', description: 'King bed, private balcony over the bay, rainfall shower.' },
      { id: 'family', name: 'Family Garden Suite', price: 320, capacity: 4, size: '68 m²', image: 'assets/images/room-4.jpg', description: 'Two bedrooms opening onto the palm garden terrace.' },
      { id: 'villa', name: 'Beachfront Pool Villa', price: 480, capacity: 4, size: '95 m²', image: 'assets/images/villa-pool.jpg', description: 'Private plunge pool, outdoor lounge, and butler service.' }
    ]
  },
  {
    name: 'The Meridian Grand',
    slug: 'the-meridian-grand',
    location: 'Alexandria, Egypt',
    category: 'Hotel',
    rating: 4.7,
    reviews: 356,
    pricePerNight: 180,
    images: ['assets/images/hotel-2.jpg', 'assets/images/cat-lounge.jpg', 'assets/images/room-2.jpg'],
    description: 'A landmark of understated elegance overlooking the Mediterranean. The Meridian Grand blends classic architecture with modern comfort, from its marble lobby lounge to its celebrated rooftop dining terrace.',
    amenities: ['Wi-Fi', 'Dining', 'Lounge', 'Housekeeping', 'Breakfast', 'Security', 'Concierge', 'Parking'],
    rooms: [
      { id: 'classic', name: 'Classic King Room', price: 180, capacity: 2, size: '36 m²', image: 'assets/images/room-2.jpg', description: 'Warm woods, a reading nook, and sea-facing windows.' },
      { id: 'executive', name: 'Executive Suite', price: 265, capacity: 3, size: '58 m²', image: 'assets/images/room-5.jpg', description: 'Separate living room with lounge access and late checkout.' }
    ]
  },
  {
    name: 'Palmera Garden Villas',
    slug: 'palmera-garden-villas',
    location: 'Marrakech, Morocco',
    category: 'Villa',
    rating: 4.6,
    reviews: 198,
    pricePerNight: 205,
    images: ['assets/images/hotel-4.jpg', 'assets/images/cat-garden.jpg', 'assets/images/villa-night.jpg'],
    description: "Hidden inside a walled palm grove, Palmera's riad-style villas gather around scented courtyards and a mirror-still pool — a private world minutes from the medina.",
    amenities: ['Pool', 'Breakfast', 'Wi-Fi', 'Shuttle', 'Dining', 'Housekeeping', 'Concierge', 'Laundry'],
    rooms: [
      { id: 'riad', name: 'Garden Riad Room', price: 205, capacity: 2, size: '40 m²', image: 'assets/images/room-8.jpg', description: 'Handcrafted tiles, courtyard windows, and a shaded patio.' },
      { id: 'pool-villa', name: 'Private Pool Villa', price: 350, capacity: 4, size: '88 m²', image: 'assets/images/villa-night.jpg', description: 'Your own pool, daybed terrace, and rooftop for sunset.' }
    ]
  },
  {
    name: 'Skyline Panorama Hotel',
    slug: 'skyline-panorama-hotel',
    location: 'Dubai, UAE',
    category: 'Hotel',
    rating: 4.8,
    reviews: 517,
    pricePerNight: 290,
    images: ['assets/images/hotel-5.jpg', 'assets/images/hotel-2.jpg', 'assets/images/room-6.jpg'],
    description: 'Forty floors above the city, Skyline Panorama trades walls for glass. Watch the skyline drift by from your bath, your bed, or the horizon-edge rooftop pool.',
    amenities: ['Wi-Fi', 'Pool', 'Gym', 'Dining', 'Parking', 'Security', 'Spa', 'Shuttle'],
    rooms: [
      { id: 'skyline', name: 'Skyline King Room', price: 290, capacity: 2, size: '45 m²', image: 'assets/images/room-6.jpg', description: 'Floor-to-ceiling glass with a dedicated skyline corner.' },
      { id: 'panorama', name: 'Panorama Corner Suite', price: 410, capacity: 3, size: '72 m²', image: 'assets/images/room-1.jpg', description: 'Wraparound views, dining area, and lounge privileges.' }
    ]
  },
  {
    name: 'Coral Cove Retreat',
    slug: 'coral-cove-retreat',
    location: 'Male, Maldives',
    category: 'Resort',
    rating: 5.0,
    reviews: 233,
    pricePerNight: 560,
    images: ['assets/images/hotel-6.jpg', 'assets/images/island-resort.jpg', 'assets/images/room-1.jpg'],
    description: "Overwater villas on a private lagoon, where the house reef begins at your ladder and the day's biggest decision is snorkel or hammock. Barefoot luxury, refined nightly.",
    amenities: ['Pool', 'Spa', 'Dining', 'Wi-Fi', 'Shuttle', 'Breakfast', 'Concierge', 'Housekeeping'],
    rooms: [
      { id: 'lagoon', name: 'Lagoon Water Villa', price: 560, capacity: 2, size: '70 m²', image: 'assets/images/room-1.jpg', description: 'Glass floor panel, private deck, and lagoon ladder.' },
      { id: 'reef', name: 'Reef Residence', price: 780, capacity: 4, size: '120 m²', image: 'assets/images/villa-pool.jpg', description: 'Two bedrooms, infinity pool, and personal host.' }
    ]
  },
  {
    name: 'Amber Dunes Camp',
    slug: 'amber-dunes-camp',
    location: 'Giza, Egypt',
    category: 'Resort',
    rating: 4.5,
    reviews: 164,
    pricePerNight: 150,
    images: ['assets/images/hotel-7.jpg', 'assets/images/villa-night.jpg', 'assets/images/room-3.jpg'],
    description: 'Canvas suites on the desert edge, where evenings bring fire dinners, acoustic music, and a sky dense with stars — and mornings begin with views toward the plateau.',
    amenities: ['Breakfast', 'Shuttle', 'Dining', 'Security', 'Wi-Fi', 'Housekeeping', 'Parking', 'Laundry'],
    rooms: [
      { id: 'tent', name: 'Desert Star Tent', price: 150, capacity: 2, size: '38 m²', image: 'assets/images/room-3.jpg', description: 'King bed beneath a clear roof panel for stargazing.' },
      { id: 'suite-tent', name: 'Horizon Suite Tent', price: 230, capacity: 3, size: '56 m²', image: 'assets/images/room-7.jpg', description: 'Private firepit deck and panoramic desert terrace.' }
    ]
  },
  {
    name: 'The Botanist House',
    slug: 'the-botanist-house',
    location: 'Cape Town, South Africa',
    category: 'Villa',
    rating: 4.7,
    reviews: 271,
    pricePerNight: 265,
    images: ['assets/images/hotel-8.jpg', 'assets/images/cat-balcony.jpg', 'assets/images/room-5.jpg'],
    description: 'A glass-and-stone house tucked into indigenous fynbos gardens, with horizon pools that spill toward the mountain and breakfasts picked steps from your table.',
    amenities: ['Pool', 'Breakfast', 'Wi-Fi', 'Concierge', 'Housekeeping', 'Security', 'Parking', 'Gym'],
    rooms: [
      { id: 'fynbos', name: 'Fynbos View Room', price: 265, capacity: 2, size: '42 m²', image: 'assets/images/room-5.jpg', description: 'Garden-level suite opening onto the walking paths.' },
      { id: 'mountain', name: 'Mountain Loft Suite', price: 340, capacity: 2, size: '64 m²', image: 'assets/images/room-8.jpg', description: 'Top-floor suite with a private balcony facing the peaks.' }
    ]
  },
  {
    name: 'Nile Serenity Palace',
    slug: 'nile-serenity-palace',
    location: 'Luxor, Egypt',
    category: 'Hotel',
    rating: 4.6,
    reviews: 148,
    pricePerNight: 175,
    images: ['assets/images/hotel-2.jpg', 'assets/images/why-us-room.jpg', 'assets/images/room-5.jpg'],
    description: 'A riverside palace on the east bank of the Nile, where feluccas drift past your balcony at sunset and the temple avenues of ancient Thebes are minutes away.',
    amenities: ['Wi-Fi', 'Dining', 'Pool', 'Breakfast', 'Concierge', 'Housekeeping', 'Security', 'Shuttle'],
    rooms: [
      { id: 'nile-view', name: 'Nile View Room', price: 175, capacity: 2, size: '40 m²', image: 'assets/images/room-5.jpg', description: 'Juliet balcony over the river, warm brass accents.' },
      { id: 'royal-suite', name: 'Royal Palace Suite', price: 260, capacity: 3, size: '62 m²', image: 'assets/images/why-us-room.jpg', description: 'Sitting room, deep soaking tub, and temple-view terrace.' }
    ]
  },
  {
    name: 'Siwa Oasis Lodge',
    slug: 'siwa-oasis-lodge',
    location: 'Siwa, Egypt',
    category: 'Villa',
    rating: 4.4,
    reviews: 96,
    pricePerNight: 120,
    images: ['assets/images/cat-garden.jpg', 'assets/images/villa-pool.jpg', 'assets/images/room-3.jpg'],
    description: 'Salt-stone eco-lodges ringed by olive groves and natural springs, where days end in spring-fed pools beneath a sky entirely full of stars.',
    amenities: ['Breakfast', 'Pool', 'Wi-Fi', 'Housekeeping', 'Dining', 'Parking', 'Shuttle', 'Laundry'],
    rooms: [
      { id: 'palm-room', name: 'Palm Grove Room', price: 120, capacity: 2, size: '35 m²', image: 'assets/images/room-3.jpg', description: 'Kershef walls, cotton linens, and a private grove patio.' },
      { id: 'garden-suite', name: 'Garden Pool Suite', price: 190, capacity: 4, size: '70 m²', image: 'assets/images/villa-pool.jpg', description: 'Two rooms around a shaded courtyard plunge pool.' }
    ]
  },
  {
    name: 'Petaloudes Bay Suites',
    slug: 'petaloudes-bay-suites',
    location: 'Rhodes, Greece',
    category: 'Resort',
    rating: 4.8,
    reviews: 205,
    pricePerNight: 310,
    images: ['assets/images/island-resort.jpg', 'assets/images/cat-pool.jpg', 'assets/images/room-6.jpg'],
    description: 'Whitewashed suites terraced above a quiet Aegean bay, where butterflies drift through the pine valley and every evening ends with dinner over the water.',
    amenities: ['Pool', 'Spa', 'Breakfast', 'Wi-Fi', 'Gym', 'Dining', 'Concierge', 'Shuttle'],
    rooms: [
      { id: 'bay-suite', name: 'Bay View Suite', price: 310, capacity: 2, size: '48 m²', image: 'assets/images/room-6.jpg', description: 'Sea-facing veranda, king bed, and marble rain shower.' },
      { id: 'sea-villa', name: 'Aegean Sea Villa', price: 450, capacity: 4, size: '90 m²', image: 'assets/images/island-resort.jpg', description: 'Private infinity terrace and direct path to the bay.' }
    ]
  }
];

/* ==========================================================================
   Homepage category cards — backend presentation configuration.
   Labels/images/explore routes are presentation metadata; the matching
   results are computed at request time from the MongoDB Hotels collection
   (amenities, descriptions and embedded room data — nothing invented).
   ========================================================================== */

function hotelSearchText(hotel) {
  return [
    hotel.description || '',
    ...(hotel.rooms || []).map((room) => (room.name || '') + ' ' + (room.description || ''))
  ].join(' ');
}

function hasAmenity(hotel, rx) {
  return (hotel.amenities || []).some((a) => rx.test(String(a)));
}

const HOME_CARDS = [
  {
    key: 'balcony',
    title: 'Balcony',
    image: 'assets/images/cat-balcony-figma.jpg',
    matches: (hotel) => /\bbalcony\b/i.test(hotelSearchText(hotel))
  },
  {
    key: 'pool',
    title: 'Pool',
    image: 'assets/images/cat-pool-figma.jpg',
    matches: (hotel) => hasAmenity(hotel, /pool/i) || /\bpool\b/i.test(hotelSearchText(hotel))
  },
  {
    key: 'garden',
    title: 'Garden',
    image: 'assets/images/cat-garden-figma.jpg',
    matches: (hotel) => /\bgarden\b|\bgrove\b|\bcourtyard\b|\bpatio\b/i.test(hotelSearchText(hotel))
  },
  {
    key: 'lounge',
    title: 'Lounge',
    image: 'assets/images/cat-lounge-figma.jpg',
    matches: (hotel) => hasAmenity(hotel, /lounge/i) || /\blounge\b/i.test(hotelSearchText(hotel))
  }
];

module.exports = { HOTELS, HOME_CARDS, hotelSearchText, hasAmenity };
