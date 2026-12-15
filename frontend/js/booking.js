/* ==========================================================================
   LUXORA — Booking page: form validation, server-side price calculation,
   booking created via POST /api/bookings
   ========================================================================== */

(function () {
  'use strict';

  const params = new URLSearchParams(window.location.search);
  const hotelId = params.get('id');
  const roomParam = params.get('room');

  const content = document.getElementById('bookingContent');
  const errorPanel = document.getElementById('bookingError');

  const roomSelect = document.getElementById('roomSelect');
  const guestsSelect = document.getElementById('guests');
  const checkInInput = document.getElementById('checkIn');
  const checkOutInput = document.getElementById('checkOut');
  const capacityHint = document.getElementById('capacityHint');
  const formError = document.getElementById('formError');
  const form = document.getElementById('bookingForm');

  let hotel = null;

  // --- Date constraints: no past dates ---
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayStr = toISODate(today);
  checkInInput.min = todayStr;
  checkOutInput.min = todayStr;

  // Default suggestion: check-in tomorrow, check-out in 3 days
  checkInInput.value = toISODate(addDays(today, 1));
  checkOutInput.value = toISODate(addDays(today, 4));

  function toISODate(date) {
    return date.getFullYear() + '-' +
      String(date.getMonth() + 1).padStart(2, '0') + '-' +
      String(date.getDate()).padStart(2, '0');
  }

  function addDays(date, n) {
    const d = new Date(date);
    d.setDate(d.getDate() + n);
    return d;
  }

  function getNights() {
    const ci = new Date(checkInInput.value + 'T00:00:00');
    const co = new Date(checkOutInput.value + 'T00:00:00');
    const diff = Math.round((co - ci) / 86400000);
    return isNaN(diff) || diff < 1 ? 0 : diff;
  }

  function getSelectedRoom() {
    const opt = roomSelect.options[roomSelect.selectedIndex];
    if (!opt || !hotel) return null;
    return hotel.rooms.find(r => r.id === opt.value) || null;
  }

  function updateSummary() {
    const room = getSelectedRoom();
    if (!room) return;
    const nights = getNights();
    const guests = Number(guestsSelect.value);
    const price = room.price;

    document.getElementById('summaryRoom').textContent = room.name;
    document.getElementById('summaryPrice').textContent = '$' + price;
    document.getElementById('summaryNights').textContent = nights > 0 ? String(nights) : '—';
    document.getElementById('summaryGuests').textContent = String(guests);
    document.getElementById('summaryTotal').textContent =
      nights > 0 ? '$' + (price * nights).toLocaleString() : '$0';

    capacityHint.textContent = 'Room capacity: ' + room.capacity + ' guests';
    if (guests > room.capacity) {
      capacityHint.textContent = 'This room sleeps ' + room.capacity + ' — please pick fewer guests or a larger room.';
    }
  }

  roomSelect.addEventListener('change', updateSummary);
  guestsSelect.addEventListener('change', updateSummary);
  checkInInput.addEventListener('change', function () {
    // Keep check-out always after check-in
    const ci = checkInInput.value ? new Date(checkInInput.value + 'T00:00:00') : null;
    if (ci) {
      const minOut = addDays(ci, 1);
      checkOutInput.min = toISODate(minOut);
      if (!checkOutInput.value || new Date(checkOutInput.value + 'T00:00:00') <= ci) {
        checkOutInput.value = toISODate(minOut);
      }
    }
    updateSummary();
  });
  checkOutInput.addEventListener('change', updateSummary);

  // --- Validation ---
  function setFieldError(input, hasError) {
    const field = input.closest('.form-field');
    if (field) field.classList.toggle('invalid', hasError);
    return !hasError;
  }

  function validate() {
    let ok = true;
    const ci = checkInInput.value ? new Date(checkInInput.value + 'T00:00:00') : null;
    const co = checkOutInput.value ? new Date(checkOutInput.value + 'T00:00:00') : null;

    ok = setFieldError(checkInInput, !(ci && ci >= today)) && ok;
    ok = setFieldError(checkOutInput, !(co && ci && co > ci)) && ok;

    const name = document.getElementById('fullName');
    ok = setFieldError(name, name.value.trim().length < 3) && ok;

    const email = document.getElementById('email');
    ok = setFieldError(email, !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) && ok;

    const phone = document.getElementById('phone');
    ok = setFieldError(phone, (phone.value.replace(/\D/g, '').length < 7)) && ok;

    const room = getSelectedRoom();
    const guests = Number(guestsSelect.value);
    if (room && guests > room.capacity) {
      ok = setFieldError(guestsSelect, true) && ok;
      capacityHint.textContent = 'Selected room sleeps ' + room.capacity + ' guests — reduce guests or choose a larger room.';
    } else {
      setFieldError(guestsSelect, false);
    }
    return ok;
  }

  ['checkIn', 'checkOut', 'fullName', 'email', 'phone', 'guests'].forEach(function (id) {
    const el = document.getElementById(id);
    el.addEventListener('input', () => setFieldError(el, false));
    el.addEventListener('change', () => setFieldError(el, false));
  });

  // --- Submit: create the booking through the API ---
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    formError.hidden = true;
    if (!validate()) return;

    const room = getSelectedRoom();
    if (!hotel || !room) {
      formError.textContent = 'The hotel is still loading — please wait a moment and try again.';
      formError.hidden = false;
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;

    fetchFromApi('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        hotelId: hotel._id,
        roomType: room.id,
        checkIn: checkInInput.value,
        checkOut: checkOutInput.value,
        guests: Number(guestsSelect.value),
        guestName: document.getElementById('fullName').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        requests: document.getElementById('requests').value.trim()
      })
    })
      .then(function (res) {
        return res.json().then(function (payload) {
          if (!res.ok) {
            const message = payload.details ? payload.details.join(' ') : (payload.error || 'Booking failed.');
            throw new Error(message);
          }
          return payload;
        });
      })
      .then(function (payload) {
        showConfirmation(payload.data);
      })
      .catch(function (err) {
        formError.textContent = err.message;
        formError.hidden = false;
        if (typeof applyLanguage === 'function') applyLanguage();
      })
      .finally(function () {
        submitBtn.disabled = false;
      });
  });

  function showConfirmation(booking) {
    document.getElementById('confirmRef').textContent = booking.reference;
    document.getElementById('confirmDetails').innerHTML =
      '<div class="summary-row"><span>Hotel</span><span>' + escapeHtml(booking.hotelName) + '</span></div>' +
      '<div class="summary-row"><span>Room</span><span>' + escapeHtml(booking.roomName) + '</span></div>' +
      '<div class="summary-row"><span>Guest</span><span>' + escapeHtml(booking.guestName) + '</span></div>' +
      '<div class="summary-row"><span>Check-in</span><span>' + toISODate(new Date(booking.checkIn)) + '</span></div>' +
      '<div class="summary-row"><span>Check-out</span><span>' + toISODate(new Date(booking.checkOut)) + '</span></div>' +
      '<div class="summary-row"><span>Nights × Guests</span><span>' + booking.nights + ' × ' + booking.guests + '</span></div>' +
      '<div class="summary-row"><span>Total</span><span>$' + booking.totalPrice.toLocaleString() + '</span></div>';

    document.getElementById('confirmOverlay').classList.add('show');
  }

  document.getElementById('closeConfirm').addEventListener('click', function () {
    document.getElementById('confirmOverlay').classList.remove('show');
  });
  document.getElementById('confirmOverlay').addEventListener('click', function (e) {
    if (e.target === this) this.classList.remove('show');
  });

  // --- Load the hotel from the API ---
  if (!hotelId) {
    content.hidden = true;
    errorPanel.hidden = false;
  } else {
    fetchFromApi('/api/hotels/' + encodeURIComponent(hotelId))
      .then(function (res) {
        if (!res.ok) throw new Error('API responded with status ' + res.status);
        return res.json();
      })
      .then(function (payload) {
        hotel = payload.data;
        initBookingForm();
      })
      .catch(function () {
        content.hidden = true;
        errorPanel.hidden = false;
      });
  }

  function initBookingForm() {
    // --- Populate room options (prefill from query parameter) ---
    hotel.rooms.forEach(function (room) {
      const opt = document.createElement('option');
      opt.value = room.id;
      opt.textContent = room.name + ' — $' + room.price + '/night (sleeps ' + room.capacity + ')';
      opt.dataset.capacity = room.capacity;
      opt.dataset.price = room.price;
      if (roomParam && room.id === roomParam) opt.selected = true;
      roomSelect.appendChild(opt);
    });

    // --- Summary panel ---
    document.getElementById('summaryHotelName').textContent = hotel.name;
    document.getElementById('summaryLocation').textContent = hotel.location;
    document.getElementById('summaryImg').src = hotel.images[0];

    updateSummary();
  }
})();
