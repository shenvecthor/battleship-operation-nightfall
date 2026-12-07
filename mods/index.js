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
     aim       'cell' — one cell, or
               'line' — a whole row or column, the commander picks which
               with R. The target is then {r, c, axis:'row'|'col'}.
     strikes   true  → the aimed cell resolves as a live shot and can
                       hit, sink, and end the match.
               false → nothing in the water is touched. It still costs
                       the turn: information is never free.
     report    'map'   → the defender sends back WHICH scanned cells
                         hold hull.
               'count' → only HOW MANY. The positions never leave the
                         defender's machine, so there is nothing to
                         intercept.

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

   `api` is {SIZE, ROWS, inB, idx, rc, coordName}. Nothing else is
   offered, and nothing else is needed.
   ===================================================================== */
import reconNuke from './recon-nuke.js';
import sonarSweep from './sonar-sweep.js';

export const MODS = [reconNuke, sonarSweep];

/** Called once at boot. Returns how many mods went in. */
export function install(api) {
  let n = 0;
  for (const m of MODS) { api.register(m); n++; }
  return n;
}
