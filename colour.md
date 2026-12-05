---
title: Colour
---

Bitwig holds its colours in a theme of 261 named colours that exists while it runs. A mod reads a colour by its
key name, so it follows the theme the user chose and the contrast the user set. This page lists the keys that are
confirmed, with their stock values. The general rule is [L1](look.md#l1-read-colours-from-the-active-theme); the
rules here say which keys.

## Scope

This scope holds for Colour, [Type](type.md), [Metrics](metrics.md) and [Components](components.md).
Measured on Bitwig Studio 6.1.10, macOS, stock theme, in a session without theme mods. Unofficial: the values
come from a dump of the run-time theme and from pixels of screenshots, not from Bitwig GmbH. Windows and Linux
were not measured. A stock value is the value in the run-time theme; at the factory contrast setting it is also
the colour on screen (see [Contrast setting](#contrast-setting)).

## Keys, not hex

A hex value is right for one theme at one contrast setting. A key is right for all of them.

- The run-time theme has 261 colours and 29 font styles. It is defined in Bitwig's code. A mod's look-up by name
  sees only these names.

Evidence in the tables below:

- **screen**: a pixel in a stock screenshot equals the key's value after the contrast curve of that capture.
- **name**: the role is read from the key's name alone. No pixel was matched, so the role is a guess.
- **code**: the value, or the way the value is computed, was read from the program code of 6.1.10. For a plain
  colour it equals the dump. It says nothing about the role unless the row says so.

## The grey ladder

Seven greys, darkest first. The panels on screen are painted with them.

<div class="ladder"><span style="--c:#0f0f0f">Grey 0<br>#0f0f0f</span><span style="--c:#1a1a1a">Grey 1<br>#1a1a1a</span><span style="--c:#262626">Grey 2<br>#262626</span><span style="--c:#323232">Grey 3<br>#323232</span><span style="--c:#3d3d3d">Grey 4<br>#3d3d3d</span><span style="--c:#494949">Grey 5<br>#494949</span><span style="--c:#5a5a5a">Grey 6<br>#5a5a5a</span></div>

Grey 0 to Grey 5 were each matched to a pixel. Grey 6 has one match (the gap between mixer strips) and no other
evidence.

## Surfaces

| Role | Key | Stock value | Evidence |
|---|---|---|---|
| Deepest surface: browser list, device panel behind the devices | `Grey 0` | <i class="sw" style="--c:#0f0f0f"></i>`#0f0f0f` | screen |
| Arranger background, track and scene area | `Grey 1` | <i class="sw" style="--c:#1a1a1a"></i>`#1a1a1a` | screen |
| Gap between panels (window showing through) | `Grey 2` | <i class="sw" style="--c:#262626"></i>`#262626` | screen |
| Ruler, status bar, Inspector section card | `Grey 3` | <i class="sw" style="--c:#323232"></i>`#323232` | screen |
| One point sampled in the device chain | `Grey 4` | <i class="sw" style="--c:#3d3d3d"></i>`#3d3d3d` | screen |
| Panel frame: toolbar, Inspector header, track header, dividers | `Grey 5` | <i class="sw" style="--c:#494949"></i>`#494949` | screen |
| Window background | `Window background` | <i class="sw" style="--c:#0f0f0f"></i>`#0f0f0f` | name; same value as Grey 0 |
| Text field, slider track, transport display | `Display Background` | <i class="sw" style="--c:#1c1c1c"></i>`#1c1c1c` | screen |
| Value box in the Inspector | `Grey Display Background` | <i class="sw" style="--c:#1d1d1d64"></i>`#1d1d1d64` | screen, drawn opaque |
| Tooltip background | `Tooltip Background` | <i class="sw" style="--c:#3c3c3c"></i>`#3c3c3c` | name |
| Unselected tab | `Color of unselected tabs` | <i class="sw" style="--c:#323232"></i>`#323232` | name; code: Grey 5 made darker, see [Derived keys](#derived-keys) |

"Grey Display Background" is stored with alpha `64`, but the value box on screen equals its colour drawn opaque.
"Display Background" is one step off on screen. Which of the two keys Bitwig reads there is not established.

The device chain has two readings that disagree: the pixel runs next to the devices give Grey 0, and one sampled
point in the chain gives Grey 4. Which parts each covers is not established.

## Strokes

| Role | Key | Stock value | Evidence |
|---|---|---|---|
| Outline of buttons, dropdowns, light value boxes | `Button stroke` | <i class="sw" style="--c:#282828"></i>`#282828` | screen |
| Tooltip outline | `Tooltip Stroke` | <i class="sw" style="--c:#a4a4a4"></i>`#a4a4a4` | name |
| Dark rounded sub-frame outline | `Dark Panel Sub-frame Stroke` | <i class="sw" style="--c:#383838"></i>`#383838` | name |
| List separator | `List Separator` | <i class="sw" style="--c:#9c9c9c"></i>`#9c9c9c` | name |
| Separator line in dark lists | `Dark tree separator` | <i class="sw" style="--c:#565656"></i>`#565656` | name |

## Controls

| Role | Key | Stock value | Evidence |
|---|---|---|---|
| Push button face | `Button background` | <i class="sw" style="--c:#76767680"></i>`#76767680` | code (role and value), screen; blended, see below |
| Push button face, pressed | `Pressed button background` | <i class="sw" style="--c:#50505080"></i>`#50505080` | name; value from code, blended |
| Light line under a button's top edge | `Knob Emboss Highlight` | <i class="sw" style="--c:#ffffff3c"></i>`#ffffff3c` | code (role and value), screen |
| Dark line above a button's bottom edge | `Knob Emboss Shadow` | <i class="sw" style="--c:#0000003c"></i>`#0000003c` | code (role and value), screen |
| View toggle, selected | `Pressed view button background` | <i class="sw" style="--c:#373737"></i>`#373737` | name |
| Light value box (Settings) | `Field background` | <i class="sw" style="--c:#d1d1d1"></i>`#d1d1d1` | screen |
| Number field value bar | `Number field bar background` | <i class="sw" style="--c:#e57e0e"></i>`#e57e0e` | name |
| Knob value arc | `Knob Value Color` | <i class="sw" style="--c:#ff7d0f"></i>`#ff7d0f` | screen |
| Knob outline | `Knob Stroke` | <i class="sw" style="--c:#232323"></i>`#232323` | name |
| Scrollbar handle (classic) | `Scrollbar` | <i class="sw" style="--c:#787878"></i>`#787878` | name |
| Close button hover | `Close button mouse over background` | <i class="sw" style="--c:#0000005a"></i>`#0000005a` | name |

The plain button is settled. Its default style in the code names "Button background" as the face, "Button
stroke" as the outline, and "Knob Emboss Highlight" and "Knob Emboss Shadow" as the two inner lines. "Button
background" is grey 118 at alpha 128, and it is a blended key: Bitwig mixes it with the surface behind the button
before it draws. The dump shows such a key as `#3b3b3b80`, which is the colour already multiplied by its alpha
and not a value to draw with; the same holds for `#28282880` of the pressed face.

| Button on | Face before the gradient | Evidence |
|---|---|---|
| Grey 2 | <i class="sw" style="--c:#4e4e4e"></i>`#4e4e4e` | computed |
| Grey 3 | <i class="sw" style="--c:#545454"></i>`#545454` | computed; screen (Settings) |
| Grey 4 | <i class="sw" style="--c:#5a5a5a"></i>`#5a5a5a` | computed |
| Grey 5 | <i class="sw" style="--c:#606060"></i>`#606060` | computed; screen (toolbar) |

The face then gets a vertical gradient in three stops, by brightness (the V of HSV): +0.05 at the top, the
blended colour in the middle, -0.025 at the bottom. Over Grey 3 that is `#616161`, `#545454`, `#4e4e4e`. Run
through the contrast curve of the capture (Midtones 57, Black level 64) these predict the measured pixels of the
Settings button to within one step: middle `#5a5a5a`, bottom `#545454`, outline `#2d2d2d`, highlight line
`#898989`, shadow line `#414141`.

Code: keys, modes, gradient amounts, the style's keys. Pixels: one Settings button, one toolbar button.
{: .fn}

## State

| Role | Key | Stock value | Evidence |
|---|---|---|---|
| Lit toggle, selected segment, active view, value line | `Accent (default)` | <i class="sw" style="--c:#ff8713"></i>`#ff8713` | screen |
| Implicit on (subtle accent) | `Implicit On (subtle)` | <i class="sw" style="--c:#e47611"></i>`#e47611` | name |
| Text on a lit control | `Dark Text` | <i class="sw" style="--c:#000000"></i>`#000000` | screen |
| Drop indicator | `Drop Indicator` | <i class="sw" style="--c:#ffffff"></i>`#ffffff` | name |
| Toggle icon, at rest | `Normal Toggle Icon` | <i class="sw" style="--c:#9e9e9e"></i>`#9e9e9e` | name; value from code |
| Toggle icon under the mouse | `Mouse Over Toggle Icon` | <i class="sw" style="--c:#bababa"></i>`#bababa` | name; value from code |
| Toggle icon, on | `Active Toggle Icon (Playing)` | <i class="sw" style="--c:#dedede"></i>`#dedede` | name; value from code |
| Toggle icon, held down | `Pressed Toggle Icon` | <i class="sw" style="--c:#858585"></i>`#858585` | name; value from code |
| Selected row in a dark list, list not focused | `Dark tree background (standby selected)` | <i class="sw" style="--c:#2c3b45"></i>`#2c3b45` | name |

Bitwig has a second, blue accent, "Accent (hitech)" <i class="sw" style="--c:#3ebaff"></i>`#3ebaff`. The transport
numbers and the playhead marker are close to it on screen, but neither is an exact match, so it is unconfirmed.

## Text

| Role | Key | Stock value | Evidence |
|---|---|---|---|
| Primary text: names, button labels | `Light Text` | <i class="sw" style="--c:#ffffff"></i>`#ffffff` | screen |
| Secondary text: labels, ruler numbers, status bar | `Medium Light Text` | <i class="sw" style="--c:#ffffffb4"></i>`#ffffffb4` | screen |
| Dimmed text: hints, placeholder | `Subtle Light Text` | <i class="sw" style="--c:#ffffff78"></i>`#ffffff78` | screen |
| Menu item text | `Menu text` | <i class="sw" style="--c:#ffffff"></i>`#ffffff` | screen |
| Menu shortcut text | `Menu Icon` | <i class="sw" style="--c:#c3c3c3"></i>`#c3c3c3` | screen |
| Typed user input text | `User input text` | <i class="sw" style="--c:#ff8200"></i>`#ff8200` | name |
| Error text | `Error Text` | <i class="sw" style="--c:#ff3232c8"></i>`#ff3232c8` | name |
| Text in dark lists | `Dark tree text` | <i class="sw" style="--c:#ffffff"></i>`#ffffff` | screen |

"Medium Light Text" and "Subtle Light Text" are white with alpha (`b4` and `78`). They get their grey from the
surface behind them.

## Semantic

| Role | Key | Stock value | Evidence |
|---|---|---|---|
| Record arm, lit | `Record button color` | <i class="sw" style="--c:#ec0808"></i>`#ec0808` | name |
| Monitoring toggle, lit | `Monitoring buttons color` | <i class="sw" style="--c:#cfc500"></i>`#cfc500` | name |
| Automation override indicator | `User Automation Override Color` | <i class="sw" style="--c:#27d927"></i>`#27d927` | name |
| Track automation button | `Track Automation Button Color` | <i class="sw" style="--c:#4f9ddb"></i>`#4f9ddb` | name |
| Clip automation button | `Clip Automation Button Color` | <i class="sw" style="--c:#d93232"></i>`#d93232` | name |
| Add-modulation button | `Add Modulation Button Color` | <i class="sw" style="--c:#bb33b1"></i>`#bb33b1` | name |
| Send knob value, pre fader | `Send (pre) value color` | <i class="sw" style="--c:#4df4ff"></i>`#4df4ff` | name |
| Send knob value, post fader | `Send (post) value color` | <i class="sw" style="--c:#ffe019"></i>`#ffe019` | name |
| Level meter | `Meter Normal` | <i class="sw" style="--c:#8ccb2a"></i>`#8ccb2a` | name |
| Level meter, clipping | `Meter Clipping` | <i class="sw" style="--c:#ff0000"></i>`#ff0000` | name |
| Level meter, track muted | `Meter Muted` | <i class="sw" style="--c:#979797"></i>`#979797` | name |
| Progress bar | `Progress bar` | <i class="sw" style="--c:#5cbcff"></i>`#5cbcff` | name |

## Lists and menus

| Role | Key | Stock value | Evidence |
|---|---|---|---|
| Menu and popup background | `Menu background` | <i class="sw" style="--c:#3f3f3f"></i>`#3f3f3f` | screen |
| Menu and popup outline | `Menu stroke` | <i class="sw" style="--c:#272727"></i>`#272727` | screen |
| Menu separator line | `Menu separator` | <i class="sw" style="--c:#8c8c8c"></i>`#8c8c8c` | name |
| Selected row in dark lists | `Dark tree background (selected)` | <i class="sw" style="--c:#387097"></i>`#387097` | name |
| Light list row background | `List Item Background` | <i class="sw" style="--c:#d1d1d1"></i>`#d1d1d1` | name |
| Light tree row, selected | `Selected Tree Item Background` | <i class="sw" style="--c:#9e9e9e"></i>`#9e9e9e` | name; code: derived, see [Derived keys](#derived-keys) |

## Timeline

| Role | Key | Stock value | Evidence |
|---|---|---|---|
| Time selection fill | `Time Selection Fill` | <i class="sw" style="--c:#7dc3d05d"></i>`#7dc3d05d` | name |
| Time selection outline | `Time Selection Stroke` | <i class="sw" style="--c:#f7f7f7"></i>`#f7f7f7` | name |
| Loop region shade | `Loop Region Background` | <i class="sw" style="--c:#ffffff32"></i>`#ffffff32` | name |

That is 65 roles with a key.

## Track colours

The track and clip palette is in neither theme. These 27 swatches were measured from the colour chooser at
the top of the track context menu. They are screen values from a capture taken at Midtones 57, Black level 64;
the stored palette values are not established.

<div class="palette"><span style="--c:#5a5a59">#5a5a59</span><span style="--c:#808080">#808080</span><span style="--c:#cdcdcd">#cdcdcd</span><span style="--c:#8c8fb0">#8c8fb0</span><span style="--c:#a87f48">#a87f48</span><span style="--c:#caa475">#caa475</span><span style="--c:#5d67ca">#5d67ca</span><span style="--c:#8a90e2">#8a90e2</span><span style="--c:#9b4fcf">#9b4fcf</span><span style="--c:#dc3e76">#dc3e76</span><span style="--c:#dc3428">#dc3428</span><span style="--c:#ff5d09">#ff5d09</span><span style="--c:#dca313">#dca313</span><span style="--c:#799e18">#799e18</span><span style="--c:#04a34c">#04a34c</span><span style="--c:#04ab99">#04ab99</span><span style="--c:#049fdb">#049fdb</span><span style="--c:#c07cf1">#c07cf1</span><span style="--c:#e36c96">#e36c96</span><span style="--c:#ed675c">#ed675c</span><span style="--c:#ff8943">#ff8943</span><span style="--c:#e6bc53">#e6bc53</span><span style="--c:#a5c451">#a5c451</span><span style="--c:#44be67">#44be67</span><span style="--c:#49d5bd">#49d5bd</span><span style="--c:#4accfe">#4accfe</span><span style="--c:#d4bdde">#d4bdde</span></div>

## Derived keys

Most keys hold a plain colour: 233 of the 258 that the code's colour table defines. The other 25 are computed
when Bitwig draws, in one of three ways. A theme that changes the source colour moves them too. The shifts are in
HSV: S is saturation, V is brightness, both on a scale of 0 to 1.

**Blended on the surface behind** (6 keys). The colour is mixed with the surface by its alpha before drawing. The
dump shows these multiplied by their alpha.

| Key | Colour and alpha in the code |
|---|---|
| `Button background` | 118 grey, alpha 128 |
| `Pressed button background` | 80 grey, alpha 128 |
| `Checkbox background` | 98 grey, alpha 128 |
| `View button background` | 46 grey, alpha 0 |
| `Modern Scrollbar Handle (inactive)` | 130 grey, alpha 100 |
| `Meter Hitech Background` | rgb 62, 186, 255, alpha 20 |

**Shifted from the surface behind** (9 keys). The key has no colour of its own: it is the surface behind the
widget, made lighter or darker. The value the dump shows for these is not a colour to use.

| Key | Shift |
|---|---|
| `Knob Body` | V +0.08 |
| `Knob Value Background` | V +0.15 |
| `Knob Value Background (dark)` | V -0.15 |
| `Slider background` | V -0.05 |
| `Automation Chooser Background` | V -0.05 |
| `Selected borderless button background` | V -0.05 |
| `Pressed borderless button background` | V -0.09 |
| `Icon Frame` | V -0.12 |
| `Arranger Automation Curve Fill Color` | S -0.1, V -0.2 |

**Shifted from another key** (10 keys). The dump shows the result for the stock theme.

| Key | Source key | Shift |
|---|---|---|
| `Color of unselected tabs` | `Grey 5` | V -0.09 |
| `Color of stroke between tabs` | `Grey 5` | V -0.5 |
| `Selected Tree Item Background` | `Tree Item Background` | V -0.2 |
| `Selected Tree Item Background (standby)` | `Tree Item Background` | V -0.1 |
| `Dark tree selection frame` | `Dark tree background (selected)` | S -0.136, V +0.17 |
| `Frame color of selection cursor in the tree.` | `Dark tree background (selected)` | V +0.06 |
| `Frame color of selection cursor in the tree. (standby)` | `Dark tree background (standby selected)` | V +0.06 |
| `Link Text Rollover` | `Link Text` | S -0.3, V +0.1 |
| `Time Selection Implicit Fill` | `Time Selection Fill` | V -0.2 |
| `Clip Content Automation Fill Color` | `Clip Content Automation Stroke Color` | S -0.7, V -0.85 |

This settles how these values come about, not where each key is used: a row marked **name** above keeps that
mark. The derived value is computed first and the contrast curve is applied after it.

Code: all three tables. The plain colours in the code equal the dump, key for key.
{: .fn}

## Contrast setting

Settings > User Interface > Contrast has Midtones and Black level. Bitwig runs every drawn colour through a
curve made from the two, per colour channel, and leaves alpha alone. At the factory values, 50 and 50, the curve
changes nothing: the stock values on this page are the colours on screen. At any other setting they are not. At
Midtones 57 and Black level 64, "Accent (default)" `#ff8713` is drawn as `#ff8d17` and Grey 5 `#494949` as
`#4f4f4f`. A mod that draws through Bitwig with a key gets the curve for free.

## Themes change keys, not your code

A third-party theme does not repaint your mod. It changes the value behind a key name, and your mod gets the new
value only if it asks for the colour by that name.

- With the mod Framework: Themes (`bte-theme-loader`) a theme is a `.bte` text file of lines
  `Colour name: #rrggbb` or `#rrggbbaa`.
- The loader replaces Bitwig's colour of that name at the moment Bitwig registers it. Every widget and mod that
  asks for the colour by name then gets the theme's value.
- The theme is read once, when Bitwig starts: after changing it, restart Bitwig.
- A name the theme leaves out keeps Bitwig's value. `Gradient: false` turns off the shades Bitwig derives from a
  colour.
- A mod can register a named colour of its own, with a default value, in the same registry. A theme can then
  override it by that name. Minimal Dark registers "Contrast Dark Ink" and "Search Hint Background" this way.

Of the 65 keys in the role tables, 57 appear as names in the sample theme `themes/paper/paper.bte` (187 names, 183 of
them run-time names). These 8 do not: "Add Modulation Button Color", "Clip Automation Button Color",
"Color of unselected tabs", "Selected Tree Item Background", "Send (post) value color", "Send (pre) value color",
"Track Automation Button Color" and "User input text". Whether a `.bte` can set these 8 was not verified. They are
run-time names, so the loader should accept them, but nobody has tested it.

## Not established

- A key for: lit solo (sampled `#d9d004`), lit mute (none on any screenshot), the playhead (sampled `#44beff`),
  the hover state of ordinary buttons, disabled or dimmed controls.
- The key of the hovered menu row (sampled `#c8c8c8`).
- The four toggle icon colours and the pressed button face on screen: their values are from the code, but no
  hover or pressed state is on any screenshot.
- The stored track palette values.
- Tooltips, lit mute, time selections, loop region, meters with signal and light lists were not on any
  screenshot: their rows above rest on the key's name only.

### C1. Use the run-time key names

**Should**

A mod can look up only the 261 names of the run-time theme. They are defined in Bitwig's code.

- **Do:** take key names from the tables on this page, and keep a fallback for a name a theme lacks.
- **Don't:** take a name or a value from the file `themes/default.theme` in Bitwig's Resources folder. No code in
  Bitwig 6.1.10 names that file. 97 of the 261 run-time names are missing from it and 91 more hold another value
  there.

**Example:** the file has "Panel body" `#464646`, which a mod cannot look up, and "Window background" `#2e2e2e`,
which is `#0f0f0f` in Bitwig. The panels on screen match the run-time greys.

### C2. Never copy a colour from a screenshot

**Should**

A screenshot shows colours after the user's contrast curve. A value sampled from one is wrong on every machine
with another setting.

- **Do:** read the key and let Bitwig draw it. To compare a pixel with a key, run the key's value through the
  curve first.
- **Don't:** paste a sampled hex into the mod.

**Example:** a lit toggle sampled at Midtones 57, Black level 64 is `#ff8d17`. The key behind it,
"Accent (default)", is `#ff8713`.

### C3. Build surfaces from the grey ladder

**Should**

Bitwig's panels are Grey 0 to Grey 6. A surface in a grey of your own sits between two steps and looks like a
foreign panel.

- **Do:** pick the step Bitwig uses for the same kind of surface: Grey 0 for a list, Grey 3 for a section card,
  Grey 5 for a frame.
- **Don't:** mix a grey by hand.

**Example:** in the Inspector the frame is Grey 5, the section cards are Grey 3 and the window between panels is
Grey 2.

### C4. Use Accent (default) for the lit state

**Should**

Lit toggles, the selected segment and the active view are all drawn in "Accent (default)". The more general rule
is [L3](look.md#l3-use-one-accent-and-keep-cursor-selection-and-playhead-apart).

- **Do:** read "Accent (default)" for what is on, and put "Dark Text" on it.
- **Don't:** invent an orange.

**Example:** the lit Peak/RMS segment in Settings is "Accent (default)" with black text. The same key colours
the ARRANGE label in the status bar.

### C5. Use the three levels of light text

**Should**

Bitwig tells primary, secondary and dimmed text apart by three keys. Two of them carry alpha, so they stay
readable on any of the greys.

- **Do:** use "Light Text" for names, "Medium Light Text" for labels and "Subtle Light Text" for hints and
  placeholders.
- **Don't:** hard-code a grey for text: it is tuned for one surface only.

**Example:** the Inspector label "Voices" is "Medium Light Text" over Grey 3. The placeholder "User-defined name"
is "Subtle Light Text" over the text field.

### C6. Keep semantic colours for their meaning

**Should**

Red means record and the meter colours mean level. A user reads them without looking twice.

- **Do:** use "Record button color" only for recording, and the meter keys only for level.
- **Don't:** use a semantic colour as decoration or as a second accent.

**Example:** the lit record arm button of a track is "Record button color" `#ec0808` in both themes.

### C7. Take track colours from the track

**Should**

The palette is not in the theme, and the user picks a colour per track and clip. The swatches above are for
recognising them, not for copying.

- **Do:** read the colour of the track or clip you are showing.
- **Don't:** hard-code the swatches, or colour things by track when they do not belong to one.

**Example:** an arranger track header shows its track's colour as a strip 15 px wide at its left edge.

### C8. Blend alpha colours over the real background

**Should**

Several keys are stored with alpha. Dropping the alpha, or blending over the wrong surface, gives a colour
Bitwig never shows.

- **Do:** draw the key with its alpha on the surface it sits on.
- **Don't:** flatten "Medium Light Text" to one grey and reuse it everywhere.

**Example:** "Medium Light Text" is `#ffffffb4`. Over Grey 3 it comes out as `#c3c3c3`, the colour of labels,
ruler numbers and status bar text.

### C9. Ask for the colour by key when you draw, and never keep your own copy of the value

**Should**

A theme is applied at startup, so a colour read once and cached is not wrong today. The contrast setting changes
while Bitwig runs, though, and a copy goes stale. A hex literal in place of the key makes a theme useless.

- **Do:** look the key up each time you draw and let Bitwig draw it.
- **Don't:** store the value in a field at load time, or write the hex into the code.

**Example:** with a theme that sets "Accent (default)", a mod that asks for that key when it draws shows the
theme's accent. One that wrote `#ff8713` into its code stays stock orange.

### C10. Give your own colours a name

**Should**

When no Bitwig key fits, a colour without a name cannot be reached by a theme.

- **Do:** register a named colour with a default derived from a Grey step or "Accent (default)", so a theme
  author can override it by that name, and list your names in your README.
- **Don't:** reuse a Bitwig name for a colour of your own.

**Example:** Minimal Dark registers "Contrast Dark Ink" and "Search Hint Background" with default values. A
`.bte` theme can set either by its name.
