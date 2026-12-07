# Design prototypes

Three directions for the look of Apprentice Clock, as plain HTML files. Open them in a browser (double-click), no server needed. Each file has the landing page and the app home, and follows the system setting for light and dark.

The files load their font from Google Fonts, so they need an internet connection to show the right font. Without it the browser uses a default font.

| File | Direction | Idea |
| --- | --- | --- |
| [`b-practical.html`](b-practical.html) | **B, Practical (chosen)** | Deep blue band on every screen, one yellow button, clear and direct. Font: Figtree. |
| [`a-quiet.html`](a-quiet.html) | A, Quiet | One narrow column, hairlines, one green, lots of space. Font: Hanken Grotesk. |
| [`c-home.html`](c-home.html) | C, Home | Green, earlier reports as tiles. Font: IBM Plex Sans. |

## Why B

It looks clean, and the blue with the yellow button has a clear contrast. The first version was too bright and too playful, so the blue became darker and the corners smaller. The yellow is the only accent, so it marks the one thing to click.

## Colours of B

The same names in light and dark. They are at the top of `b-practical.html`, as CSS variables.

| Name | Light | Dark | Use |
| --- | --- | --- | --- |
| `--bg` | `#F1F4F9` | `#0A1426` | page |
| `--panel` | `#FFFFFF` | `#101D38` | inputs, report cards |
| `--text` | `#0C2145` | `#E8EEF9` | text |
| `--muted` | `#46587A` | `#9AACCB` | secondary text |
| `--band` | `#14305F` | `#102A55` | the blue band, white text on it |
| `--accent` | `#173B7A` | `#9CC0FF` | links and highlights |
| `--sun` | `#E3B93B` | `#E3B93B` | the main button |
| `--line` | `#C3CFE3` | `#243B69` | dividers only |
| `--border` | `#667A9F` | `#5673AD` | borders of inputs and cards |
| `--focus` | `#0C2145` | `#E3B93B` | focus outline (on the band it is always yellow) |

## Contrast

The rule: 4.5:1 for text, 3:1 for borders and focus outlines. Measured for B:

- Text, muted text, white on the band and the button text pass (6.5 to 15.8).
- `--line` against the page is only 1.4 (light) and 1.7 (dark). It is too faint for borders, so inputs and cards use `--border` (3.9 against the page).
- A yellow focus outline on the light page is only 1.7, so in light mode the outline is dark blue. In dark mode and on the band it is yellow.

## What comes next

The chosen direction becomes real code in `webapp/`: the colours as Tailwind theme values, Figtree through `next/font`, and shared components (button, input, app layout).
