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
    { k: 5, d: '1968-04-04', prec: 'day', kind: 'photo', src: '184', place: 'Fort Wayne, IN', what: 'Studying an Indiana road map, back to the camera.' },
    { k: 5, d: '1969-01-12', prec: 'day', kind: 'photo', src: '189', place: 'Los Angeles, CA', what: 'Front and back, walking along railroad tracks; sewn-on block letters.' },
    { k: 5, d: '1970-12-15', prec: 'month', kind: 'text', src: '212', place: 'Stillwater, OK', what: 'Recalled in March 1975: on her December 1970 visit the back still said "world peace".' },
    { k: 5, d: '1972-07-01', prec: 'year', kind: 'fopp', file: '1595545248649-RN8KAF5TRVH9ZUEX2ETD/LR_PeacePilgrim1972_VA_25kmirror.jpg', place: 'Virginia', caption: '1972 – Virginia (mirror)', what: 'Back to the camera, front in the mirror: 25,000 MILES ON FOOT FOR WORLD PEACE.' },

    { k: 6, d: '1973-07-01', prec: 'year', kind: 'fopp', file: '1505833431362-RRMHDI8VQOMRGD3XQ73L/PPphoto_1973_flyerbacksideLowRes.jpg', place: '', caption: '1973 (flyer, back)', what: 'Back view: 25,000 MILES ON FOOT FOR PEACE.' },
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
      `Change: after Dec 23, 1956 (still Disarmament, ${clip('114')}) and by Jun 30, 1957 (${clip('202')}, Winnipeg, where the paper spells it "TEN THOUSAND").`,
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
      `Sightings: Milwaukee, Jul 1967 (${clip('181')}); Fort Wayne, Apr 1968 (${clip('184')}); Los Angeles, Jan 1969 (${clip('189')}); remembered for Dec 1970 (${clip('212')}); FoPP's ${img('1595545248649-RN8KAF5TRVH9ZUEX2ETD/LR_PeacePilgrim1972_VA_25kmirror.jpg', '1972 Virginia mirror photo')}, the latest firm "World".`,
      `Made of: hip-length, white "football-uniform" letters; by Oct 1968 the old tunic had large holes around the edge; new ones were made by an admirer and mailed to her in Cologne, NJ (${clip('187')}). Factory-made letters by about 1973 (${clip('131')}).`
    ] },
    6: { yrs: '1973 – Jul 1981', items: [
      `Change: after FoPP's 1972 Virginia photo and by Dec 15, 1973 (${clip('205')}, Pasadena, a photo of the back). A Salem follow-up hand-dated "6-28-7[3?]" still describes "World" (${clip('131')}); if that date is right, the change was in the second half of 1973. FoPP has a ${img('1505833431362-RRMHDI8VQOMRGD3XQ73L/PPphoto_1973_flyerbacksideLowRes.jpg', '1973 photo')} of the new back.`,
      `Why: the Stillwater paper links dropping "world" to her focus on inner peace (${clip('212')}).`,
      `Sightings: Tempe 1974, Enid and Stillwater 1975, O'Neill 1975 (photos), Austin and Knoxville 1976, Boston 1977, El Cerrito 1978 (${clips('210', '211', '212', '216', '218', '222', '236', '244')}); FoPP's ${img('1505835905938-BN590RZIZD3XY0074FWG/PPphoto_color_1980_Hawaii_25klavashoreLowRes.jpg', '1980 Hawaii photo')}.`,
      `Made of: hand-cut, hand-stitched letters (${clip('225')}). No later change is reported; the dashed line assumes she wore it until her death on Jul 7, 1981. Swarthmore College Peace Collection holds one of her tunics (${clip('270')}).`
    ] }
  };

  // FoPP photos dated (or checked) by the tunic. g: 1 or 2 (gallery). verdict: agrees | narrows | fix
  const P = [
    { g: 1, cap: '1953 (beside an old car)', file: '1505833310757-WPF5HKYGFRM0048ADHH4/PPphoto_1953_old+carLowRes.jpg', see: 'Front: small painted letters high on the chest', est: '1953', v: 'agrees', why: 'Small hand-painted letters match the first tunic (clippings call the 1953 letters painted, #051, #069).' },
    { g: 2, cap: 'first tunic, full-length portrait (sepia)', file: '1505837321991-AIITOB1YFARPZE02N0C2/PPphotos_+first+tunic+full+length+portrait+SEPIALowRes.jpg', see: 'Front: small painted letters', est: '1952–53', v: 'agrees', why: 'FoPP calls it the first tunic; the small painted letters match 1953.' },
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
    { g: 1, cap: '1968 – Virginia (candlelight vigil)', file: '1595544088269-CF0WOJIZHYSVK3PVT4U0/LR_PeacePilgrim1968_VA_candlewalk.jpg', see: 'Front: block letters; ragged hem', est: '1968', v: 'agrees', why: 'The worn hem matches the Oct 1968 report that her tunic had large holes around the edge (#187).' },
    { g: 1, cap: '1972 – Virginia (mirror)', file: '1595545248649-RN8KAF5TRVH9ZUEX2ETD/LR_PeacePilgrim1972_VA_25kmirror.jpg', see: 'Back: 25,000 MILES ON FOOT FOR WORLD PEACE', est: '1965–73', v: 'agrees', why: 'Still "World", so before the late-1973 change. The latest firmly dated "World".' },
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

  const fmt = s => { const [y, m, d] = s.d.split('-').map(Number); return s.prec === 'year' ? String(y) : s.prec === 'month' ? `${MONTHS[m - 1]} ${y}` : `${MONTHS[m - 1]} ${d}, ${y}`; };
  const srcLabel = s => s.kind === 'fopp' ? `FoPP photo "${esc(s.caption)}"` : `${esc(SRC[s.src][0])} ${clip(s.src)}`;
  const kindLabel = { photo: 'photo', text: 'text', fopp: 'FoPP photo' };

  // ---- chart ----
  const ROW = 34, X0 = t('1952-10-01'), X1 = t('1982-01-01'), DEATH = t('1981-07-07');
  function render() {
    const el = document.getElementById('tunic-chart');
    if (!el) return;
    const W = Math.max(320, el.clientWidth), narrow = W < 600;
    const m = { t: 8, r: 14, b: 28, l: narrow ? 132 : 168 };
    const H = m.t + m.b + ROW * L.length;
    const sx = v => m.l + (v - X0) / (X1 - X0) * (W - m.l - m.r);
    let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Timeline of the six wordings on the back of her tunic, 1953 to 1981, with ${S.length} dated sightings.">`;
    s += `<defs><pattern id="tu-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="#eef3fd"/><line x1="0" y1="0" x2="0" y2="5" stroke="#9db8ea" stroke-width="2"/></pattern></defs>`;
    s += '<g class="grid">';
    for (let y = 1955; y <= 1980; y += 5) s += `<line x1="${sx(t(y + '-01-01'))}" x2="${sx(t(y + '-01-01'))}" y1="${m.t}" y2="${H - m.b}"/>`;
    s += '</g><g class="axis">';
    const step = narrow ? 10 : 5;
    for (let y = 1955; y <= 1980; y += step) s += `<text x="${sx(t(y + '-01-01'))}" y="${H - m.b + 18}" text-anchor="middle">${y}</text>`;
    s += `</g><line class="baseline" x1="${m.l}" x2="${W - m.r}" y1="${H - m.b}" y2="${H - m.b}"/>`;
    const hits = [];
    L.forEach((lg, i) => {
      const cy = m.t + ROW * i + ROW / 2;
      const mine = S.filter(q => q.k === lg.k).sort((a, b) => t(a.d) - t(b.d));
      const prev = i ? S.filter(q => q.k === lg.k - 1).sort((a, b) => t(a.d) - t(b.d)).pop() : null;
      const a = t(mine[0].d), b = t(mine[mine.length - 1].d);
      s += `<text class="tu-row-label" x="${m.l - 10}" y="${cy + 4}" text-anchor="end">${esc(narrow ? lg.short.replace(' · ', ' ') : lg.short)}</text>`;
      if (prev) s += `<rect x="${sx(t(prev.d))}" y="${cy - 7}" width="${Math.max(1, sx(a) - sx(t(prev.d)))}" height="14" fill="url(#tu-hatch)"/>`;
      s += `<rect class="tu-bar" x="${sx(a)}" y="${cy - 7}" width="${Math.max(3, sx(b) - sx(a))}" height="14" rx="3"/>`;
      if (lg.k === 6) s += `<line class="tu-assumed" x1="${sx(b)}" x2="${sx(DEATH)}" y1="${cy}" y2="${cy}"/><line x1="${sx(DEATH)}" x2="${sx(DEATH)}" y1="${cy - 7}" y2="${cy + 7}" stroke="var(--ink-3)" stroke-width="1"/>`;
      mine.forEach(q => {
        const x = sx(t(q.d));
        if (q.prec !== 'day') {
          const half = (q.prec === 'year' ? 182 : 15) * DAY;
          s += `<line class="err" x1="${sx(t(q.d) - half)}" x2="${sx(t(q.d) + half)}" y1="${cy}" y2="${cy}"/>`;
        }
        if (q.kind === 'fopp') s += `<rect class="tu-fopp" x="${x - 4.5}" y="${cy - 4.5}" width="9" height="9"/>`;
        else s += `<circle class="dot${q.kind === 'text' ? ' est' : ''}" cx="${x}" cy="${cy}" r="${q.kind === 'text' ? 4 : 4.5}"/>`;
        const idx = S.indexOf(q);
        hits.push(idx);
        s += `<circle class="hit" data-i="${idx}" cx="${x}" cy="${cy}" r="8" tabindex="0" role="button" aria-label="${esc(fmt(q) + ', ' + (q.place || '') + ': ' + lg.short)}"/>`;
      });
    });
    el.innerHTML = s + '</svg><div class="tip" role="status" aria-live="polite"></div>';
    const tip = el.querySelector('.tip');
    const show = node => {
      const q = S[+node.dataset.i], lg = L[q.k - 1];
      tip.innerHTML = `<div class="t-date">${esc(fmt(q))}${q.place ? ' · ' + esc(q.place) : ''}</div><b>${esc(lg.lines.join(' ').replace(/ for /, ' FOR '))}</b><ul><li>${esc(q.what)}</li><li>${q.kind === 'fopp' ? `FoPP photo "${esc(q.caption)}"` : `${esc(SRC[q.src][0])}, clipping #${esc(q.src)}`} (${kindLabel[q.kind]})</li></ul>`;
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
  document.getElementById('tunic-cards').innerHTML = L.map(lg => `<div class="tu-card">${tunicSVG(lg.lines)}<div><h3>${esc(lg.lines.join(' ').replace(/ for /, ' FOR '))}</h3><p class="yrs">${esc(EV[lg.k].yrs)} · front: PEACE PILGRIM</p><ul>${EV[lg.k].items.map(x => `<li>${x}</li>`).join('')}</ul></div></div>`).join('');

  // ---- tables ----
  const sorted = [...S].sort((a, b) => t(a.d) - t(b.d));
  document.getElementById('tunic-table').innerHTML = `<table><thead><tr><th>Date</th><th>Place</th><th>Back of the tunic</th><th>What the source shows</th><th>Source</th></tr></thead><tbody>${sorted.map(q => `<tr><td>${esc(fmt(q))}</td><td>${esc(q.place)}</td><td>${esc(L[q.k - 1].short)}</td><td>${esc(q.what)}</td><td>${q.kind === 'fopp' ? img(q.file, 'FoPP photo') + ` <span class="tu-tag">"${esc(q.caption)}"</span>` : `${esc(SRC[q.src][0])} ${clip(q.src)} <span class="tu-tag">${kindLabel[q.kind]}</span>`}</td></tr>`).join('')}</tbody></table>`;
  const VERDICT = { agrees: 'agrees', narrows: 'narrowed', fix: 'FoPP date doubtful' };
  document.getElementById('tunic-photos').innerHTML = `<table><thead><tr><th>FoPP photo</th><th>What the tunic shows</th><th>Date</th><th>Evidence</th></tr></thead><tbody>${P.map(p => `<tr><td>${img(p.file, esc(p.cap))}<br><a href="${p.g === 1 ? G1 : G2}" target="_blank" rel="noopener" style="font-size:12px">gallery ${p.g}</a></td><td>${esc(p.see)}</td><td><b>${esc(p.est)}</b><br><span class="tu-tag${p.v === 'fix' ? ' fix' : ''}">${VERDICT[p.v]}</span></td><td>${esc(p.why)}</td></tr>`).join('')}</tbody></table>`;

  render();
  let raf; window.addEventListener('resize', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(render); });
})();
