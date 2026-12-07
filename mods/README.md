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

| File | Mod | Uses | Costs |
|---|---|---|---|
| `recon-nuke.js` | Recon Nuke — live strike on the centre cell, the eight around it come back marked and unspent | 1 | your turn |
| `sonar-sweep.js` | Sonar Sweep — a count of how many cells in one row or column hold hull, never which | 2 | your turn |

## Adding one

Write the file, import it in `index.js`, add it to `MODS`. The bar, the
keyboard shortcuts, the targeting preview, the use counters, the relay and
the enforcement all come for free.

A mod is a plain object that describes **which cells its shot covers** and
**what the commander who fired it is told**. It never touches game state,
the renderer or the network. The full contract is commented at the top of
`index.js`; the short version:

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

## Two rules worth knowing

**The defender decides.** Every mod is resolved on the machine that owns the
water, exactly like an ordinary shot. A mod that reports a `count` computes
it there and sends only the number, so the positions are never on the wire.

**Uses are enforced at both ends.** The shooter's bar stops at zero, and the
defending client independently refuses a mod the opponent has already spent.
A tampered client gets a plain miss and a line in the log.

## In a battle room

The sky and the mod setting both belong to the room. Mods are the host's
call at creation, read from `lobby/mods`, and that field has to exist in
`firebase-rules.json` for the write to be allowed. If it is refused the
host is told, and the room runs vanilla rather than running out of step.
