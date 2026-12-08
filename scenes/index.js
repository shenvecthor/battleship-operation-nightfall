/* =====================================================================
   THEATRES — Operation Nightfall
   ---------------------------------------------------------------------
   This is the only file the game loads. It imports each theatre and hands
   them to the registry in the order they should appear in the lobby's
   Theatre picker.

   To add one: write the file, import it here, put it in SCENES. Nothing in
   the game needs to know it exists, and nothing in the renderers does
   either — they read the descriptor.

   Nightfall itself is NOT in here. It is baked into the page, because a sky
   is not optional: the game has to have one even when this folder cannot be
   imported at all, which is what happens on a file:// double-click. This
   folder is the extras.

   ---------------------------------------------------------------------
   THE CONTRACT

   A theatre is one plain object of numbers. It has no functions, touches
   nothing, and is read by both renderers — the 3D one and the Canvas 2D
   fallback — so a battle looks like itself in either.

     id        string, stable. It rides in the relay as the name of the
               room's theatre, so renaming one that is in use would put two
               commanders in different worlds. Add a new id instead.
               A letter, then letters, digits, - or _; 24 at most.
     name      what the picker calls it.
     blurb     one line, under the picker. 160 characters at most.
     sun       [x, y, z] bearing of the key light. Normalised for you. A low
               y is a sun on the horizon; a high one is noon overhead.
     moon      [x, y, z] bearing of the moon. It wants to be up and across
               from the sun, over the far horizon, so that it is in frame at
               the overview camera and its glitter path lies on the water
               the fleets are fighting over. Keep it up and to STARBOARD
               (+x, +y): the Canvas 2D fallback paints its moon at a fixed
               spot up on the right, and a theatre that moves the 3D one
               somewhere else would move the sky when a renderer is swapped.
     day       the lit state.
     night     the same world by moonlight.

   BOTH states are required, and that is the point. The moonlight toggle has
   to keep working wherever the battle is fought, and a tropical night is not
   a North Atlantic one with the brightness pulled down. The renderers
   crossfade between the two over about two seconds, on one number.

   Anything a state leaves out is taken from Nightfall's matching state, so a
   theatre that only wants a different sky says only that.

   ---------------------------------------------------------------------
   A STATE

     fog       the colour distance goes to. Also the page's background, and
               the colour the horizon dissolves into.
     key       the sun or moon's own colour, and keyI its intensity. This is
               the light every hull, fire and rocket in the scene is lit by,
               so the whole battle changes colour with it.
     keyPos    [x, y, z] where that light is placed, for the shadows. Not the
               same thing as `sun` above, which is where the sky draws it.
     hemiSky   bounce out of the sky, hemiGnd bounce off the water, hemiI how
               much of both.
     fill      a cold second light from the far side, fillI its intensity.
     exposure  the camera's. Raise it to claw back shadows a real one would
               have lost; around 1.1 lit, around 1.2 after dark.
     sky       {top, mid, hor} the dome, overhead to horizon.
     water     {deep, shallow, skyH, skyT} the body of the sea, the lighter
               colour its faces catch, and the two colours its surface
               reflects — on the horizon and overhead.
     grad2     [top, mid, bottom] the whole sky, for the Canvas 2D fallback,
               which has no dome and no sea: one vertical gradient behind the
               boards is its entire world. Keep it in the same key as `sky`
               and switching renderers mid-match will not move the weather.

   AND FOUR PARAMETERS OF CHARACTER, all 0..1, all 0 in Nightfall:

     haze      how far up the horizon dissolves into the fog. 0 is the band
               the sky has always had. Wind it up for humid air or ash.
     turb      turbidity: how much of the sea reads as the shallow colour
               rather than the deep one. 0 leaves it to the slope of the
               wave, which is the open ocean. 1 is a bright shelf, the same
               water from one side to the other.
     glow      a colour the theatre puts into the world itself, and glowI how
               much. It sits on the horizon in the sky and in the BODY of the
               water rather than on its surface — an aurora, a volcano
               throwing its light up into the ash, the heat coming off a
               tropical sea. Small numbers: 0.05 is visible, 0.2 is a lot.

   ---------------------------------------------------------------------
   Palette only, and deliberately. Nothing in here builds geometry: when a
   theatre wants an iceberg or an ash plume it will get a build() hook, and
   that is a second contract. This one stays data, so a scene file can never
   break a frame.
   ===================================================================== */
import caribbean from './caribbean.js';
import iceland from './iceland.js';
import volcanic from './volcanic.js';

export const SCENES = [caribbean, iceland, volcanic];

/** Called once at boot. Returns how many theatres went in. */
export function install(api) {
  let n = 0;
  for (const s of SCENES) { api.register(s); n++; }
  return n;
}
