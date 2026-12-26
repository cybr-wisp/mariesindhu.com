# Marie Sindhu · Personal portfolio

A single-page portfolio for mathematical research, engineering and writing. The design pairs a pearl-white page with Yves Klein blue accents and a warm gray footer that appears as the page scrolls away.

## Local preview

Open `index.html` directly, or run `python -m http.server 8000` from the repository root and visit http://localhost:8000. No build step is required.

## Project structure

- `index.html` contains the homepage and five project views. Project links use URL fragments.
- `resume.html` is the printable résumé.
- `assets/css/site.css` defines the responsive layouts, theme, animations and embedded skill icons.
- `assets/js/` separates cover scrolling, cursor movement and interactive project charts.
- `assets/images/manhattan.webp` is the full New York photograph.
- `THIRD_PARTY.md` credits the image and icon sources.

Keep the HTML files and assets directory together when deploying. Project illustrations use simulated data.

## Browser checks

Run `python -m pip install playwright`, then `python -m playwright install chromium` and `python tests/smoke.py`. Set CHROMIUM_PATH to use an existing browser executable.

## Colour palette

| Colour | HEX | Usage |
| --- | --- | --- |
| Pearl White | `#F8F8F5` | Main background |
| Near Black | `#151515` | Primary typography |
| Yves Klein Blue | `#002FA7` | Italics, animated period, typing caret, hover effects and arrow |
| Graphite Gray | `#50535A` | Employment information |
| Slate Gray | `#626773` | Secondary text and labels |
| Silver Gray | `#D6D9DF` | Dividers and borders |
| Ice Blue | `#E5EAF2` | Research cards |
| Midnight Navy | `#182235` | Engineering cards |
| Warm gray | `#EDEDE9` | Reveal footer |

## Typography

| Element | Font | Weight |
| --- | --- | --- |
| Hi, I’m | Helvetica Neue Light | 300 |
| **Marie.** | Helvetica Neue Bold | 700 |
| *Computer Science & Mathematics at uOttawa.* | Georgia Italic | 400 |
| Navigation | Helvetica Neue Regular | 400 |
| Section headings | Helvetica Neue Bold | 700 |
| Body text | Helvetica Neue Regular | 400 |
| Project labels | Helvetica Neue Regular | 400 |

The page uses locally installed fonts. Helvetica Neue falls back to Helvetica, Arial and then the system sans-serif. Georgia falls back to Times New Roman and then the system serif. The light weight may render as regular on systems without a light face.

### Letter spacing

| Element | Spacing |
| --- | --- |
| Hero heading | `-0.085em` |
| Section headings | `-0.065em` |
| Project headings | `-0.055em` |
| Body text | `-0.035em` |
| Academic subtitle | `-0.018em` |

## Motion and interaction

- The greeting types once per page load in about 1.2 seconds. The full line occupies its final width from the start so the layout stays stable. The blue period appears last and keeps its pulse.
- To adjust the typing rhythm, edit the timing values in `.greeting`. Each character uses `--start` and `--hold` for the caret and `--at` for its reveal. Keep the accessible heading label in sync if the wording changes.
- Navigation and discipline links show animated underlines on hover or keyboard focus. The arrow links to selected work.
- A delayed dot follows the pointer ring on devices with a fine pointer and hover support.
- The introduction fades as the project section slides over it. The warm gray contact footer appears at the end.

With reduced motion enabled, the greeting appears immediately, the native cursor remains active and the page uses a static introduction and footer.
