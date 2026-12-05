---
title: Components
---

Every stock control a mod is likely to sit next to: its size, its parts, the states that were captured and the
theme keys it draws with. The samples are built in HTML and CSS from the measured numbers, at 1 logical px = 1
CSS px, in the stock colours. They are drawings for comparison, not Bitwig's widgets.

The first choice is always the native way: take Bitwig's own widget through a framework
([L6](look.md#l6-use-bitwig-widgets-and-icons-first), [P2](place.md#p2-use-the-frameworks-for-shared-surfaces)).
Draw a control yourself only where Bitwig has none, and then to these numbers.

## Scope

Same as [Colour](colour.md#scope). Sizes are logical px (device px / 2), as shown
at 100 % scale; see [Metrics](metrics.md). Colours are named by key with the stock value, see
[Colour](colour.md). A colour marked **sampled** has no established key: it was taken from a capture at Midtones
57, Black level 64 and is a little lighter than at the factory setting.

About the samples: icons are not copied. A dashed box marks the place and size of an icon or of a part that was
not measured. The web font is Lato 400 and 700, so weights differ slightly from Bitwig's. Half-pixel lines show
on a Retina display only. The shape of ticks, arrows, knob pointers and knob arcs was not measured.
{: .fn}

Hover and pressed looks were not captured for any control but the menu row: the hover captures show no change on
a button, and no pressed state was captured. What is known comes from the program code of 6.1.10, not from
pixels: a toggle icon is "Normal Toggle Icon" `#9e9e9e` at rest, "Mouse Over Toggle Icon" `#bababa` under the
mouse, "Pressed Toggle Icon" `#858585` while held and "Active Toggle Icon (Playing)" `#dedede` when on. For a
pressed button the code holds a face key, "Pressed button background", and a shape named "Pressed Button" with
the same outline and radius and no inner lines. Which widgets use these keys and that shape was not followed in
the code and not checked on screen. Disabled looks were not captured either.

## Button

A raised control with a centred label, in title case.

<div class="stage"><span class="bw-btn" style="width:151px">Show Help</span><span class="bw-btn on" style="width:81px">Auto</span></div>

| Part | Value |
|---|---|
| Height | 21 px |
| Width | Set by the layout, not by the label: 151 px, 91 px, 81 px seen |
| Outline | 1 px, "Button stroke" `#282828` |
| Top highlight | 0.5 px under the top outline, "Knob Emboss Highlight" `#ffffff3c`. Sampled `#898989` on grey, `#ffa84e` on orange |
| Bottom shadow | 0.5 px above the bottom outline, "Knob Emboss Shadow" `#0000003c`. Sampled `#414141` on grey |
| Fill | "Button background" blended with the surface behind, then a vertical gradient: brightness +0.05 at the top, -0.025 at the bottom. Sampled `#646464` to `#545454` on Grey 3. See [Colour](colour.md#controls) |
| Corner radius | 3 px measured at the outer edge. The code gives the shape a radius of 2.5 and a stroke of 1 |
| Label | Text box 13 px high, centred. Cap height 7.5 px |
| Gap to a neighbouring button | 3 px |

States captured: off, and on (the lit "Auto" button: sampled gradient `#ff8d17` to `#fa8a17`, which is
"Accent (default)" `#ff8713` at that contrast, with "Dark Text"). Native way: a button added through the
Inspector or Settings framework is Bitwig's own.

Tree: sizes. Pixels: strokes, fill, radius. Four buttons. Code: the keys of the fill, the outline and the two
inner lines, the gradient amounts, radius 2.5, stroke 1.
{: .fn}

### U1. Make a button a raised control 21 high

**Should**

The outline, the highlight and the gradient are what tells a user that something can be pressed.

- **Do:** draw the 1 px outline, the top highlight and the radius of 3 px, and centre the label.
- **Don't:** make a flat coloured rectangle a button, or size it from its label.

**Example:** "Show Help" in the Inspector is 151 × 21 px: its width is the panel's content width.

## Toolbar button

The large buttons of the top toolbar: an upper case label or an icon. A corner triangle marks a menu.

<div class="stage g5"><span class="bw-hrow" style="gap:8px"><span class="bw-tbtn menu">File</span><span class="bw-tgroup"><span class="bw-tbtn menu">Play</span><span class="bw-tbtn"><i class="bw-ico" style="width:17px;height:17px" title="play icon"></i></span><span class="bw-tbtn"><i class="bw-ico" style="width:17px;height:17px" title="stop icon"></i></span><span class="bw-tbtn"><i class="bw-ico" style="width:17px;height:17px" title="record icon"></i></span><span class="bw-tbtn"><i class="bw-ico" style="width:25px;height:19px" title="automation icon"></i></span></span></span></div>

| Part | Value |
|---|---|
| Box | 41 × 37 px |
| Outline and top highlight | 1 px and 0.5 px |
| Corner radius | 3 px. The corner that holds the menu triangle is square |
| Menu triangle | Right-angled, legs of 8 px, inside the outline, light grey. Its hit box is 13 × 13 px |
| Label | Upper case, cap height 7.5 px, centred |
| Icon box | 17 × 17 px (play, stop, record), 25 × 19 px (automation, overdub) |
| Group | Neighbours overlap by 1 px and share that line. Inner corners square, outer ends 3 px |
| Gap between groups | 8 px |
| Toolbar strip | 41 px high, buttons inset 2 px from its top |

States captured: off only. The fill was not sampled on its own; the sample uses the plain button's. Native way:
an action registered through the frameworks gets its button from Bitwig.

Tree: boxes, gaps. Pixels: strokes, radii, triangle. FILE, PLAY, ADD, EDIT.
{: .fn}

### U2. Group toolbar buttons that belong together

**Should**

A group reads as one unit because its buttons share their borders. Loose buttons at the same distance read as
unrelated.

- **Do:** overlap grouped buttons by 1 px, square the inner corners and leave 8 px between groups.
- **Don't:** mark a menu with a text arrow. Bitwig uses the corner triangle.

**Example:** the PLAY group is five buttons, each 41 px wide, 40 px apart. FILE stands alone, 8 px to its left.

## Toggle

An icon toggle with a label: a disc that is lit when on.

<div class="stage"><span class="bw-hrow" style="gap:14px"><span class="bw-tog"><i class="bw-disc" title="power icon in a lit disc"></i>Enable</span><span class="bw-tog"><i class="bw-disc" title="chip icon in a lit disc"></i>Active</span></span></div>

| Part | Value |
|---|---|
| Height | 21 px |
| Disc, as drawn | 17 px across. Its box in the widget tree is 15 px: the drawing is 1 px larger on every side |
| Disc to label | 7 px in the tree; 6 to 7 px from the drawn disc to the ink (instances disagree) |
| Label | Text box 13 px high, ends at the toggle's right edge |
| Gap between two toggles | 14 px |

States captured: on only (lit disc in "Accent (default)"). The off look was not captured. Native way: a toggle
added through the Inspector framework is Bitwig's own.

Tree: boxes, gaps. Pixels: disc. Enable, Active.
{: .fn}

### U3. Show a toggle as a lit disc with its label

**Should**

The disc carries the state and the label says what it switches. Colour is not the only sign: the icon sits in
the disc ([L5](look.md#l5-never-show-state-by-colour-alone)).

- **Do:** light the disc with "Accent (default)" when on, and put the label right after it.
- **Don't:** show on and off by the colour of the label alone.

**Example:** "Enable" and "Active" in the Inspector are two such toggles in one row, 14 px apart.

## Segmented group

A few exclusive choices in one raised control. The selected cell is lit.

<div class="stage"><span class="bw-seg" style="width:185px"><span class="on">Peak/RMS</span><span>K-20</span></span><span class="bw-seg dim"><span>Never</span><span>Note on</span><span class="on">Always</span></span></div>

| Part | Value |
|---|---|
| Height | 21 px |
| Cell | 51 × 21 px with three cells in the Inspector, 93 × 21 px with two in Settings |
| Cells | Overlap by 1 px; one 1 px line divides them |
| Outline and top highlight | 1 px and 0.5 px |
| Corner radius | 3 px on the outer corners only |
| Label | Text box 13 px high, centred in its cell |
| Caption above the group | Box 16 px high, 3 px above the group |

States captured: in Settings, off (the button gradient) and selected ("Accent (default)" with "Dark Text"). In
the Inspector a dimmed variant: outline and dividers sampled `#323232`, off cells sampled `#404040` to
`#454545`, selected cell sampled `#61503f`, a dimmed orange. The label colours of the dimmed variant were not
sampled. Native way: a choice added through the Inspector or Settings framework is Bitwig's own.

Tree: sizes. Pixels: strokes, radius, colours. Five groups. Code: the default style of a button group has a gap
of -1 between its buttons (the 1 px overlap), square inner corners, and tries to keep its buttons the same
length.
{: .fn}

### U4. Use a segmented group for a few exclusive choices

**Should**

Two or three choices that exclude each other are all visible at once in a segmented group. A dropdown hides
them behind a click.

- **Do:** give every cell the same width and light exactly one.
- **Don't:** use it for on and off (that is a toggle), or for a long list (that is a dropdown).

**Example:** "Never / Note on / Always" under Retrigger is one group 151 px wide with three cells of 51 px.

## Numeric field

A value box. In the Inspector it is a flat dark box; in Settings it is a light, raised, editable field.

<div class="stage"><span class="bw-row">Voices<span class="bw-num">16</span></span><span class="bw-num light">57</span></div>

| Part | Value |
|---|---|
| Box | 42 × 21 px |
| Dark box | No stroke, flat fill, radius 2.5 px. Value centred |
| Dark fill | "Grey Display Background" `#1d1d1d`, drawn opaque. "Display Background" `#1c1c1c` is the other candidate, see [Colour](colour.md#surfaces) |
| Light box | 1 px outline in "Button stroke", fill "Field background" `#d1d1d1`, radius 3 px. Value right-aligned |
| Digits | Height 7.5 px |
| Row | Label at 8 px from the panel edge, box at the right, 5 px from the panel edge |
| Inspector value line | A smaller box, 45 × 17 px |

States captured: at rest only. The digits are orange in the dark box and dark in the light one; their keys are
not established. Native way: a number added through the Inspector or Settings framework is Bitwig's own field,
with Bitwig's own drag ([K7](input.md#k7-make-the-mouse-behave-as-in-bitwig)).

Tree: boxes. Pixels: fill, radius, alignment. Three Inspector and three Settings boxes.
{: .fn}

### U5. Show a value in a flat dark box

**Should**

In a dark panel a value sits in a sunken box without an outline. The outline is kept for what can be pressed.

- **Do:** use the 42 × 21 px box with a radius of 2.5 px and centre the value.
- **Don't:** outline it, or let its width follow the number.

**Example:** the boxes of "Voices" (16), "Voice Stacking" (Off) and "Steal fade time" (10) are all 42 × 21 px.

## Text field

A sunken field for a name or a search.

<div class="stage"><span class="bw-text">User-defined name</span><span class="bw-search"><i class="bw-ico" style="width:17px;height:11px" title="search icon"></i><span style="width:158px"></span><i class="bw-ico" style="width:13px;height:13px" title="clear icon"></i></span></div>

| Part | Value |
|---|---|
| Box | 151 × 21 px in the Inspector; the browser's search field is 204 × 21 px |
| Stroke | None |
| Fill | Text field: "Display Background" `#1c1c1c`. Search field: Grey 0 `#0f0f0f` |
| Corner radius | 2.5 px |
| Text area | Inset 3 px from the left and 2 px from the top, 17 px high |
| Placeholder | Italic, "Subtle Light Text" |
| Search field parts | Icon box 17 × 11 px at 5 px from the left, 2 px gap, input 158 × 17 px, clear button 13 × 13 px at 7 px from the right |

States captured: empty with placeholder. Focus and typed text were not captured. Native way: a text field added
through a framework is Bitwig's own, with its own editing keys.

Tree: boxes. Pixels: fill, radius. One text and one search field.
{: .fn}

### U6. Leave a text field flat and without an outline

**Should**

A text field is a sunken area, darker than its panel. An outlined light box looks like a web form.

- **Do:** fill it with "Display Background", round it by 2.5 px, and show an italic placeholder in "Subtle Light
  Text".
- **Don't:** outline it, or put a label inside it that stays while typing.

**Example:** the Inspector's name field is 151 × 21 px and shows "User-defined name" in italics.

## Dropdown

A raised control that opens a popup list. A small down arrow at the right marks it.

<div class="stage"><span class="bw-dd" style="width:151px">English</span></div>

| Part | Value |
|---|---|
| Height | 21 px |
| Width | Set by the layout: 373 px, 151 px, 47.5 px seen |
| Outline, highlight, fill, radius | As the plain button: 1 px, 0.5 px, the grey gradient, 3 px |
| Label | Left-aligned, 6 px from the left edge (4 px on one instance), text box 13 px high |
| Arrow | Down triangle 5 × 3 px, 4 px from the right edge, 9 px from top and bottom. Its box in the tree is 7 × 7 px |

States captured: closed, at rest. The open list is [Popup list](#popup-list). Native way: a choice added through
the Inspector or Settings framework is Bitwig's own.

Tree: boxes. Pixels: strokes, radius, arrow. Four dropdowns.
{: .fn}

### U7. Mark a dropdown with the small down arrow

**Should**

Without the arrow a dropdown is a button, and the user expects it to act instead of opening a list.

- **Do:** left-align the current choice and put the arrow at the right edge.
- **Don't:** centre the label as on a button, or use a large chevron.

**Example:** the Language dropdown in Settings reads "English" at 6 px from its left edge, with the arrow 4 px
from the right.

## Checkbox

A disc with a tick, and a label. It is round, like the toggle.

<div class="stage g5"><span class="bw-tog"><i class="bw-disc tick"></i>Steal same key</span><span class="bw-tog"><i class="bw-disc off"></i>Absolute mouse mode</span></div>

| Part | Value |
|---|---|
| Row height | 21 px |
| Disc, as drawn | 17 px across, checked and unchecked. Its box in the widget tree is 11 px |
| Checked | Orange disc with a dark tick |
| Unchecked | Dark grey disc, no tick. Its colour was not sampled |
| Disc to label | 6 px from the drawn disc to the ink; 9 px between the tree boxes |

States captured: checked and unchecked. In the sample the checked disc is "Accent (default)" and the unchecked
one "Checkbox background", a run-time key that is unconfirmed for it. Native way: an on/off setting added through
the Settings or Inspector framework is Bitwig's own.

Tree: row. Pixels: discs. Five checkboxes.
{: .fn}

### U8. Draw a checkbox as a disc with a tick

**Should**

Bitwig's checkbox is round. A square box with a cross belongs to another program. The tick, not the colour
alone, carries the state.

- **Do:** draw a 17 px disc, lit with a dark tick when checked and dark without one when not.
- **Don't:** draw a square box.

**Example:** "Steal same key" in the Inspector and "Show loop region" in Settings are the same control.

## Slider with value box

A sunken track with a filled part, and the value in a box beside it.

<div class="stage"><span class="bw-hrow"><span class="bw-slider"><i style="width:57%"></i></span><span class="bw-num light">57</span></span></div>

| Part | Value |
|---|---|
| Track box | 140 × 21 px |
| Dark frame | 2 px on every side, so the inner slider is 136 × 17 px. "Display Background" |
| Filled part | Sampled `#69431d`, a dim orange. Key not established |
| Value line | 1.5 px wide at the end of the filled part, "Accent (default)" |
| Empty part | As the frame |
| Track corner radius | 2.5 px |
| Gap to the value box | 3 px |
| Value box | 42 × 21 px, the light field of [Numeric field](#numeric-field) |

States captured: at rest only. Native way: a ranged setting added through the Settings framework is Bitwig's
own slider.

Tree: boxes. Pixels: frame, colours, radius. The four Contrast sliders in Settings.
{: .fn}

### U9. Pair a slider with its value box

**Should**

The track shows roughly where the value is; the box shows the number and lets the user type it.

- **Do:** put the 42 px value box 3 px to the right of the track, and end the fill with the accent line.
- **Don't:** show a slider without its number, or draw a round handle.

**Example:** "Midtones" in Settings is a track of 140 px, a gap of 3 px and a box of 42 px that reads 57.

## Section header

The bar that names a block of the Inspector, and the label with a divider that names a block of Settings.

<div class="stage g2"><div class="bw-panel"><div class="bw-head">Device</div><div class="bw-card"><span class="bw-btn">Show Help</span><div class="bw-text">User-defined name</div><div class="bw-hrow" style="gap:14px;padding-left:14px"><span class="bw-tog"><i class="bw-disc"></i>Enable</span><span class="bw-tog"><i class="bw-disc"></i>Active</span></div></div><div class="bw-card"><div class="bw-row">Voices<span class="bw-num">16</span></div><div class="bw-cap">Retrigger</div><div class="bw-seg dim"><span>Never</span><span>Note on</span><span class="on">Always</span></div></div></div><div class="bw-set"><div class="bw-setrow"><span>Contrast</span><span>Midtones</span><span class="bw-hrow"><span class="bw-slider"><i style="width:57%"></i></span><span class="bw-num light">57</span></span></div><div class="bw-div"></div><div class="bw-setrow"><span>View</span><span class="bw-tog"><i class="bw-disc tick"></i>Show loop region</span></div></div></div>

| Part | Value |
|---|---|
| Inspector header bar | 157 × 18.5 px box; the visible band from the panel top to the first card is 22.5 px |
| Its text | Upper case, centred, text box 12.5 px high, cap height 7.5 px |
| Its colour | The band is the panel frame, Grey 5 |
| Section card | Grey 3, square corners, 2 px from the frame and from the next card |
| Inside a card | Content 3 px from the card's edge, rows 3 px apart |
| Panel | 161 px wide, outer corner radius 3.75 px |
| Settings label column | 185 px wide; text box 13 px high, 4 px from the top of its 21 px row |
| Settings control column | 373 px wide, 3 px after the label column |
| Settings divider | 1 px high, 561 px wide, Grey 5, with 8 px above and below |

States captured: at rest. The style of the header text is not established. Native way: a block added through the
Inspector framework gets Bitwig's header and card; a section added through the Settings framework gets its label
and divider.

Tree: boxes. Pixels: band, radii, divider.
{: .fn}

### U10. Head a section with Bitwig's own bar or label

**Should**

The Inspector separates blocks by cards with a centred upper case bar, Settings by a label at the left and a
thin divider. The user finds a block by that pattern.

- **Do:** in the Inspector use the centred upper case bar and one card per block; in Settings a label in the
  left column and a 1 px divider between blocks.
- **Don't:** use bold headings, boxes with titles in the outline, or a larger font.

**Example:** the Inspector's "DEVICE" bar is 18.5 px high above a card that starts with "Show Help". In Settings,
"Contrast" sits in the 185 px label column with its sliders in the control column.

## Inspector row

A parameter row of the Inspector: a title line with the label at the left, and for some an extra value line.

<div class="stage g2"><div class="bw-panel"><div class="bw-card" style="padding:0"><div class="bw-prow">Pressure<i class="bw-ico" style="width:19px;height:23px" title="modulation button"></i></div><div class="bw-prow">ADSR<i class="bw-ico" style="width:19px;height:23px" title="modulation button"></i></div><div class="bw-vline"><span class="bw-num line">0.320</span></div></div></div></div>

| Part | Value |
|---|---|
| Title line | 23 px high |
| Row without a value line | 26 px high at a pitch of 25 px: rows overlap by 1 px |
| Row with a value line | 43 px high |
| Label | 9 px from the panel edge, text box 12.5 px high |
| Modulation button | Box 19 × 23 px at the right, 9 px from the panel edge |
| Value line | 17 px high, with a value box of 45 × 17 px |
| Plain label and value row | Label at 8 px, a 42 × 21 px box at the right, 5 px from the panel edge |

States captured: at rest. Native way: a row added through the Inspector framework is laid out by Bitwig.

Tree: seven parameter rows, three label and value rows.
{: .fn}

### U11. Put the label left and the value right

**Should**

Every Inspector row reads the same way: name at the left edge, value or button at the right edge. The eye runs
down two straight columns.

- **Do:** start labels at the same inset and end value boxes at the same right edge.
- **Don't:** centre a row, or put the label above its value when the panel is wide enough.

**Example:** "Voices", "Voice Stacking" and "Steal fade time" start at 8 px, and their boxes all end 5 px from
the panel's right edge.

## Tab row

The large tabs at the top of the Settings window.

<div class="stage"><div class="bw-tabs"><span class="on">Settings</span><span>Packages</span><span>Help</span></div></div>

| Part | Value |
|---|---|
| Tab cell | 185 × 61 px |
| Pitch | 187 or 187.5 px (instances disagree) |
| Label | Upper case, text box 29 px high, 16 px from the cell top, starting at the cell's left edge. Cap height 17 px |
| Selected | Label `#ffffff` |
| Unselected | Label sampled `#969696`. No underline and no background change |
| Divider under the row | 1 px high, Grey 5 |
| Close button | 25 × 25 px hit box |

States captured: selected and unselected. The font style of the labels is not established; the sample sets Lato
at 24 px to reach the measured cap height. "Color of unselected tabs" is a run-time key for a tab background,
but this row has none. Native way: a mod does not add a tab here; it adds a section to a Settings page through
the Settings framework.

Tree: cells. Pixels: cap height, colours. SETTINGS, PACKAGES, HELP.
{: .fn}

### U12. Mark the selected tab by its text colour only

**Should**

Bitwig's large tabs have no underline, pill or box. The selected one is simply white among grey ones.

- **Do:** keep the tabs in one row at the same size and change only the label's colour.
- **Don't:** add an underline or a filled background to the selected tab.

**Example:** in Settings, SETTINGS is white while PACKAGES and HELP are grey, above one 1 px divider.

## Popup list

The list a dropdown opens: rows, group headers in upper case and separators.

<div class="stage"><div class="bw-menu" style="width:218px"><div class="bw-mhead">Preset Pages</div><div class="bw-mi"><i class="bw-ico" title="page icon"></i>Perform</div><div class="bw-mi"><i class="bw-ico" title="plus icon"></i>Add New Page</div><div class="bw-mhead">Device Pages</div><div class="bw-mi"><i class="bw-ico" title="page icon"></i>Default</div><div class="bw-msep"></div><div class="bw-mi"><i class="bw-ico" title="wrench icon"></i>Open Remote Controls Editor</div></div></div>

| Part | Value |
|---|---|
| Window | 218 × 154 px on the measured list |
| Rows from the window edge | 3 px left, right and top |
| Item row | 25 px high, text box 15.5 px, cap height 10 px |
| Group header row | 19.5 px high, orange upper case text, 8 px from the panel edge |
| Separator row | 9 px high with one thin line |
| Icon cell | 21 px wide, starting 7 px from the panel edge. Text starts at 31 px from the panel edge |
| Fill and outline | "Menu background" `#3f3f3f`, outline "Menu stroke" `#272727` |
| Text | "Menu text" `#ffffff`, style Menu 13 |
| Corners | Square |

States captured: at rest. The key of the orange header text is not established; the sample uses
"Accent (default)". Whether the list has a shadow is unknown. Native way: the list of a dropdown built through a
framework is Bitwig's own.

Tree: rows. Pixels: edge, separator.
{: .fn}

### U13. Group a long list with headers and separators

**Should**

A flat list of many items has to be read from the top. Headers and separators let the user jump to the right
group.

- **Do:** name groups with the small upper case header and split unrelated items with a 9 px separator row.
- **Don't:** indent items to show groups, or use empty rows as spacing.

**Example:** the remote controls page list has the headers PRESET PAGES and DEVICE PAGES and one separator above
"Open Remote Controls Editor".

## Context menu

The right-click menu: icon, label and shortcut per row, with separators between groups.

<div class="stage"><div class="bw-menu" style="width:253px"><div class="bw-mi"><i class="bw-ico" title="tick icon"></i>Track active</div><div class="bw-msep"></div><div class="bw-mi"><i class="bw-ico" title="edit icon"></i>Open in Editor<kbd>Enter</kbd></div><div class="bw-msep"></div><div class="bw-mi"><i class="bw-ico" title="rename icon"></i>Rename<kbd>⌘R</kbd></div><div class="bw-msep"></div><div class="bw-mi hover"><i class="bw-ico" title="merge icon"></i>Merge Duplicate Patterns</div><div class="bw-msep"></div><div class="bw-mi"><i class="bw-ico none"></i>Add Track</div></div></div>

| Part | Value |
|---|---|
| Window | 253 px wide on the measured track menu |
| Rows from the window edge | 3 px left, right and top, of which 1 px is the outline and 2 px are fill |
| Item row | 25 px high |
| Separator row | 9 px high; its line is "Menu separator" `#8c8c8c`, one device pixel thick, 10 px from each window edge |
| Icon | 21 × 21 px box in a cell that starts 7 px from the panel edge |
| Label | Starts 31 px from the panel edge. Text box 15.5 px, cap height 10 px |
| Shortcut | Right-aligned, ending 8 px from the panel's right edge, in "Menu Icon" `#c3c3c3` |
| Fill, outline, corners | "Menu background", 1 px "Menu stroke", square |
| Hovered row | 25 px high, inset 3 px from the window edge, radius 5 px, fill sampled `#c8c8c8`, label `#3f3f3f` |
| Colour strip row | 53 px high, swatches 19 × 15.5 px at a pitch of 20 px |
| Edit row (CUT, COPY, ...) | 39 px high, tiles 37 × 39 px with a 21 px icon and an upper case label |

States captured: at rest and hovered. The hovered row turns light and its label dark; the key of that fill is not
established. Whether the menu has a shadow is unknown. Native way: items added through the menus framework are
rows of Bitwig's own menu.

Tree: rows, insets. Pixels: outline, separator, hover fill, radius. One hovered row.
{: .fn}

### U14. Keep menu rows 25 high with the shortcut at the right

**Should**

A menu is scanned down its left edge for the label and across to the right for the key. Both columns have to be
straight.

- **Do:** keep the icon cell even for rows without an icon, right-align shortcuts, and separate groups with the
  9 px row.
- **Don't:** put the shortcut in the label, or tint a row to make it stand out.

**Example:** in the track menu "Open in Editor" starts at the same inset as "Track active", and its shortcut
"Enter" ends 8 px from the panel's right edge.

## Browser row

A row of a dark list: icon, label, and a chevron where the row opens further.

<div class="stage g5"><div class="bw-list"><div style="flex:1"><div class="bw-brow"><i class="bw-ico" title="device icon"></i>Amp<span class="bw-chev"></span></div><div class="bw-brow"><i class="bw-ico" title="device icon"></i>Arpeggiator<span class="bw-chev"></span></div><div class="bw-brow"><i class="bw-ico" title="device icon"></i>Audio Receiver</div></div></div></div>

| Part | Value |
|---|---|
| Row | 23 px high at a pitch of 23 px; 215 px wide in the browser |
| Background | Grey 0 `#0f0f0f` |
| Icon | Box 23 × 23 px, 8 px from the row's left edge; the drawn icon is 17 × 17 px |
| Label | 5 px after the icon box, text box 13 px high, 5 px from the row top. "Dark tree text" `#ffffff` |
| Chevron | Button 21 × 21 px, 12 px from the panel edge; the drawn chevron is 5 × 8 px |

States captured: at rest. A selected row was not on any screenshot: the run-time keys are
"Dark tree background (selected)" `#387097` and, when the list has no focus,
"Dark tree background (standby selected)" `#2c3b45`, going by the key names only. Native way: content shown through
Bitwig's own browser or lists is drawn by Bitwig.

Tree: boxes. Pixels: icon, chevron. Six rows.
{: .fn}

### U15. Keep list rows 23 high with icon then label

**Should**

Lists are dense in Bitwig: 23 px rows without gaps. Taller rows show fewer items and look like another
program's list.

- **Do:** put a 17 px icon in a 23 px box, the label 5 px after it, and a chevron at the right only where the
  row opens something.
- **Don't:** add gaps or lines between rows, or a chevron on a row that opens nothing.

**Example:** "Amp" and "Arpeggiator" in the device browser are 23 px rows with a chevron; a row without
sub-items has none.

## Scrollbar

Two kinds were on screen: the thin scrollbar of a list, and the arranger's overview bar with its zoom strip.

<div class="stage g5"><div class="bw-list" style="width:auto"><div class="bw-vscroll" style="height:69px"><i></i></div></div><div class="bw-hscroll" style="width:24em"><i style="width:60%"></i></div><div class="bw-zoom"><i class="bw-ico" title="left arrow"></i><i></i><i class="bw-ico" title="right arrow"></i></div></div>

| Part | Value |
|---|---|
| List scrollbar track | 12 px wide. No track is drawn: it has the list's colour |
| List scrollbar thumb | 4 px wide, at the track's right edge, flat, no stroke, square at the measured size of 4 × 8 px. Its colour equals Grey 4 |
| Overview bar | 29 px high. Background Grey 2 with a sampled `#1f1f1f` line at top and bottom |
| Overview thumb | 29 px high, 1 px outline sampled `#666666`, fill sampled `#404040`, radius 3.25 px |
| Zoom strip | 318 × 21 px, end buttons 21 × 21 px, thumb drawn 90.5 × 17 px, sampled `#555555`, square |

States captured: at rest. The run-time theme has scrollbar keys ("Scrollbar", "Modern Scrollbar Handle
(active)" and others); which one each of these bars uses is not established. The radius of a list thumb at
larger sizes is unknown. Native way: a scrolling area made through Bitwig's own containers gets Bitwig's
scrollbar.

Tree: boxes. Pixels: colours, radius. One list scrollbar.
{: .fn}

### U16. Keep a list scrollbar thin and flat

**Should**

In a list the scrollbar is a 4 px thumb with no visible track. It takes no attention until it is needed.

- **Do:** reserve 12 px for it and draw only the thumb.
- **Don't:** draw a wide track with arrows, or let the system's scrollbar show through.

**Example:** the browser's scrollbar is a 12 px column in the list's own colour with a 4 px thumb at its right
edge.

## Track header

The header of an arranger track: colour strip, icon, name, three buttons, volume and meter.

<div class="stage g2"><div class="bw-track"><i style="--c:#e6bc53"></i><div><i class="bw-ico" style="width:17px;height:15px" title="track type icon"></i><span class="name">Track 1</span><span><span class="bw-tb3"><span class="rec" title="record arm, lit"></span><span>S</span><span>M</span></span><span class="bw-num vol">−9.0 dB</span></span><i class="bw-ico bw-meter" title="level meter"></i></div></div><div class="bw-track"><i style="--c:#a5c451"></i><div><i class="bw-ico" style="width:17px;height:15px" title="track type icon"></i><span class="name">Track 2</span><span><span class="bw-tb3"><span title="record arm"></span><span class="solo">S</span><span>M</span></span><span class="bw-num vol">−12.0 dB</span></span><i class="bw-ico bw-meter" title="level meter"></i></div></div></div>

| Part | Value |
|---|---|
| Row | 43 px high at a pitch of 44 px. The header column is 200 px wide |
| Colour strip | 15 px wide, then 1 px gap to the body |
| Body | Fill not settled: one source gives the panel frame colour (Grey 5), another reads a darker background behind the volume field. The sample uses Grey 5. Content box 179 × 37 px, inset 1 px left and 3 px top |
| Track icon | Box 17 × 15 px |
| Name area | 58 × 33 px, 3 px after the icon |
| Buttons | Three, 25.5 px, 25.5 px and 26 px wide and 17 px high, overlapping by 1 px: 75 px together. Icon box 15 × 15 px |
| Button stroke | 1 px "Button stroke", 0.5 px top highlight. Outer left corners about 3 px, inner corners square; the right end fits 2.7, 0.9 and 2.3 on three tracks |
| Volume field | 75 × 17 px, 3 px below the buttons, fill sampled `#383838`, radius 2.25 px. Value right-aligned |
| Meter | 15 × 37 px at the right, 3 px from the edge |

States captured: record arm lit ("Record button color" `#ec0808`) and solo lit (sampled `#d2c904`, key not
established). No lit mute was on any screenshot. Native way: this is Bitwig's own surface. A mod does not draw a
track header.

Tree: boxes. Pixels: strokes, radii, colours. Six tracks.
{: .fn}

### U17. Leave the track header to Bitwig

**Should**

The track header is where users arm, solo and mute by position, without looking. A copy of it that differs by a
pixel or a state breaks that habit.

- **Do:** show track state in your own panel with the same order, the same letters S and M and the track's
  colour.
- **Don't:** draw over Bitwig's track header or reorder its buttons
  ([P3](place.md#p3-put-mod-rows-below-bitwig-rows)).

**Example:** each track header has its three buttons in a group of 75 px with the volume field of the same width
right below it.

## Device frame

A device in the device panel: a rounded frame with a vertical header strip on its left.

<div class="stage g0"><div class="bw-chain" style="padding:0"><i class="bw-slot bw-ico" title="slot between devices"></i><div class="bw-device"><i title="header strip: power button and vertical name"></i><div><div class="bw-kcell"><div class="bw-knob"><i></i></div>Pitch</div><div class="bw-kcell"><div class="bw-knob" style="--v:20%;--a:-40deg"><i></i></div>Attack</div><div class="bw-kcell"><div class="bw-knob" style="--v:28%;--a:-25deg"><i></i></div>Release</div></div></div><i class="bw-slot bw-ico" title="slot between devices"></i></div></div>

| Part | Value |
|---|---|
| Device | 219 px high; its width follows its content (321.5 px and 809 px seen) |
| Header strip | 27 px wide at the left, with content 21 × 213 px inset 3 px. Its name is written vertically, in upper case |
| Header strip colour | Equals "Device Header (selected)" `#646464` on screen. Not confirmed by other evidence |
| Frame | Grey 5: 3 px at the top, 3.5 px at the bottom, 3 px at the right, 3 px between strip and body |
| Body fill | Equals "Grey Display Background" `#1d1d1d` drawn opaque. Not confirmed by other evidence |
| Outer corner radius | 8 px |
| Chain background | Grey 0 |
| Slot between devices | 21 px wide, no gap to the device |
| Chain top inset | 12 px |

States captured: one look. Both devices on screen matched it; a selected and an unselected device were not told
apart. Native way: this is Bitwig's own surface. A mod does not draw a device frame around its panel.

Tree: boxes. Pixels: frame, colours, radius. Two devices.
{: .fn}

### U18. Do not frame your panel as a device

**Should**

The frame with the strip on its left means a device in the chain: it can be moved, switched off and saved. A
panel that only looks like one promises all that.

- **Do:** use the device look only for something that is a device in the chain.
- **Don't:** borrow the frame, the strip or the 8 px corners to decorate a panel.

**Example:** a device is 219 px high with a 27 px strip at its left, and the next device follows after a slot of
21 px.

## Knob

A round knob with a value ring around it and its label below.

<div class="stage" style="background:#1d1d1d"><div class="bw-kcell"><div class="bw-knob"><i></i></div>Pitch</div><div class="bw-kcell" style="margin-left:-18px"><div class="bw-knob" style="--v:20%;--a:-40deg"><i></i></div>Attack</div></div>

| Part | Value |
|---|---|
| Box | 45 × 45 px at a pitch of 52 px |
| Body | 33 px across, outline to outline. Gradient sampled `#a3a3a3` to `#5b5b5b`; outline "Knob Stroke" `#232323`, one device pixel |
| Value ring | 44 px across (1 px less than the box), solid core 1.5 px, 2.5 px with anti-aliasing, 3 px from the body |
| Ring colours | Value arc "Knob Value Color" `#ff7d0f`; the rest of the ring sampled `#696969` |
| Pointer | Equals "Knob Line" `#f2f2f2` on screen |
| Label | Text box 13 px high, its top 40 px below the top of the knob box, so it overlaps the box by 5 px. Centred |
| Body to label ink | 4 px |

The ring starts at 130° and spans 280°, so it ends at 410° (50°): the angle of the value is 130° + 280° × value,
with the value from 0 to 1. Angles run clockwise from the 3 o'clock direction, so the gap of 80° is at the
bottom. The knob in this table is the size the code calls large; all five sizes are on
[Metrics](metrics.md#knob-sizes).

States captured: at rest, with different values.
Native way: a knob that Bitwig builds for a parameter is its own, with its own drag, automation and modulation
([K7](input.md#k7-make-the-mouse-behave-as-in-bitwig)).

Tree: box, label. Pixels: body, ring, colours. Three knobs. Code: ring angles, the size table.
{: .fn}

### U19. Give a knob its value ring and a label

**Should**

The ring shows the value at a glance and the label below says what it is. A bare knob shows neither.

- **Do:** draw the value arc in "Knob Value Color" on a grey ring, and centre a short label under the knob.
- **Don't:** use a knob for a choice between a few named options. That is a segmented group or a dropdown.

**Example:** "Pitch", "Attack" and "Release" are 45 px knob boxes 52 px apart, each with its label 4 px under
the body.

## Transport display

The dark rounded display in the middle of the toolbar: tempo, time signature, position and time.

<div class="stage g5"><div class="bw-transport"><div style="padding-left:5px"><i class="bw-ico" title="status icons"></i><i class="bw-ico" title="status icons"></i></div><div><span>250.00</span><span>4/4</span></div><div><span>31.1.1.50</span><span>0:28.830</span></div><div></div></div></div>

| Part | Value |
|---|---|
| Box | 454.5 × 41 px, no stroke |
| Fill | "Display Background" `#1c1c1c`, on the toolbar's Grey 5 |
| Corner radius | 8 px |
| Section separator | 1 px wide, full height, Grey 5 |
| Section padding | 8 px after a separator, 7 px before the next |
| Content | Two rows 17 px high with a gap of 2 px, or two rows of 21 px sharing 1 px |
| Value text | Blue. Close to "Accent (hitech)" `#3ebaff`, which is unconfirmed |

States captured: one, while stopped. The face of the numbers is not established, see [Type](type.md). Native
way: this is Bitwig's own surface. A mod does not add to it or copy it
([K6](input.md#k6-leave-the-transport-alone)).

Tree: boxes. Pixels: fill, radius, separators.
{: .fn}

### U20. Keep the transport look for the transport

**Should**

Blue numbers in a dark rounded display mean Bitwig's transport: tempo, position, time. The same look somewhere
else reads as a second transport.

- **Do:** show your own numbers in an ordinary value box.
- **Don't:** copy the blue display for a counter or a clock of your own.

**Example:** the display is 454.5 × 41 px with a radius of 8 px, split by 1 px separators into sections of two
17 px rows.

## Status bar

The bar at the bottom of the window: icon buttons, the view switch and hints.

<div class="stage" style="padding:0"><div class="bw-status"><span class="bw-ib"><i class="bw-ico" title="info icon"></i></span><em></em><span class="bw-view"><span class="on">Arrange</span><span>Mix</span><span>Edit</span></span><em></em><span class="bw-ib"><i class="bw-ico" title="panel icon"></i></span><span class="bw-ib"><i class="bw-ico" title="panel icon"></i></span><span class="bw-ib"><i class="bw-ico" title="panel icon"></i></span></div></div>

| Part | Value |
|---|---|
| Bar | 33 px high, Grey 3, content 8 px from each end |
| View switch | 125.5 × 21 px. Cells as wide as their labels: ARRANGE 58 px, MIX 27 px, EDIT 30.5 px, 5 px apart |
| Cell label | Upper case, 3 px from the cell's left edge, text box 13 px high. Cap height 7.5 to 8.5 px (instances disagree) |
| Selected view | Label in "Accent (default)". The cells have no fill, stroke or radius of their own |
| Other views | Label in "Medium Light Text" |
| Separator | A line 2 × 17 px in a cell 2 × 33 px |
| Icon button | 25 × 33 px with a 19 × 19 px icon, at a pitch of 27 px |

States captured: one view selected. The colour of the separator line was not sampled. Native way: a panel
registered through the Panels framework gets its button in this bar from Bitwig.

Tree: boxes. Pixels: colours.
{: .fn}

### U21. Mark the active view by its label colour

**Should**

The view switch has no boxes: the active view is the one written in the accent colour. A filled button would be
the loudest thing in the bar.

- **Do:** keep bar buttons flat, and light the label or the icon of what is showing.
- **Don't:** add a filled or outlined button to the status bar.

**Example:** with the arranger showing, ARRANGE is in "Accent (default)" while MIX and EDIT are in "Medium Light
Text".

## Mixer strip

One channel of the mixer: name, sends, buttons, pan, volume, meter and fader.

<div class="stage" style="background:#5a5a5a"><div class="bw-strip"><div class="name" style="--c:#e6bc53">Track 1</div><div class="sends"><span class="bw-btn">FX 1</span><i class="bw-ico" title="send knob"></i></div><div class="body"><span class="bw-tb3 mix"><span class="rec" title="record arm, lit"></span><span>S</span><span>M</span></span><div class="bw-pan"><i></i></div><div class="bw-volrow"><span>-4.2</span><span class="bw-num">−9.0 dB</span></div><div class="bw-fad"><i class="bw-ico scale-col" title="dB scale"></i><span class="m"><i class="bw-ico"></i><i class="bw-ico"></i></span><span class="f"><i></i></span></div></div></div></div>

| Part | Value |
|---|---|
| Strip | 85 px wide at a pitch of 86 px. The gap between strips equals Grey 6 on screen |
| Name header | 85 × 46 px, with a name row of 85 × 19 px |
| Sends row | 85 × 31.5 px: send button 52 × 21 px, send knob box 29 × 25.5 px |
| Main body | 85 × 200 px, content inset 3 px |
| Record, S, M | 27 × 21 px each, overlapping by 1 px, icon box 15 × 15 px. 1 px stroke, outer radius 3 px, inner corners square |
| Pan | A bar 75 × 17 px in a cell 79 × 21 px, 3 px below the buttons, with an orange centre line |
| Volume | Value field 59 × 17 px, with a peak readout 18 × 11 px to its left |
| Meter | Box 13 × 126 px holding two channels of 6 × 118 px, 1 px apart |
| dB scale | Column 18 × 126 px |
| Fader | A fill 31 px wide, sampled `#79532d`, under a level line 1 px high in "Accent (default)". No separate track, and no handle was measured |

States captured: record arm lit. The fill of the strip, of the pan bar and of the empty meter were not sampled;
the sample uses Grey 5 and "Display Background" and marks the meter with dashed boxes. Native way: this is
Bitwig's own surface. A mod does not draw a mixer strip.

Tree: boxes. Pixels: strokes, meter channels, fader. One strip.
{: .fn}

### U22. Match the strip width in the mixer

**Should**

Everything in the mixer lines up in columns 85 px wide, one per track. Something of another width shifts every
column to its right out of line with the arranger's tracks.

- **Do:** if you show per-track controls next to the mixer, use columns of 85 px, 1 px apart, in track order.
- **Don't:** draw your own fader with a handle. Bitwig's is a fill with a level line.

**Example:** the strips in the mixer start 86 px apart, and each holds its buttons, pan bar and volume field in
a body 79 px wide.
