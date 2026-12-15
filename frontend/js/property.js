/* ==========================================================================
   LUXORA — Property page: gallery, amenities, room selection (?id=<MongoId>)
   ========================================================================== */

(function () {
  'use strict';

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const content = document.getElementById('propertyContent');
  const errorPanel = document.getElementById('propertyError');

  function showError() {
    content.hidden = true;
    errorPanel.hidden = false;
    if (typeof applyLanguage === 'function') applyLanguage();
  }

  if (!id) {
    showError();
    return;
  }

  fetchFromApi('/api/hotels/' + encodeURIComponent(id))
    .then(function (res) {
      if (!res.ok) throw new Error('API responded with status ' + res.status);
      return res.json();
    })
    .then(function (payload) {
      renderHotel(payload.data);
    })
    .catch(showError);

  function renderHotel(hotel) {
    // --- Hero + basics ---
    document.title = hotel.name + ' — LUXORA';
    document.getElementById('heroImg').src = hotel.images[0];
    document.getElementById('heroName').textContent = hotel.name;
    document.getElementById('heroLocation').textContent = hotel.location;
    document.getElementById('crumbName').textContent = hotel.name;
    document.getElementById('propertyName').textContent = hotel.name;
    document.getElementById('propertyLocation').textContent = hotel.location;
    document.getElementById('propertyType').textContent = hotel.category;
    document.getElementById('propertyDescription').textContent = hotel.description;
    document.getElementById('propertyRating').textContent =
      '★ ' + hotel.rating.toFixed(1) + ' (' + hotel.reviews + ' reviews)';

    // --- Gallery ---
    const gallery = document.getElementById('gallery');
    const slots = ['gallery-main', '', ''];
    hotel.images.forEach(function (src, i) {
      const img = document.createElement('img');
      if (slots[i]) img.className = slots[i];
      img.src = src;
      img.alt = hotel.name + ' photo ' + (i + 1);
      gallery.appendChild(img);
    });

    // --- Amenities ---
    const amenityIcons = {
      'Wi-Fi': '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="19.5" r="1" fill="currentColor" stroke="none"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/>',
      'Pool': '<path d="M2 15c2 -1.5 4 -1.5 6 0s4 1.5 6 0 4 -1.5 6 0M2 19c2 -1.5 4 -1.5 6 0s4 1.5 6 0 4 -1.5 6 0M8 12V5a2 2 0 0 1 4 0M8 9h8M16 12V7a2 2 0 0 1 4 0"/>',
      'Spa': '<path d="M12 21c-5 0-8-3-8-8 3 0 5 1 6.5 2.5C10 9 11 5 12 3c1 2 2 6 1.5 12.5C15 14 17 13 20 13c0 5-3 8-8 8z"/>',
      'Breakfast': '<path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6zM6 17h12"/>',
      'Gym': '<path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"/>',
      'Shuttle': '<path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11M5 11h14a2 2 0 0 1 2 2v4h-2M5 11a2 2 0 0 0-2 2v4h2M7 17a1.5 1.5 0 1 0 3 0M14 17a1.5 1.5 0 1 0 3 0M5 17h2M10 17h4"/>',
      'Concierge': '<path d="M3 20h18M4 20V8l8-5 8 5v12M9 21v-6h6v6M12 3v3"/>',
      'Dining': '<path d="M6 3v8M6 21v-6M4 3v4a2 2 0 0 0 4 0V3M15 3c-1.5 1.5-2 4-2 6h4V3zM17 21v-6M17 9c-2 0-3 1.8-3 4h6c0-2.2-1-4-3-4z"/>',
      'Lounge': '<path d="M20 9V7a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v2M4 9a2 2 0 0 0-2 2v5h20v-5a2 2 0 0 0-2-2M2 16v3M22 16v3M6 16h12"/>',
      'Housekeeping': '<path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-4a3 3 0 0 1 6 0v4"/>',
      'Security': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
      'Parking': '<path d="M7 17l-2 4M17 17l2 4M3 17h18v-4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v4zM6 11l1.5-5h9L18 11"/>',
      'Laundry': '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M6 9v6M20 4l-8.5 8.5M20 20l-8.5-8.5M20 4v16"/>'
    };

    const amenitiesList = document.getElementById('amenitiesList');
    hotel.amenities.forEach(function (name) {
      const chip = document.createElement('div');
      chip.className = 'amenity-chip';
      chip.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' +
        (amenityIcons[name] || '<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>') +
        '</svg>' + name;
      amenitiesList.appendChild(chip);
    });

    // --- Rooms + selection state ---
    const rooms = hotel.rooms || [];
    const roomsList = document.getElementById('roomsList');
    const bookNowBtn = document.getElementById('bookNowBtn');
    let selectedRoomId = rooms.length ? rooms[0].id : null;

    function renderRooms() {
      roomsList.innerHTML = '';
      rooms.forEach(function (room) {
        const isSelected = room.id === selectedRoomId;
        const card = document.createElement('article');
        card.className = 'room-card' + (isSelected ? ' selected' : '');
        card.innerHTML =
          '<img src="' + room.image + '" alt="' + room.name + '">' +
          '<div class="room-info">' +
            '<h3>' + room.name + '</h3>' +
            '<p class="room-cap"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>Sleeps ' + room.capacity + ' · ' + room.size + '</p>' +
            '<p>' + room.description + '</p>' +
          '</div>' +
          '<div class="room-side">' +
            '<p class="room-price"><strong>$' + room.price + '</strong> / night</p>' +
            '<button class="btn ' + (isSelected ? 'btn-select-room selected' : 'btn-dark') + '" type="button" data-room="' + room.id + '">' +
            (isSelected ? '✓ Selected' : 'Select Room') + '</button>' +
          '</div>';
        roomsList.appendChild(card);
      });

      roomsList.querySelectorAll('[data-room]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectedRoomId = btn.getAttribute('data-room');
          renderRooms();
        });
      });
    }
    renderRooms();

    // --- Book Now: pass hotel + selected room to booking page ---
    bookNowBtn.addEventListener('click', function () {
      if (!selectedRoomId) return;
      window.location.href = 'booking.html?id=' + hotel._id + '&room=' + encodeURIComponent(selectedRoomId);
    });
  }
})();
