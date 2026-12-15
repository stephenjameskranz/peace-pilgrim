// Her tunic, year by year: back legends dated from clippings and FoPP photos.
// Sources: notes/tunic-timeline.md, notes/clippings-*.md. Dates use the corrected clipping dates from the notes.
(function () {
  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const DAY = 86400000, t = d => Date.parse(d);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const CLIP = 'https://www.peacepilgrim.org/s/';
  const IMG = 'https://images.squarespace-cdn.com/content/v1/57fd0b4a59cc68f193ae8ee9/';
  const G1 = 'https://www.peacepilgrim.org/photos-of-peace-pilgrim';
  const G2 = 'https://www.peacepilgrim.org/photos-her-pilgrimage/tavam4dfbgshpms4ggvyr9fdfqq3yc';

  // clipping id -> [paper, scan file]
  const SRC = {
    '001': ['WPEN radio, Philadelphia', 'PPclip_1952Dec_WPEN-Radio-Phili-Excerpts.pdf'],
    '011': ['San Diego Evening Tribune', 'PPclip_1953Jan16_SanDiegoCA-photo.pdf'],
    '037': ['Wichita Eagle', 'PPclip_1953Jun16_WichitaKS-w-photo.pdf'],
    '040': ['Topeka Daily Capital', 'PPclip_1953June27_TopekaKS-photos.pdf'],
    '036': ['St. Louis Globe-Democrat', 'PPclip_1953-StLouisMO-photo.pdf'],
    '051': ['Toledo Blade', 'PPclip_1953Sept17-ToledoOH-w-photo.pdf'],
    '055': ['Pittsburgh-area paper', 'PPclip_1953-ShadysidePA.pdf'],
    '060': ['Journal-Every Evening, Wilmington', 'PPclip_1953Nov30_WilmingtonDE-w-photo.pdf'],
    '069': ['The Churchman', 'PPclip_1950s_EpiscopalBulletin.pdf'],
    '074': ['Mirror-News, Los Angeles', 'PPclip_1955Jan1-PasadenaCAMirrorNews-w-photospi.pdf'],
    '080': ['Mitchell Daily Republic', 'PPclip_1955MitchellSD-DailyRepublic-w-Photoi.pdf'],
    '083': ['Waukesha Daily Freeman', 'PPclip_1955Aug24_WaukeshaWI-DailyFreeman-w-photo.pdf'],
    '280': ['Hutchinson News-Herald', 'PPclip_1955Oct19_HutchinsonKANewsHerald-9f5a.pdf'],
    '088': ['Kansas City Star', 'PPclip_1955_KansasCityStar.pdf'],
    '097': ['Jackson State Times', 'PPclip_1956Jan11_JacksonMI-w-photo.pdf'],
    '100': ['Owensboro Messenger-Inquirer', 'PPclip_1956Mar2-OwensboroKY-Messenger-w-photo.pdf'],
    '107': ['North Adams Transcript', 'PPclip_1956NorthAdamsMA-Transcript-w-photoi.pdf'],
    '108': ['Bridgeport Post', 'PPclip_1956Aug15_BridgeportCT-w-photoi.pdf'],
    '114': ['St. Petersburg Times', 'PPclip_1956Dec23-StPetersburgFL-w-photo.pdf'],
    '202': ['Winnipeg Free Press', 'PPclip_1973Canada-w-photo.pdf'],
    '115': ['Windsor Star', 'PPclip_1957Jan26-WindsorONT-w-photos.pdf'],
    '117': ['The Albertan, Calgary', 'PPclip_1957June7CalgaryAlbertanCAN-w-photo.pdf'],
    '125': ['Santa Cruz Sentinel', 'PPclip_1958De18_SantaCruzCA-w-photo.pdf'],
    '127': ['Sacramento Union', 'PPclip_1959Jan12_SacramentoCA-w-photo.pdf'],
    '131': ['Capital Journal, Salem', 'PPclip_1959June28_-SalemOR-w-photo.pdf'],
    '138': ['Las Vegas Sun', 'PPclip_1959_LasVegasNV-photo.pdf'],
    '151': ['Tyler Morning Telegraph', 'PPclip_1960Dec3_TylerTX.pdf'],
    '173': ['Newport News Times-Herald', 'PPclip_1964May4-NewportNewsVA-w-photo.pdf'],
    '176': ['UPI Telephoto, San Jose Mercury-News', 'PPclip_1964Nov1-SanJoseCA-photo.pdf'],
    '177': ['Miami Herald', 'PPclip_1965Feb13_MiamiFL.pdf'],
    '028': ['Friends of Unity (Unity School)', 'PPclip_1950s_LeesSummitMO-photo-PINK.pdf'],
    '178': ['Los Angeles Times', 'PPclip_1965Dec31_LosAngelesCA-Times-w-photo.pdf'],
    '019': ['Guthrie paper', 'PPclip_1953-GuthrieOK-photo2.pdf'],
    '179': ['Santa Fe New Mexican', 'PPclip_1966-SantaFe-NM-New.pdf'],
    '180': ['Chicago Tribune', 'PPclip_1967May12_ChicagoIL-w-photo.pdf'],
    '181': ['Milwaukee Journal', 'PPclip_1967July21_MilwaukeeWI-w-photo.pdf'],
    '184': ['Fort Wayne News-Sentinel', 'PPclip_1968Apr6_FortWayneIN-w-photo.pdf'],
    '187': ['Washington Post', 'PPclip_1968Oct28_SilverSpringMD-w-photo.pdf'],
    '189': ['Los Angeles Times', 'PPclip_1969Jan12_LosAngelesCA-Times-photo.pdf'],
    '197': ['The Union, Grass Valley', 'PPclip_1973May18-NevadaCityCA-w-photo.pdf'],
    '205': ['Pasadena Star-News', 'PPclip_1973Dec16-PasadenaCA-w-photo.pdf'],
    '210': ['State Press, Arizona State', 'PPclip_1974Apr11_TempeAZ-w-photos.pdf'],
    '211': ['Enid Morning News', 'PPclip_1975Mar8_EnidOK-w-photo.pdf'],
    '212': ['Stillwater News-Press', 'PPclip_1975-Mar13_StillwaterOK.pdf'],
    '216': ['Holt County Independent', 'PPclip_1975June5_ONeillNE-w-photos.pdf'],
    '218': ['Austin American-Statesman', 'PPclip_1976Jan10-AugtinTX-w-illus.pdf'],
    '222': ['UT Daily Beacon', 'PPclip_1976May13-KnoxvilleTN.pdf'],
    '225': ['Springfield, IL, weekly', 'PPclip_1976sune18-SpringfieldIL.pdf'],
    '236': ['Christian Science Monitor', 'PPclip_1977Sept20_BostonChristianSciMonitor-w-photo.pdf'],
    '244': ['El Cerrito paper', 'PPclip_1978-ElCerritoCA.pdf'],
    '003': ['Los Angeles Times', 'PPclip_1953Jan4_LAtimes_first-article.pdf'],
    '005': ['United Press photo, Los Angeles', 'PPclip_1953Jan5_LosAngelesCA.pdf'],
    '059': ['Wilmington Morning News', 'PPclip_1953Nov30_WilmingtonDE-w-photo.pdf'],
    '111': ['Durham Sun', 'PPclip_1956Nov12_DurhamNC-photo-3kc5.pdf'],
    '116': ['The Province, Vancouver', 'PPclip_1957May21VancouverBC-photo.pdf'],
    '120': ['The Guardian, Charlottetown', 'PPclip_1957July22CharlottetownCAN-w-photo-d9mx.pdf'],
    '128': ['Evening Tribune, San Diego', 'PPclip_1959Mar17_SanDiegoCa-w-photo.pdf'],
    '152': ['Tyler Morning Telegraph', 'PPclip_1960Dec3_TylerTX-w-photo.pdf'],
    '153': ['Houston Chronicle', 'PPclip_1961Mar9_HoustonTX-w-photo.pdf'],
    '159': ['St. Paul Pioneer Press', 'PPclip_1961June9_StPPaulMS-w-photo.pdf'],
    '170': ['Batavia paper', 'PPclip_1963Ap16-BataviaNY-w-photo.pdf'],
    '172': ['Charlotte Observer', 'PPclip_1964Mar26-CharlotteNC-Observer-photo.pdf'],
    '174': ['New Brunswick, NJ, paper', 'PPclip_1964June17-NewBruswickNJ-photo.pdf'],
    '182': ['Salina paper', 'PPclip_1967Oct31_SalinaKS-w-photo.pdf'],
    '183': ['Lafayette Journal and Courier', 'PPclip_1968Mar28_LafayetteIN-w-photo.pdf'],
    '185': ['Gary Post-Tribune', 'PPclip_1968Apr17_GaryIN-w-photo.pdf'],
    '186': ['Alliance Review', 'PPclip_1968May20-AllianceOH-w-photo.pdf'],
    '192': ['Pine Bluff Commercial', 'PPclip_1971Feb27_PineBluffAK-w-photo.pdf'],
    '199': ['Capital Journal, Salem', 'PPclip_1973June18-SalemOR-w-photo.pdf'],
    '201': ['Seattle Post-Intelligencer', 'PPclip_1973July19-SeattleWA-w-photo.pdf'],
    '203': ['Independent-Journal, San Rafael', 'PPclip_1973Sept28_SanRafaelCA-photo.pdf'],
    '207': ['Anaheim Bulletin', 'PPclip_1974Jan18_AnaheimCA-w-photo.pdf'],
    '226': ['Grand Rapids Press', 'PPclip_1976Aug21-GrandRapidsMI-w-photo.pdf'],
    '256': ['Honolulu Advertiser', 'PPclip_1980Aug15_Honolulu-w-photo.pdf'],
    '260': ['New Orleans paper', 'PPclip_1981Mar15_NewOrleans-photo.pdf'],
    '266': ['Valparaiso Vidette-Messenger', 'PPclip_1981Jul9_ValparaisoIN-w-photo.pdf'],
    '270': ['Hemet News', 'PPclip_1984Feb16_HemetCA-Rushes-2.pdf']
  };
  const clip = id => SRC[id] ? `<a href="${CLIP}${SRC[id][1]}" target="_blank" rel="noopener">#${id}</a>` : '#' + id;
  const clips = (...ids) => ids.map(clip).join(', ');
  const img = (file, text) => `<a href="${IMG}${file}" target="_blank" rel="noopener">${text}</a>`;

  // the six back legends
  const L = [
    { k: 1, short: 'Coast to coast', lines: ['WALKING', 'COAST TO COAST', 'FOR PEACE'] },
    { k: 2, short: '10,000 · Disarmament', lines: ['WALKING', '10,000', 'MILES', 'FOR', 'WORLD', 'DISARMAMENT'] },
    { k: 3, short: '10,000 on foot', lines: ['10,000', 'MILES', 'ON FOOT', 'for', 'WORLD', 'PEACE'] },
    { k: 4, short: 'Walking 25,000', lines: ['WALKING', '25,000', 'MILES', 'FOR', 'WORLD', 'PEACE'] },
    { k: 5, short: '25,000 on foot · World', lines: ['25,000', 'MILES', 'ON FOOT', 'for', 'WORLD', 'PEACE'] },
    { k: 6, short: '25,000 on foot · Peace', lines: ['25,000', 'MILES', 'ON FOOT', 'for', 'PEACE'] }
  ];

  // dated sightings. kind: photo (clipping photo shows it), text (clipping words), fopp (FoPP photo, FoPP's date)
  // prec: day | month | year (drawn with a horizontal bar)
  const S = [
    { k: 1, d: '1953-01-16', prec: 'day', kind: 'photo', src: '011', place: 'San Diego, CA', what: 'Mirror photo showing front and back. Annotated in her hand as a good picture of her sign.' },
    { k: 1, d: '1953-06-16', prec: 'day', kind: 'photo', src: '037', place: 'Wichita, KS', what: 'Waving, with the back lettering showing.' },
    { k: 1, d: '1953-06-27', prec: 'day', kind: 'photo', src: '040', place: 'Topeka, KS', what: 'Two photos, front and back; the caption quotes the back.' },
    { k: 1, d: '1953-07-15', prec: 'month', kind: 'photo', src: '036', place: 'St. Louis, MO', what: 'Looking back over her shoulder at the lettering. Undated photo; placed in July 1953 by her route.' },
    { k: 1, d: '1953-09-17', prec: 'day', kind: 'text', src: '051', place: 'Toledo, OH', what: 'White-painted lettering; the paper misprints the back as "from cost to coast".' },
    { k: 1, d: '1954-07-01', prec: 'year', kind: 'fopp', file: '1505833327599-T68QCG9XY8RWCVSE6H2B/PPphoto_1954_North+Carolina_early+tunicLowRes.jpg', place: 'North Carolina', caption: '1954 – North Carolina', what: 'Back view: WALKING COAST TO COAST FOR PEACE, hand-painted.' },

    { k: 2, d: '1955-01-01', prec: 'day', kind: 'photo', src: '074', place: 'Pasadena, CA', what: 'Two photos, front and back. The article notes the new back.' },
    { k: 2, d: '1955-08-24', prec: 'day', kind: 'text', src: '083', place: 'Waukesha, WI', what: 'Quotes "Walking 10,000 miles for World Disarmament."' },
    { k: 2, d: '1955-10-18', prec: 'day', kind: 'text', src: '280', place: 'Hutchinson, KS', what: 'Hand-sewn tunic; quotes the back.' },
    { k: 2, d: '1955-11-01', prec: 'day', kind: 'text', src: '088', place: 'Kansas City, MO', what: 'Tunic lettered "Walking 10,000 Miles for World Disarmament."' },
    { k: 2, d: '1956-06-01', prec: 'year', kind: 'fopp', file: '1505833363014-BVUW7WSE9MYBCTTI64Z6/PPphoto_1956_walking_10KLowRes.jpg', place: 'street', caption: '1956 (walking, back view)', what: 'Back view: WALKING 10,000 MILES FOR WORLD DISARMAMENT.' },
    { k: 2, d: '1956-08-05', prec: 'month', kind: 'photo', src: '107', place: 'North Adams, MA', what: 'Back view on Mt. Greylock: WALKING 10,000 MILES FOR WORLD DISARMAMENT.' },
    { k: 2, d: '1956-12-23', prec: 'day', kind: 'photo', src: '114', place: 'St. Petersburg, FL', what: 'Photo still shows Disarmament (the article itself says "for peace").' },

    { k: 3, d: '1957-06-07', prec: 'day', kind: 'photo', src: '117', place: 'Calgary, AB', what: 'Back view on a prairie highway; the caption quotes "10,000 miles on foot for world peace."' },
    { k: 3, d: '1957-06-30', prec: 'day', kind: 'photo', src: '202', place: 'Winnipeg, MB', what: 'Back of a zip-front jacket: TEN THOUSAND MILES ON FOOT FOR WORLD PEACE. The FoPP index dates it 1973; the 10,400-mile count and the first walk into Winnipeg put it in 1957.' },
    { k: 3, d: '1957-07-01', prec: 'year', kind: 'fopp', file: '1505833382572-6THHHGE5DRTWWAX0LY9O/PPphoto_1957_Manitoba_Kneeling10kLowRes.jpg', place: 'Manitoba', caption: '1957 – Manitoba', what: 'Kneeling, back view: 10,000 MILES ON FOOT FOR WORLD PEACE.' },
    { k: 3, d: '1957-09-26', prec: 'day', kind: 'photo', src: '115', place: 'Windsor, ON', what: 'Photos front and back. The FoPP index says Jan 26; the clipping is hand-dated Sep 26, 1957.' },

    { k: 4, d: '1958-12-12', prec: 'day', kind: 'text', src: '125', place: 'Santa Cruz, CA', what: 'Tunic now reads "Walking 25,000 Miles for World Peace" (her new goal).' },
    { k: 4, d: '1959-01-11', prec: 'day', kind: 'photo', src: '127', place: 'Sacramento, CA', what: 'Photos front and back: WALKING 25,000 MILES FOR WORLD PEACE.' },
    { k: 4, d: '1959-10-15', prec: 'month', kind: 'photo', src: '138', place: 'Las Vegas, NV', what: 'Back view, with the deep pocket band at the hem.' },
    { k: 4, d: '1960-12-02', prec: 'day', kind: 'text', src: '151', place: 'Tyler, TX', what: 'Lettering sewn on the front of a sweater; back quoted.' },
    { k: 4, d: '1964-10-28', prec: 'month', kind: 'photo', src: '176', place: 'Washington, DC', what: 'UPI photo at the White House gate, at the 25,000-mile finish: still WALKING 25,000 MILES FOR WORLD PEACE.' },
    { k: 4, d: '1965-02-12', prec: 'day', kind: 'photo', src: '177', place: 'Palm Beach, FL', what: 'Back view; the article calls the lettering "stenciled".' },

    { k: 5, d: '1967-05-12', prec: 'day', kind: 'text', src: '180', place: 'Chicago, IL', what: 'Back reads "25,000 Miles On Foot For World Peace".' },
    { k: 5, d: '1967-07-21', prec: 'day', kind: 'photo', src: '181', place: 'Milwaukee, WI', what: 'Back view: 25,000 MILES ON FOOT FOR WORLD PEACE (the article shortens it).' },
    { k: 5, d: '1967-10-31', prec: 'day', kind: 'photo', src: '182', place: 'Salina, KS', what: 'Clear back view: 25,000 MILES ON FOOT FOR WORLD PEACE, in wide, squared letters.' },
    { k: 5, d: '1968-04-04', prec: 'day', kind: 'photo', src: '184', place: 'Fort Wayne, IN', what: 'Studying an Indiana road map, back to the camera.' },
    { k: 5, d: '1969-01-12', prec: 'day', kind: 'photo', src: '189', place: 'Los Angeles, CA', what: 'Front and back, walking along railroad tracks; sewn-on block letters.' },
    { k: 5, d: '1970-12-15', prec: 'month', kind: 'text', src: '212', place: 'Stillwater, OK', what: 'Recalled in March 1975: on her December 1970 visit the back still said "world peace".' },
    { k: 5, d: '1973-06-18', prec: 'day', kind: 'text', src: '199', place: 'Salem, OR', what: 'Back quoted: "25,000 MILES ON FOOT FOR WORLD PEACE."' },
    { k: 5, d: '1973-07-19', prec: 'day', kind: 'text', src: '201', place: 'Seattle, WA', what: 'The latest sighting of "World": "Passersby may snicker as they read \'25,000 Miles On Foot For World Peace\' across her back."' },

    { k: 6, d: '1973-10-10', prec: 'late', kind: 'fopp', file: '1505833431362-RRMHDI8VQOMRGD3XQ73L/PPphoto_1973_flyerbacksideLowRes.jpg', place: '', caption: '1973 (flyer, back)', what: 'Back view: 25,000 MILES ON FOOT FOR PEACE. FoPP says 1973; "World" was still there on July 19, so it must be later that year.' },
    { k: 6, d: '1973-12-15', prec: 'day', kind: 'photo', src: '205', place: 'Pasadena, CA', what: 'Staff photo, back view: 25,000 MILES ON FOOT FOR PEACE. "Peace Pilgrim" sewed on the front.' },
    { k: 6, d: '1974-04-10', prec: 'day', kind: 'text', src: '210', place: 'Tempe, AZ', what: '"25,000 Miles On Foot For Peace", with no "World".' },
    { k: 6, d: '1975-03-08', prec: 'day', kind: 'text', src: '211', place: 'Enid, OK', what: 'Back quoted without "World".' },
    { k: 6, d: '1975-03-13', prec: 'day', kind: 'text', src: '212', place: 'Stillwater, OK', what: 'Notes that "world" has been dropped since her 1970 visit.' },
    { k: 6, d: '1975-06-05', prec: 'day', kind: 'photo', src: '216', place: "O'Neill, NE", what: 'Front and back photos: 25,000 MILES ON FOOT FOR PEACE.' },
    { k: 6, d: '1976-01-10', prec: 'day', kind: 'text', src: '218', place: 'Austin, TX', what: 'Navy tunic, back "25,000 Miles on Foot For Peace".' },
    { k: 6, d: '1976-05-11', prec: 'day', kind: 'text', src: '222', place: 'Knoxville, TN', what: 'A light-blue sweatshirt with the same words on the back.' },
    { k: 6, d: '1977-09-20', prec: 'month', kind: 'text', src: '236', place: 'Boston, MA', what: 'A navy smock, back "25,000 miles on foot for peace".' },
    { k: 6, d: '1978-07-01', prec: 'year', kind: 'text', src: '244', place: 'El Cerrito, CA', what: 'Back "25,000 Miles on Foot for Peace".' },
    { k: 6, d: '1980-07-01', prec: 'year', kind: 'fopp', file: '1505835905938-BN590RZIZD3XY0074FWG/PPphoto_color_1980_Hawaii_25klavashoreLowRes.jpg', place: 'Hawaii', caption: '1980 – Hawaii (lava shore)', what: 'Colour, back view on a lava shore: 25,000 MILES ON FOOT FOR PEACE.' }
  ];

  // the front always read PEACE PILGRIM; these are the lettering styles, sorted by what the photos show
  const F = [
    { k: 1, short: 'Tall, sign-painted', yrs: 'January 1953', items: [
      `Tall, narrow, slanting letters, the two lines set well apart and large enough to fill the chest. This is the tunic she set out in: Los Angeles, Jan 4 and 5 (${clips('003', '005')}), and San Diego, Jan 16 (${clip('011')}).`,
      `Gone by spring 1953. That fits her own account: the first tunic was in ribbons by Tucson and a replacement was waiting in Dallas (${clip('055')}).`
    ] },
    { k: 2, short: 'Small, high on chest', yrs: 'spring 1953 – 1957', items: [
      `Small hand lettering set high on the chest, about a third of the width of the tunic. The size and spacing vary a little from one tunic to the next; in 1956 the letters are usually spread wide (${clips('111', '114')}).`,
      `Photos from Guthrie and Topeka, spring 1953 (${clips('019', '040')}) to Windsor, Sep 1957 (${clip('115')}). Papers call the letters painted in 1953 and sewn from Nov 1953 (${clips('051', '060')}).`
    ] },
    { k: 3, short: 'Larger, rounded', yrs: '1959 – 1966', items: [
      `Bigger, heavier letters with round curves, set lower on the chest: San Diego, Mar 1959 (${clip('128')}), Tyler, Dec 1960 (${clip('152')}), St. Paul, Jun 1961 (${clip('159')}). Arrives with the 25,000-mile tunics.`,
      `A Salem reporter remembered the 1959 letters as cut from a handmade stencil (${clip('199')}). The step from the style before is gradual, so this is the least sharp dividing line.`
    ] },
    { k: 4, short: 'Wide, squared', yrs: '1967 – 1968', items: [
      `The most distinctive lettering: low, very wide letters with squared-off corners. The back matches (Salina, Oct 1967, ${clip('182')}).`,
      `Chicago, May 1967 (${clip('180')}) to Silver Spring, Oct 1968 (${clip('187')}). The change came after Oct 1966, when a Santa Fe photo still shows the older lettering (${clip('179')}).`
    ] },
    { k: 5, short: 'Block, cut corners', yrs: '1969 – July 1981', items: [
      `Large varsity-style block letters with cut-off corners, sewn on. In FoPP's ${img('1505833416655-GP9VN3KVJGX2SK09NL7Q/PPphoto_1972_BuffaloLowRes.jpg', '1972 Buffalo photo')} you can see the stitching around each letter.`,
      `First seen Los Angeles, Jan 1969 (${clip('189')}). A Salem reporter thought they looked factory-made in 1973 (${clip('199')}); one in Springfield called them hand-cut and hand-stitched in 1976 (${clip('225')}).`,
      `Still worn the weekend before she died (${clip('266')}).`
    ] },
    { k: 6, short: 'Rounded (1973)', yrs: '1973, alongside the block letters', items: [
      `Thinner letters with rounded corners: San Rafael, Sep 1973 (${clip('203')}) and FoPP's ${img('1505833436647-ZP5COA9L5V8L1Y2EPQ1A/PPphoto_1973_flyerfrontsideLowRes.jpg', '1973 flyer photo')}. Two months earlier in Seattle she wore block letters (${clip('201')}), so this was probably a second tunic, not a change of style.`
    ] }
  ];

  const FS = [
    { k: 1, d: '1953-01-04', prec: 'day', kind: 'photo', src: '003', place: 'Los Angeles, CA', what: 'Tall letters filling the chest. Her note: "1st article ever printed about Peace Pilgrim."' },
    { k: 1, d: '1953-01-05', prec: 'day', kind: 'photo', src: '005', place: 'Los Angeles, CA', what: 'Full-length photo of the tunic she set out in.' },
    { k: 1, d: '1953-01-16', prec: 'day', kind: 'photo', src: '011', place: 'San Diego, CA', what: 'The front, reversed in a mirror: tall, narrow, slanting letters.' },

    { k: 2, d: '1953-05-20', prec: 'month', kind: 'photo', src: '019', place: 'Guthrie, OK', what: 'Small letters on a short-sleeved shirt. Undated; a Saturday between early May and early June 1953.' },
    { k: 2, d: '1953-06-27', prec: 'day', kind: 'photo', src: '040', place: 'Topeka, KS', what: 'Small letters high on the chest of a short-sleeved shirt.' },
    { k: 2, d: '1953-11-30', prec: 'day', kind: 'photo', src: '059', place: 'Wilmington, DE', what: 'Small, narrow letters; the paper says they were sewn on a windbreaker.' },
    { k: 2, d: '1954-07-01', prec: 'year', kind: 'fopp', file: '1505833342377-XOC7F0CR1VAFKT4UHLGU/PPphoto_1954_North+Carolina_fasting_frontLowRes.jpg', place: 'North Carolina', caption: '1954 – North Carolina (while fasting)', what: 'Small letters on a light tunic.' },
    { k: 2, d: '1955-01-01', prec: 'day', kind: 'photo', src: '074', place: 'Pasadena, CA', what: 'Front and back photos; small letters high on the chest.' },
    { k: 2, d: '1956-07-01', prec: 'year', kind: 'fopp', file: '1505833369691-MQEMW8CSR4SFW5PN2LMK/PPphoto_1956_walking2LowRes.jpg', place: 'street', caption: '1956 (walking, front)', what: 'Small letters, widely spaced.' },
    { k: 2, d: '1956-11-12', prec: 'day', kind: 'photo', src: '111', place: 'Durham, NC', what: 'Small letters, widely spaced.' },
    { k: 2, d: '1956-12-23', prec: 'day', kind: 'photo', src: '114', place: 'St. Petersburg, FL', what: 'Front and back photos; small, widely spaced letters.' },
    { k: 2, d: '1957-05-21', prec: 'day', kind: 'photo', src: '116', place: 'Vancouver, BC', what: 'Close-up of thin hand lettering.' },
    { k: 2, d: '1957-07-22', prec: 'day', kind: 'photo', src: '120', place: 'Charlottetown, PE', what: 'Small letters high on the chest.' },
    { k: 2, d: '1957-09-26', prec: 'day', kind: 'photo', src: '115', place: 'Windsor, ON', what: 'Front and back photos; small letters.' },

    { k: 3, d: '1959-01-11', prec: 'day', kind: 'photo', src: '127', place: 'Sacramento, CA', what: 'Front and back photos of the new 25,000-mile tunic.' },
    { k: 3, d: '1959-03-17', prec: 'day', kind: 'photo', src: '128', place: 'San Diego, CA', what: 'Larger, round letters, low on the chest.' },
    { k: 3, d: '1960-12-03', prec: 'day', kind: 'photo', src: '152', place: 'Tyler, TX', what: 'Heavy round letters.' },
    { k: 3, d: '1961-03-09', prec: 'day', kind: 'photo', src: '153', place: 'Houston, TX', what: 'Heavy round letters on a light tunic over a dark shirt.' },
    { k: 3, d: '1961-06-09', prec: 'day', kind: 'photo', src: '159', place: 'St. Paul, MN', what: 'Large letters, set low on a light tunic.' },
    { k: 3, d: '1963-04-16', prec: 'day', kind: 'photo', src: '170', place: 'Batavia, NY', what: 'Round letters, low on the chest.' },
    { k: 3, d: '1964-03-26', prec: 'day', kind: 'photo', src: '172', place: 'Charlotte, NC', what: 'Seen from above, walking.' },
    { k: 3, d: '1964-05-04', prec: 'day', kind: 'photo', src: '173', place: 'Newport News, VA', what: 'Her 12th tunic, light blue.' },
    { k: 3, d: '1964-06-17', prec: 'day', kind: 'photo', src: '174', place: 'New Brunswick, NJ', what: 'Clear front view; hand-cut, slightly uneven letters.' },
    { k: 3, d: '1965-02-13', prec: 'day', kind: 'photo', src: '177', place: 'Palm Beach, FL', what: 'Front and back photos; heavy, rounded letters on both.' },
    { k: 3, d: '1965-12-31', prec: 'day', kind: 'photo', src: '178', place: 'Los Angeles, CA', what: 'Partly hidden by her arm ("ACE / GRIM"), but the letters are the narrower, rounded kind, not the wide ones.' },
    { k: 3, d: '1966-10-13', prec: 'day', kind: 'photo', src: '179', place: 'Santa Fe, NM', what: 'Small in the picture; heavy letters of ordinary width, not the wide ones.' },

    { k: 4, d: '1967-05-12', prec: 'day', kind: 'photo', src: '180', place: 'Chicago, IL', what: 'Wide, squared letters.' },
    { k: 4, d: '1968-03-28', prec: 'day', kind: 'photo', src: '183', place: 'Lafayette, IN', what: 'Wide, squared letters. The paper calls them "bold white letters".' },
    { k: 4, d: '1968-04-17', prec: 'day', kind: 'photo', src: '185', place: 'Gary, IN', what: 'Wide, squared letters.' },
    { k: 4, d: '1968-05-20', prec: 'day', kind: 'photo', src: '186', place: 'Alliance, OH', what: 'Wide, squared letters.' },
    { k: 4, d: '1968-10-28', prec: 'day', kind: 'photo', src: '187', place: 'Silver Spring, MD', what: 'Wide letters; the paper compares them to a football uniform.' },

    { k: 5, d: '1969-01-12', prec: 'day', kind: 'photo', src: '189', place: 'Los Angeles, CA', what: 'Front and back photos; the first block letters.' },
    { k: 5, d: '1969-07-01', prec: 'year', kind: 'fopp', file: '1505833409708-BOBVD3TPUHOVAUVGH89P/PPphoto_1969_PortlandLowRes.jpg', place: 'Portland, OR', caption: '1969 – Portland, OR', what: 'Studio portrait; block letters with cut corners.' },
    { k: 5, d: '1971-02-27', prec: 'day', kind: 'photo', src: '192', place: 'Pine Bluff, AR', what: 'Block letters.' },
    { k: 5, d: '1972-07-01', prec: 'year', kind: 'fopp', file: '1505833416655-GP9VN3KVJGX2SK09NL7Q/PPphoto_1972_BuffaloLowRes.jpg', place: 'Buffalo, NY', caption: '1972 – Buffalo, NY', what: 'Close-up: the stitching around each letter shows.' },
    { k: 5, d: '1973-06-18', prec: 'day', kind: 'photo', src: '199', place: 'Salem, OR', what: 'Block letters. "The lettering on her blue tunic appears factory-made."' },
    { k: 5, d: '1973-07-19', prec: 'day', kind: 'photo', src: '201', place: 'Seattle, WA', what: 'Close-up of large block letters.' },
    { k: 5, d: '1974-01-18', prec: 'day', kind: 'photo', src: '207', place: 'Anaheim, CA', what: 'Block letters.' },
    { k: 5, d: '1976-08-21', prec: 'day', kind: 'photo', src: '226', place: 'Grand Rapids, MI', what: 'Block letters, widely spaced.' },
    { k: 5, d: '1980-08-15', prec: 'day', kind: 'photo', src: '256', place: 'Honolulu, HI', what: 'Block letters.' },
    { k: 5, d: '1981-03-15', prec: 'day', kind: 'photo', src: '260', place: 'New Orleans, LA', what: 'Block letters, worn at the edges.' },
    { k: 5, d: '1981-07-05', prec: 'day', kind: 'photo', src: '266', place: 'Valparaiso, IN', what: 'Taken the weekend before she died; printed July 9.' },

    { k: 6, d: '1973-07-01', prec: 'year', kind: 'fopp', file: '1505833436647-ZP5COA9L5V8L1Y2EPQ1A/PPphoto_1973_flyerfrontsideLowRes.jpg', place: '', caption: '1973 (flyer, front)', what: 'Rounded letters.' },
    { k: 6, d: '1973-09-28', prec: 'day', kind: 'photo', src: '203', place: 'San Rafael, CA', what: 'Thin letters with rounded corners.' }
  ];

  // evidence for each wording: when worn, and how the change dates are pinned
  const EV = {
    1: { yrs: 'Jan 1953 – 1954', items: [
      `Planned before the start: in a Dec 1952 radio interview she described "Peace Pilgrim" on the front and "Walking Coast to Coast for Peace" on the back (${clip('001')}).`,
      `First photo: San Diego, Jan 16, 1953, a mirror shot showing both sides (${clip('011')}).`,
      `Last sighting: FoPP's ${img('1505833327599-T68QCG9XY8RWCVSE6H2B/PPphoto_1954_North+Carolina_early+tunicLowRes.jpg', '1954 North Carolina photo')} (year from FoPP's caption). There are almost no 1954 clippings.`,
      `Made of: navy cloth with white painted letters (${clips('051', '069')}). By Nov 30, 1953 the letters were sewn on a waterproof windbreaker (${clip('060')}). The first tunic wore out by Tucson; at least three replacements were mailed ahead by Nov 1953 (${clip('055')}).`
    ] },
    2: { yrs: 'Jan 1955 – early 1957', items: [
      `First sighting: Jan 1, 1955, at the start of her second pilgrimage, with photos of front and back (${clip('074')}). Between the 1954 photo and this date there is no evidence, so the change was some time in later 1954.`,
      `Last sighting: a photo published Dec 23, 1956 still shows DISARMAMENT (${clip('114')}).`,
      `Papers misquote it: "for world peace" (${clip('100')}), "for Disarmament" without "World" (${clip('097')}). Trust the photos.`,
      `Made of: words sewn on by Jul 1955 (${clip('080')}); hand-sewn, with pockets (${clip('280')}). By Aug 1956 it was her fifth tunic: light blue, sleeveless, her own design, with pockets around the hem (${clip('108')}).`
    ] },
    3: { yrs: 'mid-1957 – 1958', items: [
      `Change: after Dec 23, 1956 (still Disarmament, ${clip('114')}) and by Jun 7, 1957, when the Calgary front page shows the new back (${clip('117')}). Winnipeg followed on Jun 30, where the paper spells it "TEN THOUSAND" (${clip('202')}).`,
      `Also: Windsor, ON, Sep 26, 1957, photos front and back (${clip('115')}); FoPP's ${img('1505833382572-6THHHGE5DRTWWAX0LY9O/PPphoto_1957_Manitoba_Kneeling10kLowRes.jpg', '1957 Manitoba')} and ${img('1505837320030-JIPZSFXQF8UEDZW2Z9HD/PPphotos_+1957_+Oregon+street+conversLowRes.jpg', '1957 Oregon')} photos.`,
      `Last sighting: Sep 26, 1957. There are no clippings from then until Dec 1958 (her Florida and New England walks), so the next change can't be pinned closer.`,
      `Made of: hand-painted letters, "FOR" smaller; navy tunic over a long-sleeved shirt. Six navy uniforms worn out by Jun 1957 (${clip('117')}).`
    ] },
    4: { yrs: 'Dec 1958 – early 1965', items: [
      `Change: after Sep 26, 1957 (${clip('115')}) and by Dec 12, 1958, when the Santa Cruz paper reports the new wording with her new 25,000-mile goal (${clip('125')}). First photo: Sacramento, Jan 1959 (${clip('127')}).`,
      `Last sightings: the UPI photo at the White House when she reached 25,000 miles, late Oct 1964 (${clip('176')}), and Palm Beach, Feb 1965 (${clip('177')}).`,
      `Made of: in 1959 the letters came from a handmade stencil (${clip('131')}). Dec 1960, sewn on a sweater (${clip('151')}). Her 12th tunic by May 1964 (${clip('173')}).`
    ] },
    5: { yrs: 'c. 1965 – 1973', items: [
      `Change: after Feb 1965 (still "Walking…", ${clip('177')}) and by May 1967 (${clip('180')}). "Walking" was dropped once the 25,000 miles were done; she kept walking but stopped counting. An undated Unity School photo after Oct 1964 also shows this wording (${clip('028')}).`,
      `Sightings: Milwaukee, Jul 1967 (${clip('181')}); Fort Wayne, Apr 1968 (${clip('184')}); Los Angeles, Jan 1969 (${clip('189')}); remembered for Dec 1970 (${clip('212')}); Salem, Jun 1973 (${clip('199')}). Last sighting: Seattle, Jul 19, 1973 (${clip('201')}).`,
      `Made of: hip-length, white "football-uniform" letters; by Oct 1968 the old tunic had large holes around the edge; new ones were made by an admirer and mailed to her in Cologne, NJ (${clip('187')}). The letters looked factory-made by Jun 1973 (${clip('199')}).`
    ] },
    6: { yrs: '1973 – Jul 1981', items: [
      `Change: after Jul 19, 1973, when Seattle still quotes "World" (${clip('201')}), and by Dec 15, 1973 (${clip('205')}, Pasadena, a photo of the back). FoPP has a ${img('1505833431362-RRMHDI8VQOMRGD3XQ73L/PPphoto_1973_flyerbacksideLowRes.jpg', '1973 photo')} of the new back, so it was probably taken in late 1973.`,
      `Why: the Stillwater paper links dropping "world" to her focus on inner peace (${clip('212')}).`,
      `Sightings: Tempe 1974, Enid and Stillwater 1975, O'Neill 1975 (photos), Austin and Knoxville 1976, Boston 1977, El Cerrito 1978 (${clips('210', '211', '212', '216', '218', '222', '236', '244')}); FoPP's ${img('1505835905938-BN590RZIZD3XY0074FWG/PPphoto_color_1980_Hawaii_25klavashoreLowRes.jpg', '1980 Hawaii photo')}.`,
      `Made of: hand-cut, hand-stitched letters (${clip('225')}). No later change is reported; the dashed line assumes she wore it until her death on Jul 7, 1981. Swarthmore College Peace Collection holds one of her tunics (${clip('270')}).`
    ] }
  };

  // FoPP photos dated (or checked) by the tunic. g: 1 or 2 (gallery). verdict: agrees | narrows | fix
  const P = [
    { g: 1, cap: '1953 (beside an old car)', file: '1505833310757-WPF5HKYGFRM0048ADHH4/PPphoto_1953_old+carLowRes.jpg', see: 'Front: small painted letters high on the chest', est: '1953', v: 'agrees', why: 'Small hand-painted letters match the first tunic (clippings call the 1953 letters painted, #051, #069).' },
    { g: 2, cap: 'first tunic, full-length portrait (sepia)', file: '1505837321991-AIITOB1YFARPZE02N0C2/PPphotos_+first+tunic+full+length+portrait+SEPIALowRes.jpg', see: 'Front: small letters, high on the chest', est: 'mid-1953 or later', v: 'narrows', why: 'FoPP\'s file name says "first tunic", but the tunic she set out in had tall letters filling the chest (#003, #005, #011). Small letters first appear in spring 1953 (#019, #040), and the trees are in full leaf.' },
    { g: 2, cap: 'with a garden globe (no date)', file: '1505838507020-ETGHWL73LDZYPHOZ87OM/PPphotos_PP+w+garden+globeLowRes.jpg', see: 'Back: WALKING COAST TO COAST FOR PEACE', est: '1953–54', v: 'narrows', why: 'The first wording, Jan 1953 to 1954.' },
    { g: 1, cap: '1954 – North Carolina', file: '1505833327599-T68QCG9XY8RWCVSE6H2B/PPphoto_1954_North+Carolina_early+tunicLowRes.jpg', see: 'Back: WALKING COAST TO COAST FOR PEACE', est: '1954', v: 'agrees', why: 'The first wording, worn until the Jan 1, 1955 change.' },
    { g: 1, cap: '1956 / Peace Pilgrim 1956 (studio)', file: '1595544292125-THOLK2QEIFCMQGFL5WNW/PeacePilgrim+1956.jpg', see: 'Back: WALKING 10,000 MILES FOR WORLD DISARMAMENT', est: '1955–56', v: 'agrees', why: 'Disarmament wording: first seen Jan 1, 1955 (#074), last Dec 23, 1956 (#114).' },
    { g: 2, cap: '1956 (walking, back view)', file: '1505833363014-BVUW7WSE9MYBCTTI64Z6/PPphoto_1956_walking_10KLowRes.jpg', see: 'Back: WALKING 10,000 MILES FOR WORLD DISARMAMENT', est: '1955–56', v: 'agrees', why: 'Same wording, same dates.' },
    { g: 2, cap: '1966 (sidewalk conversation)', file: '1505833396309-6KVJOQGXF6LLYUUVYNDJ/PPphoto_1966_sidewalkconversationLowRes.jpg', see: 'Back: WALKING 10,000 MILES FOR WORLD DISARMAMENT', est: '1955–56', v: 'fix', why: 'In 1966 the back read 25,000 MILES ON FOOT FOR WORLD PEACE. The Disarmament wording was worn only Jan 1955 – early 1957, and the car is early-1950s. "1966" is probably a typo for 1956.' },
    { g: 2, cap: '1957 – Manitoba (kneeling)', file: '1505833382572-6THHHGE5DRTWWAX0LY9O/PPphoto_1957_Manitoba_Kneeling10kLowRes.jpg', see: 'Back: 10,000 MILES ON FOOT FOR WORLD PEACE', est: 'summer 1957', v: 'agrees', why: 'This wording is first seen in Winnipeg on Jun 30, 1957 (#202), during her Canada walk.' },
    { g: 2, cap: '1957 – Oregon (street conversation)', file: '1505837320030-JIPZSFXQF8UEDZW2Z9HD/PPphotos_+1957_+Oregon+street+conversLowRes.jpg', see: 'Back: 10,000 MILES ON FOOT FOR WORLD PEACE', est: '1957–58', v: 'agrees', why: 'This wording: mid-1957 to 1958.' },
    { g: 1, cap: '1950s (colour, talking to a driver)', file: '1505838505686-T2Z5CQY7VJ5W2EAZH8AF/PPphotos_PP+talking+to+driver+old+carLowRes.jpg', see: 'Back: 10,000 MILES ON FOOT FOR WORLD PEACE', est: '1957–58, summer', v: 'narrows', why: 'This wording: mid-1957 to 1958. Full summer foliage, so the Canada walk (1957) or the New England walk (summer 1958).' },
    { g: 2, cap: '1960s (pulling a wagon)', file: '1505838497409-A32H0Q89DNWZ1HEVYJ4X/PPphotos_PP+pulling+wagon+boy_10KLowRes.jpg', see: 'Front: small painted letters; short sleeves; dark hair', est: 'probably 1955–58', v: 'fix', why: 'Only the front shows, so this is weaker. FoPP\'s own file name tags it "10K" (the 10,000-mile years, 1955–58). It is the same boy and wagon as FoPP\'s "With young friend" photo, and the small painted letters and dark hair match the 1950s.' },
    { g: 1, cap: 'with wall map', file: '1505837318249-MYM8VHPFNV22CP08VHQ1/PPphoto_with+wall+mapLowRes.jpg', see: 'Front: stencil-cut letters with bridges; dark-grey hair', est: 'probably 1959 – early 1960s', v: 'narrows', why: 'Front only. The small gaps inside the letters are a cut stencil, and in 1959 her letters came from a handmade stencil (#131); still "stenciled" in Feb 1965 (#177).' },
    { g: 2, cap: 'sitting with a map (no date)', file: '1505837317952-G6481WVDBV3BGN2GGKPD/PPphoto_with+mapLowRes.jpg', see: 'Front: large, round-cornered letters low on a light tunic over a dark shirt', est: '1959–64, perhaps 1961', v: 'narrows', why: 'The lettering and the light tunic match St. Paul, Jun 1961 (#159) and Houston, Mar 1961 (#153). Front only, so this rests on the lettering.' },
    { g: 1, cap: '1968 – Virginia (candlelight vigil)', file: '1595544088269-CF0WOJIZHYSVK3PVT4U0/LR_PeacePilgrim1968_VA_candlewalk.jpg', see: 'Front: wide, squared letters; ragged hem', est: '1968', v: 'agrees', why: 'Wide letters like these are dated May 1967 to Oct 1968 (#180, #187). The worn hem matches the Oct 1968 report that her tunic had large holes around the edge (#187).' },
    { g: 1, cap: '1969 – Portland, OR', file: '1505833409708-BOBVD3TPUHOVAUVGH89P/PPphoto_1969_PortlandLowRes.jpg', see: 'Front: large block letters with cut corners', est: '1969–81', v: 'agrees', why: 'Block letters are first dated Jan 1969 (#189).' },
    { g: 1, cap: '1972 – Virginia (mirror)', file: '1595545248649-RN8KAF5TRVH9ZUEX2ETD/LR_PeacePilgrim1972_VA_25kmirror.jpg', see: 'Front and back, both in wide, squared letters; back: 25,000 MILES ON FOOT FOR WORLD PEACE', est: 'probably 1967–68', v: 'fix', why: 'Every dated photo with these wide letters is from May 1967 to Oct 1968 (#180, #182, #187), including FoPP\'s own 1968 Virginia vigil photo. From Jan 1969 on, dated photos show block letters, including FoPP\'s 1972 Buffalo photo. She could have worn an old tunic in 1972, so this is likely, not certain.' },
    { g: 2, cap: '1973 (flyer, back)', file: '1505833431362-RRMHDI8VQOMRGD3XQ73L/PPphoto_1973_flyerbacksideLowRes.jpg', see: 'Back: 25,000 MILES ON FOOT FOR PEACE', est: '1973–81', v: 'agrees', why: '"World" gone: Dec 1973 or later (#205), so this is late 1973 if FoPP\'s year is right.' },
    { g: 2, cap: 'Stillwater, OK (back view)', file: '1505837315668-BNNDOS1V6YXSMRQP3KTK/PPphoto_rear+angle+in+tunic_25KLowRes.jpg', see: 'Back: 25,000 MILES ON FOOT FOR PEACE', est: 'March 1975', v: 'narrows', why: 'She visited Stillwater in Dec 1970 and Mar 1975 (#212). In 1970 the back still said "world peace"; without "World" it must be the 1975 visit.' },
    { g: 1, cap: 'Stillwater, OK (tying a shoe)', file: '1505837315649-DGFM2N02I8P71V7325NS/PPphoto_StillwaterOK_shoetieLowRes.jpg', see: 'Front only; white hair', est: 'Dec 1970 or Mar 1975', v: 'narrows', why: 'One of her two Stillwater visits (#212). The back view above, probably from the same visit, points to March 1975.' },
    { g: 2, cap: '1980 – Hawaii (lava shore, colour)', file: '1505835905938-BN590RZIZD3XY0074FWG/PPphoto_color_1980_Hawaii_25klavashoreLowRes.jpg', see: 'Back: 25,000 MILES ON FOOT FOR PEACE', est: '1973–81', v: 'agrees', why: 'The last wording; her 1980 Hawaii visit is reported in the clippings (Honolulu, Aug 1980).' },
    { g: 1, cap: '1980 and "1970s" colour portraits', file: '1505835986497-HQ2ELUCQQ4P9GID7Y27H/PPphoto_color_portrait_updatedLowRes.jpg', see: 'Front: thick felt letters; white hair', est: 'late 1970s – 1980', v: 'narrows', why: 'FoPP captions near-identical portraits from one sitting both "1980" and "1970s". Felt letters and white hair fit either.' }
  ];

  const tunicSVG = (lines, w = 96) => {
    const H = 120, top = 18, bottom = 96, n = lines.length;
    const step = Math.min(15, (bottom - top - 6) / n);
    let s = `<svg viewBox="0 0 96 ${H}" width="${w}" role="img" aria-label="Back of the tunic: ${esc(lines.join(' '))}">`;
    s += `<path d="M18 6 Q48 14 78 6 L86 20 L86 112 Q48 116 10 112 L10 20 Z" fill="#1f2c4a"/>`;
    s += `<line x1="10" y1="100" x2="86" y2="100" stroke="#33446b" stroke-width="1.5"/>`;
    for (const x of [29, 48, 67]) s += `<line x1="${x}" y1="100" x2="${x}" y2="112" stroke="#33446b" stroke-width="1"/>`;
    const y0 = top + (bottom - top - step * n) / 2 + step * 0.75;
    lines.forEach((ln, i) => {
      const small = ln === 'for';
      const len = ln.length, fs = small ? 6.5 : Math.min(11, 66 / (len * 0.68));
      s += `<text x="48" y="${(y0 + i * step).toFixed(1)}" text-anchor="middle" fill="#f4f4f4" font-family="Arial Black, Arial, sans-serif" font-weight="700" font-size="${fs.toFixed(1)}">${esc(small ? 'FOR' : ln)}</text>`;
    });
    return s + '</svg>';
  };

  // ---- the front, drawn letter by letter so the style shows ----
  const GLYPH = {
    round: { // w = letter width, height 10
      P: w => `M0 10V0H${w * .5}A2.8 2.8 0 0 1 ${w * .5} 5.6H0`, E: w => `M${w * .85} 0H0V10H${w * .85}M0 5H${w * .7}`,
      A: w => `M0 10L${w / 2} 0L${w} 10M${w * .18} 6.7H${w * .82}`, C: w => `M${w * .95} 2A${w * .55} 5 0 1 0 ${w * .95} 8`,
      G: w => `M${w * .95} 2A${w * .55} 5 0 1 0 ${w * .95} 8V5.6H${w * .6}`, I: () => 'M0 0V10', L: w => `M0 0V10H${w * .8}`,
      R: w => `M0 10V0H${w * .5}A2.8 2.8 0 0 1 ${w * .5} 5.6H0M${w * .45} 5.6L${w * .9} 10`, M: w => `M0 10V0L${w * .55} 7L${w * 1.1} 0V10`
    },
    block: {
      P: w => `M0 10V0H${w * .65}L${w} 1.8V4L${w * .65} 5.8H0`, E: w => `M${w * .92} 0H0V10H${w * .92}M0 5H${w * .7}`,
      A: w => `M0 10L${w * .42} 0H${w * .58}L${w} 10M${w * .16} 6.7H${w * .84}`, C: w => `M${w} 3V2L${w * .7} 0H${w * .3}L0 2V8L${w * .3} 10H${w * .7}L${w} 8V7`,
      G: w => `M${w} 3V2L${w * .7} 0H${w * .3}L0 2V8L${w * .3} 10H${w * .7}L${w} 8V5.6H${w * .58}`, I: () => 'M0 0V10', L: w => `M0 0V10H${w * .85}`,
      R: w => `M0 10V0H${w * .65}L${w} 1.8V4L${w * .65} 5.8H0M${w * .5} 5.8L${w} 10`, M: w => `M0 10V0L${w * .55} 6.5L${w * 1.1} 0V10`
    },
    square: {
      P: w => `M0 10V0H${w * .85}Q${w} 0 ${w} 1.5V4.3Q${w} 5.8 ${w * .85} 5.8H0`, E: w => `M${w} 0H0V10H${w}M0 5H${w * .85}`,
      A: w => `M0 10L${w * .34} 0H${w * .66}L${w} 10M${w * .16} 6.6H${w * .84}`, C: w => `M${w} 0H${w * .18}Q0 0 0 2V8Q0 10 ${w * .18} 10H${w}`,
      G: w => `M${w} 0H${w * .18}Q0 0 0 2V8Q0 10 ${w * .18} 10H${w}V5.4H${w * .5}`, I: () => 'M0 0V10', L: w => `M0 0V10H${w}`,
      R: w => `M0 10V0H${w * .85}Q${w} 0 ${w} 1.5V4.3Q${w} 5.8 ${w * .85} 5.8H0M${w * .55} 5.8L${w} 10`, M: w => `M0 10V0L${w * .55} 6.5L${w * 1.1} 0V10`
    }
  };
  // g glyph set, h letter height, w width, gap, lead line spacing, sw stroke, y top of first line, sl slant in degrees, cap line ends
  const STYLE = {
    1: { g: 'round', h: 14, w: 5.6, gap: 3, lead: 23, sw: 1.8, y: 36, sl: -9, cap: 'butt' },
    2: { g: 'round', h: 6.6, w: 4, gap: 2, lead: 11, sw: 1.2, y: 34, sl: 0, cap: 'round' },
    3: { g: 'round', h: 9.5, w: 5.6, gap: 3, lead: 14.5, sw: 2.1, y: 44, sl: 0, cap: 'round' },
    4: { g: 'square', h: 7, w: 7.6, gap: 3, lead: 11.5, sw: 1.8, y: 39, sl: 0, cap: 'butt' },
    5: { g: 'block', h: 12, w: 5.8, gap: 3.5, lead: 18.5, sw: 2.3, y: 38, sl: 0, cap: 'butt' },
    6: { g: 'round', h: 9, w: 4.9, gap: 2.7, lead: 14, sw: 1.5, y: 44, sl: 0, cap: 'round' }
  };
  const word = (txt, st, y) => {
    const adv = c => c === 'I' ? st.gap * 0.3 : c === 'M' ? st.w * 1.1 : c === 'L' ? st.w * 0.72 : c === 'E' ? st.w * 0.84 : st.w;
    const total = [...txt].reduce((a, c) => a + adv(c) + st.gap, -st.gap);
    let x = 48 - total / 2, out = '';
    for (const c of txt) {
      // glyphs are 10 units high; scale to the letter height and keep the stroke width even
      const d = GLYPH[st.g][c](st.w * 10 / st.h);
      out += `<path transform="translate(${(c === 'I' ? x + st.gap * 0.15 : x).toFixed(2)} ${y}) skewX(${st.sl}) scale(${(st.h / 10).toFixed(3)})" d="${d.replace(/-?\d+\.\d{3,}/g, n => (+n).toFixed(2))}" stroke-width="${(st.sw * 10 / st.h).toFixed(2)}"/>`;
      x += adv(c) + st.gap;
    }
    return out;
  };
  const frontSVG = k => {
    const st = STYLE[k];
    let s = `<svg viewBox="0 0 96 120" width="96" role="img" aria-label="Front of the tunic: PEACE PILGRIM, lettering style: ${esc(F[k - 1].short)}">`;
    s += '<path d="M18 6 Q48 14 78 6 L86 20 L86 112 Q48 116 10 112 L10 20 Z" fill="#1f2c4a"/>';
    s += '<path d="M34 8.5 L48 24 L62 8.5 M34 8.5 L30 19 L41 16.5 M62 8.5 L66 19 L55 16.5" fill="none" stroke="#4a5d8a" stroke-width="1.3" stroke-linejoin="round"/>';
    s += '<line x1="10" y1="100" x2="86" y2="100" stroke="#33446b" stroke-width="1.5"/>';
    for (const x of [29, 48, 67]) s += `<line x1="${x}" y1="100" x2="${x}" y2="112" stroke="#33446b" stroke-width="1"/>`;
    s += `<g fill="none" stroke="#f4f4f4" stroke-linecap="${st.cap}" stroke-linejoin="${st.cap === 'round' ? 'round' : 'miter'}">${word('PEACE', st, st.y)}${word('PILGRIM', st, st.y + st.lead)}</g>`;
    return s + '</svg>';
  };

  const fmt = s => { const [y, m, d] = s.d.split('-').map(Number); return s.prec === 'late' ? `late ${y}` : s.prec === 'year' ? String(y) : s.prec === 'month' ? `${MONTHS[m - 1]} ${y}` : `${MONTHS[m - 1]} ${d}, ${y}`; };
  const srcLabel = s => s.kind === 'fopp' ? `FoPP photo "${esc(s.caption)}"` : `${esc(SRC[s.src][0])} ${clip(s.src)}`;
  const kindLabel = { photo: 'photo', text: 'text', fopp: 'FoPP photo' };

  // ---- chart ----
  const ROW = 34, X0 = t('1952-10-01'), X1 = t('1982-01-01'), DEATH = t('1981-07-07');
  const GROUPS = [
    { id: 'tunic-front-chart', side: 'f', rows: F, data: FS, label: 'Timeline of the six lettering styles on the front of her tunic' },
    { id: 'tunic-chart', side: 'b', rows: L, data: S, label: 'Timeline of the six wordings on the back of her tunic' }
  ];
  const render = () => GROUPS.forEach(draw);
  function draw(g) {
    const el = document.getElementById(g.id);
    if (!el) return;
    const W = Math.max(320, el.clientWidth), narrow = W < 600;
    const m = { t: 8, r: 14, b: 28, l: narrow ? 132 : 168 };
    const H = m.t + m.b + ROW * g.rows.length;
    const sx = v => m.l + (v - X0) / (X1 - X0) * (W - m.l - m.r);
    let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${g.label}, 1953 to 1981, with ${g.data.length} dated sightings.">`;
    s += `<defs><pattern id="tu-hatch-${g.side}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="#eef3fd"/><line x1="0" y1="0" x2="0" y2="5" stroke="#9db8ea" stroke-width="2"/></pattern></defs>`;
    s += '<g class="grid">';
    for (let y = 1955; y <= 1980; y += 5) s += `<line x1="${sx(t(y + '-01-01'))}" x2="${sx(t(y + '-01-01'))}" y1="${m.t}" y2="${H - m.b}"/>`;
    s += '</g><g class="axis">';
    const step = narrow ? 10 : 5;
    for (let y = 1955; y <= 1980; y += step) s += `<text x="${sx(t(y + '-01-01'))}" y="${H - m.b + 18}" text-anchor="middle">${y}</text>`;
    s += `</g><line class="baseline" x1="${m.l}" x2="${W - m.r}" y1="${H - m.b}" y2="${H - m.b}"/>`;
    const base = m.t;
    g.rows.forEach((lg, i) => {
      const cy = base + ROW * i + ROW / 2;
      const mine = g.data.filter(q => q.k === lg.k).sort((a, b) => t(a.d) - t(b.d));
      const prev = i && !(g.side === 'f' && lg.k === 6) ? g.data.filter(q => q.k === lg.k - 1).sort((a, b) => t(a.d) - t(b.d)).pop() : null;
      const a = t(mine[0].d), b = t(mine[mine.length - 1].d);
      s += `<text class="tu-row-label" x="${m.l - 10}" y="${cy + 4}" text-anchor="end">${esc(narrow ? lg.short.replace(' · ', ' ') : lg.short)}</text>`;
      if (prev) s += `<rect x="${sx(t(prev.d))}" y="${cy - 7}" width="${Math.max(1, sx(a) - sx(t(prev.d)))}" height="14" fill="url(#tu-hatch-${g.side})"/>`;
      s += `<rect class="tu-bar" x="${sx(a)}" y="${cy - 7}" width="${Math.max(3, sx(b) - sx(a))}" height="14" rx="3"/>`;
      if (g.side === 'b' && lg.k === 6) s += `<line class="tu-assumed" x1="${sx(b)}" x2="${sx(DEATH)}" y1="${cy}" y2="${cy}"/><line x1="${sx(DEATH)}" x2="${sx(DEATH)}" y1="${cy - 7}" y2="${cy + 7}" stroke="var(--ink-3)" stroke-width="1"/>`;
      mine.forEach(q => {
        const x = sx(t(q.d));
        if (q.prec !== 'day') {
          const half = ({ year: 182, late: 80 }[q.prec] || 15) * DAY;
          s += `<line class="err" x1="${sx(t(q.d) - half)}" x2="${sx(t(q.d) + half)}" y1="${cy}" y2="${cy}"/>`;
        }
        if (q.kind === 'fopp') s += `<rect class="tu-fopp" x="${x - 4.5}" y="${cy - 4.5}" width="9" height="9"/>`;
        else s += `<circle class="dot${q.kind === 'text' ? ' est' : ''}" cx="${x}" cy="${cy}" r="${q.kind === 'text' ? 4 : 4.5}"/>`;
        const idx = g.side + g.data.indexOf(q);
        s += `<circle class="hit" data-i="${idx}" cx="${x}" cy="${cy}" r="8" tabindex="0" role="button" aria-label="${esc(fmt(q) + ', ' + (q.place || '') + ': ' + lg.short)}"/>`;
      });
    });
    el.innerHTML = s + '</svg><div class="tip" role="status" aria-live="polite"></div>';
    const tip = el.querySelector('.tip');
    const show = node => {
      const front = node.dataset.i[0] === 'f', q = (front ? FS : S)[+node.dataset.i.slice(1)], lg = (front ? F : L)[q.k - 1];
      tip.innerHTML = `<div class="t-date">${esc(fmt(q))}${q.place ? ' · ' + esc(q.place) : ''}</div><b>${front ? 'Front: ' + esc(lg.short) : esc(lg.lines.join(' ').replace(/ for /, ' FOR '))}</b><ul><li>${esc(q.what)}</li><li>${q.kind === 'fopp' ? `FoPP photo "${esc(q.caption)}"` : `${esc(SRC[q.src][0])}, clipping #${esc(q.src)}`} (${kindLabel[q.kind]})</li></ul>`;
      const box = el.getBoundingClientRect(), nb = node.getBoundingClientRect();
      let left = nb.left - box.left + 16, top = nb.top - box.top - 10;
      tip.classList.add('on');
      if (left + tip.offsetWidth > box.width) left = nb.left - box.left - tip.offsetWidth - 8;
      if (top + tip.offsetHeight > box.height) top = box.height - tip.offsetHeight;
      tip.style.left = Math.max(0, left) + 'px'; tip.style.top = Math.max(0, top) + 'px';
    };
    const hide = () => tip.classList.remove('on');
    el.querySelectorAll('.hit').forEach(h => { ['mouseenter', 'focus', 'click'].forEach(ev => h.addEventListener(ev, () => show(h))); ['mouseleave', 'blur'].forEach(ev => h.addEventListener(ev, hide)); });
  }

  // ---- cards ----
  document.getElementById('tunic-cards').innerHTML = L.map(lg => `<div class="tu-card"><div class="tu-pics"><figure>${tunicSVG(lg.lines)}</figure></div><div><h3>${esc(lg.lines.join(' ').replace(/ for /, ' FOR '))}</h3><p class="yrs">${esc(EV[lg.k].yrs)}</p><ul>${EV[lg.k].items.map(x => `<li>${x}</li>`).join('')}</ul></div></div>`).join('');

  document.getElementById('tunic-fronts').innerHTML = F.map(f => `<div class="tu-card"><div class="tu-pics"><figure>${frontSVG(f.k)}</figure></div><div><h3>${esc(f.short)}</h3><p class="yrs">${esc(f.yrs)}</p><ul>${f.items.map(x => `<li>${x}</li>`).join('')}</ul></div></div>`).join('');

  // ---- tables ----
  const sorted = [...S.map(q => ({ ...q, side: 'Back', lab: L[q.k - 1].short })), ...FS.map(q => ({ ...q, side: 'Front', lab: F[q.k - 1].short }))].sort((a, b) => t(a.d) - t(b.d));
  document.getElementById('tunic-table').innerHTML = `<table><thead><tr><th>Date</th><th>Place</th><th>Side</th><th>Wording or lettering</th><th>What the source shows</th><th>Source</th></tr></thead><tbody>${sorted.map(q => `<tr><td>${esc(fmt(q))}</td><td>${esc(q.place)}</td><td>${q.side}</td><td>${esc(q.lab)}</td><td>${esc(q.what)}</td><td>${q.kind === 'fopp' ? img(q.file, 'FoPP photo') + ` <span class="tu-tag">"${esc(q.caption)}"</span>` : `${esc(SRC[q.src][0])} ${clip(q.src)} <span class="tu-tag">${kindLabel[q.kind]}</span>`}</td></tr>`).join('')}</tbody></table>`;
  const VERDICT = { agrees: 'agrees', narrows: 'narrowed', fix: 'FoPP date doubtful' };
  document.getElementById('tunic-photos').innerHTML = `<table><thead><tr><th>FoPP photo</th><th>What the tunic shows</th><th>Date</th><th>Evidence</th></tr></thead><tbody>${P.map(p => `<tr><td>${img(p.file, esc(p.cap))}<br><a href="${p.g === 1 ? G1 : G2}" target="_blank" rel="noopener" style="font-size:12px">gallery ${p.g}</a></td><td>${esc(p.see)}</td><td><b>${esc(p.est)}</b><br><span class="tu-tag${p.v === 'fix' ? ' fix' : ''}">${VERDICT[p.v]}</span></td><td>${esc(p.why)}</td></tr>`).join('')}</tbody></table>`;

  // ---- photo timeline: local preview only. The crops live in clippings/ (gitignored), so the public site never has them. ----
  // To hide it, delete this block and <div id="tunic-strip"> in index.html.
  const strip = document.getElementById('tunic-strip');
  if (strip && ['localhost', '127.0.0.1'].includes(location.hostname)) {
    const DIR = '../clippings/tunic-crops/';
    fetch(DIR + 'manifest.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).then(list => {
      if (!list) return;
      const years = [...new Set(list.map(q => q.d.slice(0, 4)))].sort((a, b) => (a || '9').localeCompare(b || '9'));
      const pic = q => { const name = q.k ? (q.side === 'F' ? F : L)[q.k - 1].short : '', side = q.side === 'F' ? 'Front' : 'Back';
        return `<figure><a href="${esc(q.url)}" target="_blank" rel="noopener"><img loading="lazy" src="${DIR + q.f}" alt="${side} of the tunic, ${esc(q.date)}"></a><figcaption><b>${esc(q.date)}</b>${q.place ? '<br>' + esc(q.place) : ''}<br>${name ? esc(name) + ' · ' : ''}${esc(q.src)}</figcaption></figure>`; };
      strip.innerHTML = `<h3 class="tu-h">Every photo of the tunic, front and back</h3><p class="sub">${list.length} photos in date order, cropped to the tunic, from the clippings and FoPP's galleries. Click one for the source. Mirror shots are flipped so they read the right way. <strong>Only visible in the local preview, not on the public site.</strong></p><div class="tu-strip"><div class="tu-yr tu-yh" aria-hidden="true"><span></span><span>Front</span><span>Back</span></div>${years.map(y => { const of = s => list.filter(q => q.d.slice(0, 4) === y && q.side === s).map(pic).join('') || '<span class="tu-none">no photo</span>'; return `<div class="tu-yr"><h4>${y || 'Undated'}</h4><div>${of('F')}</div><div>${of('B')}</div></div>`; }).join('')}</div>`;
    }).catch(() => {});
  }

  render();
  let raf; window.addEventListener('resize', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(render); });
})();
