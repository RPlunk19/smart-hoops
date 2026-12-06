# Smart Hoops v0.1 — local beta
Static browser app, no dependencies or server-side services. Deploy index.html, core.js and app.js to an HTTPS static host (e.g. GitHub Pages). For desktop development run `python -m http.server 8000` from this directory, then open http://localhost:8000. Camera access on iPhone/iPad requires HTTPS and browser permission. Test in Safari, not an embedded preview. Run `node test.js` for core unit tests.

Features: 30 original workout templates, youth/intermediate/advanced volume scaling, three sequenced programs (8/6/12 weeks, three sessions weekly), manual make/miss with undo, location diagrams, optional spoken instructions, local athlete profiles and progress recovery, per-athlete session history, JSON export, front/rear camera, two-minute clips, slow-motion review and video file saving.

Limitations: program sessions cycle through workout templates rather than a fully individualized week-by-week progression. No coach accounts, automatic shot detection, pose estimation, cloud sync, data import, or video archive. Court diagram is schematic and only highlights standard five spots. Browser storage can be cleared; export is for backup/data inspection and restore is not yet implemented. Recording is silent, optional, stored in memory until manually saved; page close loses unsaved video. Do not film other people without consent. Device testing is required before release. Age is optional and does not automatically establish safe volume; an adult should adjust range, hoop height and effort. No NBA endorsement or proprietary workouts.

## iPhone/iPad acceptance checklist
- Enable selfie camera and rear camera, verify permission denial is handled.
- Record a short clip in a workout, stop, play at normal and half speed, save via browser.
- Log makes/misses, undo across a drill boundary, reload mid-session, verify counts.
- Finish a workout, verify history and per-location totals; switch athletes, verify separation.
- Enroll in a program, finish a session, confirm next session advances.
- Navigate away during workout, verify pause and camera off; verify no unsaved video after closing.