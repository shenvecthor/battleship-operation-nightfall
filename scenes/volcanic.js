/* ---------------------------------------------------------------------
   VOLCANIC — a sea under ash, lit from underneath.

   The darkest theatre, and the only one where most of the light is coming
   from the wrong direction. The key is a dull ember orange through the ash,
   the sky is near-black overhead and dull red along the horizon, and the
   glow — which every theatre has and most leave at nothing — is wound up
   hard in a hot red: on the horizon in the sky, and in the body of the water
   rather than on its surface, which is where something lighting the sea from
   below would actually show.

   It gets DARKER at night rather than merely colder, and the glow gets
   stronger, because a volcano does not care what time it is and is the only
   thing left once the sun has gone. Explosions read very differently in
   here: there is already fire in the water, so a shell going in reads as
   part of the place rather than as an event. That is the trade.
   --------------------------------------------------------------------- */
export default {
  id: 'volcanic',
  name: 'Volcanic Rift',
  blurb: 'Black water under ash, bare basalt teeth, and a glow from below that never goes out.',
  sun: [-0.50, 0.12, -0.85],
  moon: [0.52, 0.30, -0.80],
  /* Almost no wind — the air here is heavy with ash and goes nowhere — and
     the ridges stand higher than anywhere else. Note what is NOT in the prop
     list: there are no birds. Nothing works this water, and the empty sky is
     doing as much as the colours are. */
  world: {
    wind: 0.78, windDir: [-0.42, 0.91],
    land: 0x17110f, landH: 1.7,
    rock: 0x1a1412, bird: 0xb8a69c,
  },
  props: [
    { kind: 'stacks', x: -30, z: -24, r: 5.5, n: 4, h: 8, rot: 0.3 },
    { kind: 'stacks', x: 34, z: -22, r: 6.5, n: 5, h: 9, rot: -1.4 },
    { kind: 'stacks', x: -4, z: -48, r: 8, n: 6, h: 9, rot: 2.6 },
    { kind: 'stacks', x: 46, z: 10, r: 3, n: 2, h: 5, rot: 1.1 },
    { kind: 'clouds', n: 18, y: 96, size: 110 },
  ],
  day: {
    fog: 0x4a2a24,
    key: 0xff8a3c, keyI: 2.0, keyPos: [-26, 28, -22],
    hemiSky: 0x8a5a52, hemiGnd: 0x1c0c08, hemiI: 0.95,
    fill: 0xff6a3a, fillI: 0.50, exposure: 1.08,
    sky: { top: 0x180d14, mid: 0x4a2026, hor: 0xd4581e },
    water: { deep: 0x100604, shallow: 0x3a1a14, skyH: 0xb24a20, skyT: 0x3a1a22 },
    cloud: 0x6a4038, haze: 0.55, turb: 0.20, glow: 0xff4a14, glowI: 0.14,
    grad2: [0x2a1018, 0x4c1d1e, 0x14070a],
  },
  night: {
    fog: 0x1a0e12,
    key: 0xffb074, keyI: 0.85, keyPos: [20, 26, -28],
    hemiSky: 0x5a3340, hemiGnd: 0x0a0406, hemiI: 0.50,
    fill: 0x8c3a2e, fillI: 0.34, exposure: 1.20,
    sky: { top: 0x01020a, mid: 0x120814, hor: 0x3a1410 },
    water: { deep: 0x050102, shallow: 0x1e0a08, skyH: 0x3a160e, skyT: 0x100616 },
    cloud: 0x2a1410, haze: 0.30, turb: 0.14, glow: 0xff3a0c, glowI: 0.20,
    grad2: [0x0e0410, 0x240c10, 0x050104],
  },
};
