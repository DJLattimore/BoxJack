# BOXJACK · Knock Off Edition

One computer displays the show. Each of 3–8 people needs a separate phone with a modern browser and internet. No installs, build tools or custom server.

## First setup

1. Create a **dedicated** project at https://console.firebase.google.com/ and register a Web app using the </> button.
2. Under Build → Authentication → Sign-in method, enable Anonymous and save.
3. Under Build → Realtime Database create a database in locked mode. In its Rules tab replace the contents with the entire database.rules.json file and publish. These rules are for a dedicated database. Never overwrite another app’s rules.
4. In Project settings → General → Your apps copy the web SDK configuration object. Replace the object at the top of firebase.js. Include the exact databaseURL shown in Realtime Database, including the regional hostname if present. Use only the browser config. Never put service account credentials or admin secrets here.
5. Unzip the project and upload the folder containing index.html to a static HTTPS host such as https://app.netlify.com/drop . Keep every file together. For GitHub Pages, place the contents in the published directory. Use the resulting website address, not a local file or localhost. Re-upload after configuration changes.
6. On the computer open that address and choose Play. Scan the QR with each phone or open the displayed join.html address, enter the four letters, a unique nickname (1–15 letters, digits or underscores), and a color. Use regular browser tabs. Each browser profile has one anonymous identity. Avoid sharing the host profile or using private tabs.

## Party controls

- Start with three connected phones (the lobby counts online players). The host starts voting after revealing the answers. Press Continue when all required players are done, or let time expire. Writing lasts 60 seconds. Voting lasts 20 seconds per ballot, including each separate Who Said That? answer. Results last 10 seconds. No points for missing guesses. A missing suspect skips the Alibi round. The lobby sketchpad stays on the phone.
- Choose Next round to retain scores. Finish game reveals the winner. Games returns everyone to the collection and clears the match scores. Pick another title to keep the same room. Use Games → Close room to delete the room and its entries.
- Keep the host page open. Reload the same URL and browser to resume. Deadlines use Firebase server time. If the host sleeps, the next transition waits for its return. A phone can rescan in the same browser to recover a submitted entry. Unsubmitted drafts are lost on refresh. An offline player keeps a seat and can rejoin. Phones offline at round start sit out that round. If someone permanently leaves a full room, create a fresh one.
- If a room was abandoned, remove its node under rooms in the Firebase console. There is no background cleanup.

## Real device checklist

Start Who Said That? with three phones. Try a duplicate nickname, refresh one joined phone and toggle its Wi-Fi off and on. Verify the lobby recovers. Write three answers, reveal, guess each author, check the points, then start another round. Refresh the host mid-round. Finish and switch to The Alibi and Pitch Please without rejoining. Check a fourth phone cannot join mid-round. Try eight seats and confirm a ninth is denied.

## Code map and trust model

firebase.js owns authentication, server clock, connections and database writes. gameManager.js advances a room in a host transaction. games.js holds eligibility, scores and catalog. prompts.js holds content. common.js, host.js and player.js render the two interfaces. qr.js is Kazuhiko Arase’s QR Code Generator (see QR-LICENSE.txt). pop.mp3 is an original sound effect.

The room code is a casual invitation. Permissions separate public match state from private submissions and restrict each player to their own actions. The host is trusted and can inspect all data. Anonymous identities cannot prove that someone is using a physical phone or prevent multiple browser profiles. Keep this to trusted groups. Before public release move authoritative decisions to trusted infrastructure, add abuse controls, retention and monitoring. For Unity, port the reducer and scoring first, retaining the rooms/{code} schema and replacing browser UI and Firebase bindings.
