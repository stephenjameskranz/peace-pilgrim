// Peace Pilgrim map, step 3: evidence-styled dots, grouped places, legend, time filters, event list, play.
(function () {
  // bump VERSION (and the ?v= in index.html, and VERSION in timeline/ and charts/) when the files change, so browsers fetch the new copies
  const VERSION = '20261214p';
  const DATA_URL = '../peace-pilgrim-events.geojson?v=' + VERSION;

  const map = L.map('map', { zoomControl: false, worldCopyJump: true }).setView([39.5, -97], 4);
  L.control.zoom({ position: 'topright' }).addTo(map);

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
  // color = certainty of time and place, fill vs ring = place precision; one size for all
  const CERTAINTY = {
    'Known': { cls: 'c-known', label: 'Known', rank: 3 },
    'Known place / approx. date': { cls: 'c-approx', label: 'Known place, approximate date', rank: 2 },
    'Probable': { cls: 'c-probable', label: 'Probable', rank: 1 }
  };
  const certOf = p => CERTAINTY[p.certainty] || CERTAINTY['Probable'];
  const isApproxPlace = p => /^(state|region)/.test(p.geo_level || '');
  // one dot size for all; better-evidenced dots sit on top
  const sizeOf = p => ({ cls: 's-week', z: (CERTAINTY[p.certainty] || CERTAINTY['Probable']).rank * 100 });
  const placeOf = p => [p.city, p.state_province, p.country && p.country !== 'USA' ? p.country : ''].filter(Boolean).join(', ');

  // alternate colouring: which part of peacepilgrim.org each source came from
  //   clip  = the newspaper clippings page (every item there, magazines and newsletters included; sources 001-281)
  //   own   = the Pilgrimage Newsletters page (her newsletters, letters, notes, press release, 1953 brochure)
  //   media = audio, video and photos (FoPP's YouTube and SoundCloud) and FoPP's typed transcripts of talks
  //   fbi   = the FBI documents on the About Peace Pilgrim page
  // colours checked for colour-blind separation (dataviz validator, all pairs pass)
  const KINDS = {
    clip: { color: '#1fa67a', label: 'Newspaper clippings page' },
    own: { color: '#a3162c', label: 'Pilgrimage Newsletters page: her newsletters, letters and notes' },
    media: { color: '#c026d3', label: 'Audio, video and photos, and transcripts of her talks' },
    fbi: { color: '#b7791f', label: 'About Peace Pilgrim page: FBI documents' }
  };
  const KIND_ORDER = ['clip', 'own', 'media', 'fbi'];
  const kindOf = s => {
    const url = s.url || '', id = parseInt(s.id, 10);
    if (/\/s\/FBI[_-]/i.test(url)) return 'fbi';
    if (/\/s\/PPclip_/i.test(url) || (!url && id <= 281)) return 'clip';
    if (/peacepilgrim\.org\/s\//i.test(url) && !/TRANSCRIPT/i.test(url)) return 'own';
    return 'media';
  };
  const KIND_SHORT = { clip: 'clippings page', own: 'newsletters page', media: 'audio/video', fbi: 'FBI file' };
  const kindsOf = events => KIND_ORDER.filter(k => events.some(p => (p.sources || []).some(s => kindOf(s) === k)));
  // certainty -> shade: Known full colour, approximate date pastel, probable faded
  const LEVEL = { 3: { cls: 'lv-known', mix: 0 }, 2: { cls: 'lv-approx', mix: .5 }, 1: { cls: 'lv-probable', mix: .75 } };
  const tint = (hex, a) => {
    const n = parseInt(hex.slice(1), 16), ch = [n >> 16, (n >> 8) & 255, n & 255].map(c => Math.round(c + (255 - c) * a));
    return '#' + ch.map(c => c.toString(16).padStart(2, '0')).join('');
  };
  function srcBg(kinds, mix) {
    const cs = (kinds.length ? kinds : ['media']).map(k => tint(KINDS[k].color, mix));
    if (cs.length === 1) return cs[0];
    const step = 100 / cs.length;
    return `linear-gradient(90deg, ${cs.map((c, i) => `${c} ${(i * step).toFixed(1)}% ${((i + 1) * step).toFixed(1)}%`).join(', ')})`;
  }
  let colorMode = 'certainty';
  // classes and inline style for a dot or swatch covering these events, coloured by the current mode
  function paint(events, ring) {
    const rank = Math.max(...events.map(p => certOf(p).rank));
    const best = events.find(p => certOf(p).rank === rank);
    if (colorMode !== 'source') return { cls: `${certOf(best).cls}${ring ? ' ring' : ''}`, style: '' };
    const lv = LEVEL[rank];
    // a thin ring needs more colour than a filled dot to stay visible on the map
    const mix = ring ? lv.mix * 0.7 : lv.mix;
    return { cls: `src ${lv.cls}${ring ? ' ring' : ''}`, style: `--src-bg:${srcBg(kindsOf(events), mix)}` };
  }
  const kindsLabel = events => kindsOf(events).map(k => KIND_SHORT[k]).join(' and ');

  // ---------- popup content ----------
  function detailHtml(p, backTo) {
    const cert = certOf(p);
    const sources = (p.sources || []).map(s => {
      const meta = [s.publication, s.date].filter(Boolean).map(esc).join(' · ');
      const head = esc(s.headline || `Source ${s.id}`);
      const link = s.url
        ? `<a href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${head} (${/youtu\.?be|soundcloud/i.test(s.url) ? 'opens the recording' : 'opens the document'} in a new tab)">${head}</a>`
        : `<span class="pp-src-head">${head}</span> <span class="pp-src-meta">(no working link)</span>`;
      const k = kindOf(s);
      const kind = colorMode === 'source' && s.type ? `<span class="pp-src-kind" style="background:${KINDS[k].color}">${esc(KIND_SHORT[k])}</span> ` : '';
      return `<li>${link}<div class="pp-src-meta">${kind}${meta}${meta ? ' · ' : ''}#${esc(s.id)}</div></li>`;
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
      ${statusHtml(p)}
      <div class="pp-sources-h">Sources (${(p.sources || []).length})</div>
      <ul class="pp-sources">${sources}</ul>
      <div class="pp-geo">${esc(p.event_id)} · map point: ${esc(p.geo_level)}</div>`;
  }

  // ---------- her status at the time: miles walked and shoes worn out, as reported in clippings ----------
  let STATUS = { miles: [], shoes: [] };
  const DAY = 86400000;
  const midOf = p => (Date.parse(p.date_start) + Date.parse(p.date_end || p.date_start)) / 2;
  const fmtDay = d => { const s = parse(d); return `${MONTHS[s.m - 1]} ${s.d}, ${s.y}`; };
  const num = n => n.toLocaleString('en-US');
  // estimated dates (undated clippings) show as month and year only
  const fmtObs = o => { if (!o.est) return fmtDay(o.d); const s = parse(o.d); return `about ${MONTHS[s.m - 1]} ${s.y}`; };
  const ref = o => o.url
    ? `<a href="${esc(o.url)}" target="_blank" rel="noopener" aria-label="clipping ${esc(o.src)}, ${esc(fmtObs(o))} (opens scan in a new tab)">${esc(fmtObs(o))}</a>`
    : esc(fmtObs(o));
  // Known figures only (as on the timeline): reported in this event's own clipping, on a known date,
  // near the time of the event. No borrowing from nearby clippings, no estimated dates, none for Probable stops.
  const ownIds = p => new Set((p.sources || []).map(s => s.id));
  const fromOwn = (list, ids, t) => list.find(o => ids.has(o.src) && !o.est && Math.abs(Date.parse(o.d) - t) <= 60 * DAY);
  const END_COUNT = Date.parse('1964-10-28');
  function milesLine(t, ids) {
    if (t > END_COUNT + 60 * DAY) return '';   // she stopped counting; later "25,000" figures are restatements
    const o = fromOwn(STATUS.miles, ids, t);
    return o ? `${o.plus ? 'More than ' : o.approx ? 'About ' : ''}${num(o.v)} miles <span class="pp-status-ref">(reported ${ref(o)})</span>` : '';
  }
  function shoesLine(t, ids) {
    const o = fromOwn(STATUS.shoes, ids, t);
    return o ? `Shoes: ${esc(o.text)} <span class="pp-status-ref">(reported ${ref(o)})</span>` : '';
  }  function statusHtml(p) {
    if (p.certainty === 'Probable') return '';
    const t = midOf(p);
    const ids = ownIds(p);
    const lines = [milesLine(t, ids), shoesLine(t, ids)].filter(Boolean);
    if (!lines.length) return '';
    return `<div class="pp-status">
        <div class="pp-sources-h">Her status then</div>
        <ul class="pp-status-list">${lines.map(l => `<li>${l}</li>`).join('')}</ul>
        <div class="pp-status-note">Counted miles on foot, as she reported them to newspapers. Rides are not counted.</div>
      </div>`;
  }

  function listHtml(group) {
    const items = group.map((p, i) => {
      const cert = certOf(p), pt = paint([p], isApproxPlace(p));
      return `<li><button type="button" class="pp-item" data-i="${i}">
          <span class="pp-swatch ${pt.cls}" style="${pt.style}" aria-hidden="true"></span>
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
      const s = sizeOf(p), pt = paint([p], isApproxPlace(p));
      return L.divIcon({
        className: 'pp-marker', iconSize: [28, 28], iconAnchor: [14, 14], popupAnchor: [0, -8],
        html: `<span class="pp-dot ${pt.cls} ${s.cls}" style="${pt.style}"></span>`
      });
    }
    // several events at one point: numbered dot in the colour of the strongest evidence
    // (by source: every kind of source among the events, shaded by the strongest certainty)
    const pt = paint(group, group.every(isApproxPlace));
    return L.divIcon({
      className: 'pp-marker', iconSize: [30, 30], iconAnchor: [15, 15], popupAnchor: [0, -10],
      html: `<span class="pp-dot pp-count ${pt.cls}" style="${pt.style}">${group.length}</span>`
    });
  }

  function ariaLabel(group) {
    const p = group[0];
    if (group.length > 1) {
      return `${placeOf(p)}: ${group.length} events, ${formatRange(group[0].date_start, group[group.length - 1].date_end)}. Open list.`;
    }
    const from = colorMode === 'source' ? ` Source: ${kindsLabel([p])}.` : '';
    return `${formatRange(p.date_start, p.date_end)}, ${placeOf(p)}. ${certOf(p).label}${isApproxPlace(p) ? ', approximate point' : ''}.${from} Open details.`;
  }

  // Keep popups clear of the intro panel: on wide screens reserve its width on the left, on narrow screens its height at the top
  function panelPadding() {
    const r = document.getElementById('intro').getBoundingClientRect();
    return window.innerWidth >= 760 ? L.point(r.right + 16, 24) : L.point(24, r.bottom + 16);
  }

  // keep the sidebar list in step with the open event
  function highlightInList(id) {
    document.querySelectorAll('.ev.is-current').forEach(b => { b.classList.remove('is-current'); b.removeAttribute('aria-current'); });
    const b = id && document.querySelector(`.ev[data-id="${CSS.escape(id)}"]`);
    if (b) { b.classList.add('is-current'); b.setAttribute('aria-current', 'true'); b.scrollIntoView({ block: 'nearest' }); }
  }

  function focusIn(box, selector) {
    setTimeout(() => {
      let target = selector && box.querySelector(selector);
      if (!target) { target = box.querySelector('.leaflet-popup-content'); target.tabIndex = -1; }
      target.focus();
    }, 0);
  }

  let openedByKeyboard = false;
  let returnFocusTo = null;          // list entry to return to after closing a popup opened from the list
  const markerLayer = L.layerGroup().addTo(map);
  // path sits above the basemap labels and below the dots
  map.createPane('paths');
  map.getPane('paths').style.zIndex = 395;
  map.getPane('paths').style.pointerEvents = 'none';
  const pathLayer = L.layerGroup().addTo(map);
  let index = new Map();             // event_id -> { marker, i }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') map.closePopup(); });

  function addGroup(group) {
    const [lon, lat] = group[0].__coords;
    const z = group.length > 1 ? 400 : sizeOf(group[0]).z;
    const marker = L.marker([lat, lon], { icon: dotIcon(group), zIndexOffset: z, keyboard: false, riseOnHover: true });
    const popup = L.popup({ maxWidth: 340, autoPanPadding: [24, 24] });
    marker.bindPopup(popup);

    const showList = () => popup.setContent(listHtml(group));
    const showDetail = i => { popup.setContent(detailHtml(group[i], group.length > 1 ? group.length : 0)); highlightInList(group[i].event_id); };
    marker.on('popupopen', e => {
      if (!e.popup._ppShown) {
        if (marker._ppNext != null) { showDetail(marker._ppNext); marker._ppNext = null; }
        else if (group.length > 1) showList(); else showDetail(0);
        e.popup._ppShown = true;
      }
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
      if (openedByKeyboard) focusIn(box, box.querySelector('.pp-back') ? '.pp-back' : (group.length > 1 ? '.pp-item' : null));
    });
    marker.on('popupclose', e => {
      e.popup._ppShown = false;
      const el = marker.getElement();
      if (el) el.classList.remove('is-selected');
      if (openedByKeyboard) {
        openedByKeyboard = false;
        const back = returnFocusTo || el; returnFocusTo = null;
        if (back && document.body.contains(back)) back.focus();
      }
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
    group.forEach((p, i) => index.set(p.event_id, { marker, i }));
    marker.addTo(markerLayer);
  }

  // ---------- legend ----------
  const legend = L.control({ position: 'bottomright' });
  legend.onAdd = () => {
    const div = L.DomUtil.create('div', 'pp-legend');
    div.innerHTML = `
      <details open>
        <summary>How to read the dots</summary>
        <div class="lg-cert">
        <div class="lg-h">Color: certainty of time and place</div>
        <ul>
          <li><span class="pp-dot c-known s-week"></span>Known: a source places her there then</li>
          <li><span class="pp-dot c-approx s-week"></span>Known place, approximate date</li>
          <li><span class="pp-dot c-probable s-week"></span>Probable: planned or announced, not confirmed</li>
        </ul>
        </div>
        <div class="lg-src" hidden>
        <div class="lg-h">Color: where the information comes from</div>
        <ul>
          ${KIND_ORDER.map(k => `<li><span class="pp-dot src lv-known s-week" style="--src-bg:${KINDS[k].color}"></span>${esc(KINDS[k].label)}</li>`).join('')}
          <li><span class="pp-dot src lv-known s-week" style="--src-bg:${srcBg(['clip', 'own'], 0)}"></span>Split: more than one kind of source</li>
        </ul>
        <div class="lg-h">Shade: certainty of time and place</div>
        <ul>
          ${[[3, 'Known'], [2, 'Known place, approximate date'], [1, 'Probable']].map(([r, t]) => `<li><span class="pp-dot src ${LEVEL[r].cls} s-week" style="--src-bg:${srcBg(['clip'], LEVEL[r].mix)}"></span>${t}</li>`).join('')}
        </ul>
        </div>
        <div class="lg-h">Shape: how exact the place is</div>
        <ul>
          <li><span class="pp-dot c-approx s-week"></span>Town or site</li>
          <li><span class="pp-dot c-approx s-week ring"></span>State or region only (approximate)</li>
          <li><span class="pp-dot pp-count c-approx">3</span>Several events at one place</li>
        </ul>
        <div class="lg-h">Path: in date order</div>
        <ul>
          <li><span class="lg-line solid" aria-hidden="true"></span>Between two Known points</li>
          <li><span class="lg-line dashed" aria-hidden="true"></span>Where either end has an approximate date or a probable place</li>
        </ul>      </details>`;
    L.DomEvent.disableClickPropagation(div);
    L.DomEvent.disableScrollPropagation(div);
    return div;
  };
  legend.addTo(map);
  if (window.innerWidth < 760) document.querySelector('.pp-legend details').removeAttribute('open');

  // ---------- time: pilgrimages, range, play ----------
  // Periods follow what she said about her pilgrimages in the clippings; boundaries are approximate.
  const PILGRIMAGES = [
    { label: '1st', title: 'First pilgrimage: Los Angeles to New York, 1953', start: '1953-01-01', end: '1954-03-31' },
    { label: '2nd', title: 'Second: 100 miles in every state, plus Mexico (1955) and the Canadian provinces (1956–57, ending at Windsor), 1955–57', start: '1955-01-01', end: '1957-10-31' },
    { label: '3rd', title: 'Third: every city over 25,000 people, from California in late 1958 to 25,000 miles at Washington in October 1964 (the 1,000-mile walks in Florida and New England in 1958 fall between pilgrimages)', start: '1958-12-01', end: '1964-10-31' },
    { label: '4th', title: 'Fourth, 1966–68', start: '1966-01-01', end: '1968-12-31' },
    { label: '5th', title: 'Fifth, 1969–72', start: '1969-01-01', end: '1972-11-30' },
    { label: '6th', title: 'Sixth, 1972–78', start: '1972-12-01', end: '1978-02-28' },
    { label: '7th', title: 'Seventh, 1978 until her death on July 7, 1981', start: '1978-03-01', end: '1981-07-31' }
  ];
  const MIN_Y = 1952, MAX_Y = 1981;
  const state = { start: `${MIN_Y}-01-01`, end: `${MAX_Y}-12-31`, chip: 'all' };
  let allEvents = [];

  const fromEl = document.getElementById('from'), toEl = document.getElementById('to');
  const rangeLabel = document.getElementById('range-label'), rangeFill = document.getElementById('range-fill');
  const chipsEl = document.getElementById('chips'), listEl = document.getElementById('event-list');
  const listCount = document.getElementById('list-count'), playBtn = document.getElementById('play');

  chipsEl.innerHTML = [{ label: 'All', title: 'All years, 1952–1981', id: 'all' }, ...PILGRIMAGES.map((p, i) => ({ ...p, id: String(i) }))]
    .map(c => `<button type="button" class="chip" data-chip="${c.id}" title="${esc(c.title)}" aria-pressed="false">${esc(c.label)}<span class="sr-only">: ${esc(c.title)}</span></button>`).join('');

  function setRange(start, end, chip) {
    state.start = start; state.end = end; state.chip = chip || null;
    render();
  }

  function syncControls() {
    const y1 = +state.start.slice(0, 4), y2 = +state.end.slice(0, 4);
    fromEl.value = y1; toEl.value = y2;
    const pct = y => ((y - MIN_Y) / (MAX_Y - MIN_Y)) * 100;
    rangeFill.style.left = pct(y1) + '%'; rangeFill.style.width = (pct(y2) - pct(y1)) + '%';
    const chip = state.chip != null && state.chip !== 'all' ? PILGRIMAGES[+state.chip] : null;
    rangeLabel.textContent = chip ? `${chip.label + ' pilgrimage'} · ${formatRange(state.start, state.end)}`
      : (y1 === y2 ? String(y1) : `${y1} – ${y2}`);
    chipsEl.querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.chip === state.chip)));
  }

  fromEl.addEventListener('input', () => {
    if (+fromEl.value > +toEl.value) toEl.value = fromEl.value;
    stopPlay(); setRange(`${fromEl.value}-01-01`, `${toEl.value}-12-31`, +fromEl.value === MIN_Y && +toEl.value === MAX_Y ? 'all' : null);
  });
  toEl.addEventListener('input', () => {
    if (+toEl.value < +fromEl.value) fromEl.value = toEl.value;
    stopPlay(); setRange(`${fromEl.value}-01-01`, `${toEl.value}-12-31`, +fromEl.value === MIN_Y && +toEl.value === MAX_Y ? 'all' : null);
  });
  chipsEl.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    stopPlay();
    if (b.dataset.chip === 'all') setRange(`${MIN_Y}-01-01`, `${MAX_Y}-12-31`, 'all');
    else { const p = PILGRIMAGES[+b.dataset.chip]; setRange(p.start, p.end, b.dataset.chip); }
  });

  // Play: step through one year at a time
  let playTimer = null;
  function stopPlay() {
    if (!playTimer) return;
    clearInterval(playTimer); playTimer = null;
    playBtn.setAttribute('aria-pressed', 'false'); playBtn.classList.remove('is-playing');
    playBtn.querySelector('.play-text').textContent = 'Play';
    playBtn.setAttribute('aria-label', 'Play through the years');
  }
  playBtn.addEventListener('click', () => {
    if (playTimer) { stopPlay(); return; }
    let y = +state.start.slice(0, 4);
    if (state.start.slice(0, 4) !== state.end.slice(0, 4) || y >= MAX_Y) y = MIN_Y; else y += 1;
    map.closePopup();
    playBtn.setAttribute('aria-pressed', 'true'); playBtn.classList.add('is-playing');
    playBtn.querySelector('.play-text').textContent = 'Pause';
    playBtn.setAttribute('aria-label', 'Pause');
    const step = () => {
      setRange(`${y}-01-01`, `${y}-12-31`, null);
      y += 1;
      if (y > MAX_Y) stopPlay();
    };
    step();
    playTimer = setInterval(step, 1400);
  });

  // ---------- straight-line path ----------
  // Every point in date order (by the middle of its date window), at a named town or site and dated to within about a month.
  // Solid between two Known points, dashed where either end is less certain.
  const PATH_MAX_SPAN = 45;
  const showPathEl = document.getElementById('show-path');
  const mid = p => (Date.parse(p.date_start) + Date.parse(p.date_end || p.date_start)) / 2;

  function drawPath(shown) {
    pathLayer.clearLayers();
    if (!showPathEl.checked) return;
    const pts = shown
      .filter(p => days(p.date_start, p.date_end) <= PATH_MAX_SPAN && !isApproxPlace(p))
      .sort((a, b) => mid(a) - mid(b));
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      if (a.__coords.join() === b.__coords.join()) continue;           // same place: nothing to draw
      const solid = a.certainty === 'Known' && b.certainty === 'Known';
      L.polyline([[a.__coords[1], a.__coords[0]], [b.__coords[1], b.__coords[0]]], {
        pane: 'paths', interactive: false,
        color: solid ? '#3d3d3d' : '#6b6b6b',
        weight: solid ? 1.4 : 1.6,
        opacity: solid ? 0.75 : 0.7,
        dashArray: solid ? null : '5 6',
        lineCap: 'round'
      }).addTo(pathLayer);
    }
  }
  showPathEl.addEventListener('change', () => render());

  // dot colour: by certainty (default) or by kind of source
  function readColorMode() {
    colorMode = (document.querySelector('input[name="color-mode"]:checked') || {}).value || 'certainty';
    document.querySelector('.pp-legend .lg-cert').hidden = colorMode === 'source';
    document.querySelector('.pp-legend .lg-src').hidden = colorMode !== 'source';
    kindFilterEl.hidden = colorMode !== 'source';
  }

  // filter by kind of source (only while dots are coloured by source)
  // an event stays if any of its sources is of a ticked kind
  const kindFilterEl = document.getElementById('kind-filter');
  const kindOn = { clip: true, own: true, media: true, fbi: true };
  function buildKindFilter() {
    kindFilterEl.insertAdjacentHTML('beforeend', KIND_ORDER.map(k => {
      const n = allEvents.filter(p => kindsOf([p]).includes(k)).length;
      return `<label class="toggle"><input type="checkbox" data-kind="${k}" checked>
        <span class="pp-swatch src lv-known" style="--src-bg:${KINDS[k].color};margin-top:0" aria-hidden="true"></span>
        <span>${esc(KINDS[k].label)} <span class="kind-n">(${n})</span></span></label>`;
    }).join(''));
    kindFilterEl.addEventListener('change', e => {
      const k = e.target.dataset.kind; if (!k) return;
      kindOn[k] = e.target.checked;
      render();
    });
  }
  const kindShown = p => colorMode !== 'source' || kindsOf([p]).some(k => kindOn[k]);
  document.querySelectorAll('input[name="color-mode"]').forEach(r => r.addEventListener('change', () => { readColorMode(); render(); }));

  // ---------- event list: a toggle, closed by default ----------
  const listToggle = document.getElementById('list-toggle');
  listToggle.addEventListener('click', () => {
    const open = listToggle.getAttribute('aria-expanded') !== 'true';
    listToggle.setAttribute('aria-expanded', String(open));
    document.getElementById('event-list').hidden = !open;
    listToggle.closest('.side-list').classList.toggle('is-open', open);
    document.getElementById('intro').classList.toggle('list-open', open);
    if (open) { const cur = document.querySelector('.ev.is-current'); if (cur) cur.scrollIntoView({ block: 'nearest' }); }
  });

  // ---------- render: filter, regroup, redraw, list ----------
  const overlaps = p => p.date_start <= state.end && (p.date_end || p.date_start) >= state.start;

  function render() {
    syncControls();
    map.closePopup();
    markerLayer.clearLayers();
    index = new Map();
    const shown = allEvents.filter(p => overlaps(p) && kindShown(p));

    // group events that share a map point, keep each group in date order
    const groups = new Map();
    for (const p of shown) {
      const key = p.__coords.join(',');
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(p);
    }
    [...groups.values()]
      .sort((a, b) => a[0].date_start.localeCompare(b[0].date_start))   // tab order follows time
      .forEach(addGroup);
    drawPath(shown);

    listCount.textContent = `${shown.length} of ${allEvents.length}`;
    listEl.innerHTML = shown.map(p => {
      const cert = certOf(p), pt = paint([p], isApproxPlace(p));
      return `<li><button type="button" class="ev" data-id="${esc(p.event_id)}">
          <span class="pp-swatch ${pt.cls}" style="${pt.style}" aria-hidden="true"></span>
          <span class="ev-body">
            <span class="ev-date">${esc(formatRange(p.date_start, p.date_end))}</span>
            <span class="ev-place">${esc(placeOf(p))}</span>
            <span class="ev-text">${esc(p.activity || '')}</span>
          </span>
          <span class="sr-only">. ${esc(cert.label)}</span>
        </button></li>`;
    }).join('') || `<li class="ev-empty">No documented events in this period${colorMode === 'source' && !KIND_ORDER.every(k => kindOn[k]) ? ' from the ticked kinds of source' : ''}.</li>`;
  }

  // open an event from the list: centre its dot and show its details
  listEl.addEventListener('click', e => {
    const b = e.target.closest('.ev'); if (!b) return;
    const hit = index.get(b.dataset.id); if (!hit) return;
    stopPlay();
    const ll = hit.marker.getLatLng();
    const z = Math.max(map.getZoom(), 6);
    hit.marker._ppNext = hit.i;
    openedByKeyboard = e.detail === 0;      // keyboard "click" has detail 0
    returnFocusTo = openedByKeyboard ? b : null;
    map.closePopup();
    map.flyTo(ll, z, { duration: 0.6 });
    map.once('moveend', () => hit.marker.openPopup());
  });

  // open an event from the address, e.g. map/#E0123 (used by the timeline's "on the map" links)
  function openFromHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    const hit = id && index.get(id); if (!hit) return false;
    hit.marker._ppNext = hit.i;
    map.closePopup();
    map.setView(hit.marker.getLatLng(), Math.max(map.getZoom(), 7));
    hit.marker.openPopup();
    const li = listEl.querySelector(`.ev[data-id="${CSS.escape(id)}"]`);
    if (li) li.scrollIntoView({ block: 'nearest' });
    return true;
  }
  window.addEventListener('hashchange', openFromHash);

  // ---------- load ----------
  fetch('../peace-pilgrim-status.json?v=' + VERSION)
    .then(r => r.ok ? r.json() : null)
    .then(s => { if (s) STATUS = { miles: s.miles || [], shoes: s.shoes || [] }; })
    .catch(() => {});
  fetch(DATA_URL)
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(data => {
      document.getElementById('count').textContent = data.features.length;
      allEvents = data.features
        .map(f => Object.assign({ __coords: f.geometry.coordinates }, f.properties))
        .sort((a, b) => a.date_start.localeCompare(b.date_start) || a.event_id.localeCompare(b.event_id));
      buildKindFilter();
      readColorMode();   // a browser may restore the radio after a reload
      render();
      // first view: the lower 48 states, framed in the part of the map not covered by the sidebar
      const pad = panelPadding();
      map.fitBounds([[25, -124], [49, -67]], { paddingTopLeft: [pad.x, pad.y], paddingBottomRight: [24, 24] });
      if (location.hash) openFromHash();
    })
    .catch(err => {
      document.getElementById('count').textContent = '0';
      console.error('Could not load data', err);
    });
})();