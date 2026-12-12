# Seattle 2099

[Explore Seattle 2099](https://seasalim.github.io/seattle2099/) in a modern browser. Press **T** to start the guided tour with the original synth score.

To run it locally, open `index.html` with the adjacent assets, scripts and stylesheet. For a portable offline copy, run `npm run build` and copy the resulting `Seattle-2099.html` to any computer.

The city is fictional. Its five linked 360° panoramas take you from Pike Place Market through Post Alley, Pier 57 and Westlake Station to the Space Needle. The compass, street map, clock and weather are part of the setting.

The renderer follows your display's pixel density up to the pixel count of a 4K frame (3840 × 2160). Browsers with Canvas 2D filter support sharpen the current panorama once per stop at 2× its original dimensions. Other browsers draw the original artwork directly. Both use the same five PNGs.

## AI upscaling preview

Open [the trial](https://seasalim.github.io/seattle2099/?ai=1) in a browser or run `npm run build -- --ai` and open `Seattle-2099-AI.html`. Once the **AI 4×** button lights up, click it or press **B** to switch between the two versions without moving the camera. The standard view remains available while the larger image loads.

The five WebPs in `assets/ai` were generated locally from the original PNGs with [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN) using `realesrgan-x4plus` at 4×, then encoded at quality 91. Only the trial uses these 7096 × 3548 images. Run `node test.cjs Seattle-2099-AI.html` after building to test the standalone comparison.

## Explore

Drag to look around and scroll or pinch to zoom. Click a diamond to travel to that location. Open **City map** to jump to a specific stop or choose **Play tour with sound** for a guided pass through the city. Dragging takes over the camera. The arrow beside the sound button opens the music and rain levels.

| Key | Action |
| --- | --- |
| T | Start a tour with sound or end the tour |
| S | Toggle sound |
| Arrow keys | Pan |
| + / − | Zoom |
| A / D | Previous or next location |
| 1 – 5 | Travel directly |
| M | City map |
| R | Recenter and reset zoom |
| H | Hide or restore the interface |
| F | Toggle fullscreen where supported |
| ? | Open controls |

The tour respects the browser's reduced motion preference. In that mode the camera stays still at each stop and the animated effects are paused.

## Development

GitHub Pages serves the static site directly from the root of `main`. Pushing a change to that branch updates the live tour.

- `city.js` contains locations, the panorama renderer and effects. `tour.js` handles the camera, controls and tour. `map.js` draws the street map and locator. `score.js` creates the score and weather audio with Web Audio.
- `npm run build` generates the portable HTML file from the source files using Node.js. No build dependencies are required.
- With Google Chrome installed, run `npm ci`, then `npm test` for the source or `npm run test:offline` for the portable file. The browser tests use Playwright Core with network access disabled.
- The artwork was generated for this project. Local font licenses are in `assets` and included in the standalone file.
