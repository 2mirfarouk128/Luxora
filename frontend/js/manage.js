/* ==========================================================================
   LUXORA — Manage page: hotel CRUD + bookings list (data from the API)
   ========================================================================== */

(function () {
  'use strict';

  const hotelsBody = document.getElementById('hotelsTableBody');
  const bookingsBody = document.getElementById('bookingsTableBody');
  const hotelForm = document.getElementById('hotelForm');
  const hotelFormTitle = document.getElementById('hotelFormTitle');
  const manageStatus = document.getElementById('manageStatus');

  let editingHotelId = null;

  // ---- Status banner ----
  let statusTimer = null;
  function showStatus(message, kind) {
    manageStatus.textContent = message;
    manageStatus.className = 'manage-status' + (kind ? ' ' + kind : '');
    manageStatus.hidden = false;
    if (typeof applyLanguage === 'function') applyLanguage();
    clearTimeout(statusTimer);
    statusTimer = setTimeout(function () { manageStatus.hidden = true; }, 5000);
  }

  function errorMessage(payload, fallback) {
    if (payload && payload.details && payload.details.length) return payload.details.join(' ');
    return (payload && payload.error) || fallback;
  }

  // ---- Hotels ----
  function loadHotels() {
    hotelsBody.innerHTML = '<tr><td colspan="7" data-i18n="manage.loading">Loading…</td></tr>';
    if (typeof applyLanguage === 'function') applyLanguage();

    fetchFromApi('/api/hotels')
      .then(function (res) {
        if (!res.ok) throw new Error('API responded with status ' + res.status);
        return res.json();
      })
      .then(function (payload) {
        renderHotels(payload.data || []);
      })
      .catch(function () {
        hotelsBody.innerHTML = '<tr><td colspan="7" data-i18n="explore.loadErrorText">The server is not responding.</td></tr>';
        if (typeof applyLanguage === 'function') applyLanguage();
      });
  }

  function renderHotels(hotels) {
    hotelsBody.innerHTML = '';

    if (!hotels.length) {
      hotelsBody.innerHTML = '<tr><td colspan="7">0</td></tr>';
      return;
    }

    hotels.forEach(function (hotel) {
      const tr = document.createElement('tr');
      tr.innerHTML =
        '<td class="cell-name"><img class="hotel-thumb" src="' + hotel.images[0] + '" alt=""> ' + escapeHtml(hotel.name) + '</td>' +
        '<td>' + escapeHtml(hotel.location) + '</td>' +
        '<td>' + escapeHtml(hotel.category) + '</td>' +
        '<td>$' + hotel.pricePerNight + '</td>' +
        '<td>★ ' + hotel.rating.toFixed(1) + '</td>' +
        '<td>' + (hotel.rooms ? hotel.rooms.length : 0) + '</td>' +
        '<td><div class="row-actions">' +
          '<button class="btn btn-dark btn-sm" type="button" data-edit="' + hotel._id + '" data-i18n="manage.table.edit">Edit</button>' +
          '<button class="btn btn-sm btn-danger" type="button" data-delete="' + hotel._id + '" data-i18n="manage.table.delete">Delete</button>' +
        '</div></td>';
      hotelsBody.appendChild(tr);
    });

    hotelsBody.querySelectorAll('[data-edit]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openEditForm(hotels.find(function (h) { return h._id === btn.getAttribute('data-edit'); }));
      });
    });
    hotelsBody.querySelectorAll('[data-delete]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        deleteHotel(btn.getAttribute('data-delete'));
      });
    });

    if (typeof applyLanguage === 'function') applyLanguage();
  }

  function openAddForm() {
    editingHotelId = null;
    hotelFormTitle.setAttribute('data-i18n', 'manage.addHotel');
    hotelForm.reset();
    hotelForm.hidden = false;
    if (typeof applyLanguage === 'function') applyLanguage();
    hotelForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function openEditForm(hotel) {
    if (!hotel) return;
    editingHotelId = hotel._id;
    hotelFormTitle.setAttribute('data-i18n', 'manage.editHotel');
    document.getElementById('hfName').value = hotel.name;
    document.getElementById('hfLocation').value = hotel.location;
    document.getElementById('hfCategory').value = hotel.category;
    document.getElementById('hfPrice').value = hotel.pricePerNight;
    document.getElementById('hfRating').value = hotel.rating;
    document.getElementById('hfReviews').value = hotel.reviews;
    document.getElementById('hfDescription').value = hotel.description;
    document.getElementById('hfAmenities').value = (hotel.amenities || []).join(', ');
    document.getElementById('hfImages').value = (hotel.images || []).join(', ');
    hotelForm.hidden = false;
    if (typeof applyLanguage === 'function') applyLanguage();
    hotelForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function closeHotelForm() {
    hotelForm.hidden = true;
    editingHotelId = null;
  }

  hotelForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const images = document.getElementById('hfImages').value
      .split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    const amenities = document.getElementById('hfAmenities').value
      .split(',').map(function (s) { return s.trim(); }).filter(Boolean);

    const payload = {
      name: document.getElementById('hfName').value.trim(),
      location: document.getElementById('hfLocation').value.trim(),
      category: document.getElementById('hfCategory').value,
      pricePerNight: Number(document.getElementById('hfPrice').value),
      rating: Number(document.getElementById('hfRating').value),
      reviews: Number(document.getElementById('hfReviews').value || 0),
      description: document.getElementById('hfDescription').value.trim(),
      amenities: amenities,
      images: images
    };

    const url = editingHotelId ? '/api/hotels/' + editingHotelId : '/api/hotels';
    const method = editingHotelId ? 'PUT' : 'POST';

    fetchFromApi(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(function (res) {
        return res.json().then(function (body) {
          if (!res.ok) throw new Error(errorMessage(body, 'Request failed.'));
          return body;
        });
      })
      .then(function (body) {
        showStatus(body.message, 'success');
        closeHotelForm();
        loadHotels();
      })
      .catch(function (err) {
        showStatus(err.message, 'error');
      });
  });

  function deleteHotel(id) {
    const lang = document.documentElement.getAttribute('lang') === 'ar' ? 'ar' : 'en';
    const confirmText = (window.I18N && I18N[lang] && I18N[lang]['manage.confirmDelete']) ||
      'Delete this hotel? This cannot be undone.';
    if (!window.confirm(confirmText)) return;

    fetchFromApi('/api/hotels/' + id, { method: 'DELETE' })
      .then(function (res) {
        return res.json().then(function (body) {
          if (!res.ok) throw new Error(errorMessage(body, 'Delete failed.'));
          return body;
        });
      })
      .then(function (body) {
        showStatus(body.message, 'success');
        loadHotels();
      })
      .catch(function (err) {
        showStatus(err.message, 'error');
      });
  }

  // ---- Bookings ----
  function loadBookings() {
    bookingsBody.innerHTML = '<tr><td colspan="9" data-i18n="manage.loading">Loading…</td></tr>';
    if (typeof applyLanguage === 'function') applyLanguage();

    fetchFromApi('/api/bookings')
      .then(function (res) {
        if (!res.ok) throw new Error('API responded with status ' + res.status);
        return res.json();
      })
      .then(function (payload) {
        renderBookings(payload.data || []);
      })
      .catch(function () {
        bookingsBody.innerHTML = '<tr><td colspan="9" data-i18n="explore.loadErrorText">The server is not responding.</td></tr>';
        if (typeof applyLanguage === 'function') applyLanguage();
      });
  }

  function renderBookings(bookings) {
    bookingsBody.innerHTML = '';

    if (!bookings.length) {
      bookingsBody.innerHTML = '<tr><td colspan="9" data-i18n="manage.noBookings">No bookings yet.</td></tr>';
      if (typeof applyLanguage === 'function') applyLanguage();
      return;
    }

    bookings.forEach(function (b) {
      const hotelName = b.hotel && b.hotel.name ? b.hotel.name : '—';
      const tr = document.createElement('tr');
      tr.innerHTML =
        '<td>' + escapeHtml(b.reference) + '</td>' +
        '<td class="cell-name">' + escapeHtml(b.guestName) + '</td>' +
        '<td>' + escapeHtml(hotelName) + '</td>' +
        '<td>' + escapeHtml(b.roomName || b.roomType) + '</td>' +
        '<td>' + new Date(b.checkIn).toISOString().slice(0, 10) + '</td>' +
        '<td>' + new Date(b.checkOut).toISOString().slice(0, 10) + '</td>' +
        '<td>' + b.guests + '</td>' +
        '<td>$' + Number(b.totalPrice).toLocaleString() + '</td>' +
        '<td>' + escapeHtml(b.status) + '</td>';
      bookingsBody.appendChild(tr);
    });
  }

  // ---- Wiring ----
  document.getElementById('showAddForm').addEventListener('click', openAddForm);
  document.getElementById('cancelHotelForm').addEventListener('click', closeHotelForm);
  document.getElementById('refreshHotels').addEventListener('click', loadHotels);
  document.getElementById('refreshBookings').addEventListener('click', loadBookings);

  loadHotels();
  loadBookings();
})();
