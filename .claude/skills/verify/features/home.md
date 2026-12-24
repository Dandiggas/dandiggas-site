# The Press
## Sub-features
Home, Tech, Music and About share a cover. Home retains three project cards and the Now strip.
## How to get to it (user POV)
Open Home. Follow Explore tech and Explore music. Open About from the header.
## Driving it with drive.mjs
Run the home, tech, music and about journeys. Use both photo arrows. Check the photo changes and returns.
Search across all topics. Reset the search. Open a post. Try the records, credits, shows and stage photos.
## Gotchas
Block external player requests. Check the player address and the controls without starting a stream.

## Film, records and Karma
Run node .claude/skills/verify/scripts/picks.mjs against the running site.
Check the silent intro starts, returns to the photograph, replays and skips.
On Music, watch Aura change to Lil Bro. Pause, step through seven covers and open each Spotify link.
Switch to photographs and back. Follow Karma to both services. Return to On record.
Check reduced motion and phone widths. Save separate shots for the film, records and Karma.
Open photographs after the return. Use Browse On record again. Verify the record and the full Music heading appear below the menu.

Run node .claude/skills/verify/scripts/slow-cover.mjs to check delayed media.
The photograph stays visible while the film downloads. The current sleeve stays visible while the next cover loads.
Run VERIFY_OUT=.agent/proof/verify node .claude/skills/verify/scripts/cover-navigation.mjs to check cancellation, a failed download and manual skipping before the new sleeve arrives.

## Audio in the record caption
Run node .claude/skills/verify/scripts/previews.mjs. Check Home playback, the seven record endings,
the keyboard, all available catalogue sleeves, and the handoff to photos and live video.
At 320, 390 and 1440 pixels, inspect the four controls in the original caption.
Check that the sleeve, title and audible MP3 change together. Keep external streams blocked.
