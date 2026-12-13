# Seattle 2099

[Explore Seattle 2099](https://seattle2099.com/) in a modern browser. Press **T** to start the guided tour with the original synth score.

To run it locally, open `index.html` with the adjacent assets, scripts and stylesheet. For a portable offline copy, run `npm run build` and copy the resulting `Seattle-2099.html` to any computer.

The city is fictional. Its five linked 360° panoramas take you from Pike Place Market through Post Alley, Pier 57 and Westlake Station to the Space Needle. The compass, street map, clock and weather are part of the setting.

## Panorama quality

The online tour starts with the standard image, then automatically loads the 7096 × 3548 version of the active stop. The canvas follows the display's pixel density up to a 4K frame (3840 × 2160). If the larger file is unavailable, the standard panorama stays on screen. Browsers with Canvas 2D filters sharpen the standard image once per stop.

Open **? → Controls → Save data** to skip the extra 2.5–4.3 MB per stop. The choice is saved in this browser when storage is available. Turn it off to restore 4× detail. The [comparison link](https://seattle2099.com/?ai=1) also respects this choice. With Save data off, that link adds a button and the **B** shortcut to compare both versions at the same angle.

The five WebPs in `assets/ai` were generated locally from the original PNGs with [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN) using `realesrgan-x4plus` at 4×, then encoded at quality 91. Opening `index.html` directly or building `Seattle-2099.html` uses the standard artwork. Run `npm run build -- --ai` for the standalone comparison edition and `node test.cjs Seattle-2099-AI.html` to test it.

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
