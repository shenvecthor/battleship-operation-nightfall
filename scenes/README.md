# Theatres

Where a battle is fought. The sky above, the sea below, and the light that
falls on both. Picked in the lobby, beside the commander name, and it
covers a battle room as well as a match against the Admiral AI.

## Running them

Same as the mods folder: a browser refuses to import `./scenes/*.js` from a
page opened with `file://` — a file URL has a null origin and the module
loader treats the import as cross-origin. So the page has to be served:

```
node serve.js
```

then open <http://localhost:8080/>. That is also what GitHub Pages does, so
what you see locally is what ships.

Opened straight from disk the game still works and still looks like itself:
the picker shows one theatre and says why.

## What is in here

| File | Theatre | What makes it read |
|---|---|---|
| — | **Nightfall** — the North Atlantic at dusk | baked into the page, not a file in here |
| `caribbean.js` | Caribbean | high near-white sun, short hard shadows, turbid turquoise water, wet heavy haze |
| `iceland.js` | Icelandic Shelf | a raking low sun, bone-white horizon, cold green-grey sea, an aurora after dark |
| `volcanic.js` | Volcanic Rift | ash overhead, ember key light, and the sea lit red from underneath |

**Nightfall is not a file in this folder, and should not become one.** A sky
is not optional — the game has to have one even when this folder cannot be
imported at all — so the default theatre is baked into the page and this
folder is the extras.

## Adding one

Write the file, import it in `index.js`, add it to `SCENES`. The picker, the
preview, the relay field, the 3D renderer and the Canvas 2D fallback all come
for free.

A theatre is one plain object of numbers. No functions, nothing touched,
nothing to go wrong at runtime. The full contract is commented at the top of
`index.js`.

```js
export default {
  id: 'aegean',              // stable: it rides in the relay as the room's theatre
  name: 'Aegean',
  blurb: '…',                // one line under the picker
  sun: [-0.3, 0.45, -0.8],   // bearing of the key light; normalised for you
  moon: [0.5, 0.35, -0.78],
  day:   { … },              // the lit state
  night: { … },              // the same world by moonlight
};
```

Anything a state leaves out falls back to Nightfall's matching state, so a
theatre that only wants a different sky says only that.

## Rules worth knowing

**Both states are required, and that is the point.** The moonlight toggle has
to keep working wherever the battle is fought, and a tropical night is not a
North Atlantic one with the brightness pulled down. The renderers crossfade
`day` → `night` over about two seconds, on one number, which is the same
machinery that was already there.

**Both renderers read the same descriptor.** The 3D one takes the lot; the
Canvas 2D fallback has no dome and no sea, so its whole world is `grad2` —
three colours for the one vertical gradient behind the boards. Keep `grad2`
in the same key as `sky` and switching renderers mid-match will not move the
weather.

**Palette only, deliberately.** Nothing in here builds geometry. When a
theatre wants an iceberg or an ash plume it will get a `build()` hook, and
that is a second contract with a second set of risks; this one stays data, so
a scene file can never break a frame. The four parameters of character —
`haze`, `turb`, `glow`, `glowI` — exist so that a theatre can have a quality
the colours alone cannot give it without anybody writing a shader.

**A theatre change is a cut, not a crossfade.** One is chosen in the lobby or
handed over as a room is joined, never during a battle, so there is nothing on
screen for a fade to protect — and a second blend dimension would double
every lighting table in the renderer for no one to see.

**Keep the night darker than the day.** Nothing enforces it, and a theatre
that gets it backwards makes the moonlight button look broken.

## In a battle room

The theatre belongs to the room. It is the host's call, made when the room is
opened, read from `lobby/scene`, and that field has to exist in
`firebase-rules.json` for the write to be allowed. Unlike the mod setting it
is purely cosmetic, so a refusal is survivable: the host is told, and the room
is fought in Nightfall rather than not opening.

A commander who does not have the named scene file falls back to Nightfall as
well. A sky you cannot draw is worse than one you can — so the two ends can
in principle be looking at different seas, and neither can mis-rule a shot
because of it. Nothing about a theatre is ever read by the game's rules.
