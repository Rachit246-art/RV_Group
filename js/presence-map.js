/* ==========================================================================
   RV GLOBAL PETROLEUM - RADIAL INDIA-HUB INTERACTIVE GLOBAL PRESENCE MAP
   Central Hub: India (Mumbai & Bangalore) with curved directional corridors
   to London (UK), Dubai (UAE), Johannesburg (SA), and Wellington (NZ).
   ========================================================================== */

(function () {
  const FLAG_SVGS = {
    gb: '<svg width="20" height="14" viewBox="0 0 60 40" aria-hidden="true" style="border-radius:2px;vertical-align:middle;"><clipPath id="map-uk"><rect width="60" height="40"/></clipPath><g clip-path="url(#map-uk)"><rect width="60" height="40" fill="#012169"/><path d="M0,0 L60,40 M60,0 L0,40" stroke="#FFF" stroke-width="8"/><path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" stroke-width="4.5"/><path d="M30,0 V40 M0,20 H60" stroke="#FFF" stroke-width="12"/><path d="M30,0 V40 M0,20 H60" stroke="#C8102E" stroke-width="7"/></g></svg>',
    ae: '<svg width="20" height="14" viewBox="0 0 36 24" aria-hidden="true" style="border-radius:2px;vertical-align:middle;"><rect width="36" height="8" y="0" fill="#00732F"/><rect width="36" height="8" y="8" fill="#FFF"/><rect width="36" height="8" y="16" fill="#000"/><rect width="9" height="24" x="0" y="0" fill="#FF0000"/></svg>',
    za: '<svg width="20" height="14" viewBox="0 0 60 40" aria-hidden="true" style="border-radius:2px;vertical-align:middle;"><clipPath id="map-za"><rect width="60" height="40"/></clipPath><g clip-path="url(#map-za)"><rect width="60" height="20" y="0" fill="#E03C31"/><rect width="60" height="20" y="20" fill="#001489"/><path d="M0,-3 L28,20 L60,20" fill="none" stroke="#FFF" stroke-width="14"/><path d="M0,43 L28,20 L60,20" fill="none" stroke="#FFF" stroke-width="14"/><path d="M0,0 L26,20 L0,40 Z" fill="#000"/><path d="M0,0 L26,20 L0,40" fill="none" stroke="#FFB81C" stroke-width="3.5"/><path d="M0,-2 L27,20 H60 M0,42 L27,20" fill="none" stroke="#007749" stroke-width="8"/><rect x="25" y="16" width="35" height="8" fill="#007749"/></g></svg>',
    in: '<svg width="20" height="14" viewBox="0 0 36 24" aria-hidden="true" style="border-radius:2px;vertical-align:middle;"><rect width="36" height="8" y="0" fill="#FF9933"/><rect width="36" height="8" y="8" fill="#FFF"/><rect width="36" height="8" y="16" fill="#138808"/><circle cx="18" cy="12" r="3" fill="none" stroke="#000080" stroke-width="0.9"/><circle cx="18" cy="12" r="0.8" fill="#000080"/></svg>',
    nz: '<svg width="20" height="14" viewBox="0 0 60 40" aria-hidden="true" style="border-radius:2px;vertical-align:middle;"><rect width="60" height="40" fill="#012169"/><clipPath id="map-nz"><rect width="30" height="20"/></clipPath><g clip-path="url(#map-nz)"><path d="M0,0 L30,20 M30,0 L0,20" stroke="#FFF" stroke-width="4"/><path d="M0,0 L30,20 M30,0 L0,20" stroke="#C8102E" stroke-width="2"/><path d="M15,0 V20 M0,10 H30" stroke="#FFF" stroke-width="6"/><path d="M15,0 V20 M0,10 H30" stroke="#C8102E" stroke-width="3.5"/></g><circle cx="45" cy="9" r="2.2" fill="#CC142B" stroke="#FFF" stroke-width="0.8"/><circle cx="38" cy="18" r="2.2" fill="#CC142B" stroke="#FFF" stroke-width="0.8"/><circle cx="51" cy="17" r="1.9" fill="#CC142B" stroke="#FFF" stroke-width="0.8"/><circle cx="45" cy="30" r="2.4" fill="#CC142B" stroke="#FFF" stroke-width="0.8"/></svg>'
  };

  const HUB_LOCATIONS = [
    {
      id: 'london',
      city: 'LONDON',
      country: 'United Kingdom',
      flag: FLAG_SVGS.gb,
      lat: 51.5074,
      lon: -0.1278,
      badgePos: 'top',
      isCentral: false,
      address: 'Level 4, Rex House, 4-12 Regent St., London SW1Y 4PE, UK'
    },
    {
      id: 'dubai',
      city: 'DUBAI',
      country: 'UAE',
      flag: FLAG_SVGS.ae,
      lat: 25.2048,
      lon: 55.2708,
      badgePos: 'top-left',
      isCentral: false,
      address: 'Level 1, C1, S Z Road - Trade Centre - Dubai - United Arab Emirates'
    },
    {
      id: 'johannesburg',
      city: 'JOHANNESBURG',
      country: 'South Africa',
      flag: FLAG_SVGS.za,
      lat: -26.2041,
      lon: 28.0473,
      badgePos: 'bottom',
      isCentral: false,
      address: 'Level 2, Nelson Mandela Square, West Tower, Maude St, Johannesburg, 2146, South Africa'
    },
    {
      id: 'mumbai',
      city: 'MUMBAI',
      country: 'India',
      flag: FLAG_SVGS.in,
      lat: 19.0760,
      lon: 72.8777,
      badgePos: 'top-right',
      isCentral: true,
      address: 'Level 11, Platina, G Block, BKC, Bandra East, Mumbai Maharashtra, India 400051'
    },
    {
      id: 'bangalore',
      city: 'BANGALORE',
      country: 'India',
      flag: FLAG_SVGS.in,
      lat: 12.9716,
      lon: 77.5946,
      badgePos: 'bottom-right',
      isCentral: true,
      address: 'Level 8, Umiya Business Bay, Cessna Business Park Marathahalli ORR, Bangalore Karnataka India 560001'
    },
    {
      id: 'wellington',
      city: 'WELLINGTON',
      country: 'New Zealand',
      flag: FLAG_SVGS.nz,
      lat: -41.2865,
      lon: 174.7762,
      badgePos: 'top-left',
      isCentral: false,
      address: 'Level 31/6 Gilmer Terrace, Wellington Central, Wellington 6011, NZ'
    }
  ];

  // ISO 3166-1 numeric codes
  const CENTRAL_COUNTRY = '356'; // India
  const HIGHLIGHT_COUNTRIES = new Set(['826', '784', '710', '554']);

  // Sweeping directional corridors radiating outward from Central Hub: India
  // bend > 0 arches upward/northward; bend < 0 arches outward/southward
  const RADIAL_ARCS = [
    { from: 'mumbai', to: 'london', bend: 95, dur: '3.6s' },
    { from: 'mumbai', to: 'dubai', bend: 34, dur: '2.6s' },
    { from: 'mumbai', to: 'johannesburg', bend: -42, dur: '3.4s' },
    { from: 'bangalore', to: 'wellington', bend: 82, dur: '3.8s' }
  ];

  const VIEWBOX_W = 1200;
  const VIEWBOX_H = 560;

  const WORLD_URLS = [
    'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json',
    'https://unpkg.com/world-atlas@2/countries-110m.json'
  ];

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[src="${src}"]`);
      if (existing) {
        if (existing.dataset.loaded === 'true') return resolve();
        existing.addEventListener('load', resolve);
        existing.addEventListener('error', reject);
        return;
      }
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = () => {
        s.dataset.loaded = 'true';
        resolve();
      };
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  async function ensureMapLibs() {
    if (!window.d3) {
      try {
        await loadScript('https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js');
      } catch {
        await loadScript('https://unpkg.com/d3@7/dist/d3.min.js');
      }
    }
    if (!window.topojson) {
      try {
        await loadScript('https://cdn.jsdelivr.net/npm/topojson-client@3/dist/topojson-client.min.js');
      } catch {
        await loadScript('https://unpkg.com/topojson-client@3/dist/topojson-client.min.js');
      }
    }
  }

  async function fetchWorldAtlas() {
    for (const url of WORLD_URLS) {
      try {
        const res = await fetch(url);
        if (res.ok) return await res.json();
      } catch {
        // Try fallback CDN
      }
    }
    throw new Error('Unable to load world atlas topology');
  }

  function createSvgEl(tag, attrs = {}) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  }

  function buildSweepingArcPath(x1, y1, x2, y2, bend) {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    // Perpendicular offset biased upward for natural global trajectory look
    const nx = -dy / len;
    const ny = dx / len;
    const sign = ny <= 0 ? 1 : -1;
    const cx = mx + nx * bend * sign;
    const cy = my + ny * bend * sign - Math.abs(bend) * 0.35;
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }

  function addDirectionalArcs(svg, projectFn, uidPrefix) {
    const byId = Object.fromEntries(HUB_LOCATIONS.map(h => [h.id, h]));

    // Subtle intra-India central hub connector
    const mum = projectFn([byId.mumbai.lon, byId.mumbai.lat]);
    const blr = projectFn([byId.bangalore.lon, byId.bangalore.lat]);
    svg.appendChild(createSvgEl('line', {
      x1: mum[0],
      y1: mum[1],
      x2: blr[0],
      y2: blr[1],
      class: 'map-central-link'
    }));

    const routesGroup = createSvgEl('g', { class: 'map-routes-group' });

    RADIAL_ARCS.forEach((arc, idx) => {
      const from = byId[arc.from];
      const to = byId[arc.to];
      if (!from || !to) return;

      const [x1, y1] = projectFn([from.lon, from.lat]);
      const [x2, y2] = projectFn([to.lon, to.lat]);
      const d = buildSweepingArcPath(x1, y1, x2, y2, arc.bend);
      const pathId = `${uidPrefix}-arc-${idx}`;

      // Outer luminous aura stroke
      routesGroup.appendChild(createSvgEl('path', {
        d,
        class: 'map-route-glow'
      }));

      // Main crisp sweeping arc with directional arrowhead
      routesGroup.appendChild(createSvgEl('path', {
        id: pathId,
        d,
        class: 'map-route-arc',
        'marker-end': `url(#${uidPrefix}-arrow)`
      }));

      // Animated light pulse traveling from India outward to destination
      const pulse = createSvgEl('circle', {
        r: '3.4',
        class: 'map-route-pulse'
      });
      const anim = createSvgEl('animateMotion', {
        dur: arc.dur,
        repeatCount: 'indefinite',
        rotate: 'auto'
      });
      const mpath = createSvgEl('mpath');
      mpath.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', `#${pathId}`);
      mpath.setAttribute('href', `#${pathId}`);
      anim.appendChild(mpath);
      pulse.appendChild(anim);
      routesGroup.appendChild(pulse);
    });

    svg.appendChild(routesGroup);
  }

  function addCentralIndiaBeacon(svg, projectFn) {
    const center = projectFn([76.5, 19.5]);
    if (!center) return;
    const [cx, cy] = center;

    const g = createSvgEl('g', { class: 'india-central-beacon' });
    g.appendChild(createSvgEl('circle', {
      cx,
      cy,
      r: '34',
      class: 'india-beacon-halo'
    }));
    g.appendChild(createSvgEl('circle', {
      cx,
      cy,
      r: '21',
      class: 'india-beacon-ring'
    }));
    svg.appendChild(g);
  }

  function addCurvedHorizonFrame(svg) {
    // Subtle curved perspective horizon lines matching reference composition in light gold/navy
    const frameGroup = createSvgEl('g', { class: 'map-horizon-frame' });
    frameGroup.appendChild(createSvgEl('path', {
      d: `M 24 22 Q ${VIEWBOX_W / 2} 2 ${VIEWBOX_W - 24} 22`,
      class: 'horizon-arc-line'
    }));
    frameGroup.appendChild(createSvgEl('path', {
      d: `M 24 ${VIEWBOX_H - 18} Q ${VIEWBOX_W / 2} ${VIEWBOX_H - 2} ${VIEWBOX_W - 24} ${VIEWBOX_H - 18}`,
      class: 'horizon-arc-line'
    }));
    svg.appendChild(frameGroup);
  }

  function renderPins(overlay, projectFn) {
    overlay.innerHTML = '';

    HUB_LOCATIONS.forEach(hub => {
      const [px, py] = projectFn([hub.lon, hub.lat]);
      const leftPct = (px / VIEWBOX_W) * 100;
      const topPct = (py / VIEWBOX_H) * 100;

      const pin = document.createElement('div');
      pin.className = `hub-pin badge-${hub.badgePos}${hub.isCentral ? ' is-central-hub' : ''}`;
      pin.style.left = `${leftPct.toFixed(3)}%`;
      pin.style.top = `${topPct.toFixed(3)}%`;
      pin.setAttribute('tabindex', '0');
      pin.setAttribute('role', 'button');
      pin.setAttribute('aria-label', `${hub.city}, ${hub.country}: ${hub.address}`);

      if (py < 180) pin.classList.add('tooltip-bottom');
      if (px > 930) pin.classList.add('tooltip-align-right');
      else if (px < 240) pin.classList.add('tooltip-align-left');

      pin.innerHTML = `
        <div class="pin-marker">
          <span class="pin-ring"></span>
          <span class="pin-dot"></span>
          <span class="pin-badge">
            <span class="badge-city">${hub.city}</span>
            <span class="badge-country">${hub.country.toUpperCase()}</span>
          </span>
        </div>
        <div class="hub-tooltip">
          <div class="tooltip-head">
            <span class="tooltip-flag">${hub.flag}</span>
            <strong>${hub.city}, ${hub.country}</strong>
            ${hub.isCentral ? '<span class="tooltip-hub-tag">CENTRAL HUB</span>' : ''}
          </div>
          <div class="tooltip-addr">${hub.address}</div>
        </div>
      `;

      pin.addEventListener('click', (e) => {
        e.stopPropagation();
        const wasActive = pin.classList.contains('is-active');
        overlay.querySelectorAll('.hub-pin.is-active').forEach(p => p.classList.remove('is-active'));
        if (!wasActive) pin.classList.add('is-active');
      });

      overlay.appendChild(pin);
    });

    document.addEventListener('click', () => {
      overlay.querySelectorAll('.hub-pin.is-active').forEach(p => p.classList.remove('is-active'));
    });
  }

  function addOceanLabel(svg, text, x, y) {
    const label = createSvgEl('text', {
      x,
      y,
      class: 'map-ocean-label',
      'text-anchor': 'middle'
    });
    label.textContent = text;
    svg.appendChild(label);
  }

  async function initMapContainer(container, mapIdx) {
    const svg = container.querySelector('.presence-map-svg');
    const overlay = container.querySelector('.presence-nodes-overlay');
    if (!svg || !overlay) return;

    const uid = `rvmap-${mapIdx}`;
    svg.setAttribute('viewBox', `0 0 ${VIEWBOX_W} ${VIEWBOX_H}`);
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

    try {
      await ensureMapLibs();
      const topology = await fetchWorldAtlas();
      const allCountries = window.topojson.feature(topology, topology.objects.countries);

      const filteredFeatures = allCountries.features.filter(
        f => String(f.id).padStart(3, '0') !== '010'
      );
      const geoCollection = { type: 'FeatureCollection', features: filteredFeatures };

      const projection = window.d3.geoNaturalEarth1()
        .fitExtent([[32, 34], [VIEWBOX_W - 32, VIEWBOX_H - 28]], geoCollection);

      const pathGen = window.d3.geoPath(projection);
      svg.innerHTML = '';

      const defs = createSvgEl('defs');
      defs.innerHTML = `
        <radialGradient id="${uid}-ocean" cx="56%" cy="46%" r="62%">
          <stop offset="0%" stop-color="#fffdf9" />
          <stop offset="68%" stop-color="#faf5eb" />
          <stop offset="100%" stop-color="#f2e8d6" />
        </radialGradient>
        <linearGradient id="${uid}-india" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fde9bd" />
          <stop offset="100%" stop-color="#f6cf7e" />
        </linearGradient>
        <radialGradient id="${uid}-beacon" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="rgba(217, 35, 45, 0.28)" />
          <stop offset="55%" stop-color="rgba(180, 138, 58, 0.16)" />
          <stop offset="100%" stop-color="rgba(180, 138, 58, 0)" />
        </radialGradient>
        <filter id="${uid}-shadow" x="-5%" y="-5%" width="110%" height="110%">
          <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" flood-color="#0b192f" flood-opacity="0.06"/>
        </filter>
        <marker id="${uid}-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#b48a3a" />
        </marker>
      `;
      svg.appendChild(defs);

      svg.appendChild(createSvgEl('rect', {
        x: 0,
        y: 0,
        width: VIEWBOX_W,
        height: VIEWBOX_H,
        fill: `url(#${uid}-ocean)`
      }));

      const graticule = window.d3.geoGraticule10();
      svg.appendChild(createSvgEl('path', {
        d: pathGen(graticule),
        fill: 'none',
        stroke: 'rgba(168, 130, 59, 0.14)',
        'stroke-width': '0.65'
      }));

      addCurvedHorizonFrame(svg);

      const countriesGroup = createSvgEl('g', { filter: `url(#${uid}-shadow)` });
      filteredFeatures.forEach(feature => {
        const iso = String(feature.id).padStart(3, '0');
        const d = pathGen(feature);
        if (!d) return;

        if (iso === CENTRAL_COUNTRY) {
          const indiaPath = createSvgEl('path', {
            d,
            class: 'map-country map-country-central'
          });
          indiaPath.style.fill = `url(#${uid}-india)`;
          countriesGroup.appendChild(indiaPath);
        } else {
          const isHighlighted = HIGHLIGHT_COUNTRIES.has(iso);
          countriesGroup.appendChild(createSvgEl('path', {
            d,
            class: isHighlighted ? 'map-country map-country-active' : 'map-country'
          }));
        }
      });
      svg.appendChild(countriesGroup);

      // Subtle beacon halo centered on India
      addCentralIndiaBeacon(svg, projection);
      const haloCircle = svg.querySelector('.india-beacon-halo');
      if (haloCircle) haloCircle.style.fill = `url(#${uid}-beacon)`;

      // Ocean labels
      const atlPos = projection([-38, 22]);
      const indPos = projection([76, -16]);
      const pacPos = projection([-142, -5]);
      if (atlPos) addOceanLabel(svg, 'ATLANTIC OCEAN', atlPos[0], atlPos[1]);
      if (indPos) addOceanLabel(svg, 'INDIAN OCEAN', indPos[0], indPos[1]);
      if (pacPos) addOceanLabel(svg, 'PACIFIC OCEAN', pacPos[0], pacPos[1]);

      // Sweeping radial directional arcs from India to all international offices
      addDirectionalArcs(svg, projection, uid);

      renderPins(overlay, projection);
      container.classList.add('map-ready');
    } catch (err) {
      const fallbackProject = ([lon, lat]) => [
        ((lon + 180) / 360) * VIEWBOX_W,
        ((82 - lat) / 142) * VIEWBOX_H
      ];
      svg.innerHTML = `<rect x="0" y="0" width="${VIEWBOX_W}" height="${VIEWBOX_H}" fill="#faf5eb"/>`;
      addCurvedHorizonFrame(svg);
      addDirectionalArcs(svg, fallbackProject, uid);
      renderPins(overlay, fallbackProject);
      container.classList.add('map-ready');
      console.warn('Global presence map fell back to offline mode:', err);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.map-stage').forEach((el, idx) => initMapContainer(el, idx));
  });
})();
