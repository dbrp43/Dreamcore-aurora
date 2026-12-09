# aurora.ascii

ASCII aurora over a frozen lake (canvas, no dependencies) with a dynamic-island dreamcore player.

- Run locally: `python3 -m http.server` then open http://localhost:8000
- Host free: push to GitHub, then Settings > Pages > deploy from `main` (root).
- Change the HUD handle: `TITLE` at the top of `aurora.js`.
- Music is generated live with Web Audio (6 tracks, 3:06 to 3:55). Edit `TRACKS` in `music.js` (key, scale, chords, bpm, length).
- Browsers block autoplay: tap the island, then press play.
