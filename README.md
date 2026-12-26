# BOXJACK: The Knock Off Edition — 2.1

A completely reworked browser party-game collection for three to eight players.
The TV host and mobile controllers run in the browser. No Unity project, Node server,
or compilation is required. Original illustrated covers and characters, real WebGL
3D box geometry, restored per-game illustrated stages, narrated visual tutorials, and offline/local rehearsal modes are included.

## Install on GitHub Pages

1. Keep a copy of your existing repository (or download its ZIP) before replacing files.
2. Extract this ZIP. Upload **the contents of the ZIP**, not the ZIP file itself, to the
   root of your BOXJACK GitHub repository. Retain all the directories, including
   `audio/`, `fonts/`, `vendor/` and `tests/`. Use GitHub Desktop if the web uploader
   rejects a large batch. Commit the changes.
3. In repository **Settings → Pages**, use **Deploy from a branch**, choose your normal
   publishing branch (usually `main`) and `/(root)`. If you were already using that
   configuration, keep it. The exact location depends on your existing repository.
4. Once Pages has published, reload the site's URL. The main screen is `index.html`.
   `join.html` is the phone controller, with a room-code input. The host automatically
   generates a QR code that points to the controller at the same Pages site.
5. Test the collection first with Rehearsal or Pass & play. Those modes do not require
   Firebase. For local testing of the extracted folder, use `python -m http.server 8000`
   and open `http://localhost:8000` (or another local HTTP server).

## Connect your existing Firebase project

The public web SDK configuration is already configured for **boxjack-746ac**.
Do not create a new Firebase project or delete your Realtime Database.

1. In Firebase console, select **boxjack-746ac**.
2. Open **Authentication → Sign-in method** and enable **Anonymous** sign-in.
   If account creation is disabled in your Authentication settings, enable it. This
   resolves the previously reported `auth/admin-restricted-operation` error.
3. Open **Realtime Database → Rules** (not Firestore).
4. Back up your currently published database rules, particularly if you have added other apps.
   Open `database.rules.json` from this ZIP. It contains the previous BOXJACK `rooms`
   rule set and a separate new `roomsV2` rule set. If your actual rules contain any
   additional paths, merge the new `roomsV2` section into your currently published rules
   instead of deleting unrelated rules. Publish the merged rules.
   `legacy-rules.json` is the previous package's rules, supplied only as a reference.
5. If authentication fails on the hosted domain, check Firebase Authentication's authorized
   domains and add your GitHub Pages **hostname**, without the repository path, if needed.
6. Open the GitHub Pages game, select a game, and choose **Host online**.
7. Open the join link or scan the QR code on three different phones. Give each a unique
   nickname (letters, numbers and underscores). Start the match on the host screen.
   For one-computer testing, use separate browser profiles or private sessions; Firebase
   anonymous identity is shared between tabs in the same profile.
8. Confirm that the host sees participants, the controllers receive their individual
   prompts, submissions lock in, Resolve advances, and all devices receive results.

New rooms live in `roomsV2/<code>`. The rules restrict host state updates to the host and
limit players to their own submissions and private task. The host is trusted to operate
the party game. No administrative credentials or service-account key are included.
Host closes the room when returning to the collection. Abandoned rooms are not
automatically garbage-collected; for a public commercial launch, implement expiry,
cleanup and broader abuse controls. The game still needs a live multi-device Firebase
playtest in your own project. The SDK is loaded from Google's CDN for online modes.

## Ten new games

* **The Alibi** — investigators choose which clues to uncover. Two suspects reconstruct
  partial timelines. Detectives cite contradictions. Suspect roles rotate across three cases.
* **Defend That!** — assigned opposing sides, evidence selection, spoken or written opening
  arguments, counters and tactical verdicts. Judge Biscuit presides.
* **Secret Sponsor** — hidden paid objectives, group discussion, collective decisions and
  specific sponsorship accusations.
* **Questionable Expert** — real quiz questions, specialties, confidence wagers,
  consumable answer elimination/penalty protection, practical memory exams, and graduation.
* **Drawn Together** — one evolving canvas, private creative targets and limited strokes,
  followed by a gallery identification challenge.
* **Who Said That?** — private preference profiles, predictions about friends with wagers,
  revealed answers and a recall finale.
* **Pitch Please** — exchange three problems, select three product components, set a price,
  name the invention, present to the room, allocate investment chips, and adapt to markets.
  The prototype is illustrated from the selected components; company economics determine victory.
* **The Fine Print** — inspection tokens, hidden disadvantage clauses, purchases/resales,
  portfolio consequences and a final sealed mystery auction.
* **The Missing Scene** — asymmetric clues, recovering missing film fragments, the editor's
  sequence, live performances, sound operator and animated captioned storyboard premiere.
  It does not record live spoken dialogue.
* **The Worst Timeline** — four historical eras, secret stat targets, energy, interventions
  and restoring saved branches by blending their civilization statistics.

## Presentation and audio

The 3D boxes can be rotated and opened. There is a CSS fallback when WebGL isn't available.
The individual covers, box spines, stage decorations and ten cartoon puppets are drawn from
local geometric artwork rather than generated image backgrounds. Voice and music assets
from the earlier BOXJACK package are retained; compatible intro, result and reaction cues
are selected with music ducking. Version 2.1 adds 30 recorded tutorial narration clips (a separate, consistent instructional narrator), illustrated three-step guides for every game, and restored animated scenic backgrounds, including private turns. The guides can be opened from the collection or skipped before a match. Existing character voice cues are retained. Studio-quality lip sync is not claimed. Sound volume and fullscreen are available from Settings.

Host timer is a visual guide. The host may resolve early or wait for players; a missing
response is handled by the appropriate game's fallback rather than stalling the room.
The games' mechanics, scoring and content are original to BOXJACK and subject to tuning
during real playtests.

## Development / tests

* `catalog.js` — game metadata and rules
* `content.js` — question, case, event, puzzle and component data
* `engine.js` — ten distinct host-authoritative game reducers, action normalization
* `app.js` / `style.css` — host, phone controllers, menus, stage rendering and local play
* `packaging.js`, `boxes.js`, `cast.js` — artwork and 3D box rendering
* `network.js`, `database.rules.json` — Firebase synchronization and permission rules

`world-stage.js` restores the illustrated scenery; `tutorial.js` contains the visual and captioned guides.

Version 2.1 uses exactly the same `roomsV2` database paths, Firebase configuration, and rules as 2.0; if multiplayer was working in 2.0, no Firebase changes are needed.

Run `node tests/engine.test.cjs` to simulate full matches in every game with 3, 4 and 8
players, including missing responses and Firebase-style removal of empty arrays/maps.
Third-party library and font licenses are included alongside the assets.

This is a playable redesign, not a certified commercial release. The content pool and
audio library can be expanded, visual animation can be refined, and the real network
must be tested before selling or running large public sessions.
