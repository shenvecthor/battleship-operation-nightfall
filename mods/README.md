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
| `rolling-thunder.js` | Rolling Thunder — mark five sectors anywhere on the board; the first fires now, the other four one a turn after it | them | 1 | five turns, and nothing off the six |
| `sonar-sweep.js` | Sonar Sweep — a count of how many cells in one row or column hold hull, never which | them | 2 | your turn |
| `aegis.js` | Aegis Interceptor — cover one of your hulls until your next turn; the first ordinary round that would hit her dies overhead | you | 1 | nothing |
| `decoy-buoy.js` | Decoy Buoy — an empty cell of yours that answers a round as a hit, until their next shot tells them | you | 1 | nothing |
| `damage-control.js` | Damage Control — patch one hit on a hull still afloat; the cell opens back up, publicly | you | 1 | nothing |
| `scuttle.js` | Scuttle & Reposition — move one unholed hull to water nobody has fired into | you | 1 | nothing |

The own-side four are free actions on purpose, and the reason is not
balance. A mod that ended your turn would have to say so across the relay,
and the only thing it could honestly send is the cell it touched — which is
a cell on *your* grid. Free costs nothing on the wire, so nothing leaks.

## Six a match

The rack above holds **nine uses**, **eight** of which count. A commander may
spend **six**, so two stay in the rack — and that gap is the whole point: the
bar stops being a list to work through and becomes a hand to choose from. The
counter sits on the head of the mod bar
(`4/6`), it turns amber at two and red at none, and a mod priced out of it
goes the same reddish, struck-through **expended** as one that has actually
been used — because the two facts are equally permanent, and a merely dimmed
button says "not now" when the truth is "not again".

One mod sits outside the six: **Rolling Thunder**, which declares
`budget: false`. That is earned rather than given. Everything else buys an
advantage with a turn; Rolling Thunder spends four *future* turns and buys
nothing — every round of it is ordinary ordnance that reads nothing and
reaches nothing extra. What it actually costs is the right to change your
mind for four turns, and the budget cannot price that.

What is and is not enforceable across the relay, plainly. Your own six is
enforced completely: every door a mod can be spent through is in the game
file, and your total is written to `localStorage` the moment it changes,
because own-side mods leave no move in the log and so no replay can rebuild
it. The opponent's six is enforced for every mod aimed at *your* water —
you rule on those, so you count them — and cannot be enforced at all for
the ones they aim at their own, because a defensive mod deliberately sends
nothing when it is spent. That is the same trust the game already places in
the other client for its own defences, and the same trade
[`../firebase-rules.json`](../firebase-rules.json) already states: nobody
can *read* the other board, which is the cheat that ruins a game.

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
  aim: 'line',               // 'cell' | 'line' (R swings the axis) | 'marks' (several free picks)
  picks: 0,                  // with aim 'marks': how many cells to collect before it commits
  window: 'any',             // 'any' | 'opening' (opening: only while that water is untouched)
  strikes: false,            // true → the aimed cell resolves as a live shot
  smite: false,              // true → a contact takes the whole hull, not one cell
  report: 'map',             // 'map' which cells hold hull | 'count' how many | 'none' nothing
  budget: true,              // false → outside the six a commander may spend
  queues: 0,                 // n → hold n footprint cells back and fire one a turn
                             //     (derived as picks - 1 when aim is 'marks')
  flight: 'canister',        // 'canister' straight down | 'rocket' off the rail
  blurb: '…',                // the help modal
  tip: '…',                  // under the pointer while it is armed

  footprint(t, api) { … },   // every cell the shot covers, for the preview
  scan(t, api) { … },        // the cells the shooter learns about
  read(t, info, api) { … },  // one line for the comms log
};
```

`t` is the target — `{r, c}`, plus `axis: 'row' | 'col'` when `aim` is
`'line'`, or `marks: [cell index, …]` when it is `'marks'` (where `r, c` is
the first mark, the round that goes immediately). `api` is
`{SIZE, ROWS, inB, idx, rc, coordName}`.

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
  effect: 'decoy',           // 'decoy' | 'repair' | 'reposition' | 'aegis'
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

**A queue is just ordinary rounds, and that is the entire design.** `queues: n`
holds `n` cells of the footprint back and fires one of them per turn as a plain
shot — no extra field on the move, no new ruling, no change to
`firebase-rules.json`, and an opponent on an older build sees nothing unusual
whatsoever, because on the wire a queued round is indistinguishable from a round
somebody clicked. The price of that simplicity is that the log cannot restore a
queue either, so the remaining cells live in `localStorage` beside the
own-side state, for the same reason: they never crossed the relay.

**Where the queue's cells come from is a separate question.** `aim: 'marks'`
with `picks: n` collects `n` cells one click at a time, anywhere on the board
and in any order, and nothing is spent or sent until the nth click — R takes the
last mark back, and `MX.marks` is cleared when the mod is armed or stood down
but deliberately *not* at commit, because `soloFire` rebuilds the target with
`modTarget(r, c)` and `read()` still has to be able to list the plan. The first
mark is the target the mod commits with, so `queues` works out to `picks - 1`
and the registry derives it rather than making the file say it twice. On the
defending end only the first cell is ever known: the rest arrive later as
ordinary fire missions, so `noteOppMod` says how many are coming and nothing
about where, because it cannot know.

While a queue has rounds left it **owns the turn** — nothing aimed across the
water can be armed or clicked, and a click is refused rather than redirected,
because firing somewhere the barrage did not choose would be worse than firing
nowhere. Cells that have since been spent are dropped from the queue before the
next round goes out; a round the room refuses goes back on the head of it.

The Admiral does not carry a queueing mod, and `aiModPick` filters them out by
name of the field rather than by id. Its `pickMod` is a per-turn scorer with no
notion of a plan it must live with, so handing it a barrage would be handing it
four turns of shots nobody chose.

**The Aegis battery is the only defence that changes nothing.** The other three
all leave a mark on the water — a buoy, a reopened cell, a hull somewhere new —
and all three therefore owe the other commander news on the next ruling. The
battery leaves the sea exactly as it was: the round it answers never reaches the
water, so the cell is **not spent** and the shooter may fire on it again.

That one fact cannot wait for a later ruling the way a buoy's lie can. A cell
the shooter believes spent while the defender believes it open is a cell nobody
can ever fill in, and the hull under it could never be sunk — the same trap
`repair` is public to avoid. So it travels as an outcome of its own,
`intercept`, on the ruling for the very shot it answered. **That outcome needs
`firebase-rules.json` republished.** If the room refuses it, `pvpDefend` says
so in the log and re-rules the shot as the ordinary round it would have been:
the battery is wasted, but both boards agree, which is the only thing that
actually matters.

It takes an *ordinary* round and nothing else. A mod is not a missile — an Act
of God is called down rather than fired, a canister has no motor, a barrage is
laid on before the battery is — so there is nothing for a point-defence gun to
reach. `!mod` in `resolveShot` is the whole of that rule, and it is also what
stops the battery quietly blanking an Act of God.

And because the cover is state the board cannot carry, it is shown twice:
`COVERED` on the hull in the fleet roster, and a standing wash over her cells
in both renderers (`R.aegisMark`). A defence nobody can see is a defence nobody
will plan around.

**Own-side mods are remembered by the browser, not the room.** They leave no
move in the log, so a refresh mid-match would hand them back. The game keeps
their state in `localStorage` under the room's pin, which survives a reload
and is cleared when the match ends.

One of them is held back on the way in. A restored Aegis battery is **not**
put on the board by `loadOwn`, because what runs next on a reconnect is
`replayMoves`, which re-rules every shot the opponent ever fired. A battery laid
on at the twentieth round would answer the third one — a round they were told
long ago was a hit — and the two boards would part company over that cell.
`aegisRestore()` puts it up once the replay has finished with the past. The buoy
survives the same replay because it is a cell rather than a hull, and `loadOwn`
can simply refuse to put it back on spent water; cover over a hull has no
equivalent test.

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

One mod needs a *second* field in those rules: the Aegis Interceptor rules an
incoming round `intercept`, and `moves/$n/result/outcome` only allows
`miss|hit|sunk` until `firebase-rules.json` is republished. Nothing else here
needs it — Rolling Thunder fires plain rounds and crosses the relay as plain
rounds — and if the room refuses the outcome the game says so and falls back
to an ordinary ruling rather than stranding the shot.
