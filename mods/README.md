# Mods

Optional extra ordnance. Off by default; the toggle is in the lobby, beside
the commander name, and covers both a battle room and a match against the
Admiral AI.

## Running them

A browser refuses to import `./mods/*.js` from a page opened with
`file://` — a file URL has a null origin and the module loader treats the
import as cross-origin. So the page has to be served:

```
node serve.js
```

then open <http://localhost:8080/>. That is the same thing that happens on
GitHub Pages, so what you test locally is what ships.

Opened straight from disk the game still works. It reports that the mod
package could not be loaded, greys out the toggle, and plays vanilla.

## What is in here

| File | Mod | Aimed at | Uses | Costs |
|---|---|---|---|---|
| `act-of-god.js` | Act of God — one guess on the opening salvo; a hull under it is destroyed whole, open water is a dud | them | 1 | your turn |
| `recon-nuke.js` | Recon Nuke — live strike on the centre cell, the eight around it come back marked and unspent | them | 1 | your turn |
| `sonar-sweep.js` | Sonar Sweep — a count of how many cells in one row or column hold hull, never which | them | 2 | your turn |
| `decoy-buoy.js` | Decoy Buoy — an empty cell of yours that answers a round as a hit, until their next shot tells them | you | 1 | nothing |
| `damage-control.js` | Damage Control — patch one hit on a hull still afloat; the cell opens back up, publicly | you | 1 | nothing |
| `scuttle.js` | Scuttle & Reposition — move one unholed hull to water nobody has fired into | you | 1 | nothing |

The own-side three are free actions on purpose, and the reason is not
balance. A mod that ended your turn would have to say so across the relay,
and the only thing it could honestly send is the cell it touched — which is
a cell on *your* grid. Free costs nothing on the wire, so nothing leaks.

## Adding one

Write the file, import it in `index.js`, add it to `MODS`. The bar, the
keyboard shortcuts, the targeting preview, the use counters, the briefing
screen, the relay and the enforcement all come for free.

A mod is a plain object. It never touches game state, the renderer or the
network. The full contract is commented at the top of `index.js`.

An **enemy-side** mod describes **which cells its shot covers** and **what
the commander who fired it is told**:

```js
export default {
  id: 'torpedoRun',          // stable: it rides in the relay as the name of the shot
  name: 'Torpedo Run',
  icon: '➤',
  uses: 1,
  aim: 'line',               // 'cell' | 'line' (line lets R swing the axis)
  window: 'any',             // 'any' | 'opening' (opening: only while that water is untouched)
  strikes: false,            // true → the aimed cell resolves as a live shot
  smite: false,              // true → a contact takes the whole hull, not one cell
  report: 'map',             // 'map' which cells hold hull | 'count' how many | 'none' nothing
  blurb: '…',                // the help modal
  tip: '…',                  // under the pointer while it is armed

  footprint(t, api) { … },   // every cell the shot covers, for the preview
  scan(t, api) { … },        // the cells the shooter learns about
  read(t, info, api) { … },  // one line for the comms log
};
```

`t` is the target — `{r, c}`, plus `axis: 'row' | 'col'` when `aim` is
`'line'`. `api` is `{SIZE, ROWS, inB, idx, rc, coordName}`.

An **own-side** mod cannot work that way, because a description can ask a
question but it cannot change anything. So the game offers a short list of
verbs it knows how to perform on your own water, and the mod picks one:

```js
export default {
  id: 'smokeScreen',
  name: 'Smoke Screen',
  icon: '≈',
  uses: 1,
  side: 'own',
  cost: 'free',
  effect: 'decoy',           // 'decoy' | 'repair' | 'reposition'
  blurb: '…',
  tip: '…',
  log(info) { … },           // optional wording; info has {at, ship, from, to}
};
```

The verb brings its own targeting rules with it, because those rules *are*
the verb: what counts as a legal cell for a repair is the definition of a
repair. Reusing a verb is a drop-in file. A genuinely new kind of defence
means a new verb in `OWN_EFFECTS`, in the game itself — which is the honest
place for it, since only the game can touch the game's state.

## Rules worth knowing

**The defender decides.** Every mod is resolved on the machine that owns the
water, exactly like an ordinary shot. A mod that reports a `count` computes
it there and sends only the number, so the positions are never on the wire.

**Uses are enforced at both ends.** The shooter's bar stops at zero, and the
defending client independently refuses a mod the opponent has already spent.
A tampered client gets a plain miss and a line in the log.

**A defensive mod cannot be a secret for long.** Both `repair` and
`reposition` tell the other commander what happened, on the next ruling they
receive, and that is structural rather than sporting. A ship sinks when all
of its cells have been hit, and a cell can only be fired into once — so a
hull sitting on a spent cell, or holding a hit that has quietly stopped
counting, is a hull nobody can ever sink. Only the `decoy` stays quiet, and
only for one shot: it is a *miss* wearing a hit's clothes, so it costs the
other side nothing it can never get back.

**A cell can only be fired into once, and that is the rule every defensive
verb has to be checked against.** A ship sinks when all of its cells have been
hit, so a cell that is marked spent but no longer counts as a hit is a cell
nobody can ever fill in — and a hull holding one can never be sunk. `repair`
is public for exactly this reason. `reposition` refuses spent water for it.
And `reposition` also refuses to moor a hull across your own decoy buoy, which
is the same trap by the other road: the buoy answers a round into its cell as
a hit and marks the cell a miss, so a hull parked on top of one would be
carrying a cell that is spent, counts as nothing, and can never be filled in.
`resolveShot` enforces the invariant a second time regardless — a buoy only
ever answers for genuinely empty water.

**A window is a property of the water, not a counter.** `window: 'opening'`
means "only while nothing at all has been fired into the board you are aiming
at". Both ends check it against their own copy — the shooter before the click,
the defender before it rules — so there is nothing to store, nothing to put on
the wire, and nothing for a refresh to lose. A mod that fires nothing spends no
water, so a Sonar Sweep does not close the window: buying a count down one row
and then gambling inside it is legal, and is the only skill an Act of God will
ever allow.

**An opening window is advertised while it is open, and that is a UI concern,
not a rule.** The bar writes `opening salvo only` on the button, which is the
right thing to say and the wrong moment to say it — nobody reads a button they
have not yet been given a reason to look at, and for this one the reason
arrives and leaves in the same move. So from battle stations the game keeps a
glowing indicator in the bottom right naming the mod, with an **Arm it** and a
dismiss, and a line in the combat log saying the same thing. It stands for as
long as the window does rather than timing out — a toast that can be missed is
no use for a thing that can only be done once — goes the moment anything is
armed or it is dismissed, and goes with the window when a round is fired. It
goes up whether or not it is the local commander's move, because the window
cannot shut while the *other* commander is shooting; `Arm it` is simply
disabled until the move is theirs.

It answers to nothing: `offerOpening()` reads the board and the loadout and
decides for itself whether there is anything to advertise, which is why a mod
added to this folder with `window: 'opening'` is advertised without a line
being written for it. Arming from the indicator goes through `armMod` like any
other route, so every rule about turns, uses and windows is still checked in
exactly one place.

**A smite is the one thing a description may ask for across the water.** Every
other enemy-side mod only describes cells; `smite: true` asks the game to take
a whole hull instead of a cell, which the game does in `smiteAt` — every cell
of her marked, `hits` set to `len`, sunk. It is allowed because it asks for more
of what a round already does rather than for something new, and because it
leaves nothing half-counted: no cell is ever spent without also counting as the
hit it was. That invariant is the one every verb in here is checked against.

**Own-side mods are remembered by the browser, not the room.** They leave no
move in the log, so a refresh mid-match would hand them back. The game keeps
their state in `localStorage` under the room's pin, which survives a reload
and is cleared when the match ends.

## In a battle room

The sky and the mod setting both belong to the room. Mods are the host's
call at creation, read from `lobby/mods`, and that field has to exist in
`firebase-rules.json` for the write to be allowed. If it is refused the
host is told, and the room runs vanilla rather than running out of step.

The theatre the battle is fought in belongs to the room too, and works the
same way — see [`../scenes/README.md`](../scenes/README.md). The difference
is that scenery is cosmetic, so a refused write there costs the look of the
room and nothing else, whereas a refused `lobby/mods` would have left two
commanders disagreeing about what is legal to fire.
