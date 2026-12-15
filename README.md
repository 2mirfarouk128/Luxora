# LUXORA — Luxury Hotel & Resort Booking Platform (Full-Stack)

A full-stack hotel booking web application built as an academic Web Programming
project for the Faculty of Computers and Data Science, Alexandria University.

Phase 1 built the front-end: the homepage faithfully recreates the supplied
**Premium Stays** Figma design (dark & light themes), with all content adapted
to the LUXORA brand; all other pages (Explore, Hotel Details, Booking) are
original designs by the team.

Phase 2 adds the back-end: **Node.js + Express + MongoDB (Mongoose)**. All hotel
data is now stored in MongoDB and served through a REST API — the homepage
category cards (Balcony, Pool, Garden, Lounge) load from `GET /api/home-cards`,
while the explore listing, hotel details and booking flow all load their data
with `fetch()`, and bookings are persisted permanently in the database. A
`manage.html` admin page (not linked in the public navigation) provides full
CRUD for hotels and lists all submitted bookings.

## Team Members

| # | Full Name | Student ID | Main Contribution |
|---|-----------|------------|-------------------|
| 1 | Amir Abdelhamed Farouk | 2403249468 | Team lead, backend architecture (Express API, Mongoose models, MongoDB Atlas) |
| 2 | Gasser Yousry Fawzy | 2403241815 | UI/UX & Figma recreation (homepage) |
| 3 | Ahmed Mohammed Elsayed | 2403241058 | Front-end developer (Explore page) |
| 4 | Omar Alaa Abdallah | 2403241066 | Front-end developer (Property & Booking pages) |
| 5 | Baher Mohammed Ateia | 2403247673 | JavaScript & interactivity (filters, slider, accordion) |
| 6 | Diaa Said Elsayed | 2403249362 | Internationalization & theming (Arabic/RTL, dark/light) |
| 7 | Atef Mohammed Atef | 2403249107 | Backend testing, Manage page, documentation |

## Tech Stack

**Front-end:** HTML5, CSS3 (custom properties — no frameworks), vanilla JavaScript
(ES6, no libraries), Google Fonts (Playfair Display, Jost, Cairo).

**Back-end:** Node.js, Express.js, MongoDB with Mongoose ODM, dotenv.

## Project Structure

```
Luxora/
├── backend/
│   ├── server.js          # Express server: static frontend + REST API
│   ├── package.json
│   ├── config.js          # Reads PORT and MONGODB_URI from .env
│   ├── data.js            # Ten fictional demo hotels (seed dataset)
│   ├── seed.js            # Repeatable, idempotent seed script
│   ├── .env.example       # Environment variable template
│   └── models/
│       ├── Hotel.js       # Hotel model (rooms as embedded subdocuments)
│       └── Booking.js     # Booking model (references Hotel)
├── frontend/
│   ├── index.html         # Homepage (Figma recreation; cards load from the API)
│   ├── explore.html       # Explore stays (search/filter/sort, API data)
│   ├── property.html      # Hotel details (?id=<MongoDB id>)
│   ├── booking.html       # Booking form → POST /api/bookings
│   ├── manage.html        # Admin CRUD page (direct access only)
│   ├── css/               # style, pages, responsive, manage
│   ├── js/                # main, theme, language, explore, property, booking, manage
│   └── assets/            # Local photography
├── docs/
│   ├── figma-reference/   # Preserved original design references
│   └── screenshots/       # Full-page screenshots of the current version
├── audit/                 # Phase 1 evidence screenshots
├── README.md
└── TEAM_CONTRIBUTIONS.md
```

## Installation & Running

1. Install [Node.js](https://nodejs.org) (LTS) and MongoDB
   (local [MongoDB Community Server](https://www.mongodb.com/try/download/community)
   or a MongoDB Atlas cluster).

2. Configure the environment variables:

   ```bash
   cd backend
   copy .env.example .env        # Windows (macOS/Linux: cp .env.example .env)
   ```

   Then edit `backend/.env`:

   | Variable | Meaning | Example |
   |----------|---------|---------|
   | `PORT` | Port the Express server listens on | `3000` |
   | `MONGODB_URI` | MongoDB connection string | see below |

   `MONGODB_URI` accepts either a MongoDB Atlas URI (replace the placeholders
   with your own credentials — never commit real values):

   ```
   mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/luxora?retryWrites=true&w=majority
   ```

   or a local URI such as `mongodb://127.0.0.1:27017/luxora`.

   The `.env` file must **never** be committed — it is excluded by `.gitignore`.
   Note for Windows: if `npm` scripts are blocked by the PowerShell execution
   policy, run `npm.cmd install` / `npm.cmd run seed` / `npm.cmd run dev`
   instead.

3. Install, seed and run (all from the `backend/` directory):

   ```bash
   npm install
   npm run seed
   npm run dev
   ```

   Then open **http://localhost:3000** (the server also serves the frontend).

   `npm run seed` is repeatable and safe: it upserts the ten demo hotels by
   slug, never overwrites existing or user-created hotels, and never deletes
   bookings.

## API Routes

### Hotels (`backend/models/Hotel.js`)

| Method | Route | Purpose |
|--------|-------|---------|
| GET | `/api/hotels` | List all hotels. Filters: `?category=Hotel|Resort|Villa`, `?search=`, `?maxPrice=`, `?feature=balcony\|pool\|garden\|lounge` (matches hotels whose amenities, descriptions or room data contain the feature) |
| GET | `/api/hotels/:id` | Get one hotel by MongoDB id (400 invalid id, 404 not found) |
| POST | `/api/hotels` | Create a hotel (201; 400 on missing/invalid data or duplicate slug) |
| PUT | `/api/hotels/:id` | Update a hotel (400 invalid id/data, 404 not found) |
| DELETE | `/api/hotels/:id` | Delete a hotel (400 invalid id, 404 not found) |
| GET | `/api/home-cards` | The four homepage category cards (Balcony, Pool, Garden, Lounge) with their Figma images, explore URLs and matching hotel counts/ids derived from the MongoDB hotels collection |

### Bookings (`backend/models/Booking.js`)

| Method | Route | Purpose |
|--------|-------|---------|
| GET | `/api/bookings` | List all bookings with hotel details populated |
| POST | `/api/bookings` | Create a booking (201). The server validates hotel, room, dates and guest capacity, and calculates `nights` and `totalPrice` itself — the browser-submitted price is never trusted |

### Utility

| Method | Route | Purpose |
|--------|-------|---------|
| GET | `/api/health` | Server + database connection status |

Error responses are JSON, e.g. `{ "error": "Hotel not found." }` with the proper
status code (400 / 404 / 500).

## Database

Two Mongoose models / collections:

- **hotels** — `name`, `slug` (unique), `location`, `description`, `pricePerNight`,
  `rating`, `reviews`, `category`, `amenities`, `images`, and embedded `rooms`
  subdocuments (`id`, `name`, `price`, `capacity`, `size`, `image`, `description`).
- **bookings** — `reference` (unique), `guestName`, `email`, `phone`, `hotel`
  (ObjectId → hotels), `roomType`, `roomName`, `checkIn`, `checkOut`, `guests`,
  `nights`, `totalPrice`, `requests`, `status`, plus timestamps.

The main collection is seeded with **ten realistic fictional hotels** (the seven
Phase 1 properties plus three new ones), reusing the original photography.

## Pages

| File | Purpose |
|------|---------|
| `frontend/index.html` | Homepage — Figma recreation; the four category cards (Balcony, Pool, Garden, Lounge) load from `GET /api/home-cards` |
| `frontend/explore.html` | Explore stays — search, price/rating/type filters, sorting; data from the API |
| `frontend/property.html` | Hotel details — `?id=<MongoDB id>`; data from `GET /api/hotels/:id` |
| `frontend/booking.html` | Booking — validated form, server-calculated total, booking reference from the API |
| `frontend/manage.html` | Admin page — hotel CRUD and bookings list; **not linked in the public navigation**, open it directly at `/manage.html` |

## Screenshots

Full-page captures of the current version (1280px viewport width):

![Homepage - Light](docs/screenshots/home-light.png)
![Homepage - Dark](docs/screenshots/home-dark.png)
![Homepage - Arabic RTL](docs/screenshots/home-arabic-rtl.png)
![Explore](docs/screenshots/explore.png)
![Property Details](docs/screenshots/property.png)
![Booking](docs/screenshots/booking.png)
![Manage](docs/screenshots/manage.png)

## Known Limitations

- No payment processing or email notifications (out of academic scope).
- Photography is sample imagery; it represents the intended visual style,
  not the actual properties.
- Reviews/testimonials are fictional demonstrations, clearly labeled on the page.
