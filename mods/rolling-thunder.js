/* ---------------------------------------------------------------------
   ROLLING THUNDER — one per commander, per match.

   Five cells in a line, chosen in one decision. The first is attacked
   immediately; the other four fall one per turn over your next four
   turns, in order, replacing the shot you would otherwise have chosen.

   It is the only mod in the loadout that does not cost you a turn so
   much as spend five of them for you, and it is the only one that does
   not come out of the six a commander gets. Both of those are the same
   fact from different sides: Rolling Thunder is not an advantage you
   buy with a turn, it is a decision you take once instead of five
   times. Everything it fires is an ordinary round -- no better odds, no
   reading, no reach -- so what you are really spending is the right to
   change your mind for the next four turns.

   Laid across water you have read it is a hull emptied without further
   thought. Laid on a hunch it is four turns you cannot take back.

   Note on the line: the run starts at the cell you click and extends
   right along the row, or down the column, and it is pulled back off
   the far edge if it would run off the board -- so the cell you clicked
   is always in it, and is always the one that goes now.
   --------------------------------------------------------------------- */
const RUN = 5;

export default {
  id: 'rollingThunder',
  name: 'Rolling Thunder',
  icon: '☰',
  uses: 1,
  aim: 'line',
  strikes: true,
  /* Ordinary ordnance fired to a plan, so it flies like ordinary ordnance:
     a rocket off the rail, not something dropped out of the sky. */
  flight: 'rocket',
  /* Nothing is read. The barrage tells you only what five rounds tell you,
     which is what makes it a commitment rather than a bargain. */
  report: 'none',
  /* The four that are not fired now. The game holds the queue, fires one per
     turn as an ordinary round, and persists it across a refresh. */
  queues: RUN - 1,
  /* Exempt from the six-mod budget -- see the blurb. */
  budget: false,
  blurb: 'Five cells in a line, chosen at once. The first is attacked immediately; the other four '
       + 'fall one per turn over your next four turns, replacing your normal shots. Every round of '
       + 'it is ordinary ordnance — it reads nothing and reaches nothing extra. It does NOT count '
       + 'against your six: what it costs you is the right to change your mind.',
  tip: 'five in a line · one per turn · R swings the axis',

  /** The five cells, kept on the board and always containing the aimed one. */
  footprint(t, api) {
    const out = [];
    if (t.axis === 'col') {
      const r0 = Math.min(t.r, api.SIZE - RUN);
      for (let k = 0; k < RUN; k++) out.push(api.idx(r0 + k, t.c));
    } else {
      const c0 = Math.min(t.c, api.SIZE - RUN);
      for (let k = 0; k < RUN; k++) out.push(api.idx(t.r, c0 + k));
    }
    return out;
  },

  /* It reads nothing: every cell of it is a live round in its own turn, and
     a round reports itself. */
  scan() { return []; },

  read(t, info, api) {
    const line = t.axis === 'col' ? `column ${t.c + 1}` : `row ${api.ROWS[t.r]}`;
    return `Rolling Thunder laid across ${line} from ${api.coordName(t.r, t.c)} — `
      + `${RUN - 1} more rounds already assigned, one a turn until they have all fallen.`;
  },
};
