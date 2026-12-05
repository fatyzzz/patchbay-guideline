---
title: Look
---

The user chose a theme, a font size and a window layout. A mod that follows them looks native; one that brings
its own looks pasted on. All rules here are Should: breaking them hurts nobody's project, only the feel.

The exact values are on four pages of their own: [Colour](colour.md) has the theme keys and stock values,
[Type](type.md) the font styles, [Metrics](metrics.md) the sizes, and [Components](components.md) each control.

Examples come from the fatyzzz mods, a beta: see [About the examples](index.md#about-the-examples).

### L1. Read colours from the active theme

**Should**

Users pick a theme, often a third-party one. Hard-coded colours make your panel the one thing that ignores it.

- **Do:** read theme colours by name at run time, with a fallback for names a theme lacks.
- **Don't:** hard-code a dark palette and call it Bitwig's.

**Example:** the [Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) reads names of
Bitwig's run-time theme, such as "Accent (default)", the Grey steps and "Knob Value Color".
A missing colour keeps a built-in value shifted to the theme's brightness. It re-reads them while Bitwig runs.

How a third-party theme reaches your mod is in [Themes change keys, not your code](colour.md#themes-change-keys-not-your-code).

### L2. Use Bitwig fonts and follow the UI scale

**Should**

A different typeface or a fixed pixel size is the fastest way to look foreign, and it breaks on a scaled display.

- **Do:** take fonts from Bitwig's font styles, the monospace one for grids, and derive every size from the UI
  scale.
- **Don't:** bundle a font or size things in fixed pixels.

**Example:** the [Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) asks for the
"Fixed Grid FieldFont" style, then "Console", for its grid, and sizes everything from Bitwig's UI font size. Only
"Console" is one of the 29 run-time styles; the first name exists only in the theme file. On
Windows and Linux this is untested and the fallback may not be monospace.

### L3. Use one accent and keep cursor selection and playhead apart

**Should**

In Bitwig the accent means active, yours to edit. If where you are, what you selected and where it plays look
alike, the user misreads the grid.

- **Do:** use one accent, and give each of the three its own shape.
- **Don't:** add a second highlight colour for decoration.

**Example:** in the [Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) the cursor is
the accent colour, a selection is an accent tint behind the cells, and the playhead is a band with a gutter
marker. Short of the rule: the EDIT frame is red and the Free playhead blue.

### L4. Keep text readable on its real background

**Should**

Text is read on the background it is actually drawn on, in every theme. The usual target is a contrast of 4.5:1.

- **Do:** measure against the real background. Choose dark or light text from how light that background is.
- **Don't:** put white text on every coloured face.

**Example:** on coloured faces the
[Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) uses near-black or white text,
whichever contrasts more. That is the method, not a claim that every pair in every theme reaches 4.5:1.

### L5. Never show state by colour alone

**Should**

Colours shift between themes and not everyone sees them the same way. A mode that changes what keys do must be
visible without them.

- **Do:** pair colour with shape, text or position.
- **Don't:** signal a mode by a tint only.

**Example:** with EDIT on, the cursor of the
[Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) becomes a filled block and the grid
gets a frame. Without keyboard focus the cursor goes grey and the panel says in words to click it.

### L6. Use Bitwig widgets and icons first

**Should**

Bitwig's own controls already drag, double-click, scale and follow the theme. Every control you draw has to
learn all of that again.

- **Do:** build from Bitwig's widgets through the frameworks. Draw your own only where Bitwig has none.
- **Don't:** redraw a checkbox or number field that exists.

**Example:** [fatyzzz Quantize](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-quantize) adds rows to
Bitwig's own Quantize dialog and a block to the Note Inspector. The
[Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) falls short: its toggles and
number fields are hand-drawn, and clicking a field's left or right half is a gesture of its own.

### L7. Keep everything reachable in a narrow panel

**Should**

Panels get resized and zoomed. A control that falls off the edge is gone for that user.

- **Do:** when space runs out, move controls into a menu or let the content scroll. Check the smallest panel at
  every zoom.
- **Don't:** clip or overlap.

**Example:** when the toolbar of the
[Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) does not fit, the size field and
the column switches leave it and stay in the right-click menu; the key list scrolls. Not solved yet: scrolling
sideways inside one track with many columns.

### L8. Show less by default

**Should**

A first-time user should see the core of the mod, not every option it has. The rest can wait behind a switch.

- **Do:** default to the small set and make the rest opt-in.
- **Don't:** show every column and option because it exists.

**Example:** a new clip in the [Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker)
shows note, velocity and delay; the Pan, Timbre, Pressure, Chance and Fx columns are switched on per track. In
[fatyzzz Tempo](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tempo), Tempo changes is Off by default.
