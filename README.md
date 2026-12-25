# BOXJACK · GitHub Pages edition

Firebase project boxjack-746ac is configured. Analytics is inactive. Confirm Anonymous sign-in is enabled and database.rules.json is published in Realtime Database. No changes to firebase.js are needed.

Upload all extracted files together to the repository root, replacing the old game files. In Settings → Pages choose Deploy from a branch → main → / (root) and save. Open the published URL, choose Play and scan the QR on three phones. Use Preview for samples without creating a room.

## Host controls

- Tap a setting in the lobby to cycle it. Choose 3, 5, 7 rounds or Endless. Finish early on a scoreboard, or let a fixed-length match end with See winner.
- Quick gives 40 seconds to write and 12 per ballot. Classic gives 60 and 20. Relaxed gives 100 and 35.
- Optional 2× finale doubles all points in the last scheduled round. Endless has no finale.
- Auto reveal advances after everyone eligible submits or votes. Reveal cards still wait for the host so you can read them aloud. Keep it off for manual pacing.
- Each player chooses one of eight characters. A phone’s score recap is personal. The lobby sketchpad stays local.
- A host can copy the join link or show the QR. Surprise me chooses from the three playable games. No sample players or offline multiplayer are included.
- Lilita One and Fredoka are bundled under their included SIL Open Font Licenses.

## Party controls

- Start with three connected phones (the lobby counts online players). The host starts voting after revealing the answers. Press Continue when all required players are done, or let time expire. On Classic, writing lasts 60 seconds. Voting lasts 20 seconds per ballot, including each separate Who Said That? answer. Results last 10 seconds. No points for missing guesses. A missing suspect skips the Alibi round. The lobby sketchpad stays on the phone.
- Choose Next round to retain scores within a match. Finish game reveals the winner. Games returns everyone to the collection and clears the match scores. Pick another title to keep the same room. Use Games → Close room to delete the room and its entries.
- Keep the host page open. Reload the same URL and browser to resume. Deadlines use Firebase server time. If the host sleeps, the next transition waits for its return. A phone can rescan in the same browser to recover a submitted entry. Unsubmitted answers recover on refresh in the same tab during the same timed phase. An offline player keeps a seat and can rejoin. Phones offline at round start sit out that round. If someone permanently leaves a full room, create a fresh one.
- If a room was abandoned, remove its node under rooms in the Firebase console. There is no background cleanup.

## Real device checklist

Start Who Said That? with three phones. Try a duplicate nickname, refresh one joined phone and toggle its Wi-Fi off and on. Verify the lobby recovers. Write three answers, reveal, guess each author, check the points, then start another round. Refresh the host mid-round. Finish and switch to The Alibi and Pitch Please without rejoining. Check a fourth phone cannot join mid-round. Try eight seats and confirm a ninth is denied.

## Code map and trust model

firebase.js owns authentication, server clock, connections and database writes. gameManager.js advances a room in a host transaction. games.js holds eligibility, scores and catalog. prompts.js holds content. common.js, studio.js, host.js and player.js render the two interfaces. qr.js is Kazuhiko Arase’s QR Code Generator (see QR-LICENSE.txt). pop.mp3 is an original sound effect.

The room code is a casual invitation. Permissions separate public match state from private submissions and restrict each player to their own actions. The host is trusted and can inspect all data. Anonymous identities cannot prove that someone is using a physical phone or prevent multiple browser profiles. Keep this to trusted groups. Before public release move authoritative decisions to trusted infrastructure, add abuse controls, retention and monitoring. For Unity, port the reducer and scoring first, retaining the rooms/{code} schema and replacing browser UI and Firebase bindings.
