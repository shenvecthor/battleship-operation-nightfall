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
  strikes: false,            // true → the aimed cell resolves as a live shot
  report: 'map',             // 'map' → which cells hold hull | 'count' → how many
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

**Own-side mods are remembered by the browser, not the room.** They leave no
move in the log, so a refresh mid-match would hand them back. The game keeps
their state in `localStorage` under the room's pin, which survives a reload
and is cleared when the match ends.

## In a battle room

The sky and the mod setting both belong to the room. Mods are the host's
call at creation, read from `lobby/mods`, and that field has to exist in
`firebase-rules.json` for the write to be allowed. If it is refused the
host is told, and the room runs vanilla rather than running out of step.
