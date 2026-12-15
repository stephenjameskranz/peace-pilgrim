# Data review: where to verify

*December 2026. Generated flags: `docs/data-review-flags.csv` (rerun with `scripts\review.ps1`).*

This review checks the points the map path uses: events dated to within about 45 days at a named town or site, ordered by date (350 points). A script looked for three patterns:

- **Doubles back.** She goes out to a place and comes back toward where she started, within four months, at least 60 km each way.
- **Too fast to walk.** The distance is more than 45 km (about 28 miles) a day, even with the most generous timing the dates allow. That points to a ride, or to a date or place that is off.
- **Date clash.** Two tight date windows (three days or less) overlap at places more than 80 km apart.

There are 30 flags. Most of them are real rides or travel, which the clippings explain. The rest are below, ranked by how likely they are to be errors in our data. **No data has been changed yet.**

## 1. Probably wrong: worth checking first

| # | Where and when | What looks off | What to check | Suggested fix |
|---|---|---|---|---|
| 1 | **Stamps, AR**: "April 1962" (E0262, [clipping 167](https://www.peacepilgrim.org/s/PPclip_1962-LewisvilleARK-w-photo.pdf)) | 1,132 km to Fort Wayne, IN in at most 18 days. The clipping says she has crossed Arkansas twice, "first time through Stamps." So Stamps was on an *earlier* crossing, not the week of the article. The clipping date is also only partly legible, and Arkansas doesn't fit the index's April–May 1962 sequence. | Read the date on the clipping again. Check whether "Monday" refers to the 1962 visit or the first crossing. | Re-date Stamps to her first crossing of southern Arkansas (probably 1955–56), or widen it to "before 1962" and mark it Probable. Fix the clipping's own date once it's read. |
| 2 | **Alice, TX**: January 16–21, 1976 (E0345, [clipping 220](https://www.peacepilgrim.org/s/PPclip_1976-AliceTX-w-photo.pdf)) | She goes Alice → Edinburg/McAllen → back up toward Corpus Christi, passing near Alice twice. The month was *inferred* from route order, because the clipping is undated. Alice sits on the road from the Valley to Corpus Christi, so the visit more likely came **after** Edinburg. | Look for a masthead date or a weekday on the clipping. The Rotary Club talk on a Wednesday helps. | Move Alice to early February 1976 (around Feb 2–11), after Edinburg (Jan 29–Feb 1). That removes the doubling back. |
| 3 | **Yankton and other SD towns**: June–July 1980 (E0384, [clipping 269](https://www.peacepilgrim.org/s/PPclip_1981Aug15_YanktonSD-3acf.jpg)) | The date comes from "a year ago" in an August 1981 article. She was in Hawaii in mid-August 1980 and planned to resume in Bismarck, ND. South Dakota fits better **after** Bismarck than before Hawaii. | Check whether the 1981 article gives a month, and whether any 1980 clipping places her in the Dakotas before Hawaii. | Move it to about August 20–October 1980, after Bismarck. |
| 4 | **Cumberland, MD**: all of November 1953 (E0050, [clipping 031](https://www.peacepilgrim.org/s/PPclip_1953-Cumberland.pdf)) | The month-long window places her in western Maryland *between* Laurel and Baltimore, which zigzags across the state. By our own notes, Cumberland lies between Pittsburgh and Washington, so it must come first. The state isn't named in the clipping either. | Check that the clipping is Cumberland, MD (not Cumberland County, PA or NJ). | Narrow the window to about November 1–8, 1953, between Pittsburgh (left around November 5) and Washington. |
| 5 | **Natchez → Vicksburg, MS**: January 7, 1956 (E0125/E0126, [clipping 095](https://www.peacepilgrim.org/s/PPclip_1956Jan8-NatchezMISS-Times-w-photo.pdf), [097](https://www.peacepilgrim.org/s/PPclip_1956Jan11_JacksonMI-w-photo.pdf)) | She left Natchez Saturday morning and spent that night in Vicksburg, 101 km away. That's a hard day's walk, so it was a ride or a later night. Vicksburg came from a stated *plan* but is marked Known. | Check whether the Jackson clipping says which night she was in Vicksburg. | Change Vicksburg to Probable with a window of January 7–9. |
| 6 | **Lethbridge → Medicine Hat → Calgary**: June 4–7, 1957 (E0180/E0181, [clipping 117](https://www.peacepilgrim.org/s/PPclip_1957June7CalgaryAlbertanCAN-w-photo.pdf)) | Tuesday night near Lethbridge, Wednesday night in the Medicine Hat jail (160 km east), then Calgary by Friday (260 km back northwest). Walking that isn't possible. We already flagged this order as doubtful. | Re-read clipping 117 for the exact days, and check whether "Medicine Hat" might be a different town. | Leave Medicine Hat undated within the week, or mark it Probable, unless the clipping settles it. |

## 2. Possible: small adjustments

| # | Where and when | What looks off | Suggested check |
|---|---|---|---|
| 7 | **Tacoma, WA**: June 1–20, 1955 (E0089) | Shows as a zigzag Helena → Tacoma → Bozeman. Tacoma's window was estimated from mileage, but the Missoula clipping says she rode from Tacoma to Missoula and *then* walked to Helena (Monday to Thursday). So Tacoma comes before Helena. | Narrow Tacoma to about June 1–5. No new reading needed. |
| 8 | **Waterloo → Mason City, IA**: May 24, 1961 (E0244/E0245) | She left Waterloo Wednesday and spent Wednesday afternoon in Mason City, 102 km away. | Check clipping 155 for the day she left Waterloo. If it was Tuesday, change it. |
| 9 | **Fort Dodge → Sioux City, IA**: May 26–27, 1961 (E0247) | 182 km in at most four days. Fort Dodge's window was assumed, not stated. | Widen Fort Dodge to about May 24–27. |
| 10 | **Fayetteville and Clarksville, AR**: same Wednesday, 1955 (E0115/E0116) | A talk in Fayetteville and a night in Clarksville, 91 km apart, on the same day. Our note already assumes a ride. | Low priority. Check the day in clipping 089. |
| 11 | **Houston → El Paso, TX**: March 1961 | 1,069 km in about two weeks after leaving Houston. The El Paso clipping says she "finished the Texas walk." | Check whether the El Paso or Houston clipping mentions rides. Otherwise it's fine as is. |
| 12 | **Mitchell, SD → Omaha, NE**: August 1960 | 322 km between a Friday talk and a Monday interview. It must have been a ride. | Nothing needed unless a clipping says she walked it. |

## 3. Real travel: no change needed

The clippings themselves explain these, so they stay as they are:

- **Pasadena → Golden Gate Bridge (January 1955).** She started the 1955 walk at the bridge.
- **Mexico trip (spring 1955).** She rode to within 100 miles of Mexico City.
- **Norman, OK → Shreveport, LA (December 1955).** She left for Louisiana; it was a ride.
- **Canada 1957:** Vancouver → Alberta; Winnipeg → Prince Edward Island; Newfoundland → Montreal.
- **Helena → Billings → Butte (August 1959).** These were speaking stops, so she rode.
- **Washington, DC → Los Angeles (winter 1968–69).**
- **South Dakota → Honolulu → Bismarck (August 1980).** She flew.
- **Knox → Elkhart → Knox (July 6–7, 1981).** She was being driven to talks.
- **Goerke's Corners → Madison (August 1955).** It's 51 km/day, but Madison is only a planned arrival.

## Changed since the first review

- **Florida walk, Pensacola → Gainesville (E0194, E0195, [clipping 124](https://www.peacepilgrim.org/s/PPclip_1957GainesvilleFL-w-photo.pdf)).** Narrowed from Oct 1957–June 1958 to **Nov 1957–Mar 1958** using the mileage. The clipping reports 11,350 miles with all provinces done, and she was at about 11,000 in late August 1957. Pensacola to Gainesville is about 350 miles. *Still unverified:* check the clipping for a masthead date, or the Gainesville Sun archive. On the map, the Canada button now ends October 31, 1957, so the Florida walk falls under the 3rd pilgrimage.

- **Applied after the 1952–60 close reading:**
  - **Cumberland, MD** (E0050) narrowed to Nov 1–6, 1953 (item 4).
  - **Tacoma, WA** (E0089) narrowed to May 28 – Jun 1, 1955 (item 7). The Missoula clipping says she rode Tacoma → Missoula, arriving Thu Jun 2.
  - **Mississippi, January 1956** (item 5): the nights reordered by geography. Port Gibson is now Sat Jan 7 and Vicksburg Sun Jan 8, both marked approximate. This removes the 101-km-in-a-day flag.
  - **Applied after the 1970–81 close reading:** Alice, TX (E0347) moved to Feb 6–11, 1976, after Edinburg (item 2). Yankton, SD (E0387) moved to Aug 20 – Sep 30, 1980, after Hawaii and Bismarck (item 3).
  - **Stamps, AR (item 1) withdrawn:** the 1962 re-reading shows I misread the clipping. It says this visit was her *first* swing through Stamps, so the 1962 date stands. The jump to Fort Wayne was a ride between states.

## Firming pass and audit, December 13, 2026

**Firming pass.** All 269 events that were Probable or Known place / approx. date were checked against the transcribed clippings, her newsletters and the neighbouring Known events. Each change has its reason in the event's notes, starting FIRMED, NARROWED, CHECKED or AUDIT.

- **30 Probable events became Known place / approx. date.** The rule now used: if a *later* source says she had already walked through a place, the place is documented, even though the date is estimated.
  - 1953: Phoenix, Douglas, Fort Worth, Dallas, Kansas City, South Bend, Detroit, Cleveland, Akron and Baltimore all appear in later route lists ("I have walked through…").
  - 1955–56: planned walks to state capitals (Cheyenne, Helena, Trenton, Raleigh, Columbia, Michigan) and Mexico City. The St. Petersburg Times (Dec 1956) says she had by then been in every state, and the Pierre article says each 100-mile walk ended at the capital.
  - 1957: Edmonton, Halifax, Fredericton and Quebec City. Her Canada newsletter says she walked into each provincial capital.
  - 1960–64: Globe, Safford, Douglas–Bisbee, Dallas 1960, Chicago 1961, the Wisconsin road into Madison, Long Branch and Maryland/Delaware 1964, all confirmed by her newsletters or later clippings.
  - 1981: the Texas and Louisiana winter tour (Arlington and New Orleans clippings).
- **Windows narrowed:** Oklahoma City and Guthrie 1953 (mileage from Abilene), the Florida walk (her newsletter: "winter of 1958"), Fort Dodge 1961 (item 9), and Stamps, AR and the Indiana Dunes in spring 1962.
- **One duplicate merged:** E0133 (Birmingham 1956, the plan) into E0132 (the same stop).

**Audit.** A script then checked the whole dataset (474 events, 304 sources):

| Check | Result |
|---|---|
| IDs unique; dates valid; end not before start; certainty one of the three values | All pass |
| Every event cites a source, and every cited source exists | All pass |
| Dates within 1952 and her death (July 7, 1981) | All pass |
| Weekday named in the date basis or activity matches the date | All pass |
| Event dated after the clipping that reports it, without being a plan | 7 left, all explained: talks announced in advance, and the 1953 press releases that list her route ahead |
| Plan dated before the article that announces it | 8, all fine: these are confirmed by later or retrospective articles (for example the 1992 Enid column) |
| Known with a window over a week | 11, all stays the article states ("here for ten days") |
| Same place, overlapping dates | 2, both real (Tucson arrival and arrest; two Oklahoma City items) |
| Sources not cited by any event | 25: posthumous articles, general magazine features, her later newsletters and undated photos. Expected. |
| Speed and route review (`scripts\review.ps1`) | 19 too fast, 0 doubles back, 5 date clashes. Each is a known ride (Mexico, Tacoma–Missoula, Butte–Boise, Salt Lake–Reno, Vermont–Los Angeles 1958, Hawaii, the Waterloo–Charles City lift in Iowa 1961) or a speaking-stop hop. The review now breaks ties between same-day events by ID, so its flags no longer change from run to run. |

**What the audit changed:**

- **Six announced talks are now Probable, not Known.** Pasadena 1966, Seattle 1969, Coronado 1974, and Newfield, Atlantic City and Absecon 1977 rest only on an advance notice. Other planned stops were already Probable, so these now match. A seventh, Horsham 1954, stays Known: a Doylestown paper (072) reported afterwards that she had spoken there.
- **Fifteen source dates fixed** in the new `data/source_fixes.csv`, which the build applies. The index date or place was wrong, and the clipping itself shows the right one. The biggest: Windsor (115) is September 26, 1957, not January 26; the Winnipeg article (202) is 1957, not 1973; the Fort Worth entry (152) is the Tyler paper of December 3, 1960; the "Johnson, MS" clipping (096) is the Jackson Clarion-Ledger.
- The definition of Probable (in the build, README and map legend) now reads: a planned stop or announced talk that no later source confirms, or a stop inferred from route order.

**Added from the recordings** (transcribed overnight; sources 305–312):

- **Amana → Des Moines, Iowa, September 1955** (E0477–E0478). In the 1955 Iowa film she says her 100 Iowa miles ran along Highway 6 from Amana to the capital, before her stay in Ames.
- **Rockford, Illinois, early June 1981** (E0479). She recorded a TV interview for the Unitarian church; the host says she was killed a month later. She lists the route ahead: Wisconsin, Michigan, Indiana, Kentucky, Tennessee and Mississippi.
- **Alaska tour, summer 1979** (E0485). In the same interview she says she led a tour to Alaska "the summer before last" and to Hawaii "last summer" (1980, already on the map). FoPP has photos labelled "1979 – Alaska".
- **Pensacola, Florida, January–February 1978** (E0480). In the WSRE-TV talk she is finishing her sixth route in Pensacola, so the Probable "finish in Florida" event (E0370) is now Known place.
- **Cal State Los Angeles, 1979** (E0481). She says she has been walking 26 years. The "Spiritual Growth" tape and the YouTube "college class" video are the same class.
- **Salt Lake City, May 1955** (E0482). The tape says it was recorded there in 1955, at 5,700 miles, which places it between Cheyenne and Tacoma.
- **San Jacinto, California, late December 1959** (E0483). The "Campbell House" tape: a Spiritual Mobilization group, at 15,300 miles (the same figure as Santa Monica that month). It removes the review's only "doubles back" flag.
- **Dallas, late January – February 1981** (E0484). Forest Lane Unity Church, during the Texas and Louisiana winter tour. She speaks of the Iran hostages as just released (January 20, 1981). A second talk on the tape is from 1980; it is noted on the Dallas plan events (E0391, E0394) but does not say which visit, so they stay Probable.

Added from FoPP's published transcripts (no recording online):

- **New Port Richey, Florida, about February 15–21, 1973** (E0486, source 313). Several mornings of talks at the Unity Church. She speaks of the Vietnam cease-fire, and a questioner says a Laos cease-fire is on the verge; it was signed on February 21, 1973. This fills the gap between Southern California (January) and Grass Valley (May).
- **Whittier, California, January 13, 1979** (E0487, source 314). A back-yard conversation at the home of John and Ann Rush. Webster Cotten, whose Cal State LA class is on the Spiritual Growth tape, is there, so the Cal State LA window (E0481) now starts in January 1979.
Added from recordings of other people's memories:

- **Newark, Delaware, late 1964 or early 1965, and again about 1967–68** (E0488, E0489, source 316). In a 2021 Quaker talk, a listener says their family hosted her twice at a farmhouse just over the Maryland line, and their meeting arranged talks at the University of Delaware. The first stay was just after she finished counting 25,000 miles, which fits her Delaware walk of autumn 1964 (E0281).
- The **1968 Ohio TV clip** (source 315) has her saying she will be in Youngstown over the weekend, then Steubenville, then southern Ohio: the plan the Alliance paper reported in mid-May 1968. It dates the clip, but the Youngstown event (E0300) is still a plan, so it stays Probable.

- FoPP's "Dallas Churches Audio – 1980" transcript turned out to be the text of the 1979 Cal State LA class, so it is not evidence for Dallas in 1980.

Added from the FBI documents ([notes](../notes/fbi-documents.md)):

- **Beaumont, Texas, March 3, 1967** (E0490, source 317). A letter to J. Edgar Hoover says she will walk through. A plan, with the state inferred, so Probable.

**Counts:** Known 206 → 200, Known place / approx. date 173 → 218, Probable 96 → 71 (489 events; 488 on the map).

**Still open:** all twelve items from the first review are now settled (items 2 and 3 were applied after the 1970–81 reading; item 6, Medicine Hat, now has a window of May 29 – June 5, 1957, since the clipping's order can't be walked). One event, the 1952 Appalachian Trail hike (E0002), has no map point. The Spokane-to-Helena walk (E0212) is plotted at Spokane, its starting point.

## Patterns worth knowing

- **Most false alarms come from wide date windows.** When two events' windows overlap, the map orders them by the middle date, which can be a guess. Narrowing estimated windows (items 4, 7 and 9) is the cheapest way to clean up the path.
- **"Plan" events marked Known** (item 5) were a recurring risk. Since the December 13 audit, an advance notice alone is Probable; it becomes Known place when a later source confirms she was there.
- **Undated clippings whose month was inferred from route order** (items 2 and 4) are where doubling back shows up. Each of those has a note in `date_basis`.

## Next step

If you agree with a fix, it goes into `data/events_manual.csv` (or into `reads.csv` / `build.ps1` for a clipping's own date). Then run `scripts\build-all.ps1` and `scripts\review.ps1` again to confirm the flag is gone. Items 4, 7 and 9 need no new reading and can be applied straight away.
