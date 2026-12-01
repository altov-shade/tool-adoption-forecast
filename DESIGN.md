---
name: Tool Adoption Forecast
description: A rollout forecast set as a corporate identity program; muted steel blue for forecast data and champagne bronze for the goal and key figures, on warm off-white, numbers at poster scale.
colors:
  steel: "#4F6D8A"
  steel-ink: "#3E5A76"
  steel-tint: "#BCCAD8"
  steel-wash: "#E9EEF3"
  bronze: "#B08A57"
  bronze-ink: "#866536"
  bronze-num: "#8C6A3A"
  ground: "#F4F4F1"
  paper: "#FFFFFF"
  ink: "#2A2E33"
  ink-2: "#4A5058"
  ink-3: "#636970"
  ghost: "#6B7480"
  never: "#DDDCD5"
  hair: "#DCDDD6"
  gridline: "#E3E4DE"
typography:
  display:
    fontFamily: "Barlow Semi Condensed, Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(64px, 7.2vw, 100px)"
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: "-0.04em"
    fontFeature: "tnum"
  figure:
    fontFamily: "Barlow Semi Condensed, Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "56px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontFeature: "tnum"
  headline:
    fontFamily: "Barlow Semi Condensed, Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(34px, 4.2vw, 58px)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  section:
    fontFamily: "Barlow Semi Condensed, Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "38px"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  section-compact:
    fontFamily: "Barlow Semi Condensed, Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "28px"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Barlow Semi Condensed, Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "24px"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.6
  numeral-small:
    fontFamily: "Barlow Semi Condensed, Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1
    fontFeature: "tnum"
  subhead:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "lnum"
  small:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.45
  meta:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.3
  label:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.1em"
rounded:
  none: "0px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  gutter: "56px"
  section: "64px"
  section-lg: "72px"
components:
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "10px 18px"
    height: "44px"
  button-outline-hover:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
  segment-group:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "4px"
  segment:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.none}"
    padding: "10px 20px 10px 14px"
    height: "56px"
  segment-hover:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
  segment-selected:
    backgroundColor: "{colors.steel-wash}"
    textColor: "{colors.ink}"
  header:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    height: "64px"
  nav-link:
    textColor: "{colors.ink-3}"
    typography: "{typography.small}"
    padding: "0 10px"
  nav-link-current:
    textColor: "{colors.ink}"
  status-chip:
    backgroundColor: "{colors.steel-wash}"
    textColor: "{colors.steel-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "6px 10px"
  panel:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "32px"
---

# Design System: Tool Adoption Forecast

## Overview

**Creative North Star: "The Identity Program"**

The forecast is set like a corporate identity manual: a strict 12-column modular grid, a muted steel blue that carries forecast data and interaction, a champagne bronze that marks the goal and the key figures, and the answer's numbers set at poster scale in a medium-weight condensed grotesque. Pages read top-down as a verdict, then three figures, then the evidence that produced them. Whitespace is generous and structural: 56px gutters, 32px column gaps, 64-72px between sections.

The shell is quiet paper, not a coloured band. A translucent white header carries a 3px bronze top rule, so bronze frames the page without flooding it. Text is charcoal, never pure black. Structure comes from fine rules: 1px ink rules open every section, 4px bars cap the headline figures, 1px hairlines divide rows. Only the two figure panels (chart, population) lift off the ground on a soft paper shadow; text blocks stay on rules. Every corner is square.

Colour carries data meaning before brand. Steel is "active / projected / selected", the steel tint is "uncertain or lapsed", the warm stone is "not yet", and bronze marks the goal and the headline figures. Motion is short and causal: the population grid recolours square by square on scenario change, meters slide, nothing loops.

**Key Characteristics:**
- Two muted hues with split duties: steel for forecast data and interaction, bronze for the goal and key-figure emphasis.
- Square corners everywhere; fine ink rules for structure, soft lift only for figure panels.
- Barlow Semi Condensed at 500 for numbers and headings, Barlow for reading text; self-hosted.
- Numbers are the heroes: tabular, tight-tracked, poster scale.
- Simulated data is labelled in the header chip and the footer.

## Colors

A warm-neutral paper world in charcoal, with a muted steel blue doing the forecast and interaction work and a champagne bronze marking the target and the headline figures. Neither hue is saturated; the page stays calm and print-like.

### Primary
- **Steel Blue** (steel): forecast data and interaction. The projected-median line and its markers, active-population squares, meter fill, the method diagram's Active node, the brand mark, the current-section underline, the selected scenario's marker and bottom inset, the chip square, focus outlines, text selection, and the "to" value in the before/after figure. 5.40:1 on white.
- **Steel Ink** (steel-ink): steel at text size, for links, deltas, the comparison change column, projection chart labels and the chip text (7.17:1 on white).
- **Steel Tint** (steel-tint): the 80% prediction interval, the meter's interval range, and "tried, not active" squares. It always means uncertainty or lapse.
- **Steel Wash** (steel-wash): the selected scenario option, the highlighted comparison column, the active data-table row, and the chip ground.

### Secondary
- **Champagne Bronze** (bronze): the goal and key-figure emphasis, as graphic marks only. The header's 3px top rule, all three KPI top bars, the chart's goal line, the meter's goal tick, and the 2px outline on the 120th square. At 3.17:1 on white it is never used for text.
- **Bronze Ink** (bronze-ink): bronze as text, for the "Goal 120" chart label (5.35:1 on white).
- **Bronze Numeral** (bronze-num): the chance-of-120 KPI numeral only, at display size (4.96:1 on white).

### Neutral
- **Warm Ground** (ground): page background; also the hover fill for scenario options and outline buttons.
- **Paper** (paper): header (at 92% opacity), panels, scenario container, buttons, table surfaces.
- **Charcoal** (ink): body text, headlines, 1px section and table-head rules, actual-data line, method diagram arrows (13.66:1 on white).
- **Charcoal Two** (ink-2): secondary text, KPI subtext, legends, unselected option names.
- **Charcoal Three** (ink-3): labels, nav links, context line, option meta text, table heads, axis text, notes, outline-button border.
- **Ghost Slate** (ghost): the stamped baseline projection when viewing the improved scenario, and the "from" value in the before/after figure.
- **Not-Yet Stone** (never): never-tried squares, meter track, the "Not yet tried" method node.
- **Hairline** (hair): header bottom border, scenario container border, table rows, definition lists, method column tops.
- **Gridline** (gridline): horizontal chart gridlines only.

### Named Rules
**The Bronze Emphasis Rule.** Bronze marks only the goal (goal line, goal tick, 120th square, "Goal 120" label) and key-figure emphasis (header rule, KPI bars, the chance-of-120 numeral). It never marks forecast data, interactive state, buttons or alerts. Bronze itself is for marks; text in bronze uses bronze-ink, and bronze-num is for display numerals only.

**The Steel Carries The Forecast Rule.** Everything the model produces or the viewer controls is steel: projection, interval, population states, scenario selection, nav state, deltas and comparison highlights.

**The Colour Is Data Rule.** Steel, steel tint and stone keep one meaning each (active, lapsed or uncertain, not yet) across chart, meter, population grid and method diagram, and every coloured mark is also named in a legend, key or direct label.

## Typography

**Display Font:** Barlow Semi Condensed (with Barlow, Helvetica Neue, Arial)
**Body Font:** Barlow (with Helvetica Neue, Arial)

**Character:** A signage-lineage grotesque. The semi-condensed cut at medium weight stacks big numerals and short headlines with calm authority; the regular width keeps prose open. Lining numerals throughout, tabular wherever numbers sit in columns or change. Both families are self-hosted as WOFF2 (Barlow 400/500/600/700, Semi Condensed 500/600) under the SIL Open Font License, with the display 500 preloaded.

### Hierarchy
- **Display** (500, clamp 64-100px, 0.95, -0.04em, tabular): the three KPI figures only; drops to the 56px figure size on phones.
- **Figure** (600, 56px, 1, -0.03em, tabular): the before/after numeral in the takeaway, and KPI figures on phones.
- **Headline** (500, clamp 34-58px, 1.04, -0.025em, balanced): the verdict sentence, once per page.
- **Section** (500, 38px, 1.1, -0.02em): section titles (Method, Data); 28px on phones.
- **Title** (500, 24px, 1.2): panel and block headings.
- **Lead** (400, 19px, 1.6, max 66ch): the takeaway paragraph; 17px on phones.
- **Small numeral** (600, 18px, Semi Condensed): brand wordmark and population key counts.
- **Subhead** (600, 17px, 1.3): method column headings and phone data-table titles.
- **Body** (400, 16px, 1.5): default text and scenario option names.
- **Small** (400, 15px): KPI subtext, table cells, nav links, method copy (max 46ch).
- **Caption** (400, 14px): legends, chart axis text, tooltip, notes, deltas.
- **Meta** (13px): scenario option meta, method diagram text, definition terms.
- **Label** (600, 12px, +0.1em, uppercase, ink-3): text that names a figure, column or control: KPI labels, "Scenario", table heads (+0.08em), the chart's "Today" marker, the header chip.

### Named Rules
**The Poster Numeral Rule.** The answer's numbers are the largest type on the page, larger than the headline, set in the condensed face at medium weight, tabular and tight-tracked.

**The Label Names A Thing Rule.** Uppercase tracked labels sit directly on the figure, column or control they name. They never float above a headline as a section tag.

## Layout

A centred 1344px container with 56px side gutters holds a 12-column grid with 32px gaps. The first viewport is the answer: verdict across 12 columns, then three equal KPI blocks (4 columns each). A full-width scenario toolbar sits directly above the work it controls: chart on 8 columns, population on 4; below them, takeaway on 8 and comparison on 4. Method is three equal columns; Data is a full-width table.

Spacing steps through 8, 12, 16, 24 and 32px inside components; sections are separated by 64-72px and a 1px ink rule. Panels pad 32px. The header is sticky at 64px with a translucent, blurred paper ground; anchor scrolling offsets 84px to clear it.

At 1100px and below, workspace blocks go full width and the population panel splits into grid plus key side by side. At 760px and below, gutters and gaps drop to 16px, the header becomes static and wraps with the section nav on its own scrollable 44px row, KPI blocks stack with the number beside its subtext, the scenario control spans full width with equal options, method stacks, and the data table is replaced by two stacked per-scenario tables so nothing scrolls horizontally.

## Elevation & Depth

Mostly flat, with one soft lift. Structure is carried by rules and tonal layering (paper on the warm ground). The chart and population panels, the two figure fields, rest on a faint two-layer paper shadow; the chart readout floats above them; the sticky header separates by translucency, blur and a hairline, not a shadow.

### Shadow Vocabulary
- **Paper lift** (`box-shadow: 0 1px 2px rgba(42,46,51,.04), 0 8px 24px -12px rgba(42,46,51,.08)`): chart and population panels only.
- **Readout lift** (`box-shadow: 0 6px 18px rgba(42,46,51,.18)`): the floating chart tooltip only.
- **Selection inset** (`box-shadow: inset 0 -2px 0 #1F4FD8`): bottom edge of the selected scenario option.

### Named Rules
**The Lifted Field Rule.** Only figure panels (chart, population grid) lift on paper. Text blocks such as the takeaway and comparison sit on a 1px ink top rule with no panel and no shadow.

## Shapes

Square everywhere: zero radius on panels, buttons, scenario options and their markers, the chip and its square, meters, swatches, population squares and chart markers (12px squares, filled charcoal for actual, steel-outlined white for projected). Rules are 1px ink for sections and table heads, 1px hair for rows, 4px (3px on phones) for KPI bars. The brand mark is a 2x2 block of steel squares with one outlined, echoing the population grid.

## Components

### Buttons
Quiet, printed, square.
- **Shape:** 0px radius, 1px ink-3 border.
- **Outline (default):** paper background, ink text, 600 15px Barlow, 10px 18px padding, 44px minimum height.
- **Hover / Focus:** border darkens to ink and ground fills; focus is a 2px steel outline offset 3px. Transitions 0.2s.

### Scenario Control
- **Style:** paper container with a 1px hairline border and 4px inset padding; options sit 4px apart. Each option has a 12px square marker (1.5px ink-3 outline) beside a 600 16px name over a 13px ink-3 meta line; 56px minimum height (52px on phones).
- **State:** hover fills ground; selected (`aria-pressed`) takes the selection wash, ink text, a filled steel marker and a 2px steel bottom inset. Full width with equal options on phones. The improved scenario is reachable as a deep link (`?scenario=improved`).

### Chips
- **Simulated data:** square steel-wash chip with steel-ink uppercase label text and a leading 7px steel square; pinned to the header's right edge.

### Cards / Containers
- **Corner Style:** square (0px).
- **Background:** paper on the ground for chart and population panels; text blocks use a 1px ink top rule instead.
- **Shadow Strategy:** paper lift (see Elevation & Depth).
- **Internal Padding:** 32px; 18px 16px 20px on phones.

### KPI Block
- A 4px bronze top bar on all three blocks, label, display numeral (charcoal; the chance-of-120 numeral in bronze-num), small subtext, and an optional steel-ink delta. The projection block adds a 6px meter: stone track, steel-tint interval, steel fill, 3px bronze goal tick extending past the track.

### Navigation
- **Header:** 92% white, blurred, sticky; 3px bronze top rule and 1px hairline bottom. Charcoal brand name (600 18px Semi Condensed) with the steel mark. Section links at 500 15px in ink-3, turning ink on hover; the current section is ink with a 2px steel underline. On phones the header is static and the links move to a scrollable 44px row.

### Tables
- Tabular numerals, 15px, right-aligned figures, 1px hairline rows, uppercase 12px ink-3 heads over a 1px ink rule. The selected scenario column or row takes the selection wash; the change column is steel-ink.

### Population Grid (signature)
- 200 squares in a 20-column grid with 3px gaps, coloured by state (steel active, steel tint lapsed, stone not yet), the 120th outlined 2px bronze. On scenario change squares recolour one at a time at 18ms steps (180ms ease-out each); reduced motion sets them instantly.

### Chart
- Actual line 3.5px solid ink; projected median 3px dashed steel (9 6); interval band in steel tint at 55% opacity; goal 3px solid bronze; stamped baseline 2px dashed ghost (4 5) when viewing the improved scenario; 1px gridlines; a dotted ink "today" divider. Colours are read from the CSS custom properties at draw time. Axis text in caption size ink-3; direct labels at 600 in charcoal, steel-ink or bronze-ink.

## Do's and Don'ts

### Do:
- **Do** use steel for forecast data and interaction, and bronze for the goal and key-figure emphasis.
- **Do** set text in steel-ink, bronze-ink or bronze-num, never in plain bronze; check new text pairings reach 4.5:1.
- **Do** open every section with a 1px ink rule and cap headline figures with a 4px bar.
- **Do** set every changing or columnar number in tabular figures.
- **Do** pair every coloured data mark with a legend, key or direct label.
- **Do** keep corners at 0px on every element, including chips, markers and chart points.
- **Do** keep the baseline projection stamped in ghost slate when a viewer compares scenarios.
- **Do** read chart colours from the CSS custom properties rather than hard-coding them.
- **Do** honour prefers-reduced-motion by removing transitions and the cascade delay.

### Don't:
- **Don't** use bronze for forecast data, interactive state, buttons or alerts.
- **Don't** round corners anywhere.
- **Don't** put text blocks in panels or give them shadows; only the chart and population fields lift.
- **Don't** flood the header with colour; bronze frames it through the top rule, steel through the mark and current-section underline.
- **Don't** place uppercase tracked labels above headlines as section tags; labels only name a figure, column or control.
- **Don't** introduce a third accent hue, saturated brights, pure black text or a dark ground; the light background is a confirmed brand commitment.

## Open Items

- **Font hosting (closed):** Barlow and Barlow Semi Condensed are self-hosted from `fonts/` as WOFF2 with their OFL licence files, approved by the user. No third-party font requests remain.
