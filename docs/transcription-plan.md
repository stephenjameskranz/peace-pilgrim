# Plan: transcribing Peace Pilgrim audio and video

Written Dec 13 2026. The item list, with checkboxes, is in [media-checklist.md](media-checklist.md).

## What is out there

| Group | Items | Length | Transcribe? |
|---|---|---|---|
| 1. Her own talks and interviews | 12 | 4h 36m measured + about 2–3h on YouTube, not yet measured | Yes, first |
| 2. Short archival clips, 1955–1981 | 24 listed + about 120 older channel videos | about 45m listed; the older videos are unmeasured | Yes |
| 3. Documentaries and interviews about her | 7 | about 2h 30m+ | Yes |
| 4. Talks by others | 6 | about 3–4h, estimated | Later, if wanted |
| 5. Her book read aloud, and translations | audiobook, Steps, translations | 17h+ | No: the text already exists in print |
| 6. Music | about 13 songs | under 1h | No |

Group 5 is the biggest saving. The 10-hour audiobook is *Peace Pilgrim: Her Life and Work in Her Own Words*, which Friends of Peace Pilgrim already offer as free text. Steps Toward Inner Peace is free text too.

## How it works

Claude cannot hear audio. Transcription has to be done by a speech-to-text program running on this computer, and then Claude reads and tidies the text.

1. **Speech to text:** whisper.cpp (a free, open-source program) on this laptop's processor, using the `small.en` model. It spends no Claude tokens. On this i5-1145G7, expect roughly 3–5 minutes of processing per 10 minutes of audio.
2. **Getting the audio:**
   - yt-dlp fetches SoundCloud tracks and YouTube audio, and ffmpeg converts them.
   - Before transcribing a YouTube video, check whether it already has captions, and use them when it does.
3. **Claude's part:** fix names and places (Cologne NJ, Mildred Norman, towns she visited) and add paragraphs, speaker labels and rough timestamps. Then add a short header to each transcript: source, date, place, length and link.
4. **Storage:** transcripts go in the `transcripts/` folder, which is public on GitHub since December 14, 2026. Each transcript is one Markdown file.

### Needs your OK before starting

The following would be downloaded from their official sources:
- whisper.cpp (GitHub, ggml-org)
- the `small.en` model (about 470 MB, Hugging Face)
- yt-dlp (GitHub)
- ffmpeg

Downloading YouTube audio is against YouTube's terms unless the owner allows it. These are FoPP's own free offerings and the use is private research, but you may want to ask FoPP or limit YouTube to captions. SoundCloud tracks are offered by FoPP.

## Order of work

1. Setup: install the tools and test on the 10-minute last interview.
2. The four SoundCloud talks: Salt Lake City 1955, Dallas, Spiritual Growth, Campbell House.
3. The Night Lotus recordings of her: Cal State LA, WSRE-TV, Interview, college classes 1 and 2, PM Magazine.
4. The short 1955–1981 clips (group 2 as listed).
5. The documentaries: Spirit of Peace, American Sage, John Robbins.
6. The rest of the YouTube channel (about 120 older videos). List them first, then skip duplicates of anything above.
7. Optional: talks by others (group 4).

## Estimate

Claude tokens are almost entirely in step 3 of "How it works": reading the raw text and writing a clean version. That is about **30,000 tokens per hour of audio**, plus about 40,000 for setup.

| Stage | Audio | Processing time (laptop) | Claude tokens |
|---|---|---|---|
| Setup and test | 10m | 30–45m, mostly downloads and install | about 50k |
| Four SoundCloud talks | 4h 26m | about 1h 30m | about 135k |
| Night Lotus recordings | about 2–3h | about 1h | about 75k |
| Short clips | about 45m | about 15m | about 25k |
| Documentaries | about 2h 30m | about 50m | about 75k |
| **Groups 1–3 total** | **about 10h** | **about 4h** | **about 360k** |
| Rest of channel | unknown, perhaps 5–10h | 2–3h | 150–300k |

The laptop processing runs unattended and in the background, and costs no tokens.
