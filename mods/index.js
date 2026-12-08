/* =====================================================================
   MODS — Operation Nightfall
   ---------------------------------------------------------------------
   This is the only file the game loads. It imports each mod and hands
   them to the registry in the order they should appear on the mod bar.

   To add a mod: write the file, import it here, put it in MODS. Nothing
   in the game needs to know it exists.

   ---------------------------------------------------------------------
   THE CONTRACT

   A mod is one plain object. It never touches the game's state, the
   renderer or the network — it only describes which cells its shot
   covers and what the commander who fired it is told afterwards. The
   game owns everything else, and the defending client is always the one
   that decides what is actually in the water.

     id        string, stable. It rides in the relay as the name of the
               shot, so renaming one that is in use would break a match
               in flight. Add a new id instead.
     name      what the bar calls it.
     icon      one glyph for the button.
     uses      how many a commander gets, per match. Enforced on both
               ends: the shooter's bar stops at zero, and the defender
               refuses an over-used mod outright.
     side      'enemy' — it is aimed across the water. The default.
               'own'   — it acts on your own grid.
     cost      'turn' — using it ends your turn. The default.
               'free' — it does not. Only safe for an own-side mod: an
                        enemy-side one has to cross the relay, and the
                        relay is what passes the turn.
     aim       'cell' — one cell, or
               'line' — a whole row or column, the commander picks which
               with R. The target is then {r, c, axis:'row'|'col'}.
     window    'any'     — usable whenever it is your turn. The default.
               'opening' — only while nothing at all has been fired into
                           the water it is aimed at. Enforced on both
                           ends off the board itself, so it needs no
                           counter and survives a refresh.

   ---------------------------------------------------------------------
   AN ENEMY-SIDE MOD describes cells, and nothing more.

     strikes   true  → the aimed cell resolves as a live shot and can
                       hit, sink, and end the match.
               false → nothing in the water is touched. It still costs
                       the turn: information is never free.
     smite     true  → a contact takes the WHOLE hull, not the one cell:
                       every sector of her at once. Implies strikes. The
                       only verb in the game that a description is
                       allowed to ask for across the water, because it
                       asks for more of the same thing a round already
                       does rather than for something new.
     report    'map'   → the defender sends back WHICH scanned cells
                         hold hull.
               'count' → only HOW MANY. The positions never leave the
                         defender's machine, so there is nothing to
                         intercept.
               'none'  → nothing is learned about any other cell. The
                         result is the whole of the answer. read() is
                         still called, and still writes the log line.

     footprint(t, api) → [cell index, ...]
               Everything the shot covers. Drawn under the pointer
               before they commit, so it is also the promise the mod
               makes about where it will land.
     scan(t, api) → [cell index, ...]
               The cells the shooter learns about. For a mod that
               strikes, leave the struck cell out of this — it reports
               itself, loudly.
     read(t, info, api) → string
               One line for the comms log. `info` carries
               {contacts: [cell index, ...], count: number} — contacts
               is empty under 'count', where only the number came back.
               A smiting mod is handed the outcome as well, because a
               description cannot see one: {smote, dud, ship, len}.

   ---------------------------------------------------------------------
   AN OWN-SIDE MOD names a verb instead.

   Describing cells is enough to aim a shot, because a shot only ever
   asks a question. Changing your own water is not a question, and no
   description can perform it — so the game offers a short list of verbs
   it knows how to do, and the mod picks one:

     effect    'decoy'      → moor a buoy on one empty cell of your grid.
                              A round that lands there is called a hit.
               'repair'     → patch one hit on a hull still afloat. The
                              cell opens back up, publicly.
               'reposition' → move one unholed hull to open water, onto
                              cells neither side has fired into.

   The verb carries its own targeting rules, because those rules *are*
   the verb — what counts as a legal cell for a repair is the definition
   of a repair. A new mod that reuses a verb is a drop-in file; a new
   kind of defence is a new verb, in the game.

     log(info, api) → string
               Optional, and only the wording. `info` carries whichever
               of {at, ship, from, to} the verb produced.

   ---------------------------------------------------------------------
   `api` is {SIZE, ROWS, inB, idx, rc, coordName}. Nothing else is
   offered, and nothing else is needed.
   ===================================================================== */
import actOfGod from './act-of-god.js';
import reconNuke from './recon-nuke.js';
import sonarSweep from './sonar-sweep.js';
import decoyBuoy from './decoy-buoy.js';
import damageControl from './damage-control.js';
import scuttleMove from './scuttle.js';

/* Act of God leads, and the order matters for once: it is the only mod with a
   deadline, its window shuts after the first round of the match, and the bar
   is read left to right. Everything else keeps its place behind it. */
export const MODS = [actOfGod, reconNuke, sonarSweep, decoyBuoy, damageControl, scuttleMove];

/** Called once at boot. Returns how many mods went in. */
export function install(api) {
  let n = 0;
  for (const m of MODS) { api.register(m); n++; }
  return n;
}
