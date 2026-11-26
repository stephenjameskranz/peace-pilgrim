// Peace Pilgrim map, step 2: dots styled by evidence quality, events at one place grouped, legend.
(function () {
  const DATA_URL = '../peace-pilgrim-events.geojson';

  const map = L.map('map', { zoomControl: true, worldCopyJump: true }).setView([39.5, -97], 4);

  // Light grey basemap: Esri World Light Gray Canvas (base + reference labels), no API key needed
  const ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/';
  L.tileLayer(ESRI + 'World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 16,
    attribution: 'Basemap &copy; Esri, HERE, Garmin, &copy; OpenStreetMap contributors'
  }).addTo(map);
  map.createPane('labels');
  map.getPane('labels').style.zIndex = 390;          // above the base, below the dots
  map.getPane('labels').style.pointerEvents = 'none';
  L.tileLayer(ESRI + 'World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}', { maxZoom: 16, pane: 'labels' }).addTo(map);

  // ---------- helpers ----------
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const parse = s => { const [y, m, d] = s.split('-').map(Number); return { y, m, d }; };
  const lastDay = (y, m) => new Date(y, m, 0).getDate();
  const days = (a, b) => Math.round((Date.parse(b || a) - Date.parse(a)) / 86400000);

  // "Jan 8, 1953" · "Jan 20–21, 1953" · "Mar 1953" · "1953" · "Feb – Mar 1953" · "Oct 1957 – Jun 1958"
  function formatRange(a, b) {
    if (!a) return 'Date unknown';
    const s = parse(a), e = parse(b || a);
    const wholeYear = s.m === 1 && s.d === 1 && e.m === 12 && e.d === 31;
    const wholeMonths = s.d === 1 && e.d === lastDay(e.y, e.m);
    if (wholeYear && s.y === e.y) return String(s.y);
    if (wholeYear) return `${s.y} – ${e.y}`;
    if (wholeMonths) {
      if (s.y === e.y && s.m === e.m) return `${MONTHS[s.m - 1]} ${s.y}`;
      if (s.y === e.y) return `${MONTHS[s.m - 1]} – ${MONTHS[e.m - 1]} ${s.y}`;
      return `${MONTHS[s.m - 1]} ${s.y} – ${MONTHS[e.m - 1]} ${e.y}`;
    }
    if (a === b || !b) return `${MONTHS[s.m - 1]} ${s.d}, ${s.y}`;
    if (s.y === e.y && s.m === e.m) return `${MONTHS[s.m - 1]} ${s.d}–${e.d}, ${s.y}`;
    if (s.y === e.y) return `${MONTHS[s.m - 1]} ${s.d} – ${MONTHS[e.m - 1]} ${e.d}, ${s.y}`;
    return `${MONTHS[s.m - 1]} ${s.d}, ${s.y} – ${MONTHS[e.m - 1]} ${e.d}, ${e.y}`;
  }

  // ---------- encoding: what each dot says ----------
  // colour = certainty, fill vs ring = place precision, size = date precision
  const CERTAINTY = {
    'Known': { cls: 'c-known', label: 'Known', rank: 3 },
    'Known place / approx. date': { cls: 'c-approx', label: 'Known place, approximate date', rank: 2 },
    'Probable': { cls: 'c-probable', label: 'Probable', rank: 1 }
  };
  const certOf = p => CERTAINTY[p.certainty] || CERTAINTY['Probable'];
  const isApproxPlace = p => /^(state|region)/.test(p.geo_level || '');
  function sizeOf(p) {
    const n = days(p.date_start, p.date_end);
    if (n <= 1) return { cls: 's-day', z: 300 };
    if (n <= 10) return { cls: 's-week', z: 200 };
    if (n <= 45) return { cls: 's-month', z: 100 };
    return { cls: 's-long', z: 0 };
  }
  const placeOf = p => [p.city, p.state_province, p.country && p.country !== 'USA' ? p.country : ''].filter(Boolean).join(', ');

  // ---------- popup content ----------
  function detailHtml(p, backTo) {
    const cert = certOf(p);
    const sources = (p.sources || []).map(s => {
      const meta = [s.publication, s.date].filter(Boolean).map(esc).join(' · ');
      const head = esc(s.headline || `Source ${s.id}`);
      const link = s.url
        ? `<a href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${head} (opens scan in a new tab)">${head}</a>`
        : `<span class="pp-src-head">${head}</span> <span class="pp-src-meta">(no working link)</span>`;
      return `<li>${link}<div class="pp-src-meta">${meta}${meta ? ' · ' : ''}#${esc(s.id)}</div></li>`;
    }).join('');
    return `
      ${backTo ? `<button type="button" class="pp-back">← All ${backTo} events here</button>` : ''}
      <div class="pp-date">${esc(formatRange(p.date_start, p.date_end))}</div>
      <h2 class="pp-place" id="pp-title">${esc(placeOf(p))}</h2>
      <div class="pp-tags">
        <span class="pp-tag ${cert.cls}">${esc(cert.label)}</span>
        ${p.date_basis ? `<span class="pp-tag">${esc(p.date_basis)}</span>` : ''}
        ${isApproxPlace(p) ? `<span class="pp-tag">Approximate point (${esc(p.geo_level)})</span>` : ''}
      </div>
      ${p.activity ? `<p class="pp-activity">${esc(p.activity)}</p>` : ''}
      ${p.notes ? `<p class="pp-note">${esc(p.notes)}</p>` : ''}
      <div class="pp-sources-h">Sources (${(p.sources || []).length})</div>
      <ul class="pp-sources">${sources}</ul>
      <div class="pp-geo">${esc(p.event_id)} · map point: ${esc(p.geo_level)}</div>`;
  }

  function listHtml(group) {
    const items = group.map((p, i) => {
      const cert = certOf(p);
      return `<li><button type="button" class="pp-item" data-i="${i}">
          <span class="pp-swatch ${cert.cls} ${isApproxPlace(p) ? 'ring' : ''}" aria-hidden="true"></span>
          <span class="pp-item-body"><span class="pp-item-date">${esc(formatRange(p.date_start, p.date_end))}</span>
          <span class="pp-item-text">${esc(p.activity || '')}</span></span>
          <span class="sr-only">. ${esc(cert.label)}</span>
        </button></li>`;
    }).join('');
    return `
      <div class="pp-date">${group.length} documented events</div>
      <h2 class="pp-place" id="pp-title">${esc(placeOf(group[0]))}</h2>
      <ul class="pp-list">${items}</ul>`;
  }

  // ---------- markers ----------
  function dotIcon(group) {
    const p = group[0];
    if (group.length === 1) {
      const c = certOf(p), s = sizeOf(p);
      return L.divIcon({
        className: 'pp-marker', iconSize: [28, 28], iconAnchor: [14, 14], popupAnchor: [0, -8],
        html: `<span class="pp-dot ${c.cls} ${s.cls} ${isApproxPlace(p) ? 'ring' : ''}"></span>`
      });
    }
    // several events at one point: numbered dot in the colour of the strongest evidence
    const best = group.reduce((a, b) => certOf(b).rank > certOf(a).rank ? b : a);
    const allApprox = group.every(isApproxPlace);
    return L.divIcon({
      className: 'pp-marker', iconSize: [30, 30], iconAnchor: [15, 15], popupAnchor: [0, -10],
      html: `<span class="pp-dot pp-count ${certOf(best).cls} ${allApprox ? 'ring' : ''}">${group.length}</span>`
    });
  }

  function ariaLabel(group) {
    const p = group[0];
    if (group.length > 1) {
      return `${placeOf(p)}: ${group.length} events, ${formatRange(group[0].date_start, group[group.length - 1].date_end)}. Open list.`;
    }
    return `${formatRange(p.date_start, p.date_end)}, ${placeOf(p)}. ${certOf(p).label}${isApproxPlace(p) ? ', approximate point' : ''}. Open details.`;
  }

  // Keep popups clear of the intro panel: on wide screens reserve its width on the left, on narrow screens its height at the top
  function panelPadding() {
    const r = document.getElementById('intro').getBoundingClientRect();
    return window.innerWidth >= 760 ? L.point(r.right + 16, 24) : L.point(24, r.bottom + 16);
  }

  function focusIn(box, selector) {
    setTimeout(() => {
      let target = selector && box.querySelector(selector);
      if (!target) { target = box.querySelector('.leaflet-popup-content'); target.tabIndex = -1; }
      target.focus();
    }, 0);
  }

  let openedByKeyboard = false;
  document.addEventListener('keydown', e => { if (e.key === 'Escape') map.closePopup(); });

  function addGroup(group) {
    const [lon, lat] = group[0].__coords;
    const z = group.length > 1 ? 400 : sizeOf(group[0]).z;
    const marker = L.marker([lat, lon], { icon: dotIcon(group), zIndexOffset: z, keyboard: false, riseOnHover: true });
    const popup = L.popup({ maxWidth: 340, autoPanPadding: [24, 24] });
    marker.bindPopup(popup);

    const showList = () => popup.setContent(listHtml(group));
    const showDetail = i => popup.setContent(detailHtml(group[i], group.length > 1 ? group.length : 0));
    marker.on('popupopen', e => {
      if (!e.popup._ppShown) { group.length > 1 ? showList() : showDetail(0); e.popup._ppShown = true; }
      e.popup.options.autoPanPaddingTopLeft = panelPadding(); e.popup.update();
      marker.getElement().classList.add('is-selected');
      const box = e.popup.getElement();
      box.setAttribute('role', 'dialog'); box.setAttribute('aria-labelledby', 'pp-title');
      const close = box.querySelector('.leaflet-popup-close-button');
      if (close) { close.setAttribute('aria-label', 'Close details'); close.setAttribute('role', 'button'); }
      // switch between the list and a single event inside the same popup
      box.onclick = ev => {
        const item = ev.target.closest('.pp-item');
        const back = ev.target.closest('.pp-back');
        if (!item && !back) return;
        // stop the map from treating this as a click outside the popup (the clicked button is replaced)
        L.DomEvent.stop(ev);
        setTimeout(() => {
          if (item) { showDetail(+item.dataset.i); focusIn(box, '.pp-back'); }
          else { showList(); focusIn(box, '.pp-item'); }
        }, 0);
      };
      if (openedByKeyboard) focusIn(box, group.length > 1 ? '.pp-item' : null);
    });
    marker.on('popupclose', e => {
      e.popup._ppShown = false;
      const el = marker.getElement();
      if (el) el.classList.remove('is-selected');
      if (openedByKeyboard) { openedByKeyboard = false; if (el) el.focus(); }
    });
    marker.on('add', () => {
      // Make each dot reachable and operable from the keyboard
      const el = marker.getElement();
      el.setAttribute('tabindex', '0');
      el.setAttribute('role', 'button');
      el.setAttribute('aria-label', ariaLabel(group));
      el.addEventListener('keydown', ev => {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openedByKeyboard = true; marker.openPopup(); }
      });
    });
    marker.addTo(map);
  }

  // ---------- legend ----------
  const legend = L.control({ position: 'bottomright' });
  legend.onAdd = () => {
    const div = L.DomUtil.create('div', 'pp-legend');
    div.innerHTML = `
      <details open>
        <summary>How to read the dots</summary>
        <div class="lg-h">Colour: how sure</div>
        <ul>
          <li><span class="pp-dot c-known s-week"></span>Known: a source places her there then</li>
          <li><span class="pp-dot c-approx s-week"></span>Known place, approximate date</li>
          <li><span class="pp-dot c-probable s-week"></span>Probable: on a reported or planned route</li>
        </ul>
        <div class="lg-h">Size: how exact the date is</div>
        <ul class="lg-sizes">
          <li><span class="pp-dot c-approx s-day"></span>day</li>
          <li><span class="pp-dot c-approx s-week"></span>week</li>
          <li><span class="pp-dot c-approx s-month"></span>month</li>
          <li><span class="pp-dot c-approx s-long"></span>longer</li>
        </ul>
        <div class="lg-h">Shape: how exact the place is</div>
        <ul>
          <li><span class="pp-dot c-approx s-week"></span>Town or site</li>
          <li><span class="pp-dot c-approx s-week ring"></span>State or region only (approximate)</li>
          <li><span class="pp-dot pp-count c-approx">3</span>Several events at one place</li>
        </ul>
      </details>`;
    L.DomEvent.disableClickPropagation(div);
    L.DomEvent.disableScrollPropagation(div);
    return div;
  };
  legend.addTo(map);
  if (window.innerWidth < 760) document.querySelector('.pp-legend details').removeAttribute('open');

  // ---------- load ----------
  fetch(DATA_URL)
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(data => {
      document.getElementById('count').textContent = data.features.length;
      // group events that share a map point, keep each group in date order
      const groups = new Map();
      for (const f of data.features) {
        const key = f.geometry.coordinates.join(',');
        const p = Object.assign({ __coords: f.geometry.coordinates }, f.properties);
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(p);
      }
      [...groups.values()]
        .map(g => g.sort((a, b) => a.date_start.localeCompare(b.date_start)))
        .sort((a, b) => a[0].date_start.localeCompare(b[0].date_start))   // tab order follows time
        .forEach(addGroup);
    })
    .catch(err => {
      document.getElementById('count').textContent = '0';
      console.error('Could not load data', err);
    });
})();
