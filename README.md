# BATTLESHIP — Fleet Command / Operation Nightfall

**Play it:** https://shenvecthor.github.io/battleship-operation-nightfall/

A cinematic 3D take on the classic naval guessing game, built as a single self-contained HTML file. Deploy your fleet, hunt the enemy across a 10×10 grid at dusk, and finish the war with a nuclear strike that wipes the losing side's board off the sea.

Play **solo against six AI commanders**, or **challenge a friend online** with a 4-digit room code.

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

And just like the original, it's best played against another person. Share a room code and your friend can sit across the table from you, wherever they are.

---

## Features

### The classic game, faithfully kept
- 10×10 boards: **Friendly Fleet** (port) and **Enemy Waters** (starboard), labelled A–J and 1–10.
- The classic fleet: **Carrier 5 · Battleship 4 · Cruiser 3 · Submarine 3 · Destroyer 2**.
- Strict alternating turns: one missile each, and hits do not earn extra shots.
- Enemy ships stay hidden until they are sunk.

### Command Entry: solo or two-player
The game opens on a **Command Entry** screen over the live ocean, with three choices:
- **Create Battle Room:** get a 4-digit room code to share, plus a one-click invite link.
- **Join Battle Room:** type in a commander's code, or just open their invite link and the code fills itself in.
- **Solo vs. Admiral AI:** pick one of six enemy doctrines. No connection needed.

Below the choices, the **Fleet register** shows the battles happening right now, live, with how far along each one is (Open, Deploying, In battle, Finished). Battles against the Admiral AI appear too, marked **vs Admiral**, under the player's callsign (or anonymously). There's no room behind those, so there's nothing to join. You can keep yours off the board in Settings (Interface → **Show my Admiral battles on the register**).

- **Commander name:** your name (up to 16 characters), which your opponent and anyone you ask to battle will see. It's remembered between visits and cleaned as you type, so hidden or text-flipping characters can't be used to fake a name.
- **Named engagements:** every battle room gets a name, up to 36 characters, shown on the register and in the waiting room. One is picked for you. The ⚄ dice rolls a new one, or you can type your own.
- **Public rooms take requests:** a public room shows its code on the register, but nobody can just walk in. Other commanders press **Ask to battle**, and their request appears at the host's door with their name. The host chooses **Accept** or **Decline**. Accepting one turns the others away, so nobody is left waiting for a seat that's gone. A request can be withdrawn at any time and expires after two minutes.
- **Private (code-only) rooms:** still appear on the register, so others can see a battle is under way, but **without their code**. Only someone you send the code to can get in.
- **The host decides:** you can switch your room between taking requests and code-only while you wait. A room whose host disappears is taken off the register.

### Two-player online (PvP)
- **Real-time matches** relayed through Firebase. Players don't need accounts, logins or installs.
- **Both commanders deploy at the same time**, then press **Lock Fleet & Ready**. The battle opens once both fleets are locked in, and the host fires first.
- **Your view is always yours:** your fleet sits on the port board and your opponent's waters to starboard, whichever side you're on.
- **No peeking:** your ship positions are never sent to your opponent's browser. Each shot is ruled on by the player being fired upon.
- **Everything plays on both screens:** missile flights, the hit cam, finishing strikes, sinkings and the nuclear finale.
- **See what you missed:** when the match ends, both fleets are revealed. The after-action report and the Comms Log list every enemy ship and exactly where it was, including the ones you never found.
- **Instant rematch:** either commander can ask for one. The other sees it straight away and accepts with one click. You redeploy in the same room with the same code.
- **Drop-outs are handled.** Refreshing the page rejoins the same room and restores the match. If your opponent disconnects, you can wait for them, or **Claim Victory** after a 45-second grace period. A match that stalls because a message got lost repairs itself, with no reload needed.
- **Quit cleanly:** while a match is live, the ⏻ Quit button asks before ending anything and says plainly what leaving will do to your opponent. In the waiting room, the room's own Leave button is the way out. Once the match is decided, the same button simply takes you back to the menu.
- **An honest register:** a listed room's entry on the Fleet register keeps its seat count up to date. A guest who drops offline still counts as present.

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

### Theatres: choose where the battle is fought
Pick a **Theatre** at Command Entry, beside your commander name. The sky behind the menu changes as you pick, so it's its own preview. The choice covers both battle rooms and solo matches.

| Theatre | What makes it read |
|---|---|
| **Nightfall** (default) | The North Atlantic at dusk: open ocean. Built into the page, so it's always available. |
| **Caribbean** | A high near-white sun, rich sapphire-to-azure water over sand, four palm-covered sandbars (cays) whose palms sway in a trade wind, two flocks of seabirds, and a drifting cloud deck. |
| **Icelandic Shelf** | A raking low sun, a bone-white horizon, a cold green-grey sea, basalt sea stacks, two thin layers of snow carried sideways by the wind, and an aurora after dark. |
| **Volcanic Rift** | Ash overhead and a weak ember sun. The sea is a near-black cooled crust with molten rock drifting through its cracks, the light comes up from below, lava glows along the foot of the black ridges, ash drifts down (some of it rising off the hot sea) with a few embers going up, and nothing is alive in the sky. |

- **Every theatre has its own night,** so Moonlight still works wherever you fight. A tropical night isn't just a darker North Atlantic one.
- **Wind and scenery:** each theatre has its own breeze, which drives the swell, the palms, the clouds, the birds and any weather in the air (snow on the Icelandic Shelf, ash and embers over the Volcanic Rift) together. The scenery is weather only: nothing in it can be targeted, and it never gets in the way of a shot. Scenery can be switched off in Settings (Graphics → **Theatre scenery**), which keeps the theatre's colours and light but leaves open ocean and clear air, and is a little cheaper to draw.
- **Both the 3D and the 2D offline views** use the same theatre colours, so switching renderer mid-match doesn't change the weather.
- **In a battle room the theatre is the host's choice,** made when the room is opened and shared with the guest. It's purely cosmetic. A player whose copy doesn't have that theatre sees Nightfall instead, and nothing about a theatre affects the rules.
- **Make your own:** a theatre is one small file of colours and numbers in the [`scenes/`](scenes/) folder, with a day and a night state. It can add scenery by naming items the game already knows how to draw: palm-covered sandbars, sea stacks, seabirds, clouds, and snow, ash or embers in the air. See [`scenes/README.md`](scenes/README.md).

### Moonlight
Press **Moonlight** in the top bar (or **N**) and the sky turns over in about two seconds: the sun goes down, the moon rises over the starboard horizon, more stars come out, and the sea turns silver on black. The sound has its own soft, echoing transition. Switch back to dusk any time.

In a two-player room the sky belongs to the room, so either commander can change it and both screens turn together. It's purely cosmetic: firing, water and odds are the same under either sky.

Stay out under the moon long enough and you may catch something falling across the sky. Very occasionally, rather a lot of it at once.

### Air units and living water
- **Plane guard:** when the enemy carrier is one hit from going down, her escort helicopter takes off and circles over Enemy Waters. It stays over the board, never over the carrier itself, so it never gives away her position. The only signal sent between players is that the escort is up; hits never name the ship they found. It's still in the air when the finishing strike arrives, and one of the three sub-rockets breaks off and brings it down.
- **Visitors:** now and then a helicopter lands on your own carrier, sits a while, and leaves.
- **Blast–water interaction:** explosions punch a crater in the sea, throw up a column of water and send a wave rolling out.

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
- an anime-style flash: a long horizontal lens flare, a starburst, spears of light thrown off the core, and rings of light like a sonic boom;
- pressure waves that balloon out and fade, with the sea cratering and throwing up water around the impact;
- the **losing side's entire field disintegrating**: board, grid, labels, markers and ships.

The victory or defeat report appears only after the destruction has fully played out.

### Mods: optional extra ordnance
Off by default. Turn them on at Command Entry, beside your commander name. The switch covers both battle rooms and solo matches against the Admiral AI. Arm a mod from the bar at the bottom of the screen (or keys **1–9**), and the pointer shows every cell it will touch before you commit. **ⓘ** on the bar opens a briefing written from the mods actually loaded, and **▾** folds the bar down to a tally of what you have left.

**Six a match:** the rack holds more than you can use. Each commander may spend **six** mods per match, so you have to choose which ones matter. The counter on the head of the mods bar (for example `4/6`) turns amber at two and red at none, and a mod you can no longer afford is struck through just like one you've used. Rolling Thunder is the one exception and doesn't count toward the six.

**Aimed across the water:** these cost your turn, whether or not they fire anything. Information is never free.

| Mod | Uses | What it does |
|---|---|---|
| ✶ **Act of God** | 1 | One guess, only on the opening salvo before anything has been fired into their water. If a ship is under the cell, the **whole ship** is destroyed at once. If not, it's a dud: the cell and your turn are spent. A Sonar Sweep doesn't close the window, so you can sweep a row first and gamble inside it. |
| ☢ **Recon Nuke** | 1 | A canister straight down onto one cell. The centre is a live strike that can hit, sink and end the match. The eight cells around it come back marked (open water or contact) without being spent. |
| ☰ **Rolling Thunder** | 1 | Mark five squares anywhere on the board, one click each. They don't have to touch, and **R** takes back the last mark. Nothing fires until the fifth is down. Then the first fires straight away and the other four fall one per turn over your next four turns, in the order you marked them, replacing your normal shots. Your opponent is told how many more are coming, but not where. Every round is an ordinary missile that reveals nothing extra. It doesn't count toward your six, but you can't fire anything else across the water until the barrage is finished. |
| ◉ **Sonar Sweep** | 2 | A towed array down one row or column (**R** swings it). It reports **how many** of those ten cells hold hull, never which ones, and fires nothing. |

**Aimed at your own grid:** these are **free**, so you can use one and still fire on the same turn. You click them onto Friendly Fleet.

| Mod | Uses | What it does |
|---|---|---|
| ◈ **Aegis Interceptor** | 1 | Lay a close-in battery on one of your own ships until your next turn. The first ordinary missile that would hit her is shot down overhead, nothing is holed, and your opponent sees it happen. The cell isn't spent, so they can fire at it again. It can't stop a mod (Act of God, Recon Nuke or a Rolling Thunder round). The covered ship is marked **COVERED** in your fleet list. |
| ⌾ **Decoy Buoy** | 1 | Moor a buoy on an empty cell of your own. The next round that lands there is ruled a **hit**, and the shooter can't tell the difference until their following shot brings the news. Moored beside real damage, it sends them hunting along an axis that isn't there. |
| ✚ **Damage Control** | 1 | Patch one hit on a ship that's still afloat, so it needs one more round to sink. The square opens back up and your opponent is told which one. A secret repair would make that ship unsinkable. |
| ⇄ **Scuttle & Reposition** | 1 | Move one undamaged ship to water neither side has fired into (**R** turns her). Your opponent is told that a hull moved, but not which one or where. |

- **Opening-salvo reminder:** Act of God only works before the first shot, so from battle stations a glowing amber indicator in the bottom-right corner names it, with **Arm it** and dismiss buttons and a matching line in the combat log. It stays up for as long as the window is open instead of timing out (**Arm it** is greyed out until it's your move), and it disappears once anything is armed, you dismiss it, or the first round is fired.
- **Fair loadouts:** in a room, mods are the host's choice when creating it, and both commanders carry the same loadout. The setting is locked once the room exists. Against the Admiral AI, the Admiral gets the same loadout as you, defensive mods included, except Rolling Thunder, since the Admiral doesn't plan several turns ahead.
- **The defender still decides:** every shot, with or without a mod, is resolved on the machine that owns the water. A Sonar Sweep's count is worked out there and only the number is sent, so positions never travel over the network. Defensive mods send nothing when used. The opponent only learns what they must (a decoy, a patch, or that a hull moved) on a later ruling. Uses are enforced on both ends, so a tampered copy of the game gets a plain miss.
- **Make your own:** a mod is a single small JavaScript file in the [`mods/`](mods/) folder. An attacking mod describes which cells its shot covers and what the shooter learns. A defensive mod picks one of the game's built-in actions (decoy, repair or reposition). See [`mods/README.md`](mods/README.md) for how to add one.

### Score and service record
Your score climbs on the status strip as you earn it, and the after-action report breaks the total down line by line. Nothing is taken off for a miss; accuracy is paid as a bonus at the end instead.

| When | Points |
|---|---|
| A hit | +100 |
| Sinking a ship | +50 per cell (a destroyer is worth 100, a carrier 250) |
| Your decoy buoy takes a round meant for a ship | +150 |
| Damage control takes a hit back off the board | +75 |
| Your Aegis battery shoots down a round | +120 |
| End of match: accuracy | up to +1000 (62% accurate pays 620) |
| Victory | +1000, plus +150 per ship still afloat, plus +20 for every shot under eighty you didn't need |

A defeat keeps everything earned plus the accuracy bonus. If a decoy or a repair takes a hit back off your chart, those points go with it, so the total only counts what's actually true of the board.

Your **service record** (battles played, battles won and best score) is kept on your device and shown at Command Entry. Solo and battle-room records are kept separately, since the Admiral and a human commander aren't the same opponent.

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
- **Esc / Space** reset the view · **R** rotates · **H** opens help · **M** mutes · **N** toggles moonlight.
- With mods on: **1–9** arm a mod · **R** swings a Sonar Sweep between a row and a column, takes back the last Rolling Thunder mark, or turns a ship Scuttle has in hand · **Esc** stands it down.
- Click-versus-drag protection: dragging, wiggling back to the start or using two fingers never fires a shot.

### Settings (⚙ cog)
Settings are grouped into tabs, and every choice is saved on your device:
- **Cinematics:** launch spool-up, hit cam, bullet-time, the finishing-strike cinematic, air units, blast–water interaction, and anime overlays (letterbox bars, speed lines, title cards, tracking frame). **Launch spool-up** holds each rocket on the pad for half a second (shuddering, venting, thrusters building) before it climbs away, still accelerating at the top of its arc. It adds about half a second to every shot.
- **Effects:** camera shake, screen flashes and impact frames, reduced motion, and particle detail (low / medium / high).
- **Graphics:** soft shadows, performance mode (lower resolution), ship idle motion, and theatre scenery.
- **Camera and mods bar:** zoom toward the pointer (the water under your cursor or pinch stays put as you zoom), and stacking the mods bar vertically.
- **Interface:** coordinate tooltip, DIRECT HIT / MISS callouts, radar sweep, collapsing the fleet panel when battle starts, locking panel positions, and whether your battles against the Admiral are shown on the Fleet register (on by default).
- **Audio:** sound on/off, master volume, and a separate interface-sounds level. Drag it to zero to leave only the guns.
- Buttons to reset the panel layout, restore the defaults, or switch to the 2D offline mode.

### HUD and accessibility
- **Draggable panels:** move the Fleet, Radar, Camera and Comms Log panels, and the mods bar, by their headers. Positions are remembered, can be locked in Settings and can be reset.
- Turn status, shots, accuracy, enemy ships sunk and friendly fleet count are always visible.
- A ⏻ **Quit** button appears once a match is under way, and becomes a way back to the menu once the match is decided. Anything that can't be undone, such as quitting or closing a room, asks first. The safe choice has focus, and Escape means no.
- Collapsible Fleet, Radar, Camera and Comms Log panels, plus a global Hide Panels button.
- Keyboard targeting: type a coordinate such as **B7** in the Help panel.
- Visible focus outlines and labelled buttons.
- A **reduced-motion** option softens flashes, shake, particles and the cinematic camera.

### Sound design
All audio is generated live with the Web Audio API, so there are no sound files.

**Impacts follow a ladder of severity.** Each step is a bigger version of the same three-part shape (a sharp transient, a sub-bass drop and a noise tail), so your ear hears the stakes rising:

| Step | Event | What you hear |
|---|---|---|
| 0 | **Miss** | A splash, with no sub-bass, so empty water never feels weighty |
| 1 | **Hit** | A tight crack on armour plate with a short, dry sub-bass thud |
| 1+ | **Killing blow** | An octave lower, with the hull left ringing, so you hear the sinking coming |
| 2 | **Ship sunk** | Groaning steel, rivets letting go, water rushing in, rising air and a long tail |
| 3 | **Nuclear finale** | A klaxon warning, then a distorted detonation that rolls away, echoes back off the water twice and returns as a pressure wave |

- **Space grows with the stakes:** small events stay dry and close, and bigger ones open up into a shared hall reverb.
- **Stereo matches the screen:** strikes on your fleet sound from the left (port), strikes on enemy waters from the right (starboard).
- **Air and water:** a helicopter rotor follows the aircraft across the stereo field. There's also a dedicated sound for a helicopter being shot down and the crash of a column of water.
- **Victory and defeat stings** land after the final blast has rolled away, not on top of it.
- **Subtle interface sounds** on their own quieter channel: a soft breath on hover, a dry tick on click, plus distinct sounds for selecting, confirming, going back, switching tabs, typing a code, readying up and notifications. They're rate-limited so fast clicking never machine-guns.
- Mute silences sounds that are already playing.

### Works offline
If the Three.js CDN cannot be reached, WebGL is unavailable or the graphics context is lost, the game switches to a **fully playable Canvas 2D tactical mode**. It keeps the same rules, AI, counters, flame colours, finishing-strike cinematic, SUNK markers and nuclear finale. You can also choose offline mode from the loading screen.

Solo play needs no connection at all. Two-player matches need both players online.

---

## Running it

- **Online:** visit the GitHub Pages link at the top.
- **With a friend:** choose **Create Battle Room**, then send them the code or the invite link. They choose **Join Battle Room** on their own device. If your room is public, they can also find it on the Fleet register and **Ask to battle**, and you accept them. Two tabs in the same browser count as the same player, so test with a second browser or a private window.
- **Locally:** download `index.html` and open it in Chrome, Edge, Firefox or Safari. The 3D mode loads Three.js r160 from a pinned CDN link. Without internet the game falls back to the 2D mode, and solo play still works.
- **Locally with mods and theatres:** browsers won't load the `mods/` and `scenes/` folders from a page opened straight from disk (`file://`). Opened that way, the game plays without mods and with only the Nightfall theatre, and says why. To test them, download the repository and serve the folder over HTTP, for example with `python -m http.server 8080`, then open <http://localhost:8080/>. GitHub Pages already serves it this way.

### Hosting your own copy with PvP
This repository is already connected to its own Firebase project. If you fork it, PvP needs a Firebase project of your own. It fits on the free Spark plan and takes about 10 minutes:
1. Create a Firebase project and a **Realtime Database**, starting in locked mode.
2. Publish the game's security rules in the database's **Rules** tab. Republish them whenever they change: the Fleet register, mods (the Aegis Interceptor in particular) and theatres all need the current rules.
3. Turn on **Anonymous** sign-in under Authentication.
4. Register a web app and paste its config into the `firebaseConfig` block near the top of `index.html`.
5. Add your Pages domain (for example `your-username.github.io`) under Authentication → Settings → **Authorized domains**.

If `firebaseConfig` still has its `YOUR_…` placeholders, the game works normally: the lobby reports that PvP is unavailable and offers solo play.

The Firebase web config in `index.html` is public by design. It identifies the project, and what protects the data is the database security rules plus the authorized-domain list.

### Fair play and known limits
The security rules stop players from reading each other's fleets, moving ships after locking in, firing out of turn, firing twice at one cell, or ruling on their own shots.

The Fleet register is kept in a separate public list holding only a battle's name, stage and seat count, never anything tactical. Each entry is tied to its host's account, so nobody can list, edit or remove someone else's battle. The rules only accept a room code on an entry marked public, so a private battle can never publish its own way in, even from a modified copy of the game. Only the host can seat a guest in a public room, and only someone who actually asked. A battle against the Admiral is listed with no code at all, so it can't be mistaken for a room or joined.

Some limits remain:
- A private room seats by code alone, so a 4-digit code can be guessed while it waits for its second player. Nothing a guesser does exposes a fleet.
- Anonymous sign-in makes new identities cheap, so a determined nuisance could send a host many requests. The game shows only the most recent few, and the host can close the room, but there's no server-side rate limit without a paid Firebase function.
- A room becomes free for anyone to claim once it's 6 hours old. That's how codes are recycled on the free plan without a paid cleanup job.
- Because each player rules on the shots fired at them, a modified copy of the game could lie about its own hits.

That's fine for friendly matches, but not for anything competitive.

## Tech
- One HTML file containing the HTML, CSS and JavaScript (ES module).
- [Three.js](https://threejs.org/) r160, loaded from the jsDelivr CDN with a time limit and a fallback.
- [Firebase](https://firebase.google.com/) Realtime Database and Anonymous Authentication (JS SDK 10.12.5) for the two-player relay. Rooms expire after 6 hours.
- Optional `mods/` and `scenes/` folders of ES modules, loaded at start-up. The game runs without either.
- Procedural textures, ship models, shaders and particles, with no image files.
- Web Audio API synthesis, with no audio files.

---

*Battleship is a trademark of Hasbro. Operation Nightfall is an unofficial, non-commercial fan project and is not affiliated with or endorsed by Hasbro or Milton Bradley.*
