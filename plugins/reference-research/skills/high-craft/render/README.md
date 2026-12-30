# Rendering an object

A path tracer in the browser: real light, glass, wood, metal and paper, saved as images the page then uses. The page
itself loads no 3D.

```bash
PUPPETEER=/path/to/project/node_modules/puppeteer-core \
CHROMIUM="/Applications/Brave Browser.app/Contents/MacOS/Brave Browser" \
node render.cjs '{"w":900,"h":600,"s":60}' out.png
```

Copy this folder into a scratch directory and edit `scene.js` there. The starter scene is a glass jar on an oak board.
The libraries load from a CDN, pinned in `scene.html`, and nothing about the project is sent.

| Setting | What it does |
|---|---|
| `w`, `h` | The full frame, in pixels. Render at twice the size it is shown |
| `s` | Samples. 25 to 45 to judge a shape, about 130 for the final |
| `crop` | Render only the left part of the frame, this many pixels wide, for a state that changes one side |
| `warm` | Lamplight in place of daylight, for a selected or lit state |

What took the longest to find:

- **Glass reads black** unless light can get through it. Put a slightly smaller solid inside, in the liquid's colour.
- **A label or a sleeve needs a small gap** (0.05) from the surface under it, or it breaks up into stripes.
- **One large soft light from the side**, a paler sky above. Several small lamps leave a row of streaks on every copy.
- **Grain** goes with the built-in denoise pass, which also cuts the samples needed by about half.
- **Seed every random choice, and draw it even for an object you then leave out.** Otherwise the rest shift between
  states and the picture jumps.
- Draw labels and wood on a canvas, with real fonts, and load the fonts before drawing.
- Leave more room between objects than looks right in the code. They swell towards the edges of the frame.
- One render at a time: each uses the whole graphics chip. A 3200 pixel frame at 130 samples took about 90 seconds on
  an M3 Pro.
- **Light does more for a picture than any material**, so decide it first, from the place the object lives in.
- **Throw the first render away.** In a cold browser some materials come out black.
- **Objects that move between places in a list** are rendered one by one with the same camera, light and shelf, on a
  plain background, then cut out with their shadow.
- Check the crop edges: cut a state exactly at the inner edge of its compartment, or feather the join.
- **When the state is light** (rooms lit, a lamp on, a battery level), render each light alone on black and add them
  together in the page. A dozen renders then give every state, with no seams.
