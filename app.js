/* ════════════════════════════════════════════════════════════════
   Daki Family Care Hospital & Diagnostics — Interactive Logic
   ════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ── 1. Verified Facility Data (3 Kaduna Locations) ──
  const BRANCHES = {
    highcost: {
      id: 'highcost',
      shortName: 'High Cost · Kaduna',
      name: 'Family Specialist Hospital & Maternity',
      type: 'Specialist Hospital & Maternity',
      status: 'Open 24/7',
      tagline: 'Full-service specialist hospital offering 24/7 maternity, antenatal care, surgery, emergency medicine, and in-house diagnostics.',
      address: 'No. 54 Bourmediene Road (King Hassan Rd), Narayi High Cost, Kaduna',
      landmark: 'Adjacent to Golden Orange Gate Hotel',
      hours: 'Open 24 Hours · 7 Days',
      phone: '+234 803 256 3124',
      phoneRaw: '+2348032563124',
      altPhone: '+234 806 330 8313',
      lat: 10.46469,
      lng: 7.44547,
      coordsText: '10.4647° N, 7.4455° E',
      services: [
        'Antenatal Care (ANC) & Maternity Delivery',
        'Specialist Consultation & General Medicine',
        'General & Obstetric Surgery (C-Section)',
        '24/7 Emergency & Trauma Care',
        'Clinical Laboratory & Ultrasound Scan',
        'HMO & Corporate Health Checkup'
      ]
    },
    manchok: {
      id: 'manchok',
      shortName: 'Manchok',
      name: 'Daki Medical & Diagnostic Center (Manchok)',
      type: 'Medical & Diagnostic Center',
      status: 'KADCHMA Accredited',
      tagline: 'Accredited primary healthcare and medical diagnostic center serving Manchok, Kaura LGA, and surrounding communities.',
      address: 'No. 27 Jankasa, Manchok, Kaura LGA, Kaduna State',
      landmark: 'Jankasa Road, Manchok Town Center',
      hours: 'Mon-Sat 7:30 AM to 8:00 PM, Urgent On-Call',
      phone: '+234 803 256 3124',
      phoneRaw: '+2348032563124',
      altPhone: '+234 806 330 8313',
      lat: 9.6870,
      lng: 8.5005,
      coordsText: '9.6870° N, 8.5005° E',
      services: [
        'Comprehensive Blood Chemistry & Pathology',
        'Obstetric & Abdominal Ultrasound Scan',
        'ECG & Cardiovascular Screening',
        'Malaria, Typhoid & Infectious Disease Panel',
        'Primary Care & KADCHMA Consultations',
        'Pre-Employment & School Medicals'
      ]
    },
    samaru: {
      id: 'samaru',
      shortName: 'Samaru Kataf',
      name: 'Daki Medical & Diagnostic Center (Samaru Kataf)',
      type: 'Medical & Diagnostic Center',
      status: 'Open Today',
      tagline: 'Trusted diagnostic laboratory and outpatient care center serving Samaru Kataf and Zangon Kataf LGA with rapid test turnaround.',
      address: 'Main Market Road, Samaru Kataf, Zangon Kataf LGA, Kaduna State',
      landmark: 'Samaru Kataf Town Center',
      hours: 'Mon-Sat 7:30 AM to 8:00 PM, Urgent On-Call',
      phone: '+234 806 330 8313',
      phoneRaw: '+2348063308313',
      altPhone: '+234 803 256 3124',
      lat: 9.7582,
      lng: 8.3831,
      coordsText: '9.7582° N, 8.3831° E',
      services: [
        'Clinical Laboratory & Microbiology',
        'Obstetric & Pelvic Ultrasound Scan',
        'Full Body & Wellness Health Checkup',
        'Malaria, Typhoid & Widal Rapid Panel',
        'Outpatient & Family Medicine Consultation',
        'Pre-Employment & School Medicals'
      ]
    }
  };

  const SERVICES_CATALOG = [
    {
      title: 'Antenatal Care (ANC), Delivery & Postnatal Maternity',
      desc: 'Dedicated obstetricians, modern delivery suites, neonatal monitoring, and safe caesarean section capability.',
      branches: ['highcost'],
      meta: '24/7 Maternity Team'
    },
    {
      title: '24/7 Emergency, Trauma & Inpatient Wards',
      desc: 'Immediate stabilization, acute care, IV therapy, and comfortable private & semi-private inpatient rooms.',
      branches: ['highcost'],
      meta: 'Immediate Triage'
    },
    {
      title: 'Clinical Pathology & Blood Chemistry Lab',
      desc: 'Full blood count, liver/kidney function, lipid profile, blood sugar, malaria, typhoid, and rapid microbiology.',
      branches: ['highcost', 'manchok', 'samaru'],
      meta: 'Same-Day Results'
    },
    {
      title: 'Digital Ultrasound & Obstetric Scanning',
      desc: 'High-resolution antenatal, pelvic, abdominal, and soft-tissue ultrasound imaging with clear clinical reports.',
      branches: ['highcost', 'manchok', 'samaru'],
      meta: '30 Min Turnaround'
    },
    {
      title: 'General & Specialist Surgery',
      desc: 'Elective and emergency surgical procedures with modern theatre monitoring and structured recovery care.',
      branches: ['highcost'],
      meta: 'By Appointment / Urgent'
    },
    {
      title: 'ECG, Blood Pressure & Cardiac Screening',
      desc: 'Electrocardiogram (ECG), hypertension management, and preventive cardiovascular risk screening.',
      branches: ['highcost', 'manchok'],
      meta: 'Walk-In or Booked'
    },
    {
      title: 'Primary Care, KADCHMA & HMO Consultations',
      desc: 'Family medicine, pediatric care, chronic disease follow-up, and seamless HMO & KADCHMA coverage.',
      branches: ['highcost', 'manchok', 'samaru'],
      meta: 'All Accredited Plans'
    }
  ];

  // Nearest facility quick points (only the 3 hospital/diagnostic locations)
  const KADUNA_AREAS = {
    narayi: { label: 'Narayi High Cost', lat: 10.46469, lng: 7.44547 },
    manchok: { label: 'Manchok', lat: 9.6870, lng: 8.5005 },
    'samaru-kataf': { label: 'Samaru Kataf', lat: 9.7582, lng: 8.3831 }
  };

  const TIME_SLOTS = ['08:30 AM', '10:00 AM', '11:30 AM', '01:30 PM', '03:00 PM', '04:30 PM'];

  // ── State ──
  let activeBranchId = 'highcost';
  let activeServiceFilter = 'all';
  let userDistances = {}; // branchId -> km number
  let map = null;
  let markers = {};

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let calYear = today.getFullYear();
  let calMonth = today.getMonth();
  let selectedDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  let selectedSlot = TIME_SLOTS[1];
  let lastBooking = null;

  // ── Helpers ──
  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function formatDateNice(date) {
    return date.toLocaleDateString('en-NG', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }

  // ── 0. Always Start at Top on Refresh + Breathing Brand Splash ──
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  if (window.location.hash) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  window.scrollTo(0, 0);
  window.addEventListener('load', () => window.scrollTo(0, 0));

  const splash = document.getElementById('brand-splash');
  if (splash) {
    const dismissSplash = () => splash.classList.add('hidden');
    setTimeout(dismissSplash, 1750);
    splash.addEventListener('click', dismissSplash);
  }

  // ── 2. Sticky Nav Scroll-Edge Hairline (checklist.md) ──
  const siteNav = document.getElementById('site-nav');
  const navLinks = Array.from(document.querySelectorAll('.nav-links .nav-link'));
  const navSections = ['care', 'directions', 'booking'].map(id => document.getElementById(id)).filter(Boolean);

  function handleScroll() {
    if (siteNav) siteNav.classList.toggle('scrolled', window.scrollY > 8);
    const y = window.scrollY + 140;
    let activeId = '';
    navSections.forEach(sec => {
      if (y >= sec.offsetTop) activeId = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
    });
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Animated count-up on the Brand Metrics Strip when scrolled into view
  const metricsStrip = document.getElementById('metrics-strip');
  if (metricsStrip && 'IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        metricsStrip.querySelectorAll('[data-count-to]').forEach(el => {
          const target = Number(el.dataset.countTo);
          const suffix = el.dataset.suffix || '';
          let cur = 0;
          const step = () => {
            cur++;
            el.textContent = `${cur}${suffix}`;
            if (cur < target) setTimeout(step, 85);
          };
          step();
        });
        obs.disconnect();
      });
    }, { threshold: 0.35 });
    obs.observe(metricsStrip);
  }

  // ── 3. Interactive Leaflet Map ──
  function initMap() {
    const mapEl = document.getElementById('hospital-map');
    if (!mapEl || typeof L === 'undefined') {
      if (mapEl) {
        mapEl.innerHTML = '<div style="padding:32px; color:var(--text-2); font-size:14px;">Interactive map requires an internet connection. Use the Google Maps / Apple Maps direction buttons to navigate directly.</div>';
      }
      return;
    }

    const start = BRANCHES[activeBranchId];
    map = L.map('hospital-map', {
      center: [start.lat, start.lng],
      zoom: 13,
      zoomControl: true,
      scrollWheelZoom: false
    });

    // Clean OpenStreetMap tiles (no API key required, crisp Kaduna street data)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(map);

    const order = ['highcost', 'manchok', 'samaru'];
    order.forEach((id, idx) => {
      const b = BRANCHES[id];
      const icon = createPinIcon(idx + 1, id === activeBranchId);
      const marker = L.marker([b.lat, b.lng], { icon })
        .addTo(map)
        .bindPopup(
          `<div style="font-family:-apple-system,sans-serif; min-width:190px;">
            <strong style="font-size:13.5px; color:#1d1d1f;">${b.name}</strong><br>
            <span style="font-size:12px; color:#6e6e73;">${b.address}</span><br>
            <a href="https://www.google.com/maps/dir/?api=1&destination=${b.lat},${b.lng}" target="_blank" rel="noopener noreferrer"
               style="display:inline-block; margin-top:6px; color:#0071e3; font-weight:600; font-size:12px; text-decoration:none;">
              Open Directions →
            </a>
          </div>`
        );
      marker.on('click', () => selectBranch(id, { fly: false }));
      markers[id] = marker;
    });
  }

  function createPinIcon(number, isActive) {
    return L.divIcon({
      className: '',
      html: `<div class="apple-pin ${isActive ? 'apple-pin--active' : ''}">${number}</div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 15],
      popupAnchor: [0, -16]
    });
  }

  function updateMapPins(fly) {
    if (!map || typeof L === 'undefined') return;
    const order = ['highcost', 'manchok', 'samaru'];
    order.forEach((id, idx) => {
      if (markers[id]) {
        markers[id].setIcon(createPinIcon(idx + 1, id === activeBranchId));
      }
    });
    const b = BRANCHES[activeBranchId];
    if (fly) {
      map.flyTo([b.lat, b.lng], 13, { duration: 0.7 });
    }
  }

  document.getElementById('map-overview-btn')?.addEventListener('click', () => {
    const btn = document.getElementById('map-overview-btn');
    const listPanel = document.getElementById('all-branches-list');
    const isHidden = !listPanel || listPanel.style.display === 'none';

    if (listPanel) {
      listPanel.style.display = isHidden ? 'block' : 'none';
      if (isHidden) {
        listPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
    if (btn) {
      btn.setAttribute('aria-expanded', String(isHidden));
      const label = btn.querySelector('span');
      if (label) label.textContent = isHidden ? 'Hide Locations List' : 'View All 3 Locations';
    }
    if (isHidden && map && typeof L !== 'undefined') {
      const bounds = L.latLngBounds(
        Object.values(BRANCHES).map(b => [b.lat, b.lng])
      );
      map.fitBounds(bounds, { padding: [48, 48] });
    }
  });

  // ── 4. Select Branch & Sync Entire Page ──
  function selectBranch(branchId, opts = { fly: true }) {
    if (!BRANCHES[branchId]) return;
    activeBranchId = branchId;
    const b = BRANCHES[branchId];

    // Update hero segmented control
    document.querySelectorAll('#branch-seg button').forEach(btn => {
      const isMatch = btn.dataset.branch === branchId;
      btn.classList.toggle('active--black', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });

    // Update map overlay chip & detail panel
    const mapChip = document.querySelector('#map-active-chip span:last-child');
    if (mapChip) mapChip.textContent = b.shortName;

    document.getElementById('detail-status-tag').textContent = b.status;
    document.getElementById('detail-type-tag').textContent = b.type;
    document.getElementById('detail-name').textContent = b.name;
    document.getElementById('detail-tagline').textContent = b.tagline;
    document.getElementById('detail-address').textContent = b.address;
    document.getElementById('detail-landmark').textContent = b.landmark;
    document.getElementById('detail-hours').textContent = b.hours;
    document.getElementById('detail-phone').textContent = b.phone;
    document.getElementById('detail-coords').textContent = b.coordsText;

    const gmapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${b.lat},${b.lng}`;
    const amapsUrl = `https://maps.apple.com/?daddr=${b.lat},${b.lng}`;
    document.getElementById('detail-gmaps').href = gmapsUrl;
    document.getElementById('detail-amaps').href = amapsUrl;
    document.getElementById('detail-call').href = `tel:${b.phoneRaw}`;

    // Sync emergency sheet route link
    const emRoute = document.getElementById('emergency-nearest-route');
    if (emRoute) {
      emRoute.href = gmapsUrl;
      document.getElementById('emergency-route-title').textContent = `Fastest Route to ${b.shortName}`;
      document.getElementById('emergency-route-sub').textContent = b.address;
    }

    // Update locator status line
    const statusEl = document.getElementById('locator-status');
    const dist = userDistances[branchId];
    const distText = typeof dist === 'number'
      ? `~${dist.toFixed(1)} km from your selected point`
      : 'Pick your nearest facility above or use GPS';
    statusEl.innerHTML = `
      <span>Selected: <strong>${b.name}</strong>, ${b.hours}</span>
      <span class="tnum" id="nearest-distance-badge">${distText}</span>
    `;

    // Keep booking form branch unselected unless user explicitly clicks "Book Here"
    updateMapPins(opts.fly !== false);
    renderAllBranchesList();
    updateBookingSummary();
  }

  document.getElementById('branch-seg')?.addEventListener('click', e => {
    const btn = e.target.closest('button[data-branch]');
    if (!btn) return;
    selectBranch(btn.dataset.branch);
  });

  // Render unified 3-branch comparison list
  function renderAllBranchesList() {
    const container = document.getElementById('all-branches-list');
    if (!container) return;

    const sortedIds = Object.keys(BRANCHES).sort((a, b) => {
      if (typeof userDistances[a] === 'number' && typeof userDistances[b] === 'number') {
        return userDistances[a] - userDistances[b];
      }
      return 0;
    });

    const nearestId = Object.keys(userDistances).length ? sortedIds[0] : null;

    container.innerHTML = sortedIds.map((id, i) => {
      const b = BRANCHES[id];
      const isSelected = id === activeBranchId;
      const dist = userDistances[id];
      const distBadge = typeof dist === 'number'
        ? `<span class="tag ${id === nearestId ? 'tag--live' : ''} tnum">${id === nearestId ? 'Nearest · ' : ''}${dist.toFixed(1)} km</span>`
        : '';

      return `
        <div class="panel-row panel-row--interactive ${isSelected ? 'panel-row--selected' : ''}" data-pick-branch="${id}" tabindex="0" role="button">
          <div>
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <span style="font-size:16px; font-weight:650; letter-spacing:-0.01em;">${b.name}</span>
              ${isSelected ? '<span class="tag tag--accent">Selected</span>' : ''}
              ${distBadge}
            </div>
            <p style="margin-top:4px; font-size:13.5px; color:var(--text-2);">${b.address} · <span class="tnum">${b.hours}</span></p>
          </div>
          <div class="locations-list-meta">
            <a href="https://www.google.com/maps/dir/?api=1&destination=${b.lat},${b.lng}" target="_blank" rel="noopener noreferrer" class="btn btn-directions btn-sm" onclick="event.stopPropagation();">Directions</a>
            <button type="button" class="btn btn-primary btn-sm" data-book-branch="${id}">Book Here</button>
          </div>
        </div>
      `;
    }).join('');
  }

  document.getElementById('all-branches-list')?.addEventListener('click', e => {
    const bookBtn = e.target.closest('button[data-book-branch]');
    if (bookBtn) {
      e.stopPropagation();
      const bId = bookBtn.dataset.bookBranch;
      selectBranch(bId);
      const bookBranch = document.getElementById('book-branch');
      if (bookBranch) {
        bookBranch.value = bId;
        populateBookingServices(bId);
        updateBookingSummary();
      }
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const row = e.target.closest('[data-pick-branch]');
    if (row) {
      selectBranch(row.dataset.pickBranch);
    }
  });

  // ── 5. Nearest Location Finder (GPS + Manual Kaduna Area Fallback) ──
  function computeNearestFromPoint(lat, lng, sourceLabel) {
    let bestId = 'highcost';
    let bestDist = Infinity;

    Object.values(BRANCHES).forEach(b => {
      const d = haversineKm(lat, lng, b.lat, b.lng);
      userDistances[b.id] = d;
      if (d < bestDist) {
        bestDist = d;
        bestId = b.id;
      }
    });

    selectBranch(bestId, { fly: true });
    const badge = document.getElementById('nearest-distance-badge');
    if (badge) {
      badge.innerHTML = `<strong>Nearest to ${sourceLabel}:</strong> ${BRANCHES[bestId].shortName} (~${bestDist.toFixed(1)} km)`;
    }
  }

  document.getElementById('locate-me-btn')?.addEventListener('click', () => {
    const btn = document.getElementById('locate-me-btn');
    const badge = document.getElementById('nearest-distance-badge');
    if (!navigator.geolocation) {
      if (badge) badge.textContent = 'GPS unavailable — tap your Kaduna neighborhood above.';
      return;
    }
    btn.textContent = 'Locating…';
    navigator.geolocation.getCurrentPosition(
      pos => {
        const acc = Math.round(pos.coords.accuracy || 0);
        // Desktop browsers in Nigeria often fall back to coarse ISP/IP geolocation (> 5 km accuracy),
        // which can place a Kaduna metropolis user in Southern Kaduna or Abuja.
        if (acc > 5000) {
          btn.textContent = 'Use GPS Location';
          const accKm = (acc / 1000).toFixed(0);
          if (badge) {
            badge.innerHTML = `<strong style="color:#c71f16;">Approximate ISP location (±${accKm} km).</strong> Pick your nearest facility above.`;
          }
          document.getElementById('area-pills')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }
        btn.textContent = 'Nearest Found ✓';
        computeNearestFromPoint(pos.coords.latitude, pos.coords.longitude, `GPS (±${acc} m)`);
        setTimeout(() => { btn.textContent = 'Use GPS Location'; }, 2400);
      },
      () => {
        btn.textContent = 'Use GPS Location';
        if (badge) badge.textContent = 'Location permission denied — tap your Kaduna neighborhood above.';
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  });

  function pickArea(key) {
    if (!key || !KADUNA_AREAS[key]) return;
    const area = KADUNA_AREAS[key];
    document.querySelectorAll('#area-pills .area-pill').forEach(p => {
      p.classList.toggle('active', p.dataset.area === key);
    });
    const sel = document.getElementById('area-quick-select');
    if (sel && sel.value !== key) sel.value = key;
    computeNearestFromPoint(area.lat, area.lng, area.label);
  }

  document.getElementById('area-quick-select')?.addEventListener('change', e => {
    pickArea(e.target.value);
  });

  document.getElementById('area-pills')?.addEventListener('click', e => {
    const pill = e.target.closest('button[data-area]');
    if (!pill) return;
    pickArea(pill.dataset.area);
  });

  // Hero glass bar & showcase jump links
  document.querySelectorAll('[data-jump-branch]').forEach(el => {
    el.addEventListener('click', () => {
      selectBranch(el.dataset.jumpBranch, { fly: true });
      document.getElementById('directions')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // ── 6. Services Unified List ──
  function renderServices() {
    const list = document.getElementById('services-list');
    if (!list) return;

    const filtered = SERVICES_CATALOG.filter(item =>
      activeServiceFilter === 'all' || item.branches.includes(activeServiceFilter)
    );

    list.innerHTML = filtered.map(item => {
      const branchLabels = item.branches.map(id => BRANCHES[id].shortName).join(' · ');
      const targetBranch = activeServiceFilter !== 'all' ? activeServiceFilter : item.branches[0];
      return `
        <div class="panel-row">
          <div class="service-info">
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
            <div style="margin-top:8px; display:flex; gap:6px; flex-wrap:wrap;">
              <span class="tag">${branchLabels}</span>
              <span class="tag tag--accent">${item.meta}</span>
            </div>
          </div>
          <div class="service-right">
            <button type="button" class="btn btn-subtle btn-sm"
              data-quick-book-branch="${targetBranch}"
              data-quick-book-service="${item.title}">
              Book →
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  document.getElementById('service-filter-seg')?.addEventListener('click', e => {
    const btn = e.target.closest('button[data-filter]');
    if (!btn) return;
    activeServiceFilter = btn.dataset.filter;
    document.querySelectorAll('#service-filter-seg button').forEach(b =>
      b.classList.toggle('active', b === btn)
    );
    renderServices();
  });

  document.getElementById('services-list')?.addEventListener('click', e => {
    const btn = e.target.closest('button[data-quick-book-branch]');
    if (!btn) return;
    const branchId = btn.dataset.quickBookBranch;
    selectBranch(branchId);
    const svcSelect = document.getElementById('book-service');
    if (svcSelect) {
      // Match closest service option
      const desired = btn.dataset.quickBookService.toLowerCase();
      const match = Array.from(svcSelect.options).find(o =>
        o.value.toLowerCase().includes(desired.slice(0, 10))
      );
      if (match) svcSelect.value = match.value;
    }
    updateBookingSummary();
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  });

  // ── 7. Interactive Booking Calendar & Inline Validation ──
  function renderCalendar() {
    const monthLabel = document.getElementById('cal-month-label');
    const daysEl = document.getElementById('cal-days');
    if (!monthLabel || !daysEl) return;

    const firstDay = new Date(calYear, calMonth, 1);
    const startWeekday = firstDay.getDay();
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

    monthLabel.textContent = firstDay.toLocaleDateString('en-NG', {
      month: 'long',
      year: 'numeric'
    });

    let html = '';
    for (let i = 0; i < startWeekday; i++) {
      html += '<div></div>';
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const cellDate = new Date(calYear, calMonth, day);
      const isPast = cellDate < today;
      const isToday = cellDate.getTime() === today.getTime();
      const isSelected = selectedDate && cellDate.getTime() === selectedDate.getTime();

      html += `
        <button type="button"
          class="cal-day ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''}"
          data-day="${day}"
          ${isPast ? 'disabled' : ''}
          aria-pressed="${isSelected}">
          ${day}
        </button>
      `;
    }

    daysEl.innerHTML = html;
  }

  function renderTimeSlots() {
    const el = document.getElementById('time-slots');
    if (!el) return;
    el.innerHTML = TIME_SLOTS.map(slot => `
      <button type="button" class="slot-btn ${slot === selectedSlot ? 'active' : ''}" data-slot="${slot}">
        ${slot}
      </button>
    `).join('');
  }

  document.getElementById('cal-prev')?.addEventListener('click', () => {
    const prev = new Date(calYear, calMonth - 1, 1);
    const minMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    if (prev < minMonth) return;
    calYear = prev.getFullYear();
    calMonth = prev.getMonth();
    renderCalendar();
  });

  document.getElementById('cal-next')?.addEventListener('click', () => {
    const next = new Date(calYear, calMonth + 1, 1);
    calYear = next.getFullYear();
    calMonth = next.getMonth();
    renderCalendar();
  });

  document.getElementById('cal-days')?.addEventListener('click', e => {
    const btn = e.target.closest('button.cal-day:not(:disabled)');
    if (!btn) return;
    selectedDate = new Date(calYear, calMonth, Number(btn.dataset.day));
    renderCalendar();
    updateBookingSummary();
  });

  document.getElementById('time-slots')?.addEventListener('click', e => {
    const btn = e.target.closest('button.slot-btn');
    if (!btn) return;
    selectedSlot = btn.dataset.slot;
    renderTimeSlots();
    updateBookingSummary();
  });

  const ALL_SERVICES = [
    'Antenatal Care (ANC) & Maternity Delivery',
    'Specialist Consultation & General Medicine',
    'General & Obstetric Surgery (C-Section)',
    '24/7 Emergency & Trauma Care',
    'Clinical Laboratory & Blood Chemistry',
    'Obstetric & Abdominal Ultrasound Scan',
    'ECG & Cardiovascular Screening',
    'Malaria, Typhoid & Infectious Disease Panel',
    'Full Body Health Checkup & Medicals'
  ];

  function populateBookingServices(branchId) {
    const select = document.getElementById('book-service');
    if (!select) return;
    const list = branchId && BRANCHES[branchId] ? BRANCHES[branchId].services : ALL_SERVICES;
    select.innerHTML = '<option value="">Select a service…</option>' +
      list.map(s => `<option value="${s}">${s}</option>`).join('');
  }

  document.getElementById('book-branch')?.addEventListener('change', e => {
    populateBookingServices(e.target.value);
    if (e.target.value) selectBranch(e.target.value, { fly: false });
    validateBranch();
    updateBookingSummary();
  });

  document.getElementById('book-service')?.addEventListener('change', () => {
    validateService();
    updateBookingSummary();
  });

  function updateBookingSummary() {
    const el = document.getElementById('booking-live-summary');
    const branchId = document.getElementById('book-branch')?.value || '';
    const service = document.getElementById('book-service')?.value || '';
    if (!el) return;
    if (!branchId || !service) {
      el.innerHTML = `Selected slot: <strong>${formatDateNice(selectedDate)}</strong> at <strong>${selectedSlot}</strong>. Choose a facility and service above.`;
      return;
    }
    el.innerHTML = `<strong>${BRANCHES[branchId].shortName}</strong> · ${service}<br>${formatDateNice(selectedDate)} at <strong>${selectedSlot}</strong>`;
  }

  // Inline validation (not just on submit)
  const branchInput = document.getElementById('book-branch');
  const serviceInput = document.getElementById('book-service');
  const nameInput = document.getElementById('book-name');
  const phoneInput = document.getElementById('book-phone');
  const errBranch = document.getElementById('err-branch');
  const errService = document.getElementById('err-service');
  const errName = document.getElementById('err-name');
  const errPhone = document.getElementById('err-phone');

  function validateBranch() {
    const ok = Boolean(branchInput?.value);
    branchInput?.classList.toggle('invalid', !ok);
    if (errBranch) errBranch.textContent = ok ? '' : 'Please select a facility location.';
    return ok;
  }

  function validateService() {
    const ok = Boolean(serviceInput?.value);
    serviceInput?.classList.toggle('invalid', !ok);
    if (errService) errService.textContent = ok ? '' : 'Please select a service.';
    return ok;
  }

  function validateName() {
    const val = nameInput.value.trim();
    const ok = val.length >= 2;
    nameInput.classList.toggle('invalid', !ok);
    errName.textContent = ok ? '' : 'Please enter the patient’s full name.';
    return ok;
  }

  function validatePhone() {
    const digits = phoneInput.value.replace(/\D/g, '');
    const ok = digits.length >= 10 && digits.length <= 15;
    phoneInput.classList.toggle('invalid', !ok);
    errPhone.textContent = ok ? '' : 'Enter a valid phone number (e.g. 0803 256 3124).';
    return ok;
  }

  nameInput?.addEventListener('blur', validateName);
  phoneInput?.addEventListener('blur', validatePhone);

  // Mobile 2-step booking: validate patient info first, then pop up Calendar & Time Picker
  const bookingPanelEl = document.querySelector('.booking-panel');
  const bookingCalCol = document.getElementById('booking-cal-col');

  document.getElementById('mobile-pick-date-btn')?.addEventListener('click', () => {
    const okBranch = validateBranch();
    const okService = validateService();
    const okName = validateName();
    const okPhone = validatePhone();
    if (!okBranch || !okService || !okName || !okPhone) return;

    bookingPanelEl?.classList.add('cal-revealed');
    bookingCalCol?.classList.add('mobile-open');
    bookingCalCol?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.getElementById('mobile-confirm-booking-btn')?.addEventListener('click', () => {
    document.getElementById('booking-form')?.requestSubmit();
  });

  document.getElementById('booking-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const okBranch = validateBranch();
    const okService = validateService();
    const okName = validateName();
    const okPhone = validatePhone();
    if (!okBranch || !okService || !okName || !okPhone) return;

    const branchId = document.getElementById('book-branch').value;
    const branch = BRANCHES[branchId];
    const service = document.getElementById('book-service').value;
    const ref = `DK-${selectedDate.getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;

    lastBooking = {
      ref,
      patient: nameInput.value.trim(),
      phone: phoneInput.value.trim(),
      branch,
      service,
      date: new Date(selectedDate.getTime()),
      slot: selectedSlot
    };

    document.getElementById('confirm-ref').textContent = ref;
    document.getElementById('confirm-details').innerHTML = `
      <strong>${lastBooking.patient}</strong> (${lastBooking.phone})<br>
      <strong>${branch.name}</strong> · ${service}<br>
      <span class="tnum">${formatDateNice(lastBooking.date)} at ${lastBooking.slot}</span><br>
      Address: ${branch.address}
    `;
    document.getElementById('confirm-directions-link').href =
      `https://www.google.com/maps/dir/?api=1&destination=${branch.lat},${branch.lng}`;

    document.getElementById('booking-form-container').style.display = 'none';
    document.getElementById('booking-confirm').classList.add('visible');

    // Save appointment to Patient Portal history if signed in (or matched by phone)
    savePortalAppointment(lastBooking);
  });

  document.getElementById('book-another-btn')?.addEventListener('click', () => {
    document.getElementById('booking-confirm').classList.remove('visible');
    document.getElementById('booking-form-container').style.display = '';
  });

  // Download .ics calendar file
  document.getElementById('download-ics-btn')?.addEventListener('click', () => {
    if (!lastBooking) return;
    const d = lastBooking.date;
    const [timePart, ampm] = lastBooking.slot.split(' ');
    let [hh, mm] = timePart.split(':').map(Number);
    if (ampm === 'PM' && hh !== 12) hh += 12;
    if (ampm === 'AM' && hh === 12) hh = 0;

    const start = new Date(d.getFullYear(), d.getMonth(), d.getDate(), hh, mm);
    const end = new Date(start.getTime() + 45 * 60000);
    const fmt = dt => dt.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Daki Family Care Hospital//Booking//EN',
      'BEGIN:VEVENT',
      `UID:${lastBooking.ref}@dakifamilycare.ng`,
      `DTSTAMP:${fmt(new Date())}`,
      `DTSTART:${fmt(start)}`,
      `DTEND:${fmt(end)}`,
      `SUMMARY:${lastBooking.service} — ${lastBooking.branch.name}`,
      `LOCATION:${lastBooking.branch.address}`,
      `DESCRIPTION:Ref ${lastBooking.ref} | Patient: ${lastBooking.patient} | Phone: ${lastBooking.branch.phone}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Daki-Appointment-${lastBooking.ref}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  // ── 8. Interruptible Liquid Glass Emergency Sheet ──
  const scrim = document.getElementById('emergency-scrim');
  const closeBtn = document.getElementById('close-emergency-btn');

  function openEmergency() {
    if (!scrim) return;
    scrim.classList.add('open');
    scrim.setAttribute('aria-hidden', 'false');
    closeBtn?.focus();
  }

  function closeEmergency() {
    if (!scrim) return;
    scrim.classList.remove('open');
    scrim.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('[data-open-emergency]').forEach(btn => {
    btn.addEventListener('click', openEmergency);
  });

  closeBtn?.addEventListener('click', closeEmergency);
  scrim?.addEventListener('click', e => {
    if (e.target === scrim) closeEmergency();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && scrim?.classList.contains('open')) {
      closeEmergency();
    }
  });

  // ── 9. Privacy-First Patient Portal (Pre-Registration + Phone/Email Sign-In) ──
  const PORTAL_ACCOUNTS_KEY = 'fc_patient_portal_accounts_v1';
  const PORTAL_SESSION_KEY = 'fc_patient_portal_session_v1';
  const portalScrim = document.getElementById('portal-scrim');
  const portalBody = document.getElementById('portal-body');
  const openPortalBtn = document.getElementById('open-portal-btn');
  const closePortalBtn = document.getElementById('close-portal-btn');
  let portalAuthTab = 'signin'; // 'signin' | 'register'

  function loadPortalAccounts() {
    try { return JSON.parse(localStorage.getItem(PORTAL_ACCOUNTS_KEY) || '[]'); } catch (_) { return []; }
  }
  function savePortalAccounts(list) {
    try { localStorage.setItem(PORTAL_ACCOUNTS_KEY, JSON.stringify(list)); } catch (_) {}
  }
  function getPortalSession() {
    try { return JSON.parse(sessionStorage.getItem(PORTAL_SESSION_KEY) || 'null'); } catch (_) { return null; }
  }
  function setPortalSession(acc) {
    try {
      if (acc) sessionStorage.setItem(PORTAL_SESSION_KEY, JSON.stringify(acc));
      else sessionStorage.removeItem(PORTAL_SESSION_KEY);
    } catch (_) {}
    if (openPortalBtn) {
      openPortalBtn.textContent = acc ? `My Account (${acc.name.split(' ')[0]})` : 'Login / Sign Up';
    }
  }

  function savePortalAppointment(booking) {
    const accounts = loadPortalAccounts();
    const sess = getPortalSession();
    const cleanPhone = (booking.phone || '').replace(/\D/g, '');
    const target = accounts.find(a =>
      (sess && a.id === sess.id) || (cleanPhone && (a.phone || '').replace(/\D/g, '') === cleanPhone)
    );
    if (!target) return;
    target.appointments = target.appointments || [];
    target.appointments.unshift({
      ref: booking.ref,
      branchName: booking.branch.shortName,
      branchLat: booking.branch.lat,
      branchLng: booking.branch.lng,
      service: booking.service,
      date: formatDateNice(booking.date),
      slot: booking.slot
    });
    savePortalAccounts(accounts);
    if (sess && sess.id === target.id) setPortalSession(target);
  }

  function calcAgeYears(dobStr) {
    if (!dobStr) return '';
    const dob = new Date(dobStr + 'T00:00:00');
    if (isNaN(dob.getTime())) return '';
    const now = new Date();
    let y = now.getFullYear() - dob.getFullYear();
    const m = now.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) y--;
    return y >= 0 ? `${y} yrs` : '';
  }

  function renderPortal() {
    if (!portalBody) return;
    const sess = getPortalSession();

    // Signed-In Patient View (Strictly patient-safe info — ZERO confidential medical records!)
    if (sess) {
      const accounts = loadPortalAccounts();
      const fresh = accounts.find(a => a.id === sess.id) || sess;
      const b = BRANCHES[fresh.branchId] || BRANCHES.highcost;
      const appts = fresh.appointments || [];

      portalBody.innerHTML = `
        <div class="portal-card">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
            <div>
              <strong style="font-size:16px; color:var(--text);">${fresh.name}</strong>
              <div style="font-size:12.5px; color:var(--text-2);" class="tnum">${fresh.phone}${fresh.email ? ` · ${fresh.email}` : ''}</div>
            </div>
            <span class="tag ${fresh.finalized ? 'tag--live' : 'tag--magenta'}">${fresh.finalized ? 'Verified Patient' : 'Pending Hospital Finalization'}</span>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:4px; font-size:12.5px; color:var(--text-2);" class="tnum">
            <span class="tag tag--accent">Ref: ${fresh.id}</span>
            <span class="tag">Branch: ${b.shortName}</span>
          </div>
          ${!fresh.finalized ? `
            <p style="font-size:12.5px; color:var(--text-2); margin-top:4px; line-height:1.5;">
              Present your pre-registration reference (<strong class="tnum">${fresh.id}</strong>) at the Front Desk on your next visit to finalize your official hospital Patient ID.
            </p>
          ` : ''}
        </div>

        <div class="portal-card">
          <div style="display:flex; align-items:center; justify-content:space-between;">
            <strong style="font-size:14px;">Upcoming Appointments</strong>
            <button type="button" class="btn btn-primary btn-sm" id="portal-book-now">Book Visit</button>
          </div>
          ${appts.length ? appts.slice(0, 4).map(a => `
            <div style="padding-top:8px; margin-top:4px; border-top:1px solid var(--hairline); display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; font-size:13px;">
              <div>
                <strong>${a.service}</strong> · ${a.branchName}
                <div style="font-size:12px; color:var(--text-2);" class="tnum">${a.date} at ${a.slot} · Ref ${a.ref}</div>
              </div>
              <a href="https://www.google.com/maps/dir/?api=1&destination=${a.branchLat},${a.branchLng}" target="_blank" rel="noopener noreferrer" class="btn btn-subtle btn-sm">Directions</a>
            </div>
          `).join('') : '<div style="font-size:13px; color:var(--text-3);">No upcoming appointments scheduled yet.</div>'}
        </div>

        <div class="portal-card">
          <strong style="font-size:14px;">Home Branch &amp; Quick Contact</strong>
          <div style="font-size:13px; color:var(--text-2);">${b.name}, ${b.address}</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:4px;">
            <a href="https://www.google.com/maps/dir/?api=1&destination=${b.lat},${b.lng}" target="_blank" rel="noopener noreferrer" class="btn btn-subtle btn-sm">Branch Directions</a>
            <a href="tel:${b.phoneRaw}" class="btn btn-subtle btn-sm tnum">Call ${b.phone}</a>
            <button type="button" class="btn btn-subtle btn-sm" id="portal-signout-btn" style="margin-left:auto;">Sign Out</button>
          </div>
        </div>
      `;

      document.getElementById('portal-book-now')?.addEventListener('click', () => {
        closePortal();
        selectBranch(fresh.branchId, { fly: false });
        if (nameInput) nameInput.value = fresh.name;
        if (phoneInput) phoneInput.value = fresh.phone;
        document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
      });

      document.getElementById('portal-signout-btn')?.addEventListener('click', () => {
        setPortalSession(null);
        renderPortal();
      });
      return;
    }

    // Signed-Out Views: Login (default) | Create Account | Forgot Password
    const portalTitle = document.getElementById('portal-title');
    if (portalTitle) {
      portalTitle.textContent = portalAuthTab === 'register'
        ? 'Create Your Account'
        : (portalAuthTab === 'forgot' ? 'Reset Your Password' : 'Login to Your Account');
    }

    if (portalAuthTab === 'forgot') {
      portalBody.innerHTML = `
        <form id="portal-forgot-form" class="form-stack">
          <div>
            <label class="field-label" for="pf-identifier">Registered Phone Number or Email</label>
            <input id="pf-identifier" class="input" required placeholder="e.g. 0803 000 0000 or name@email.com">
          </div>
          <div>
            <label class="field-label" for="pf-new-pin">New Password / PIN (min. 4 characters)</label>
            <input id="pf-new-pin" type="password" minlength="4" class="input" required placeholder="Enter new password or PIN">
          </div>
          <div class="field-error" id="pf-err" aria-live="polite"></div>
          <button type="submit" class="btn btn-primary" style="width:100%;">Reset Password →</button>
        </form>
        <div style="text-align:center; font-size:13px; color:var(--text-2); margin-top:4px;">
          Remembered your password? <button type="button" data-ptab="signin" style="background:none; border:none; color:var(--accent-link); font-weight:650; cursor:pointer;">Back to Login</button>
        </div>
      `;
    } else if (portalAuthTab === 'register') {
      portalBody.innerHTML = `
        <form id="portal-register-form" class="form-stack">
          <div class="portal-grid-2">
            <div>
              <label class="field-label" for="pr-name">Full Name</label>
              <input id="pr-name" class="input" required placeholder="Full legal name">
            </div>
            <div>
              <label class="field-label" for="pr-dob">Date of Birth</label>
              <input id="pr-dob" type="date" class="input tnum" required>
            </div>
          </div>
          <div class="portal-grid-2">
            <div>
              <label class="field-label" for="pr-phone">Phone Number</label>
              <input id="pr-phone" type="tel" class="input tnum" required placeholder="0803 000 0000">
            </div>
            <div>
              <label class="field-label" for="pr-email">Email Address</label>
              <input id="pr-email" type="email" class="input" required placeholder="name@email.com">
            </div>
          </div>
          <div>
            <label class="field-label" for="pr-address">Residential Address</label>
            <input id="pr-address" class="input" required placeholder="House No., Street, Area, Kaduna">
          </div>
          <div class="portal-grid-2">
            <div>
              <label class="field-label" for="pr-branch">Preferred Branch</label>
              <select id="pr-branch" class="input" required>
                <option value="">Select preferred branch…</option>
                <option value="highcost">Narayi High Cost, Kaduna</option>
                <option value="manchok">Manchok Diagnostic Center</option>
                <option value="samaru">Samaru Kataf Diagnostic Center</option>
              </select>
            </div>
            <div>
              <label class="field-label" for="pr-pin">Create Password / PIN</label>
              <input id="pr-pin" type="password" minlength="4" class="input" required placeholder="Min. 4 characters">
            </div>
          </div>
          <div class="field-error" id="pr-err" aria-live="polite"></div>
          <button type="submit" class="btn btn-primary" style="width:100%;">Create Account →</button>
        </form>
        <div style="text-align:center; font-size:13px; color:var(--text-2); margin-top:4px;">
          Already have an account? <button type="button" data-ptab="signin" style="background:none; border:none; color:var(--accent-link); font-weight:650; cursor:pointer;">Login</button>
        </div>
      `;
    } else {
      portalBody.innerHTML = `
        <form id="portal-signin-form" class="form-stack">
          <div>
            <label class="field-label" for="ps-identifier">Phone Number or Email Address</label>
            <input id="ps-identifier" class="input" required placeholder="e.g. 0803 000 0000 or name@email.com">
          </div>
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <label class="field-label" for="ps-pin" style="margin-bottom:0;">Password / PIN</label>
              <button type="button" data-ptab="forgot" style="background:none; border:none; font-size:12px; font-weight:600; color:var(--accent-link); cursor:pointer;">Forgot Password?</button>
            </div>
            <input id="ps-pin" type="password" class="input" required placeholder="Enter your password or PIN">
          </div>
          <div class="field-error" id="ps-err" aria-live="polite"></div>
          <button type="submit" class="btn btn-primary" style="width:100%;">Login →</button>
        </form>
        <div style="text-align:center; font-size:13px; color:var(--text-2); margin-top:6px;">
          New patient? <button type="button" data-ptab="register" style="background:none; border:none; color:var(--accent-link); font-weight:650; cursor:pointer;">Create an account</button>
        </div>
      `;
    }

    portalBody.querySelectorAll('[data-ptab]').forEach(btn => {
      btn.addEventListener('click', () => {
        portalAuthTab = btn.dataset.ptab;
        renderPortal();
      });
    });

    document.getElementById('portal-forgot-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const rawId = document.getElementById('pf-identifier').value.trim().toLowerCase();
      const cleanDigits = rawId.replace(/\D/g, '');
      const newPin = document.getElementById('pf-new-pin').value.trim();
      const accounts = loadPortalAccounts();
      const match = accounts.find(a =>
        (cleanDigits.length >= 7 && (a.phone || '').replace(/\D/g, '') === cleanDigits) ||
        (a.email && a.email.toLowerCase() === rawId)
      );
      if (!match) {
        document.getElementById('pf-err').textContent = 'No account found with that phone number or email address.';
        return;
      }
      match.pin = newPin;
      savePortalAccounts(accounts);
      portalAuthTab = 'signin';
      renderPortal();
      const errEl = document.getElementById('ps-err');
      if (errEl) {
        errEl.style.color = '#1b7a33';
        errEl.textContent = 'Password updated successfully. You can now login.';
      }
    });

    document.getElementById('portal-signin-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const rawId = document.getElementById('ps-identifier').value.trim().toLowerCase();
      const cleanDigits = rawId.replace(/\D/g, '');
      const pin = document.getElementById('ps-pin').value.trim();
      const accounts = loadPortalAccounts();
      const match = accounts.find(a => {
        const phoneMatch = cleanDigits.length >= 7 && (a.phone || '').replace(/\D/g, '') === cleanDigits;
        const emailMatch = a.email && a.email.toLowerCase() === rawId;
        return (phoneMatch || emailMatch) && a.pin === pin;
      });
      if (!match) {
        document.getElementById('ps-err').textContent = 'Account not found or PIN incorrect. New patients can create an account in the next tab.';
        return;
      }
      setPortalSession(match);
      renderPortal();
    });

    document.getElementById('portal-register-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('pr-name').value.trim();
      const dob = document.getElementById('pr-dob').value;
      const phone = document.getElementById('pr-phone').value.trim();
      const email = document.getElementById('pr-email').value.trim();
      const address = document.getElementById('pr-address').value.trim();
      const branchId = document.getElementById('pr-branch').value;
      const pin = document.getElementById('pr-pin').value.trim();

      const accounts = loadPortalAccounts();
      const cleanPhone = phone.replace(/\D/g, '');
      if (accounts.some(a => (a.phone || '').replace(/\D/g, '') === cleanPhone || (a.email && a.email.toLowerCase() === email.toLowerCase()))) {
        document.getElementById('pr-err').textContent = 'An account with this phone number or email already exists. Please login.';
        return;
      }

      const acc = {
        id: `DK-PRE-${String(1000 + Math.floor(Math.random() * 9000))}`,
        name,
        dob,
        ageLabel: calcAgeYears(dob),
        phone,
        email,
        address,
        branchId,
        pin,
        finalized: false,
        appointments: []
      };
      accounts.unshift(acc);
      savePortalAccounts(accounts);
      setPortalSession(acc);
      renderPortal();
    });
  }

  function openPortal() {
    if (!portalScrim) return;
    renderPortal();
    portalScrim.classList.add('open');
    portalScrim.setAttribute('aria-hidden', 'false');
    closePortalBtn?.focus();
  }

  function closePortal() {
    if (!portalScrim) return;
    portalScrim.classList.remove('open');
    portalScrim.setAttribute('aria-hidden', 'true');
  }

  openPortalBtn?.addEventListener('click', openPortal);
  closePortalBtn?.addEventListener('click', closePortal);
  portalScrim?.addEventListener('click', e => { if (e.target === portalScrim) closePortal(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && portalScrim?.classList.contains('open')) closePortal();
  });

  // Mobile Side Drawer Navigation
  const drawerScrim = document.getElementById('drawer-scrim');
  const openDrawerBtn = document.getElementById('open-drawer-btn');
  const closeDrawerBtn = document.getElementById('close-drawer-btn');

  function openDrawer() {
    if (!drawerScrim) return;
    drawerScrim.classList.add('open');
    drawerScrim.setAttribute('aria-hidden', 'false');
    openDrawerBtn?.setAttribute('aria-expanded', 'true');
  }
  function closeDrawer() {
    if (!drawerScrim) return;
    drawerScrim.classList.remove('open');
    drawerScrim.setAttribute('aria-hidden', 'true');
    openDrawerBtn?.setAttribute('aria-expanded', 'false');
  }

  openDrawerBtn?.addEventListener('click', openDrawer);
  closeDrawerBtn?.addEventListener('click', closeDrawer);
  drawerScrim?.addEventListener('click', e => { if (e.target === drawerScrim) closeDrawer(); });
  document.querySelectorAll('.drawer-link').forEach(link => link.addEventListener('click', closeDrawer));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawerScrim?.classList.contains('open')) closeDrawer(); });

  // Restore button label if already signed in
  setPortalSession(getPortalSession());

  // ── Boot ──
  populateBookingServices('');
  renderCalendar();
  renderTimeSlots();
  initMap();
  selectBranch(activeBranchId, { fly: false });
})();
