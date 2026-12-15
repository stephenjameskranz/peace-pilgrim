// Builds charts/tunic-photos/manifest.json for the tunic photo timeline on the Charts page.
const fs = require('fs'), path = require('path'), dir = path.join(__dirname, '../charts/tunic-photos');
const parse = t => { const R = []; let r = [], c = '', q = 0; for (let i = 0; i < t.length; i++) { const ch = t[i]; if (q) { if (ch === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = 0; } else c += ch; } else if (ch === '"') q = 1; else if (ch === ',') { r.push(c); c = ''; } else if (ch === '\n') { r.push(c.replace(/\r/, '')); R.push(r); r = []; c = ''; } else c += ch; } return R; };
const R = parse(fs.readFileSync(path.join(dir, '../../peace-pilgrim-sources.csv'), 'utf8').replace(/^\uFEFF/, ''));
const C = Object.fromEntries(R.slice(1).map(r => [r[0], Object.fromEntries(R[0].map((k, i) => [k, r[i]]))]));
// same photo as another entry (022 Oklahoma City and 038 Newton reprint the Jan 1953 Whittier photo, 013)
const SKIP = new Set(['048', '063', '243', '022', '038']);
// undated clippings: [sort date, label]
const D = { '005': ['1953-01-05', 'Jan 5, 1953'], '007': ['1953-01-12', 'Jan 12, 1953'], '009': ['1953-01-14', 'Jan 1953'], '013': ['1953-01-09', 'Jan 1953'], '017': ['1953-01-28', 'late Jan 1953'], '022': ['1953-05-02', 'spring 1953'], '281': ['1953-05-01', 'spring 1953'], '018': ['1953-05-16', 'May–June 1953'], '019': ['1953-05-16', 'May–June 1953'], '036': ['1953-07-15', 'July 1953'], '061': ['1953-11-20', 'Nov 1953'], '065': ['1953-12-05', 'Dec 1953'], '093': ['1955-03-15', 'spring 1955'], '094': ['1955-06-10', 'June 1955'], '078': ['1955-06-25', 'mid-1955'], '087': ['1955-11-15', 'Nov 1955'], '102': ['1956-03-20', 'spring 1956'], '107': ['1956-07-15', 'July 1956'], '202': ['1957-06-30', 'Jun 30, 1957'], '122': ['1957-08-03', 'Aug 1957'], '124': ['1958-06-01', 'Oct 1957 – 1958'], '138': ['1959-10-15', 'Oct 1959'], '161': ['1961-06-03', 'June 1961'], '167': ['1962-04-08', '1962'], '171': ['1964-07-01', 'summer 1964'], '190': ['1969-06-20', 'Jun 20, 1969'], '195': ['1972-07-01', '1972'], '198': ['1973-08-15', '1973'], '206': ['1973-12-01', '1973'], '220': ['1976-01-20', 'Jan 1976'], '237': ['1977-06-01', '1977'], '252': ['1979-06-01', '1979'], '250': ['1979-11-20', 'late 1979'], '258': ['1980-07-01', '1980'], '259': ['1980-12-01', 'late 1980'],
  '028': ['', 'after Oct 1964'], '240': ['', '1970s'], '271': ['', 'printed 1984'], '277': ['', 'printed 1986: tunic kept by the Rushes'] };
const G = 'https://www.peacepilgrim.org/photos-her-pilgrimage/tavam4dfbgshpms4ggvyr9fdfqq3yc';
// FoPP photos: [sort date, label, place]
const P = { p01: ['1953-07-02', 'mid-1953 or later', '"first tunic"'], p02: ['1953-12-28', '1953–54', ''], p03: ['1953-07-03', '1953', ''], p04: ['1954-07-01', '1954', 'North Carolina'], p05: ['1956-07-01', '1956', ''], p06: ['1956-07-03', 'about 1955–58', ''], p07: ['1956-07-03', 'about 1955–58', ''], p08: ['1956-07-04', 'about 1955–58', ''], p09: ['1957-07-01', '1957', ''], p10: ['', '"early years"', ''], p11: ['', '"early years"', ''], p12: ['1960-07-01', 'about 1959 – early 1960s', ''], p14: ['1961-07-01', 'about 1959–64', ''], p19: ['1968-07-01', '1968', 'Virginia'], p20: ['1969-07-01', '1969', 'Portland, OR'], p22: ['1972-07-01', '1972', 'Buffalo, NY'], p24: ['1972-07-02', '1972', 'Indiana'], p25: ['1968-01-01', 'FoPP says 1972; probably 1967–68', 'Virginia'], p26: ['1973-10-10', '1973', ''], p27: ['1975-03-13', 'probably Mar 1975', 'Stillwater, OK'], p32: ['1979-07-01', '1979', 'Alaska'], p33: ['1980-07-01', 'late 1970s – 1980', ''], p35: ['', 'late 1970s – 1980', ''], p50: ['1954-07-01', '1954', 'North Carolina'], p51: ['1954-07-02', '1953–54', ''], p52: ['1956-07-01', '1956', ''], p53: ['1956-07-02', '1956', ''], p54: ['1955-07-01', 'FoPP says 1966; probably 1955–56', ''], p55: ['1957-07-01', '1957', 'Manitoba'], p56: ['1957-07-02', '1957', 'Oregon'], p57: ['1958-07-01', '1957–58', ''], p58: ['1973-10-10', 'late 1973', ''], p59: ['1975-03-13', 'probably Mar 1975', 'Stillwater, OK'], p60: ['1980-07-01', '1980', 'Hawaii'] };
const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const style = (id, side, d) => {
  if (!d) return 0;
  if (side === 'B') return d < '1955' ? 1 : d < '1957' ? 2 : d < '1958-12' ? 3 : d < '1967' ? 4 : d < '1973-08' ? 5 : 6;
  if (['203', '217', 'p26'].includes(id)) return 6;
  if (id === '022') return 1;
  return d < '1953-03' ? 1 : d < '1959' ? 2 : d < '1967-03' ? 3 : d < '1969' ? 4 : 5;
};
const out = [];
for (const f of fs.readdirSync(dir).filter(f => /\.jpg$/.test(f)).sort()) {
  const [id, side] = f.replace('.jpg', '').split('-');
  if (SKIP.has(id)) continue;
  let e;
  if (id[0] === 'p') { const x = P[id] || ['', 'undated, late 1960s–70s', '']; e = { d: x[0], date: x[1], place: x[2], src: 'FoPP photo', url: G }; }
  else {
    const s = C[id], x = D[id]; if (!x && s.date_precision[0] === 'y') console.log('no date override', id, s.date);
    const [y, m, dd] = s.date.split('-').map(Number);
    e = { d: x ? x[0] : s.date.length === 7 ? s.date + '-15' : s.date, date: x ? x[1] : dd ? `${M[m - 1]} ${dd}, ${y}` : `${M[m - 1]} ${y}`, place: [s.city, s.state_province].filter(Boolean).join(', ').replace('Los Angeles', 'Los Angeles'), src: '#' + id, url: s.source_url };
  }
  out.push({ f, side, k: style(id, side, e.d), ...e });
}
out.sort((a, b) => (a.d || '9').localeCompare(b.d || '9'));
fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify(out));
console.log(out.length, 'photos;', out.filter(o => o.side === 'F').length, 'fronts,', out.filter(o => o.side === 'B').length, 'backs');
