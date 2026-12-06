# BATTLESHIP — Fleet Command / Operation Nightfall

**Play it:** https://shenvecthor.github.io/battleship-operation-nightfall/

A cinematic 3D take on the classic naval guessing game, built as a single self-contained HTML file. Deploy your fleet, hunt the enemy across a 10×10 grid at dusk, and finish the war with a nuclear strike that wipes the losing side's board off the sea.

Play **solo against six AI commanders**, or **challenge a friend online** with a 4-digit room PIN.

No install, no build step and no asset files. Open the page in a modern browser and play.

---

## Where Battleship comes from

Battleship started long before plastic pegs and boxed sets. It began as a **pencil-and-paper game played on hand-drawn grids, dating back to around World War I**. Anyone with graph paper could play it, and it went by names such as *Salvo*.

- **1931:** The Starex Novelty Company sold it as **Salvo**, pads of pre-printed grids.
- **1930s–1940s:** Copies followed, including *Combat: The Battleship Game* and Milton Bradley's pad-and-pencil **Broadsides: The Game of Naval Strategy** (1943).
- **1967:** Milton Bradley released the version most people remember: **Battleship**, with plastic trays, pegs for hits and misses, and miniature ships. It also brought the line every kid knows: *"You sunk my battleship!"*
- **1977 onwards:** Electronic versions added lights and sound. Later came video games, apps and a 2012 film.

## Building on nostalgia

Operation Nightfall is a love letter to that game: rainy afternoons, a folding plastic case on the table and calling out coordinates across it.

The core is untouched: the classic five-ship fleet, one shot per turn, and the tension of calling a coordinate and waiting for the answer. Everything around it is new: a dusk ocean, detailed warships, missiles you can follow across the sky and a cinematic finishing strike for every ship you sink. It aims to feel the way the game felt in your imagination as a kid.

And just like the original, it's best played against another person. Share a room PIN and your friend can sit across the table from you, wherever they are.

---

## Features

### The classic game, faithfully kept
- 10×10 boards: **Friendly Fleet** (port) and **Enemy Waters** (starboard), labelled A–J and 1–10.
- The classic fleet: **Carrier 5 · Battleship 4 · Cruiser 3 · Submarine 3 · Destroyer 2**.
- Strict alternating turns: one missile each, and hits do not earn extra shots.
- Enemy ships stay hidden until they are sunk.

### Command Entry: solo or two-player
The game opens on a **Command Entry** screen over the live ocean, with three choices:
- **Create PvP Room:** get a 4-digit PIN to share, plus a one-click invite link.
- **Join PvP Room:** type in a host's PIN, or just open their invite link and the PIN fills itself in.
- **Play Solo vs. AI:** pick one of six enemy doctrines. No connection needed.

### Two-player online (PvP)
- **Real-time matches** relayed through Firebase. Players don't need accounts, logins or installs.
- **Both commanders deploy at the same time**, then press **Lock Fleet & Ready**. The battle opens once both fleets are locked in, and the host fires first.
- **Your view is always yours:** your fleet sits on the port board and your opponent's waters to starboard, whichever side you're on.
- **No peeking:** your ship positions are never sent to your opponent's browser. Each shot is ruled on by the player being fired upon.
- **Everything plays on both screens:** missile flights, the hit cam, finishing strikes, sinkings and the nuclear finale.
- **Drop-outs are handled.** Refreshing the page rejoins the same room and restores the match. If your opponent disconnects, you can wait for them, or **Claim Victory** after a 45-second grace period.
- **Rematch or leave** straight from the after-action report.

### Deployment
- Your fleet starts in a random legal layout, so you can play immediately.
- Pick a ship from the roster and click a cell to set its bow. Placed ships can be moved.
- A translucent 3D preview shows **green** for a legal spot and **red** for overlaps or out-of-bounds positions.
- Rotate with **R** or the Rotate button. **Randomize** and **Clear** are one click away.
- Ships may touch but never overlap. **Start Battle** stays locked until the fleet is legal.

### A cinematic dusk theatre
- An animated shader ocean, dusk sky with stars, horizon fog and low-poly island silhouettes.
- Five distinct warship models with shaped hulls, turrets, superstructures, masts and spinning radars.
- Opaque tactical-water boards with crisp grid lines and gentle ripples, evenly lit across every row.
- Soft shadows, a translucent navy HUD, and teal friendly / amber enemy accents.

### Missiles, flames and finishing strikes
- Real rocket models with a nose cone, fins, a nozzle and an animated flame, angled along a smooth arc.
- **Anime-style flames** in flat, hard-edged colour bands.
- **Every successful shot starts with an orange flame that turns blue mid-flight.** Misses burn orange all the way.
- **Hit cam:** the moment a rocket's flame turns blue, the camera swings out to a side-on shot showing the whole rocket in flight, inside a "TRACKING" frame. **Bullet-time** slows the last stretch before impact, then the camera hands back the exact view you had.
- **Finishing strike cinematic:** the shot that sinks a ship gets its own scene:
  - letterbox bars, speed lines and a "FINISHING STRIKE 必殺" title card;
  - a chase camera behind a large gold missile;
  - a starburst as the flame ignites blue and **three smaller rockets branch off** alongside the main one;
  - a freeze-frame and an inverted impact flash on hit;
  - an orbiting shot of the ship tilting and going down.

### Clear damage reporting
- **Hits:** layered fireballs, sparks, debris, smoke, shockwave rings, local lighting, camera shake and a **DIRECT HIT** callout.
- **Damaged but afloat:** hit cells keep burning and their markers pulse.
- **Sunk:** fires go out, leaving smoke. A muted crimson striped plate with a thin red border reading **SUNK · [SHIP NAME]** covers the wreck, and the announcement carries a SUNK stamp.
- **Misses:** water splashes, ripples, a shaded cell and a bright crossed-circle marker.
- **Fleet panel:** each ship shows a READY, DAMAGED or SUNK label.
- **Radar panel:** shows only what you legitimately know. Sunk enemy ships appear as red squares, and a roster strikes them out.

### The nuclear finale
Sinking the last ship on either side launches a **terminal payload**:
- a giant nuclear missile with warning-stripe insignia, which also splits into three;
- a fireball, mushroom cloud and expanding shockwaves;
- the **losing side's entire field disintegrating**: board, grid, labels, markers and ships.

The victory or defeat report appears only after the destruction has fully played out.

### Six enemy doctrines (solo)
Choose one before a solo battle:

| Doctrine | Behaviour |
|---|---|
| **Random Each Match** | A different doctrine from last time |
| **Probability Hunter** | Weighs every possible remaining ship placement |
| **Checkerboard Sweep** | Searches a randomised parity lattice |
| **Sector Patrol** | Sweeps shuffled quadrants, rotating focus |
| **Unpredictable Roamer** | Broad, scattered searching |
| **Adaptive Commander** | Switches doctrine mid-battle and keeps its intel |

Every doctrine plays fair. It uses only shot results and announced sinkings, never your hidden ship positions. It never fires twice at one cell, and it follows up hits by trying the next cell in line.

### Camera and controls
- **Drag** to orbit · **right-drag / Shift-drag** to pan · **wheel / pinch** to zoom.
- Presets: Overview, Player Fleet, Enemy Waters, Tactical Top-Down, Zoom In/Out, **Fit to Screen** (keeps clear of the HUD) and Reset View.
- **Esc / Space** reset the view · **R** rotates · **H** opens help · **M** mutes.
- Click-versus-drag protection: dragging, wiggling back to the start or using two fingers never fires a shot.

### Settings (⚙ cog)
Every choice is saved on your device:
- **Cinematics:** hit cam, bullet-time, the finishing-strike cinematic, and anime overlays (letterbox bars, speed lines, title cards, tracking frame).
- **Effects:** camera shake, screen flashes and impact frames, reduced motion, and particle detail (low / medium / high).
- **Graphics:** soft shadows, performance mode (lower resolution) and ship idle motion.
- **Interface:** coordinate tooltip, DIRECT HIT / MISS callouts, radar sweep, collapsing the fleet panel when battle starts, and locking panel positions.
- **Audio:** sound on/off and volume.
- Buttons to reset the panel layout, restore the defaults, or switch to the 2D offline mode.

### HUD and accessibility
- **Draggable panels:** move the Fleet, Radar, Camera and Comms Log panels by their headers. Positions are remembered, can be locked in Settings and can be reset.
- Turn status, shots, accuracy, enemy ships sunk and friendly fleet count are always visible.
- Collapsible Fleet, Radar, Camera and Comms Log panels, plus a global Hide Panels button.
- Keyboard targeting: type a coordinate such as **B7** in the Help panel.
- Visible focus outlines and labelled buttons.
- A **reduced-motion** option softens flashes, shake, particles and the cinematic camera.

### Sound
All audio is generated live with the Web Audio API: launches, hits, splashes, sinkings, the nuclear launch charge and the detonation rumble. Mute silences sounds that are already playing.

### Works offline
If the Three.js CDN cannot be reached, WebGL is unavailable or the graphics context is lost, the game switches to a **fully playable Canvas 2D tactical mode**. It keeps the same rules, AI, counters, flame colours, finishing-strike cinematic, SUNK markers and nuclear finale. You can also choose offline mode from the loading screen.

Solo play needs no connection at all. Two-player matches need both players online.

---

## Running it

- **Online:** visit the GitHub Pages link at the top.
- **With a friend:** choose **Create PvP Room**, then send them the PIN or the invite link. They choose **Join PvP Room** on their own device. Two tabs in the same browser count as the same player, so test with a second browser or a private window.
- **Locally:** download `index.html` and open it in Chrome, Edge, Firefox or Safari. The 3D mode loads Three.js r160 from a pinned CDN link. Without internet the game falls back to the 2D mode, and solo play still works.

### Hosting your own copy with PvP
This repository is already connected to its own Firebase project. If you fork it, PvP needs a Firebase project of your own. It fits on the free Spark plan and takes about 10 minutes:
1. Create a Firebase project and a **Realtime Database**, starting in locked mode.
2. Publish the game's security rules in the database's **Rules** tab.
3. Turn on **Anonymous** sign-in under Authentication.
4. Register a web app and paste its config into the `firebaseConfig` block near the top of `index.html`.
5. Add your Pages domain (for example `your-username.github.io`) under Authentication → Settings → **Authorized domains**.

If `firebaseConfig` still has its `YOUR_…` placeholders, the game works normally: the lobby reports that PvP is unavailable and offers solo play.

The Firebase web config in `index.html` is public by design. It identifies the project, and what protects the data is the database security rules plus the authorized-domain list.

### Fair play and known limits
The security rules stop players from reading each other's fleets, moving ships after locking in, firing out of turn, firing twice at one cell, or ruling on their own shots. Two limits remain:
- A 4-digit PIN can be guessed while a room is waiting for its second player.
- Because each player rules on the shots fired at them, a modified copy of the game could lie about its own hits.

That's fine for friendly matches, but not for anything competitive.

## Tech
- One HTML file containing the HTML, CSS and JavaScript (ES module).
- [Three.js](https://threejs.org/) r160, loaded from the jsDelivr CDN with a time limit and a fallback.
- [Firebase](https://firebase.google.com/) Realtime Database and Anonymous Authentication (JS SDK 10.12.5) for the two-player relay. Rooms expire after 6 hours.
- Procedural textures, ship models, shaders and particles, with no image files.
- Web Audio API synthesis, with no audio files.

---

*Battleship is a trademark of Hasbro. Operation Nightfall is an unofficial, non-commercial fan project and is not affiliated with or endorsed by Hasbro or Milton Bradley.*
