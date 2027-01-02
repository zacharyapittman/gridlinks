# Grid Links: project state, revision 010 (current version 2.3.1)

## How to work with me
- WAIT for my go-ahead before making any fix or version update. Discuss first.
- Update this file after each approved change. Read it instead of re-reading chat history.
- Each update gets the next revision number, in the filename (PROJECT_STATE_003.md and so on) and the title. The highest number is the current one.
- Keep replies and builds short to save tokens. Make small edits, not rewrites.
- Attach the new zip with every version: gridlinks-pwa-vX.Y.Z.zip

## Where things are
- Play page (GitHub): https://zacharyapittman.github.io/gridlinks/
- Files (in the zip): index.html (all game code), manifest.json, sw.js, version.json, CHANGELOG.md, icon-192.png, icon-512.png
- My folder: ClaudeCodeAppsPersonal (on my computer)

## Versioning (MAJOR.FEATURE.FIX)
- Set VERSION in index.html and "semver" in version.json to match; add a CHANGELOG entry.
- Keep "version":3 in version.json. Do not change sw.js (updates install only from the menu button).

## The game
- 9 holes, 19x29 grid, seeded (any characters, case matters, max 20). Fairway path tee to green is always clear. Holes 3 and 7 are short par 3s.
- Clubs, usable anywhere: Driver 10-17, Iron 6-11, Wedge 3-7, Putter 1-4.
- Rough -2. Sand -3 (wedge gets full swing). Water +1 stroke, replay. Putter stops in sand/water, drops in crossing the cup.
- Call your shot before swinging: slight left / straight / slight right (about 20 degrees, all clubs; always at least one square to that side, even with wind).
- Free tap-in within 1 square (player presses Tap in). After the tee shot it counts as a stroke, so no tap-in hole-in-ones.
- Wind on some holes, 1-2 squares, not on putts. Small white animated sock on every hole, top left or right: limp and still = calm, droop and sway = 1, straight and flapping = 2.
- Par by hole length: 3 up to 20 squares, 4 up to 24, else 5 (course average about 32).
- Top right shows score to par only. Swing is full height, shot buttons above clubs.
- How to play screen on first launch (gl-intro), also in the menu. Ends "Have Fun!".
- Pass and play (menu): 2-6 players, one phone, one swing per turn in entry order, current player in bold white with a ball-color dot at the top, "Pass to" button between turns (mulligan works until then), one mulligan each per round, no max strokes, no history or badges. Results screen: winner or tie, standings best to worst, scorecard in the same order, then Play another round or Exit pass and play. A game in progress is not saved if the app closes.
- Leaderboard (menu, gl-board): top 10 rounds by score to par, solo (Player card name) and pass and play; starts empty; in Back up. Result buttons stay pinned at the bottom.
- Results screen has Share (9:16 picture: Grid Links logo, large score to par with strokes below, scorecard, seed). Seed also under each of the last five rounds on the Player card.
- After hole 9: popup with total, to par, scorecard and Next Round (new random course). Scorecard has a +/- row.
- One mulligan per round (button on course, bottom right, after a shot).
- Hole-in-one celebration only (nothing for birdies). Daily Course and streak.
- 8 badges: Hole-in-one, First birdie, Under par round, Sand save, Dry round, No mulligan, 10 rounds, 7-day streak.

## Screen and style
- Course screen fits one phone screen with no scrolling; no zooming. The menu and Round history can scroll. Dark interface, bright course, mint accent, Manrope font.
- Header: name, hole/par/strokes, large total score, menu.
- Menu sections: Play (Daily, then Solo / Pass and play), Records (Player card / Round history, Leaderboard), Help (How to play), Scorecard, Play a seed, App (Back up/Restore hosted only, Check for updates, version).
- How to play: intro, then bold sections (Clubs to Mulligan); text scrolls, button pinned.
- Club default: Driver at the start of every hole, then the most recent club stays selected. Pass and play: each player keeps their own.
- Player card: no Back button (screenshot friendly), tap to go back. Share card was removed.

## Saved on the phone
links4:SEED (scores), gl-flags:SEED, gl-history, gl-name, links-seed

## Later
- Nothing planned yet.
- Bigger desktop course: dropped.

## Not yet tested on a real phone
- 2.3.1 changes (solo club stays selected)
- 2.3.0 changes (menu, How to play, club defaults)
- 2.2.0 changes (pass and play, intro, layout, par)
- 2.1.0 changes (shots, sock, popup, tap-in), backup/restore, Check for updates, no-zoom, hole-in-one celebration.
