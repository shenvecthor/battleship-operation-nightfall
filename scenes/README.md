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
| — | **Nightfall** — the North Atlantic at dusk | baked into the page, not a file in here; open ocean, no props |
| `caribbean.js` | Caribbean | high near-white sun, rich sapphire-to-azure water, four coconut cays, two flocks of seabirds, a cloud deck and a trade wind |
| `iceland.js` | Icelandic Shelf | a raking low sun, bone-white horizon, cold green-grey sea, basalt stacks, two thin layers of snow carried sideways, an aurora after dark |
| `volcanic.js` | Volcanic Rift | ash overhead, a weak ember key with the real light arriving from below, a sea of black crust with molten drifting through the cracks, ridges with lava banked at the foot of them, ashfall with a quarter of it rising and a few embers going up with it — and nothing alive in the sky |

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
  world: { … },              // the air, the far land, what the furniture is made of
  props: [ … ],              // the furniture itself
  day:   { … },              // the lit state
  night: { … },              // the same world by moonlight
};
```

Anything a state leaves out falls back to Nightfall's matching state, so a
theatre that only wants a different sky says only that.

## Furnishing one

A theatre does not build anything. It **names** things the renderers already
know how to build, and that is the whole of the second half of the contract:

```js
props: [
  { kind: 'cay',    x: -36, z: -27, r: 7.5, palms: 6, rot: 0.4 },
  { kind: 'stacks', x:  34, z: -22, r: 6.5, n: 5, h: 9 },
  { kind: 'birds',  n: 7, r: 24, y: 10, size: 0.7 },
  { kind: 'clouds', n: 13, y: 118, size: 72 },
  { kind: 'fall',   n: 260, size: 0.17, speed: 1.9, swirl: 1.5, op: 0.5, span: 46 },
]
```

| kind | what arrives in 3D | what arrives in offline mode |
|---|---|---|
| `cay` | a lit, irregular sandbar with the waterline cutting it, surf working round its own outline, and coconut palms whose crowns lean and lag in the breeze | a mound on the horizon with swaying palm silhouettes on it |
| `stacks` | a cluster of bare rock teeth standing out of the water | rock teeth on the horizon |
| `birds` | seabirds on a banked circuit, wings beating or held out | the same birds as curved strokes, flapping or gliding |
| `clouds` | billboards facing the field, drifting along the breeze, painted the state's `cloud` colour | the same deck, as two pre-tinted sprites crossfaded |
| `fall` | snow, ash or embers: a point field in a slab kept around the camera, swirling and drifting on the same breeze | the same motes in screen space, one path per layer |

`fall` is the one kind whose cost is **per frame and per particle** rather than
per object, so it is the one worth a budget: `scenecheck` refuses a theatre
asking for more than 1600 motes in total. Use two layers — a near one fat and
slow, a far one fine and faint. One layer of identical motes is a screen
effect; two at different sizes is air. And keep them thin: the point is depth,
and weather you cannot see the boards through is not depth.

`rise` is the fraction of motes that go **up** instead of down, and `tint`
blends their colour from `world.fall` toward the state's `glow` — between
them, that is the entire difference between a speck of ash and an ember, and
the reason this prop needs no colour of its own.

Every number is clamped on the way in (`PROP_RULES` in the page), the list is
cut at 24, and a `kind` neither renderer knows is simply not built. A cay or a
stack moored closer to the boards than the keep-clear distance is **pushed back
out along its own bearing**, not dropped, so an author who got the distance
wrong sees their island — further away.

The breeze is one number and everything moves off it: `world.wind` scales the
swell itself, the palm sway, the cloud drift and how hard the birds are
working, and `world.windDir` is the direction all of it goes.

## When the sea is not water

`crust` is the one parameter in the format that changes what the ocean shader
*does* rather than only what colour it comes out, and the only one worth a
section of its own.

Above 0, most of the surface stops being water: it goes matte and nearly
black, stops reflecting the sky, and the light arrives instead along a vein
network that **drifts**, because the molten is under the crust and moving.
A second, coarse, motionless mask lays dried plate over whole stretches of it,
so the glow is occasional rather than a grid of hot wires, and a crest riding
over a vein spatters. Foam goes grey and mostly away — over crust it is ash off
the plate, not water breaking. `glow` is the colour of the molten.

Three things follow, and the Volcanic Rift does all three:

- **Drop the body wash.** The flat `glowI` glow in the water is attenuated by
  nearly the whole of `crust`. A sheet of red is not fire, it is a filter, and
  it was what made everything happening on top of that sea unreadable.
- **Move the light.** The key goes weak — the sun is not what is lighting the
  place — and the **fill** comes up and goes hot, because it is the only lamp in
  the rig pointing upward.
- **Light the land to match.** `world.ember` and `world.emberI` bank a band of
  light along the foot of the far headlands and of every sea stack, gone by half
  their height. Without it the water glows and the ridges behind it read as
  cardboard; `scenecheck` refuses a theatre with crust and no ember for exactly
  that reason.

Offline mode answers the same thing in the only way a flat canvas can: the band
below the horizon goes matte, the veins drift across it in broken runs, and
there is a glow in the air just above the horizon for the fissures out past it.

At 0 — which is every other theatre — not a line of that path runs. The sea is
exactly the sea it always was.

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

**A scene file is still only data.** It describes props; it never builds one,
and it never sees a mesh, a canvas, a context or a frame. That is why there is
a fixed vocabulary rather than a `build()` hook: a hook would hand a file from
this folder the power to throw inside the render loop, and nothing here is
worth that. A new *kind* of prop is a new verb in the renderers — which is the
honest place for it, since only a renderer can draw.

**Nothing in here is interactive.** No prop is picked, raycast, told about a
shot or consulted about where a rocket may fly. It is weather with a trunk.

**Nothing in here casts a shadow, either.** The shadow camera covers the two
boards and a little air round them; reaching a cay forty units out would have
meant a shadow map four times the size to buy a few pixels nobody is looking
at. The four parameters of character — `haze`, `turb`, `glow`, `glowI` — exist
for the same reason: a theatre gets a quality the colours alone cannot give it
without anybody writing a shader.

**Scenery can be turned off.** Settings → Graphics → *Theatre scenery*. The
palette, the light and the breeze on the water all stay; only the furniture
goes. Worth remembering when judging how a theatre reads.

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
