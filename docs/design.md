# Design direction

Decision of week 7 (issue #42). This note says which look the webapp has and why. Read it, change it, and delete anything that is not true or not yours.

## The brief

- **Product:** a tool for the daily training report of apprentices.
- **Audience:** apprentices only, for now.
- **Feeling:** serious, friendly, calm. The focus is on the one thing the product does.
- **Examples I like:** Arket, home24, IKEA.
- **Modes:** a light and a dark version, following the system setting.

## What I tried

Three directions for the landing page and the app home, each in light and dark:

| Direction | Idea | What I said |
| --- | --- | --- |
| A: Quiet (Arket) | One narrow column, hairlines, one green | Likes the simple design and the colour, but too plain |
| B: Practical (IKEA) | Deep blue band, one yellow accent, clear buttons | Likes the blue with the yellow. First version was too bright and too playful, so it became darker with smaller corners |
| C: Home (home24) | Green, tiles for earlier reports | Likes the green and the design, not the font and not the text "a calm place for your training log" |

## Decision: direction B, "Practical"

Deep blue with one yellow accent.

### Colours

The same names in both modes, only the values differ.

| Name | Light | Dark | Use |
| --- | --- | --- | --- |
| Page | `#F1F4F9` | `#0A1426` | background |
| Panel | `#FFFFFF` | `#101D38` | inputs, report cards |
| Text | `#0C2145` | `#E8EEF9` | text |
| Muted | `#46587A` | `#9AACCB` | secondary text |
| Band | `#14305F` | `#102A55` | the blue band at the top, white text on it |
| Accent | `#173B7A` | `#9CC0FF` | links and highlights |
| Sun | `#E3B93B` | `#E3B93B` | the main button, nothing else; text on it is `#0C2145` |
| Line | `#C3CFE3` | `#243B69` | dividers only |
| Border | `#667A9F` | `#5673AD` | borders of inputs and cards, 3.9:1 against the page |
| Focus | `#0C2145` | `#E3B93B` | focus outline (on the blue band it is always yellow) |

### Type and shape

- **Font:** Figtree, one family. Headings bold (700), text regular (400). Text size about 17 px.
- **Corners:** 6 px on buttons, inputs and cards.
- **Layout:** left-aligned, one column of at most 56 rem, forms at most 36 rem. The band shows where you are on every screen.
- **Writing:** the headline says what the product does: "One short report a day." Buttons say what happens ("Create account", "Save report").
- **Motion:** none for now.

### Why

- The dark blue band is the strongest element and marks every screen, so you always know where you are.
- One accent (yellow) means one thing to click.
- Bold headings, not bigger ones, separate headings from text.
- Small corners are friendly, not playful.

## Contrast, measured

Rule: 4.5:1 for text, 3:1 for borders and focus outlines.

| Pair | Light | Dark | Result |
| --- | --- | --- | --- |
| Text on page | 14.4 | 15.8 | passes |
| Muted text on page | 6.5 | 8.0 | passes |
| White on the band | 13.0 | 14.2 | passes |
| Button text on yellow | 8.5 | 8.5 | passes |
| Line on page | 1.4 | 1.7 | too faint for borders, so it is used for dividers only |
| Border on page | 3.9 | 3.9 | passes (new colour) |
| Border on panel | 4.3 | 3.6 | passes |
| Focus outline on page | 14.4 (dark blue) | 9.9 (yellow) | passes. Yellow would have been 1.7 in light mode |

## What changed after measuring

1. **Input and card borders** use the new `Border` colour (at least 3:1). `Line` stays for plain dividers.
2. **Focus outline in light mode** is dark blue, not yellow. In dark mode and on the blue band it is yellow.

## Still open

- The states of every screen: loading, empty (no reports yet) and error.
- The other screens: sign-up, sign-in, write today's report, list, edit, account.
- Colours and font as Tailwind settings, and the shared pieces (button, input, layout).
- Checking B at phone width.
- Time tracking is not part of this design. The app home keeps room for it, but shows nothing yet.
