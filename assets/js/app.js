/* =====================================================================
   Shared application logic — Malaysia International Student Guide
   Prototype only: authentication, subscription and payments are simulated
   and stored in localStorage. No backend, bank or payment provider exists.
   ===================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'misg.state.v1';
  var USERS_KEY = 'misg.users.v1';
  var memory = {};

  function readJSON(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      if (raw === null || raw === undefined) return fallback;
      return JSON.parse(raw);
    } catch (err) {
      return Object.prototype.hasOwnProperty.call(memory, key) ? memory[key] : fallback;
    }
  }

  function writeJSON(key, value) {
    memory[key] = value;
    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (err) { /* memory only */ }
  }

  function defaultState() {
    return {
      user: null, mode: null, subscription: null, pendingMode: null,
      airportId: null, universityId: null, campusId: null,
      savedGuides: [], savedListings: [], supportRequests: [],
      visited: { airportGuide: null, universityGuide: null, accommodationCampus: null }
    };
  }

  var state = readJSON(STORAGE_KEY, null);
  if (!state || typeof state !== 'object' || !state.hasOwnProperty('savedGuides')) state = defaultState();
  if (!Array.isArray(state.savedGuides)) state.savedGuides = [];
  if (!Array.isArray(state.savedListings)) state.savedListings = [];
  if (!Array.isArray(state.supportRequests)) state.supportRequests = [];
  if (!state.visited || typeof state.visited !== 'object') {
    state.visited = { airportGuide: null, universityGuide: null, accommodationCampus: null };
  }

  var App = window.App = {};
  App.state = state;
  App.save = function () { writeJSON(STORAGE_KEY, App.state); };
  App.reset = function () { App.state = defaultState(); writeJSON(STORAGE_KEY, App.state); };

  /* ----------------------------- Lookups ---------------------------- */
  App.plan = function (mode) { return window.PLANS[mode] || null; };
  App.airport = function (id) {
    var key = id || App.state.airportId;
    return window.AIRPORTS.filter(function (a) { return a.id === key; })[0] || null;
  };
  App.university = function (id) {
    var key = id || App.state.universityId;
    return window.UNIVERSITIES.filter(function (u) { return u.id === key; })[0] || null;
  };
  App.campus = function () {
    var uni = App.university();
    if (!uni) return null;
    return uni.campuses.filter(function (c) { return c.id === App.state.campusId; })[0] || null;
  };
  App.guide = function (id) {
    return window.GUIDES.filter(function (g) { return g.id === id; })[0] || null;
  };
  App.guideHref = function (id) { return 'guide.html?id=' + encodeURIComponent(id); };
  App.businessCategory = function (id) {
    return window.BUSINESS_CATEGORIES.filter(function (c) { return c.id === id; })[0] || null;
  };
  App.locationCategory = function (id) {
    return window.LOCATION_CATEGORIES.filter(function (c) { return c.id === id; })[0] || null;
  };

  App.money = function (amount) { return 'RM' + Number(amount).toLocaleString('en-MY'); };
  App.esc = function (value) {
    return String(value === null || value === undefined ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  };
  App.interpolate = function (text) {
    var uni = App.university();
    var campus = App.campus();
    return String(text || '')
      .replace(/\{\{uniName\}\}/g, uni ? uni.name : 'your university')
      .replace(/\{\{campusName\}\}/g, campus ? campus.name : 'your campus')
      .replace(/\{\{uniUrl\}\}/g, uni ? uni.website : '#')
      .replace(/\{\{airportName\}\}/g, App.airport() ? App.airport().name : 'your arrival airport');
  };

  App.icon = function (name, size) {
    var s = size || 20;
    var body = (window.ICONS && window.ICONS[name]) || window.ICONS.dot;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ' +
      'aria-hidden="true" focusable="false">' + body + '</svg>';
  };

  /* ------------------------------ Toast ----------------------------- */
  App.toast = function (message, type) {
    var host = document.querySelector('.toast-host');
    if (!host) {
      host = document.createElement('div');
      host.className = 'toast-host';
      document.body.appendChild(host);
    }
    var el = document.createElement('div');
    el.className = 'toast' + (type ? ' toast--' + type : '');
    el.setAttribute('role', 'status');
    el.innerHTML = App.icon(type === 'ok' ? 'checkCircle' : type === 'error' ? 'alert' : 'info', 16) +
      '<span>' + App.esc(message) + '</span>';
    host.appendChild(el);
    window.setTimeout(function () {
      el.classList.add('is-out');
      window.setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 220);
    }, 2600);
  };

  App.qs = function (key) {
    return new URLSearchParams(window.location.search).get(key);
  };

  App.hideDemo = function (selector, shouldHide) {
    var el = document.querySelector(selector);
    if (el) el.classList.toggle('hide', !!shouldHide);
  };

  /* --------------------------- Bottom nav --------------------------- */
  App.homeHref = function () {
    return App.state.mode === 'existing' ? 'home-existing.html' : 'home-new.html';
  };

  App.mountNav = function () {
    var app = document.querySelector('.app');
    if (!app || app.querySelector('.bottom-nav')) return;
    var active = document.body.getAttribute('data-nav') || '';
    if (!active || active === 'none') return;
    var items = [
      { key: 'home', label: 'Home', icon: 'home', href: App.homeHref(), a: '#193D69', b: '#3984C6' },
      { key: 'search', label: 'School/Airport', icon: 'search', href: 'search.html', a: '#2F72AE', b: '#63ABE0' },
      { key: 'explore', label: 'Explore', icon: 'compass', href: 'explore.html', a: '#1F7A6B', b: '#46B79D' },
      { key: 'support', label: 'Support', icon: 'headset', href: 'support.html', a: '#8A5A08', b: '#D99A2B' },
      { key: 'profile', label: 'Profile', icon: 'user', href: 'profile.html', a: '#4B3F86', b: '#8A7BC8' }
    ];
    var nav = document.createElement('nav');
    nav.className = 'bottom-nav';
    nav.setAttribute('aria-label', 'Main navigation');
    nav.innerHTML = items.map(function (item) {
      var isActive = item.key === active;
      return '<a class="bottom-nav__item' + (item.key === 'home' ? ' bottom-nav__item--home' : '') +
        (isActive ? ' is-active' : '') + '" href="' + item.href + '"' +
        ' style="--nav-a:' + item.a + ';--nav-b:' + item.b + '"' +
        (isActive ? ' aria-current="page"' : '') + '>' +
        '<span class="bottom-nav__icon">' + App.icon(item.icon, 21) + '</span>' +
        '<span class="bottom-nav__label">' + item.label + '</span></a>';
    }).join('');
    app.appendChild(nav);
  };

  /* ----------------------- Confirm bottom sheet --------------------- */
  App.confirm = function (opts) {
    var options = opts || {};
    return new Promise(function (resolve) {
      var backdrop = document.createElement('div');
      backdrop.className = 'sheet-backdrop';
      backdrop.innerHTML =
        '<div class="sheet" role="dialog" aria-modal="true" aria-label="' + App.esc(options.title || 'Confirm') + '">' +
        '<div class="sheet__grip"></div>' +
        '<div class="sheet__title">' + App.esc(options.title || 'Confirm') + '</div>' +
        (options.message ? '<p class="sheet__text">' + App.esc(options.message) + '</p>' : '') +
        (options.html || '') +
        '<div class="sheet__actions">' +
        '<button type="button" class="btn btn--outline" data-act="cancel">' + App.esc(options.cancelText || 'Cancel') + '</button>' +
        '<button type="button" class="btn ' + (options.tone === 'danger' ? 'btn--danger' : '') + '" data-act="ok">' +
        App.esc(options.confirmText || 'Confirm') + '</button>' +
        '</div></div>';
      document.body.appendChild(backdrop);
      window.requestAnimationFrame(function () { backdrop.classList.add('is-open'); });

      function close(result) {
        backdrop.classList.remove('is-open');
        document.removeEventListener('keydown', onKey);
        window.setTimeout(function () {
          if (backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);
          resolve(result);
        }, 200);
      }
      function onKey(event) {
        if (event.key === 'Escape') close(false);
      }
      backdrop.addEventListener('click', function (event) {
        if (event.target === backdrop) close(false);
        var act = event.target.closest('[data-act]');
        if (act) close(act.getAttribute('data-act') === 'ok');
      });
      document.addEventListener('keydown', onKey);
      var okBtn = backdrop.querySelector('[data-act="ok"]');
      if (okBtn) okBtn.focus();
    });
  };

  /* ----------------------------- Accounts --------------------------- */
  App.users = function () {
    var list = readJSON(USERS_KEY, []);
    return Array.isArray(list) ? list : [];
  };
  App.saveUsers = function (list) { writeJSON(USERS_KEY, list); };

  App.register = function (data) {
    var name = String(data.name || '').trim();
    var email = String(data.email || '').trim().toLowerCase();
    var users = App.users();
    if (users.some(function (u) { return u.email === email; })) {
      return { ok: false, field: 'email', error: 'An account with this email already exists.' };
    }
    users.push({ name: name, email: email, password: data.password });
    App.saveUsers(users);
    App.state.user = { name: name, email: email };
    App.save();
    return { ok: true };
  };

  App.login = function (email, password) {
    var e = String(email || '').trim().toLowerCase();
    var user = App.users().filter(function (u) { return u.email === e; })[0];
    if (!user) return { ok: false, error: 'No demo account found for this email. Please register first.' };
    if (user.password !== password) return { ok: false, error: 'Incorrect password. Please try again.' };
    App.state.user = { name: user.name, email: user.email };
    App.save();
    return { ok: true };
  };

  App.logout = function () {
    var savedUsers = App.users();
    App.reset();
    App.saveUsers(savedUsers);
  };

  App.requireAuth = function () {
    if (App.state.user) return true;
    var page = window.location.pathname.split('/').pop() || 'index.html';
    window.location.replace('login.html?next=' + encodeURIComponent(page + window.location.search));
    return false;
  };

  /* -------------------------- Subscription -------------------------- */
  App.activeSub = function () {
    var sub = App.state.subscription;
    return sub && sub.status === 'active' ? sub : null;
  };

  App.setPendingMode = function (mode) {
    App.state.pendingMode = mode;
    App.save();
  };

  App.activateSubscription = function (mode) {
    var plan = App.plan(mode);
    if (!plan) return null;
    var today = new Date();
    App.state.mode = mode;
    App.state.pendingMode = null;
    App.state.subscription = {
      mode: mode,
      price: plan.price,
      status: 'active',
      startedAt: today.toISOString(),
      autoRenew: false,
      reference: 'DEMO-' + String(today.getTime()).slice(-6)
    };
    App.save();
    return App.state.subscription;
  };

  App.cancelSubscription = function () {
    if (App.state.subscription) {
      App.state.subscription.status = 'cancelled';
      App.state.subscription.cancelledAt = new Date().toISOString();
    }
    App.save();
  };

  App.formatDate = function (iso) {
    if (!iso) return '—';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '—';
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  /* ---------------------------- Selections -------------------------- */
  App.selectAirport = function (id) { App.state.airportId = id; App.save(); };
  App.selectUniversity = function (uniId, campusId) {
    App.state.universityId = uniId;
    App.state.campusId = campusId;
    App.save();
  };

  App.searchAirports = function (query) {
    var term = String(query || '').trim().toLowerCase();
    return window.AIRPORTS.filter(function (a) {
      if (!term) return true;
      var hay = [a.name, a.short, a.city, a.state, a.code].concat(a.terminals).join(' ').toLowerCase();
      return hay.indexOf(term) !== -1;
    });
  };

  App.searchUniversities = function (query) {
    var term = String(query || '').trim().toLowerCase();
    var rows = [];
    window.UNIVERSITIES.forEach(function (uni) {
      uni.campuses.forEach(function (campus) {
        var hay = [uni.name, uni.short, uni.type, campus.name, campus.city, campus.state].join(' ').toLowerCase();
        if (!term || hay.indexOf(term) !== -1) rows.push({ uni: uni, campus: campus });
      });
    });
    return rows;
  };

  App.pickCampus = function (uni) {
    return new Promise(function (resolve) {
      var backdrop = document.createElement('div');
      backdrop.className = 'sheet-backdrop';
      backdrop.innerHTML =
        '<div class="sheet" role="dialog" aria-modal="true" aria-label="Select campus">' +
        '<div class="sheet__grip"></div>' +
        '<div class="sheet__title">Select your campus</div>' +
        '<p class="sheet__text">' + App.esc(uni.name) + ' has more than one campus. Choose the campus you will study at.</p>' +
        '<div class="stack stack--8">' +
        uni.campuses.map(function (campus) {
          return '<button type="button" class="search-entry" data-campus="' + campus.id + '">' +
            '<span class="search-entry__icon">' + App.icon('location', 19) + '</span>' +
            '<span class="grow"><span class="search-entry__value">' + App.esc(campus.name) + '</span>' +
            '<span class="search-entry__label" style="text-transform:none;letter-spacing:0;font-weight:500">' +
            App.esc(campus.city + ', ' + campus.state) + '</span></span>' +
            '<span class="search-entry__chevron">' + App.icon('chevronRight', 18) + '</span></button>';
        }).join('') +
        '</div>' +
        '<div class="sheet__actions"><button type="button" class="btn btn--outline" data-act="cancel">Cancel</button></div>' +
        '</div>';
      document.body.appendChild(backdrop);
      window.requestAnimationFrame(function () { backdrop.classList.add('is-open'); });

      function close(value) {
        backdrop.classList.remove('is-open');
        document.removeEventListener('keydown', onKey);
        window.setTimeout(function () {
          if (backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);
          resolve(value);
        }, 200);
      }
      function onKey(event) { if (event.key === 'Escape') close(null); }
      backdrop.addEventListener('click', function (event) {
        if (event.target === backdrop) close(null);
        var pick = event.target.closest('[data-campus]');
        if (pick) close(pick.getAttribute('data-campus'));
        var act = event.target.closest('[data-act]');
        if (act && act.getAttribute('data-act') === 'cancel') close(null);
      });
      document.addEventListener('keydown', onKey);
    });
  };

  /* Returns a Promise resolving to the chosen campus id. */
  App.chooseUniversity = function (uni) {
    if (!uni) return Promise.resolve(null);
    if (uni.campuses.length === 1) {
      App.selectUniversity(uni.id, uni.campuses[0].id);
      return Promise.resolve(uni.campuses[0].id);
    }
    return App.pickCampus(uni).then(function (campusId) {
      if (campusId) App.selectUniversity(uni.id, campusId);
      return campusId;
    });
  };

  /* ----------------------------- Saved ------------------------------ */
  App.isGuideSaved = function (id) { return App.state.savedGuides.indexOf(id) !== -1; };
  App.toggleGuide = function (id) {
    var i = App.state.savedGuides.indexOf(id);
    if (i === -1) App.state.savedGuides.push(id);
    else App.state.savedGuides.splice(i, 1);
    App.save();
    return i === -1;
  };

  App.isListingSaved = function (id) { return App.state.savedListings.indexOf(id) !== -1; };
  App.toggleListing = function (id) {
    var i = App.state.savedListings.indexOf(id);
    if (i === -1) App.state.savedListings.push(id);
    else App.state.savedListings.splice(i, 1);
    App.save();
    return i === -1;
  };

  App.addSupportRequest = function (data) {
    var req = {
      id: 'req-' + Date.now(),
      name: String(data.name || '').trim(),
      email: String(data.email || '').trim(),
      category: data.category,
      message: String(data.message || '').trim(),
      createdAt: new Date().toISOString()
    };
    App.state.supportRequests.unshift(req);
    App.save();
    return req;
  };

  /* --------------------------- Getting started ---------------------- */
  App.isExistingMode = function () { return App.state.mode === 'existing'; };
  App.hasAirportAccess = function () { return App.state.mode !== 'existing'; };
  App.hasAirport = function () { return !!App.airport(); };
  App.hasUniversity = function () { return !!App.university() && !!App.campus(); };

  App.markVisited = function (key, value) {
    if (!App.state.visited || typeof App.state.visited !== 'object') {
      App.state.visited = { airportGuide: null, universityGuide: null, accommodationCampus: null };
    }
    App.state.visited[key] = value;
    App.save();
  };

  App.chooseAirport = function (id) {
    App.state.airportId = id;
    App.save();
  };

  App.clearAirport = function () {
    App.state.airportId = null;
    if (App.state.visited && typeof App.state.visited === 'object') {
      App.state.visited.airportGuide = null;
    }
    App.save();
  };

  App.clearUniversity = function () {
    App.state.universityId = null;
    App.state.campusId = null;
    if (App.state.visited && typeof App.state.visited === 'object') {
      App.state.visited.universityGuide = null;
      App.state.visited.accommodationCampus = null;
    }
    App.save();
  };

  App.setupState = function () {
    var airport = App.airport();
    var uni = App.university();
    var campus = App.campus();
    var visited = App.state.visited || {};
    var savedOnCampus = App.state.savedListings.some(function (id) {
      var listing = window.sampleListingsById ? window.sampleListingsById[id] : null;
      return listing && listing.campusId === App.state.campusId;
    });

    var steps = [];
    if (!App.isExistingMode()) {
      steps.push(
        {
          key: 'airport',
          title: 'Choose your arrival airport',
          desc: airport ? airport.name : 'No airport selected yet',
          done: !!airport,
          href: airport ? 'airport-guide.html' : 'getting-started.html#airport',
          action: airport ? 'View guide' : 'Choose airport'
        },
        {
          key: 'airportGuide',
          title: 'Read your airport arrival guide',
          desc: airport ? 'Arrival, immigration and transport for ' + airport.short : 'Available after choosing an airport',
          done: !!(airport && visited.airportGuide === airport.id),
          href: 'airport-guide.html',
          action: 'Open guide'
        }
      );
    }
    steps.push(
      {
        key: 'university',
        title: 'Select your university',
        desc: uni ? uni.name + (campus ? ' · ' + campus.name : '') : 'Needed for accommodation and campus information',
        done: !!uni,
        href: uni ? 'university-guide.html' : 'getting-started.html#university',
        action: uni ? 'View university' : 'Choose university'
      },
      {
        key: 'universityGuide',
        title: 'Check your admission and registration guide',
        desc: uni ? 'University-specific guidance ready' : 'Select a university first',
        done: !!(uni && visited.universityGuide === uni.id),
        href: 'university-guide.html',
        action: 'Open guide'
      },
      {
        key: 'accommodation',
        title: 'Find accommodation near your university',
        desc: uni ? 'Browse sample listings near ' + (campus ? campus.name : uni.name) : 'Select a university first',
        done: !!(uni && (visited.accommodationCampus === App.state.campusId || savedOnCampus)),
        href: 'accommodation.html',
        action: 'View accommodation'
      }
    );

    var doneCount = steps.filter(function (step) { return step.done; }).length;
    var next = steps.filter(function (step) { return !step.done; })[0] || null;
    return {
      steps: steps,
      doneCount: doneCount,
      total: steps.length,
      percent: Math.round((doneCount / steps.length) * 100),
      next: next
    };
  };

  /* ------------------------- Picker sheets ------------------------- */
  App.pickAirport = function () {
    return new Promise(function (resolve) {
      var backdrop = document.createElement('div');
      backdrop.className = 'sheet-backdrop';
      backdrop.innerHTML =
        '<div class="sheet" role="dialog" aria-modal="true" aria-label="Select arrival airport">' +
        '<div class="sheet__grip"></div>' +
        '<div class="sheet__title">Select arrival airport</div>' +
        '<p class="sheet__text">Search by airport name, city, terminal or IATA code.</p>' +
        '<div class="search-bar">' +
        '<span class="search-bar__icon">' + App.icon('search', 18) + '</span>' +
        '<input class="input" id="pick-airport-q" type="search" placeholder="Search airports..." aria-label="Search airports">' +
        '</div>' +
        '<div class="mt-12" id="pick-airport-list"></div>' +
        '<div class="sheet__actions"><button type="button" class="btn btn--outline" data-act="cancel">Cancel</button></div>' +
        '</div>';
      document.body.appendChild(backdrop);
      window.requestAnimationFrame(function () { backdrop.classList.add('is-open'); });

      var input = backdrop.querySelector('#pick-airport-q');
      var list = backdrop.querySelector('#pick-airport-list');

      function draw(term) {
        var items = App.searchAirports(term);
        if (!items.length) {
          list.innerHTML = '<div class="empty"><div class="empty__icon">' + App.icon('plane', 20) + '</div>' +
            '<div class="empty__title">No airports found</div><p class="empty__text">Try a different search term.</p></div>';
          return;
        }
        list.innerHTML = '<div class="stack stack--8">' + items.map(function (airport) {
          var selected = App.state.airportId === airport.id;
          return '<button type="button" class="search-entry" data-airport="' + airport.id + '">' +
            '<span class="search-entry__icon">' + App.icon('plane', 17) + '</span>' +
            '<span class="grow"><span class="search-entry__value">' + App.esc(airport.name) + '</span>' +
            '<span class="search-entry__label" style="text-transform:none;letter-spacing:0;font-weight:500">' +
            App.esc(airport.city + ', ' + airport.state + ' · ' + airport.code) + '</span></span>' +
            (selected ? '<span class="badge badge--ok">Selected</span>' : App.icon('chevronRight', 16)) +
            '</button>';
        }).join('') + '</div>';
      }

      input.addEventListener('input', function () { draw(input.value); });
      draw('');

      function close(value) {
        backdrop.classList.remove('is-open');
        document.removeEventListener('keydown', onKey);
        window.setTimeout(function () {
          if (backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);
          resolve(value);
        }, 200);
      }
      function onKey(event) { if (event.key === 'Escape') close(null); }
      backdrop.addEventListener('click', function (event) {
        if (event.target === backdrop || event.target.closest('[data-act="cancel"]')) close(null);
        var pick = event.target.closest('[data-airport]');
        if (pick) close(pick.getAttribute('data-airport'));
      });
      document.addEventListener('keydown', onKey);
    });
  };

  App.pickUniversity = function () {
    return new Promise(function (resolve) {
      var backdrop = document.createElement('div');
      backdrop.className = 'sheet-backdrop';
      backdrop.innerHTML =
        '<div class="sheet" role="dialog" aria-modal="true" aria-label="Select university">' +
        '<div class="sheet__grip"></div>' +
        '<div class="sheet__title">Select university</div>' +
        '<p class="sheet__text">Choose a university. If it has several campuses you will pick one next.</p>' +
        '<div class="search-bar">' +
        '<span class="search-bar__icon">' + App.icon('search', 18) + '</span>' +
        '<input class="input" id="pick-uni-q" type="search" placeholder="Search universities..." aria-label="Search universities">' +
        '</div>' +
        '<div class="mt-12" id="pick-uni-list"></div>' +
        '<div class="sheet__actions"><button type="button" class="btn btn--outline" data-act="cancel">Cancel</button></div>' +
        '</div>';
      document.body.appendChild(backdrop);
      window.requestAnimationFrame(function () { backdrop.classList.add('is-open'); });

      var input = backdrop.querySelector('#pick-uni-q');
      var list = backdrop.querySelector('#pick-uni-list');

      function draw(term) {
        var q = String(term || '').trim().toLowerCase();
        var items = window.UNIVERSITIES.filter(function (uni) {
          var hay = [uni.name, uni.short, uni.type, uni.city, uni.state]
            .concat(uni.campuses.map(function (c) { return c.name + ' ' + c.city; }))
            .join(' ').toLowerCase();
          return !q || hay.indexOf(q) !== -1;
        });
        if (!items.length) {
          list.innerHTML = '<div class="empty"><div class="empty__icon">' + App.icon('cap', 20) + '</div>' +
            '<div class="empty__title">No universities found</div><p class="empty__text">Try a different search term.</p></div>';
          return;
        }
        list.innerHTML = '<div class="stack stack--8">' + items.map(function (uni) {
          var selected = App.state.universityId === uni.id;
          return '<button type="button" class="search-entry" data-university="' + uni.id + '">' +
            '<span class="avatar" style="width:34px;height:34px;font-size:10px;background:#2F72AE">' +
            App.esc(uni.initials) + '</span>' +
            '<span class="grow"><span class="search-entry__value">' + App.esc(uni.name) + '</span>' +
            '<span class="search-entry__label" style="text-transform:none;letter-spacing:0;font-weight:500">' +
            App.esc(uni.city + ', ' + uni.state + ' · ' + uni.campuses.length + ' campus' +
              (uni.campuses.length === 1 ? '' : 'es')) + '</span></span>' +
            (selected ? '<span class="badge badge--ok">Selected</span>' : App.icon('chevronRight', 16)) +
            '</button>';
        }).join('') + '</div>';
      }

      input.addEventListener('input', function () { draw(input.value); });
      draw('');

      function close(value) {
        backdrop.classList.remove('is-open');
        document.removeEventListener('keydown', onKey);
        window.setTimeout(function () {
          if (backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);
          resolve(value);
        }, 200);
      }
      function onKey(event) { if (event.key === 'Escape') close(null); }
      backdrop.addEventListener('click', function (event) {
        if (event.target === backdrop || event.target.closest('[data-act="cancel"]')) close(null);
        var pick = event.target.closest('[data-university]');
        if (pick) close(pick.getAttribute('data-university'));
      });
      document.addEventListener('keydown', onKey);
    });
  };

  document.addEventListener('DOMContentLoaded', function () {
    App.mountNav();
    document.querySelectorAll('[data-back]').forEach(function (btn) {
      btn.addEventListener('click', function (event) {
        event.preventDefault();
        if (window.history.length > 1) window.history.back();
        else window.location.href = btn.getAttribute('data-fallback') || App.homeHref();
      });
    });
  });
})();
