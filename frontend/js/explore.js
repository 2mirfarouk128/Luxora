/* ==========================================================================
   LUXORA — Explore page: search, filters, sorting (data from the API)
   ========================================================================== */

(function () {
  'use strict';

  const grid = document.getElementById('hotelGrid');
  const noResults = document.getElementById('noResults');
  const loadError = document.getElementById('loadError');
  const resultsCount = document.getElementById('resultsCount');
  const searchInput = document.getElementById('searchInput');
  const priceRange = document.getElementById('priceRange');
  const priceValue = document.getElementById('priceValue');
  const ratingFilter = document.getElementById('ratingFilter');
  const typeFilters = document.getElementById('typeFilters');
  const sortSelect = document.getElementById('sortSelect');
  const clearBtn = document.getElementById('clearFilters');

  let HOTELS = [];

  function getState() {
    const types = Array.from(typeFilters.querySelectorAll('input:checked')).map(cb => cb.value);
    return {
      query: searchInput.value.trim().toLowerCase(),
      maxPrice: Number(priceRange.value),
      minRating: Number(ratingFilter.value),
      types: types
    };
  }

  function applyFilters() {
    const state = getState();
    let list = HOTELS.filter(function (hotel) {
      if (state.query &&
          !hotel.name.toLowerCase().includes(state.query) &&
          !hotel.location.toLowerCase().includes(state.query)) {
        return false;
      }
      if (hotel.pricePerNight > state.maxPrice) return false;
      if (hotel.rating < state.minRating) return false;
      if (state.types.length > 0 && !state.types.includes(hotel.category)) return false;
      return true;
    });

    const sort = sortSelect.value;
    if (sort === 'price-asc') list.sort((a, b) => a.pricePerNight - b.pricePerNight);
    else if (sort === 'price-desc') list.sort((a, b) => b.pricePerNight - a.pricePerNight);
    else if (sort === 'rating-desc') list.sort((a, b) => b.rating - a.rating);
    else if (sort === 'name-asc') list.sort((a, b) => a.name.localeCompare(b.name));
    else list.sort((a, b) => b.rating - a.rating || a.pricePerNight - b.pricePerNight);

    render(list);
  }

  function render(list) {
    resultsCount.textContent = String(list.length);
    noResults.hidden = list.length > 0;
    grid.innerHTML = '';

    list.forEach(function (hotel) {
      const card = document.createElement('article');
      card.className = 'hotel-card';
      card.innerHTML =
        '<div class="hotel-card-img">' +
          '<img src="' + hotel.images[0] + '" alt="' + escapeHtml(hotel.name) + '" loading="lazy">' +
          '<span class="hotel-type-badge">' + escapeHtml(hotel.category) + '</span>' +
        '</div>' +
        '<div class="hotel-card-body">' +
          '<div class="hotel-card-top"><h3>' + escapeHtml(hotel.name) + '</h3>' +
          '<span class="hotel-rating">★ ' + hotel.rating.toFixed(1) + '</span></div>' +
          '<p class="hotel-location"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>' +
          escapeHtml(hotel.location) + '</p>' +
          '<p class="hotel-desc">' + escapeHtml(hotel.description.slice(0, 110)) + '…</p>' +
          '<div class="hotel-card-bottom">' +
            '<p class="hotel-price"><strong>$' + hotel.pricePerNight + '</strong> / <span data-i18n="explore.perNight">night</span></p>' +
            '<a class="btn btn-dark btn-sm" href="property.html?id=' + hotel._id + '" data-i18n="explore.viewDetails">View Details</a>' +
          '</div>' +
        '</div>';
      grid.appendChild(card);
    });

    if (typeof applyLanguage === 'function') applyLanguage();
  }

  function showLoadError() {
    resultsCount.textContent = '0';
    noResults.hidden = true;
    loadError.hidden = false;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  searchInput.addEventListener('input', applyFilters);
  priceRange.addEventListener('input', function () {
    priceValue.textContent = '$' + priceRange.value;
    applyFilters();
  });
  ratingFilter.addEventListener('change', applyFilters);
  typeFilters.addEventListener('change', applyFilters);
  sortSelect.addEventListener('change', applyFilters);

  clearBtn.addEventListener('click', function () {
    searchInput.value = '';
    priceRange.value = 800;
    priceValue.textContent = '$800';
    ratingFilter.value = '0';
    typeFilters.querySelectorAll('input').forEach(cb => { cb.checked = false; });
    sortSelect.value = 'recommended';
    applyFilters();
  });

  // Support direct links from homepage categories, e.g. explore.html?type=Resort
  const urlParams = new URLSearchParams(window.location.search);
  const urlType = urlParams.get('type');
  if (urlType) {
    const checkbox = typeFilters.querySelector('input[value="' + urlType + '"]');
    if (checkbox) checkbox.checked = true;
  }

  // Homepage category cards link here with ?feature=<key>; the API filters
  // hotel matches server-side, UI filters still apply on top of that list.
  const urlFeature = (urlParams.get('feature') || '').toLowerCase();
  const featureNote = document.getElementById('featureNote');

  // Load hotels from the API, then enable filters
  resultsCount.textContent = '…';
  fetchFromApi('/api/hotels' + (urlFeature ? '?feature=' + encodeURIComponent(urlFeature) : ''))
    .then(function (res) {
      if (!res.ok) throw new Error('API responded with status ' + res.status);
      return res.json();
    })
    .then(function (payload) {
      HOTELS = payload.data || [];
      if (urlFeature && featureNote) {
        featureNote.hidden = false;
        featureNote.querySelector('#featureName').setAttribute('data-i18n', 'categories.' + urlFeature);
      }
      applyFilters();
    })
    .catch(function () {
      showLoadError();
      if (typeof applyLanguage === 'function') applyLanguage();
    });
})();
