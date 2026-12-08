/* ---------------------------------------------------------------------
   CARIBBEAN — a shelf sea under a high sun.

   The opposite of Nightfall in every direction. The sun is up rather than
   going down, so it comes in near-white instead of orange and the shadows
   are short and hard. The water is shallow and over sand: turbidity is wound
   most of the way up, so the sea reads the same bright turquoise from one
   side of the board to the other instead of only lightening on the faces of
   the waves. And the air is wet — the haze is heavy, so the horizon goes
   milky well before it reaches the fog.

   The night is the part worth getting right. A tropical night is not this
   one with the brightness pulled down: the sky empties to almost nothing but
   the water keeps a trace of its own colour, because shallow water over
   sand does, and a little green glow sits in the body of it.
   --------------------------------------------------------------------- */
export default {
  id: 'caribbean',
  name: 'Caribbean',
  blurb: 'A shelf sea over white sand, under a high sun and wet, heavy air.',
  sun: [-0.30, 0.55, -0.78],
  moon: [0.50, 0.42, -0.76],
  day: {
    fog: 0x9fd4dc,
    key: 0xfff2d8, keyI: 2.6, keyPos: [-20, 46, -22],
    hemiSky: 0xbfe8ff, hemiGnd: 0x1d6a72, hemiI: 1.3,
    fill: 0x8fe0e8, fillI: 0.75, exposure: 1.0,
    sky: { top: 0x1d7fc2, mid: 0x5fb8de, hor: 0xd9f0ee },
    water: { deep: 0x06485c, shallow: 0x2fc3b4, skyH: 0xbfe6e0, skyT: 0x2f9fd0 },
    haze: 0.45, turb: 0.38, glow: 0x2fd8c0, glowI: 0.06,
    grad2: [0x1d7fc2, 0x5fb8de, 0x0c6a78],
  },
  night: {
    fog: 0x0b2230,
    key: 0xcfe4ff, keyI: 0.70, keyPos: [22, 38, -28],
    hemiSky: 0x3f7a94, hemiGnd: 0x04181e, hemiI: 0.50,
    fill: 0x346f86, fillI: 0.30, exposure: 1.20,
    sky: { top: 0x01050e, mid: 0x04142a, hor: 0x0f3a4a },
    water: { deep: 0x01090e, shallow: 0x06333a, skyH: 0x113848, skyT: 0x08182e },
    haze: 0.20, turb: 0.22, glow: 0x18b0a0, glowI: 0.05,
    grad2: [0x02101c, 0x05202e, 0x010a10],
  },
};
