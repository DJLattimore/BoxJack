# BOXJACK The Knock Off Edition

## Publish the web game on GitHub Pages

This repository is the browser edition. No build step or package installation is required.

1. Create a GitHub repository named `boxjack` (or your preferred name).
2. Extract this archive and upload **all of its contents** to the repository root, including `index.html`, `audio/`, and the hidden configuration files. Do not upload the ZIP itself.
3. Commit the files to `main`. In repository **Settings → Pages**, select **Deploy from a branch**, then **main** and **/ (root)**. Save.
4. Open the Pages URL shown in Settings. It will be similar to `https://YOUR-USERNAME.github.io/boxjack/`.
5. If online rooms fail, follow the Firebase setup below and add your GitHub Pages hostname (for example `YOUR-USERNAME.github.io`) to Firebase Authentication's authorized domains.

Alternatively, from this extracted folder with Git installed, create an empty repository on GitHub, then run:

```sh
git init
git add .
git commit -m "Initial BOXJACK release"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/boxjack.git
git push -u origin main
```

Keep the existing Firebase browser configuration in `firebase.js`; it is intentionally public client configuration, not a service-account credential. Never commit service-account keys or admin credentials. Realtime Database access is governed by the deployed rules. The web version is intended for trusted friend groups, not unrestricted public multiplayer.

To test locally, run `python -m http.server 8000` and visit `http://localhost:8000/`. Pass & play runs without Firebase; online rooms require Firebase access.

A separate Unity source repository is available for the local desktop edition.

Extract the ZIP and serve the contents from GitHub Pages or another web server. For offline play with sound, open the separate standalone HTML file. Keep audio/ beside index.html and preserve the filenames and folder structure. This edition uses the same Firebase configuration and rules as the ten-game build. If those rules are already live, skip step 2. Use the hosted site for multiplayer.

## Stage art

Each game has its own animated set. Choose a box and select Tour to see the set before starting a match. Skip intro opens the rules and cast. Use the reduced motion setting on your device for still backgrounds. The same scenery adapts to portrait screens. Keep sets.js, show.js, show.css and knock.css beside world.js when publishing.

## What to try

Choose Pass & play to share one device between 3 and 8 people. Enter nicknames or use the defaults. Tap I’m ready only when you have the screen to yourself. Writing and voting are untimed in this mode. The handoff covers the last player’s work. It does not hide the data from someone inspecting the browser. A reload ends the table. The self-contained offline HTML includes this mode and the studio tour.

Choose Host online on GitHub Pages to create a QR room. Each player joins from a separate phone. If hosting fails, the shelf still offers Pass & play. Continue through the score screen to see the final winners. Use Suggest a game to highlight an unplayed title on the shelf. Game night standings track wins and total points in the same room and host tab. A tie gives all champions a win.

Open Tour to hear the host for the selected studio. Use the sliders icon to adjust music, voices, crowd, effects and captions, or audition specific lines. Choose Dialogue to emphasize speech, Balanced for everyday play or Party for a louder crowd. Music fades between sets and gets quieter during speech. The Verdict shortcut plays Judge Biscuit’s combined take. Music and voices start after a click or keypress. The host plays the sound. In normal play, a line finishes before the next phase speaks. Fast changes can skip obsolete cues. Manual auditions can replace the active clip.

The ten hosts and announcer have 54 timed cues each, plus a bonus opening monologue in the Sound booth. Speech, nine audience reactions, effects and eleven music loops are AI-generated. Keep cuts.js and lines.js together with the audio folder. The host loads voice recordings by character. New prompts are in encore.js. All drawings use purple for the first pass and pink for the second. Clear and Undo both support Redo. Use Spotlight during reveals to show individual entries.

Swipe, use the arrow keys or tap a dot on the shelf. Open All games with G and choose a title directly, or press 1–9 or 0 for game ten. The stars in this view mark collected figures. R picks a different game at random. Click the selected box or press F to flip it. T starts a studio tour. Enter activates the focused button or starts the selected game when the page has focus. Standard gamepad controls on the shelf are left/right, X to flip, Y to tour and A to play. Browser support varies. Reduced motion skips the unboxing. Try the record and the popcorn beside All games.

Finish scored rounds to unlock figures and cosmetics. Open Trophies on the shelf or Trophy shelf in the phone lobby. Unlocks and appearance choices are local to that browser. Clearing site storage resets them. The shared screen uses its own appearance settings.

## Firebase and GitHub Pages

1. In Firebase project boxjack-746ac enable Anonymous sign-in and allow new user creation. If you see auth/admin-restricted-operation, check both settings.
2. For a new setup or an older three-game build, in Realtime Database → Rules publish the full updated database.rules.json. The old rules reject submissions in the seven new games. Use this only on the dedicated BOXJACK database.
3. Upload the entire extracted folder contents to the root of your GitHub Pages branch, replacing old game files. Hard refresh on all devices. Start a new room.
4. Tap the dots, click a box, swipe or use the arrow keys. How to play shows scoring and sample prompts. Host online opens a room. Every online player needs a separate phone. Return to Games between matches to keep the same room.

In the relay games, purple ink or the opening line passes to another phone for a second timed turn. Players with only one eligible collaboration rate it 1–3 stars. Others choose one favorite. In Secret Sponsor write a sentence with the exact word and three other words of at least three letters. In The Fine Print, the host reveals the hidden terms after all signing decisions. In Questionable Expert, copying the real definition exactly removes that bluff.

The host controls scoring, prompts and timing. Intended for friends who trust the host. Drawing drafts live in the current browser tab. Close rooms after use. See the security notes below.

## Host controls

- Tap a setting in the lobby to cycle it. Choose 3, 5, 7 rounds or Endless. Finish early on a scoreboard, or let a fixed-length match end with See winner.
- Quick gives 40 seconds to write and 12 per ballot. Classic gives 60 and 20. Relaxed gives 100 and 35.
- Optional 2× finale doubles all points in the last scheduled round. Endless has no finale.
- Auto reveal advances after everyone eligible submits or votes. Reveal cards still wait for the host so you can read them aloud. Keep it off for manual pacing.
- Each player chooses one of eight characters. A phone’s score recap is personal. The lobby sketchpad stays local.
- A host can copy the join link or show the QR. Surprise me chooses from all ten games. No sample players or offline multiplayer are included.
- Lilita One and Fredoka are bundled under their included SIL Open Font Licenses.

## Party controls

- Start with three connected phones (the lobby counts online players). The host starts voting after revealing the answers. Press Continue when all required players are done, or let time expire. On Classic, writing lasts 60 seconds. Voting lasts 20 seconds per ballot, including each separate Who Said That? answer. Results last 10 seconds. No points for missing guesses. A missing suspect skips the Alibi round. The lobby sketchpad stays on the phone. This section covers online rooms.
- Choose Next round to retain scores within a match. Finish game reveals the winner. Games returns everyone to the collection and clears the match scores. Pick another title to keep the same room. Use Games → Close room to delete the room and its entries.
- Keep the host page open. Reload the same URL and browser to resume. Deadlines use Firebase server time. If the host sleeps, the next transition waits for its return. A phone can rescan in the same browser to recover a submitted entry. Unsubmitted answers recover on refresh in the same tab during the same timed phase. An offline player keeps a seat and can rejoin. Phones offline at round start sit out that round. If someone permanently leaves a full room, create a fresh one.
- If a room was abandoned, remove its node under rooms in the Firebase console. There is no background cleanup.

## Real device checklist

Start Who Said That? with three phones. Try a duplicate nickname, refresh one joined phone and toggle its Wi-Fi off and on. Verify the lobby recovers. Write three answers, reveal, guess each author, check the points, then start another round. Refresh the host mid-round. Finish and switch to The Alibi and Pitch Please without rejoining. Check a fourth phone cannot join mid-round. Try eight seats and confirm a ninth is denied.

## Code map and trust model

marquee.js draws the logo, shelf backdrop and ten box covers. covers.js and shelf.css control the menu. firebase.js owns authentication, server clock, connections and database writes. gameManager.js advances a room in a host transaction. games.js holds eligibility, scores and catalog. prompts.js holds content. common.js, studio.js, host.js and player.js render the two interfaces. qr.js is Kazuhiko Arase’s QR Code Generator (see QR-LICENSE.txt). pop.mp3 is an original sound effect.

The room code is a casual invitation. Permissions separate public match state from private submissions and restrict each player to their own actions. The host is trusted and can inspect all data. Anonymous identities cannot prove that someone is using a physical phone or prevent multiple browser profiles. Keep this to trusted groups. Before public release move authoritative decisions to trusted infrastructure, add abuse controls, retention and monitoring. The separate Unity package supports local play.
