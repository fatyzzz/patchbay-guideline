---
title: Metrics
---

The sizes Bitwig's stock interface is built from: control heights, row pitches, insets, radii, strokes and text
boxes. Use them when you lay out a panel, so that your rows line up with Bitwig's. Each control on its own is on
[Components](components.md).

## Scope

Same as [Colour](colour.md#scope). The captures were taken on a Retina display at 200 % scaling; every value
here is in logical px (device px / 2), which is what the interface shows at 100 % scale. Half-pixel values are
real: they are one device pixel. Colours on this page are named by their key, see [Colour](colour.md).

How each value was measured is given under its table: **tree** means read from the rectangles of Bitwig's widget
tree, **pixels** means measured on the screenshot, **code** means read from the program code of 6.1.10.
{: .fn}

In the code a size is a number of units, and one unit is 1 px at 100 % scale. Bitwig turns units into device
pixels as units × s / 4 (rounded down for a whole number of units), where s is a whole number: 4 at 100 %, 8 at 200 %. So the interface scales
in steps of 25 %, and the logical px on this page are the code's units. Code.
{: .fn}

## The numbers that define the system

| Property | Value | Notes |
|---|---|---|
| Standard control height | 21 px | Buttons, toggles, segmented groups, fields, dropdowns, sliders, value boxes |
| Row pitch in Inspector and Settings | 24 px | 21 px plus a gap of 3 px |
| Small control height | 17 px | Track buttons, volume fields, transport rows, the inner box of a slider |
| Toolbar button | 41 × 37 px | Grouped buttons share a 1 px border, so their pitch is 40 px |
| List rows | 23 px, 25 px, 9 px, 43 px | Browser row, menu or popup item, menu separator, track row |
| Raised control | 1 px stroke, 0.5 px top highlight, radius 3 px | Buttons, segmented groups, dropdowns |
| Sunken field | No stroke, flat dark fill, radius 2.5 px | Text, numeric and search fields, slider track |
| Large containers | Radius 8 px | Device frame, transport display. Panels 3.75 px |
| Gap between panels | 2 px | The window shows through |
| Text box | 13 px high | 15.5 px in menus |

## Grid

There is no strict base unit. Of 773 controls counted, 706 (91%) have a height of the form 4n+1, and the main
row pitches are multiples of 4. Neighbours share a 1 px border, which is where the +1 comes from.

Heights seen, most common first: 21 px (375 controls), 17 px (233), 37 px (46), 15 px (28), 33 px (27), 23 px
(24), 117 px (18), 13 px (6), 31 px (6), 24 px (3), 27 px (3), 43 px (3), 25 px (1).

<div class="scale">
<span style="--h:13px">13</span><span style="--h:17px">17</span><span class="main" style="--h:21px">21</span><span style="--h:25px">25</span><span style="--h:29px">29</span><span style="--h:33px">33</span><span style="--h:37px">37</span><span style="--h:41px">41</span><span style="--h:45px">45</span><span style="--h:61px">61</span>
</div>

The 4n+1 heights at true size: text box 13, small control 17, control 21, menu row 25, Settings list row 29,
status bar 33, toolbar button 37, toolbar strip 41, knob box 45, Settings tab 61.
{: .fn}

Exceptions among controls are 15, 23, 24, 27, 31 and 43. List rows break the rhythm too: browser rows are 23,
a menu row with its separator is 25 + 9, a popup header is 19.5 and the Inspector header bar is 18.5.

## Row pitches

| Rows | Pitch | Made of |
|---|---|---|
| Inspector rows | 24 px | Row 21 px, gap 3 px |
| Settings rows | 24 px | Row 21 px, gap 3 px |
| Inspector parameter rows | 25 px | Rows of 26 px overlapping by 1 px |
| Toolbar grouped buttons | 40 px | Button 41 px wide, neighbours share 1 px |
| Track rows | 44 px | Row 43 px, gap 1 px |
| Browser rows | 23 px | Row 23 px, no gap |
| Menu and popup items | 25 px | Row 25 px, no gap. A separator row adds 9 px |
| Settings section list | 36 px | Row 29 px, gap 7 px |
| Knobs in a device | 52 px | Knob box 45 px |
| Mixer strips | 86 px | Strip 85 px, gap 1 px |

Tree.
{: .fn}

## Control heights

| Control | Height |
|---|---|
| Plain button, labelled toggle, checkbox row, segmented group, dropdown, text field, search field, value box, slider track | 21 px |
| Track header buttons, volume field, Inspector value line, transport rows, inner slider box, mixer pan bar | 17 px |
| Toolbar button | 37 px |
| Status bar and its icon buttons | 33 px |
| Menu or popup item | 25 px |
| Browser row | 23 px |
| Inspector parameter title line | 23 px |
| Arranger overview scrollbar | 29 px |
| Settings tab cell | 61 px |

Tree.
{: .fn}

## Insets and gaps

| Where | Value |
|---|---|
| Between panels (Inspector, arranger, device panel, browser, status bar) | 2 px |
| Panel content inside its frame | 2 px |
| Inspector: frame to section card | 2 px |
| Inspector: section card edge to content | 3 px on every side |
| Inspector: content from the panel edge | 5 px |
| Inspector: between section cards | 2 px |
| Inspector: between rows in a section | 3 px |
| Inspector: content to content across a section break | 8 px (3 + 2 + 3) |
| Between neighbouring buttons | 3 px |
| Slider track to its value box | 3 px |
| Caption above a segmented group to the group | 3 px |
| Between two labelled toggles in a row | 14 px |
| Between toolbar groups | 8 px |
| Above and below a Settings divider | 8 px |
| Status bar content from the bar ends | 8 px |
| Menu and popup: window edge to rows | 3 px, of which 1 px is the drawn border |
| Browser list from its panel | 3 px |
| Mixer strip body to its content | 3 px |

Tree; pixels for the Inspector frame and the gaps between cards and panels (both agree on 2).
{: .fn}

## Radii

| Shape | Radius |
|---|---|
| Raised controls: plain button, toolbar button, dropdown, segmented group (outer corners), light value box | 3 px |
| Sunken fields: text field, search field, dark value box, slider track | 2.5 px |
| Track volume field | 2.25 px |
| Arranger overview scrollbar thumb | 3.25 px |
| Panel outer corner | 3.75 px |
| Hovered menu row | 5 px |
| Device frame, transport display | 8 px |
| Inspector section card, menu and popup window, inner corners of grouped buttons, list scrollbar thumb | 0 |

Pixels, circle fit to the corner (about 0.1 device px): toolbar button 3.1, taken as 3; track header group end 2.7, 0.9, 2.3 on three tracks.
Code: the plain button's shape has a radius of 2.5 and a stroke of 1. That fits a measured 3 if the 2.5 is the
radius of the middle of the stroke, which was not proven.
{: .fn}

## Knob sizes

The code defines five knob sizes. The box is what the layout sees; the body and the ring are drawn inside it.

| Size | Box | Body radius | Ring radius | Ring width | Centre area radius |
|---|---|---|---|---|---|
| tiny | 21 × 19 | 6.5 | 9.5 | 1.5 | 2 |
| small | 29 × 29 | 8.5 | 13 | 2 | 3 (not set, the default) |
| normal | 37 × 37 | 12 | 17 | 2 | 3 |
| large | 45 × 45 | 15.5 | 21 | 2 | 4 |
| huge | 61 × 61 | 23 | 29 | 2 | 6 |

The ring starts at 130° and spans 280° (see [Knob](components.md#knob)). The device knobs measured on
[Components](components.md#knob) are the large size, and the pixels agree with the code: the body is 33 px
across, which is 2 × 15.5 plus the outline, and the ring is 44 px across, which is 2 × 21 plus its width of 2.

Code: the table and the angles. Pixels: the large size only. Where Bitwig uses the other four was not checked.
{: .fn}

## Strokes

| Element | Stroke |
|---|---|
| Raised control | 1 px outline in "Button stroke", then a 0.5 px lighter line under the top edge and a 0.5 px darker line above the bottom edge |
| Sunken field | None: a flat dark fill straight on the surface |
| Grouped buttons, segmented cells | One shared 1 px line between neighbours |
| Menu and popup window | 1 px outline in "Menu stroke" |
| Menu separator | One device pixel line in "Menu separator", in a row 9 px high |
| Settings divider, tab row divider, transport separators | 1 px in Grey 5 |
| Arranger overview scrollbar thumb | 1 px outline |
| Slider value line | 1.5 px in "Accent (default)" |
| Settings list selection bar | 2 px wide, 23 px high, in "Accent (default)" |
| Knob value ring | 1.5 px solid core, 2.5 px with its anti-aliasing. The code's ring width is 2 |

Pixels. Code: outline width 1 of the plain button, ring width 2.
{: .fn}

## Text boxes

| Text | Box height | Cap height |
|---|---|---|
| Labels, button text, values | 13 px | 7.5 px, 8 px where the label has ascenders |
| Inspector header bar | 12.5 px | 7.5 px |
| Inspector parameter labels | 12.5 px | Not measured |
| Menu and popup items | 15.5 px | 10 px |
| Settings tab labels | 29 px | 17 px |
| Status bar view labels | 13 px | 7.5 to 8.5 px (instances disagree) |

Text boxes: tree. Cap heights: pixels. The font and its size cannot be read from the tree, see [Type](type.md).
{: .fn}

## Containers

| Container | Size |
|---|---|
| Inspector panel | 161 px wide |
| Toolbar strip | 41 px high, buttons inset 2 px from its top |
| Transport display | 454.5 × 41 px |
| Status bar | 33 px high |
| Track header column | 200 px wide, rows 43 px high |
| Device | 219 px high, header strip 27 px wide, slot between devices 21 px wide |
| Device panel | 247 px high |
| Mixer strip | 85 px wide |
| Context menu | 253 px wide on the measured track menu |
| Settings: label column and control column | 185 px and 373 px, 3 px apart |

Tree.
{: .fn}

## Tree and pixels disagree

The widget rectangle is not always what is drawn. Use the drawn size for looks and the tree size for layout.

| Value | Tree | Pixels |
|---|---|---|
| Toggle icon | 15 px box | 17 px disc |
| Checkbox glyph | 11 px box | 17 px disc |
| Text field text inset | 3 px | 3.5 px |
| Dropdown arrow right inset | 3 px | 4 px |
| Menu outer border | 3 px inset | 1 px drawn |
| Knob | 45 px box | 44 px ring |

## Not measured

- Hover and pressed looks of buttons: the hover captures show no change, and no pressed state was captured. The
  only hover measured is the menu row. The keys the code holds for these states are on
  [Components](components.md#scope).
- The default size of a bare slider. A class in the code that looks like the slider widget prefers 75 × 13 and
  accepts 13 × 5 as a minimum, but that it is the slider was not confirmed.
- Shadows of menus and popups: the captures are cropped to the window, so whether one exists is unknown.
- The radius of a list scrollbar thumb at larger sizes; scrollbars in the Inspector and in Settings.
- Drum pads, the mixer fader handle and the RETURNS block.
- Plain button padding: labels are centred and the width comes from the layout, so there is no constant.
- Settings tab pitch: 187 or 187.5, the instances disagree.

### M1. Make a control 21 high

**Should**

Nearly every control in the Inspector and in Settings is 21 px high. A row of another height stands out before
the user has read a word.

- **Do:** use 21 px for buttons, toggles, fields and dropdowns, and 17 px for the small set inside dense rows.
- **Don't:** size a control from its font or its padding.

**Example:** the button "Show Help", the text field under it and the value box of "Voices" are all 21 px high.

### M2. Step rows by 24

**Should**

Inspector and Settings rows sit 24 px apart: a 21 px control and a 3 px gap. A panel on another pitch drifts out
of line with the panel beside it.

- **Do:** stack rows of 21 px with a gap of 3 px.
- **Don't:** add air between rows to make a panel look lighter.

**Example:** the rows under Contrast in Settings start at y 340, 364, 388, 412 and 436.

### M3. Let neighbours share one border

**Should**

Grouped controls overlap by 1 px so that one line divides them. Two full borders side by side make a 2 px line
that Bitwig has nowhere.

- **Do:** overlap the cells of a group by 1 px and square their inner corners.
- **Don't:** put a gap or a double line inside a group.

**Example:** the toolbar buttons of the PLAY group are 41 px wide and sit 40 px apart. Segmented cells and the
track header buttons do the same.

### M4. Inset by 2, 3 and 5

**Should**

The Inspector has one set of insets: 2 px of frame, 3 px inside a section card, which puts content 5 px from the
panel edge. A panel with other margins does not line up with it.

- **Do:** keep 2 px between panels and between cards, and 3 px between a card's edge and its content.
- **Don't:** pad a panel generously. Bitwig's panels are dense.

**Example:** the Inspector is 161 px wide and its content is 151 px wide, 5 px from each edge.

### M5. Round by role

**Should**

The radius says what a shape is: 3 px is a raised control, 2.5 px a sunken field, 8 px a large container, and a
card or a menu has square corners.

- **Do:** use the radius of the same kind of shape.
- **Don't:** use one radius for everything, or round a section card.

**Example:** a plain button fits a radius of 3, the Inspector's value box 2.5, the device frame 8 and the
Inspector's section card 0.

### M6. Stroke raised controls and leave fields flat

**Should**

A raised control has a 1 px dark outline and a 0.5 px highlight under its top edge. A sunken field has neither:
it is a flat dark fill.

- **Do:** outline what can be pressed and leave what holds a value flat.
- **Don't:** draw an outline around a text field or a value box in a dark panel.

**Example:** the button "Show Help" has the outline and the highlight. The text field and the "Voices" value box
below it have no stroke at all.

### M7. Give text a 13 high box

**Should**

Label, button and value text sits in a box 13 px high, centred in its 21 px control. Menu text is the one larger
case, 15.5 px in a 25 px row.

- **Do:** centre a 13 px text box in the control, and let the layout set the width.
- **Don't:** set padding around a label and let the control grow from it.

**Example:** the label of "Show Help" is a box 13 px high in a button 21 px high, and its width, 151 px, comes
from the panel.
