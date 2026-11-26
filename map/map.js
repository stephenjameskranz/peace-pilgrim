// Peace Pilgrim map, step 1: one dot per documented location, popup with details and sources.
(function () {
  const DATA_URL = '../peace-pilgrim-events.geojson';
  const css = getComputedStyle(document.documentElement);
  const DOT = css.getPropertyValue('--dot').trim();
  const ACCENT = css.getPropertyValue('--accent').trim();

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

  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const parse = s => { const [y, m, d] = s.split('-').map(Number); return { y, m, d }; };
  const lastDay = (y, m) => new Date(y, m, 0).getDate();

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

  function popupHtml(p) {
    const place = [p.city, p.state_province, p.country && p.country !== 'USA' ? p.country : ''].filter(Boolean).join(', ');
    const known = p.certainty === 'Known';
    const sources = (p.sources || []).map(s => {
      const meta = [s.publication, s.date].filter(Boolean).map(esc).join(' · ');
      const head = esc(s.headline || `Source ${s.id}`);
      const link = s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${head}</a>` : `<span class="pp-src-head">${head}</span> <span class="pp-src-meta">(no working link)</span>`;
      return `<li>${link.replace('rel="noopener">', 'rel="noopener" aria-label="' + head + ' (opens scan in a new tab)">')}<div class="pp-src-meta">${meta}${meta ? ' · ' : ''}#${esc(s.id)}</div></li>`;
    }).join('');
    return `
      <div class="pp-date">${esc(formatRange(p.date_start, p.date_end))}</div>
      <h2 class="pp-place" id="pp-title">${esc(place)}</h2>
      <div class="pp-tags">
        <span class="pp-tag${known ? ' known' : ''}">${esc(p.certainty)}</span>
        ${p.date_basis ? `<span class="pp-tag">${esc(p.date_basis)}</span>` : ''}
      </div>
      ${p.activity ? `<p class="pp-activity">${esc(p.activity)}</p>` : ''}
      ${p.notes ? `<p class="pp-note">${esc(p.notes)}</p>` : ''}
      <div class="pp-sources-h">Sources (${(p.sources || []).length})</div>
      <ul class="pp-sources">${sources}</ul>
      <div class="pp-geo">${esc(p.event_id)} · map point: ${esc(p.geo_level)}</div>`;
  }

  const base = { radius: 5, color: '#ffffff', weight: 1.2, fillColor: DOT, fillOpacity: 0.85 };
  // Keep popups clear of the intro panel: on wide screens reserve its width on the left, on narrow screens its height at the top
  function panelPadding() {
    const r = document.getElementById('intro').getBoundingClientRect();
    return window.innerWidth >= 760 ? L.point(r.right + 16, 24) : L.point(24, r.bottom + 16);
  }

  let selected = null;
  let openedByKeyboard = false;
  document.addEventListener('keydown', e => { if (e.key === 'Escape') map.closePopup(); });

  fetch(DATA_URL)
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(data => {
      document.getElementById('count').textContent = data.features.length;
      L.geoJSON(data, {
        pointToLayer: (f, latlng) => L.circleMarker(latlng, base),
        onEachFeature: (f, layer) => {
          const p = f.properties;
          layer.bindPopup(popupHtml(p), { maxWidth: 340, autoPanPadding: [24, 24] });
          layer.on('popupopen', e => { e.popup.options.autoPanPaddingTopLeft = panelPadding(); e.popup.update(); });
          layer.on('mouseover', () => { if (layer !== selected) layer.setStyle({ fillColor: ACCENT }); });
          layer.on('mouseout', () => { if (layer !== selected) layer.setStyle({ fillColor: DOT }); });
          layer.on('popupopen', e => {
            selected = layer; layer.setStyle({ fillColor: ACCENT, radius: 7 }); layer.bringToFront();
            const box = e.popup.getElement();
            box.setAttribute('role', 'dialog'); box.setAttribute('aria-labelledby', 'pp-title');
            const close = box.querySelector('.leaflet-popup-close-button');
            if (close) { close.setAttribute('aria-label', 'Close details'); close.setAttribute('role', 'button'); }
            if (openedByKeyboard) { const c = box.querySelector('.leaflet-popup-content'); c.tabIndex = -1; c.focus(); }
          });
          layer.on('popupclose', () => {
            if (selected === layer) selected = null;
            layer.setStyle({ fillColor: DOT, radius: 5 });
            if (openedByKeyboard) { openedByKeyboard = false; const el = layer.getElement(); if (el) el.focus(); }
          });
          layer.on('add', () => {
            // Make each dot reachable and operable from the keyboard
            const el = layer.getElement();
            el.setAttribute('tabindex', '0');
            el.setAttribute('role', 'button');
            el.setAttribute('aria-label', `${formatRange(p.date_start, p.date_end)}, ${[p.city, p.state_province].filter(Boolean).join(', ')}. ${p.certainty}. Open details.`);
            el.addEventListener('keydown', ev => {
              if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openedByKeyboard = true; layer.openPopup(); }
            });
          });
        }
      }).addTo(map);
    })
    .catch(err => {
      document.getElementById('count').textContent = '0';
      console.error('Could not load data', err);
    });
})();
