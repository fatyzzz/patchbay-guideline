---
title: Type
---

Bitwig's interface font is Lato. A mod does not pick a face and a size: it asks for one of Bitwig's 29 font
styles by name and gets the face, the size and the user's scaling with it. The general rule is
[L2](look.md#l2-use-bitwig-fonts-and-follow-the-ui-scale); this page lists the styles and the habits that go
with them.

## Scope

Same as [Colour](colour.md#scope). The styles come from a dump of the run-time
theme, the faces from the font files Bitwig ships, and "where used" from letter heights measured in screenshots,
to about half a pixel. Several styles share a face and a size, so a measurement often cannot tell them apart;
the table says where that is the case.

## Font styles

The size is the bare number from the dump. On screen, Default (11) matches Lato set at 11 logical px at 100 %
scaling. That was measured on one example and is not a documented unit.

| Style | Face | Size | Where used |
|---|---|---|---|
| Default | Lato Regular | 11 | Push button text, Inspector labels and values, Settings labels. The exact style per widget is not established: Tree and Number display have the same face and size |
| Tree | Lato Regular | 11 | By name: tree and list rows. Not separable from Default on screen |
| Number display | Lato Regular | 11 | By name: numeric value displays. Not separable from Default on screen |
| Uppercase header | Lato Semibold | 10.25 | Toolbar buttons (FILE), likely. Bold Smaller is the same face and size |
| Title | Lato Regular | 12 | Mixer section header (RETURNS). Detail editor title font is identical |
| Menu | Lato Regular | 13 | Menus, by name. On screen the context menu text is larger and heavier than this predicts: size and weight are not fully reconciled |
| Transport Small | Lato Semibold | 15 | The tempo fits its height, but the digit shapes fit CPMono better: the tempo's face is not established |
| Transport | Lato Semibold | 19 | By name: transport. The tempo field does not use it |
| Console | Source Code Pro Regular | 12 | By name: console, error and user input text |
| Beat Grid | CPMono Plain | 30 | By name: beat grid. Not identified on screen |
| Detail editor title font | Lato Regular | 12 | By name: the detail editor title toggle |
| Popup overlay | Lato Light | 19 | By name: popup overlay text. Not measured |
| Small Clip Header | Lato Regular | 9 | By name: clip header text. Not measured |
| Mapping Overlay | Lato Semibold | 9 | By name: mapping overlay. Not measured |
| Invoke Action Name | Lato Light | 18 | By name: action names and the search field of the action popup |
| Invoke Action Category | Lato Semibold | 17 | By name: category names of the action popup |
| Alert Title | Lato Regular | 19 | By name: alert dialogs |
| Alert Regular | Lato Regular | 13.5 | By name: alert dialogs |
| Alert Medium | Lato Medium | 13.5 | By name: alert dialogs |
| Alert Bold | Lato Semibold | 15 | By name: alert dialogs |
| Small | Lato Regular | 9 | Use not established |
| Tiny | Lato Medium | 9 | Use not established |
| Bold | Lato Semibold | 11 | Use not established |
| Bold Smaller | Lato Semibold | 10.25 | Use not established |
| Italic | Lato Italic | 11 | Use not established |
| Italic Smaller | Lato Italic | 10.25 | Use not established |
| Light Large | Lato Light | 14 | Use not established |
| Title large | Lato Light | 24 | Use not established |
| Section Header | Lato Semibold | 9 | Use not established |

The face and size of 26 of these styles were also read from the font table in the program code of 6.1.10, and
all 26 equal the dump. The other three (Detail editor title font, Invoke Action Name, Invoke Action Category)
are defined elsewhere in the code and rest on the dump alone.

Names such as "Fixed Grid FieldFont", "Bold Bigger" and "Bold Title" are not among the 29: a look-up of them
finds nothing.

## Specimens

Set in Lato from Google Fonts, which serves weights 400 and 700 only. Bitwig's own Medium (500), Semibold (600)
and Light (300) differ slightly from what you see here: Semibold is shown as 700 and Light as 400. Source Code
Pro and CPMono are shown in this site's monospace font.

<div class="spec" style="font: 400 11px Lato">Default 11: Show Help, Voice Stacking, Steal same key</div>
<div class="spec" style="font: 700 10.25px Lato">UPPERCASE HEADER 10.25: FILE PLAY ADD EDIT</div>
<div class="spec" style="font: 400 12px Lato">Title 12: RETURNS</div>
<div class="spec" style="font: 400 13px Lato">Menu 13: Track active, Open in Editor</div>
<div class="spec" style="font: 700 15px Lato">Transport Small 15: 250.00 (the tempo fits its height; its face is not established)</div>
<div class="spec" style="font: 700 19px Lato">Transport 19: 0123456789 (use not established)</div>
<div class="spec" style="font: 400 24px Lato">Title large 24: Abc 123 (use not established)</div>
<div class="spec" style="font: 12px var(--mono)">Console 12: Source Code Pro in Bitwig</div>

## Measured letter heights

| Text | Cap height, logical px |
|---|---|
| Buttons, Inspector labels and values, Settings labels, toolbar buttons | 7.5 (8 where the label has ascenders) |
| Mixer section header (RETURNS) | 8.5 |
| Menu and popup items | 10 |
| Tempo digits | 11 |

Measured from the ink of the glyphs, to about ±0.5 logical px.
{: .fn}

## Letter case

- **Upper case:** toolbar menu buttons (FILE, PLAY, ADD, EDIT), view buttons (DEVICE), Settings tabs (SETTINGS,
  PACKAGES), the mixer section header (RETURNS), the Inspector panel header (INSTRUMENT TRACK), popup section
  headers (DEVICE PAGES), the edit buttons of the context menu (CUT, COPY, DUPL., DELETE), the status bar view
  buttons (ARRANGE, MIX, EDIT) and the vertical titles in the device chain.
- **Sentence case:** Inspector labels (Voice Stacking, Steal same key, Note Priority), menu items (Track active),
  Settings options (Show loop region).
- **Title case:** push buttons (Show Help, Activate Audio Engine), Settings categories (User Interface).
- **As typed:** track, device and clip names. The one exception is the vertical title in the device chain, which
  shows a track name in upper case.

Whether a font style upper-cases its text by itself is not established: the text in the widget is already in
upper case.

## Number formats

| What | Written as | Rule |
|---|---|---|
| Tempo | `250.00` | Two decimals, no unit |
| Meter peak | `-4.2` | One decimal, no unit |
| Track volume | `−9.0 dB` | One decimal, space, `dB`. The minus is a wide dash; its code point is not established |
| Delay compensation | `16.6 ms` | One decimal, space, `ms` |
| Voice count | `0 / 16` | Spaces around the slash |
| Grid | `1/16` | No spaces |
| Time signature | `4/4` | No spaces |
| Transport position | `31.1.1.50` | bars.beats.sixteenths.ticks |
| Transport time | `0:28.830` | min:sec.millis |
| Note names | `C2`, `C♯2` | A real sharp sign, the octave right after |
| Settings values | `57`, `Auto`, `K-20`, `24-bit`, `24 FPS` | Integers have no unit |
| Version, date | `6.1.10`, `2026-11-25` | The date is ISO |

## Alignment in value boxes

| Box | Alignment |
|---|---|
| Dark value box in the Inspector (`16`) | Centred |
| Light value box in Settings (`57`) | Right-aligned |
| Track volume box (`−9.0 dB`) | Right-aligned |

## Fonts and licences

Bitwig ships its fonts in its own Resources folder. A mod running in Bitwig uses them through the font styles
and ships no font file ([D9](data.md#d9-never-ship-bitwig-files)).

| Font | Licence as recorded in the font file |
|---|---|
| Lato Regular, Medium, Semibold, Light, Italic (version 2.015) | SIL Open Font License |
| Source Code Pro Regular (1.017) | Adobe copyright, Reserved Font Name "Source". The OFL.txt in the folder names it |
| CPMono Plain | None: the file has no copyright, licence or designer record |
| Bitwig Symbols | None in the file. It is Bitwig's own icon font: do not copy it |
| Noto Sans, per script | SIL Open Font License |

For a web page about a mod, checked on 2026-12-05:

- The Google Fonts API serves Lato 400 and 700, also 300 and 400 italic. It does not serve Lato Medium (500) or
  Semibold (600).
- The `google/fonts` repository holds Lato Medium and SemiBold files under the OFL, so they can be self-hosted.
  Whether they are the same version and outlines as Bitwig's is not established.
- Source Code Pro is on Google Fonts as a variable font, not the static file Bitwig ships.
- CPMono is not on Google Fonts under that name.

## Not established

- The unit of the stored size.
- Which style a widget uses where styles share a face and size: Default, Tree and Number display; Title and
  Detail editor title font; Transport Small and Alert Bold.
- The face of the tempo field, and the exact size and weight of context menu text.
- The use of Small, Small Clip Header, Bold, Bold Smaller, Italic, Italic Smaller, Light Large, Title large,
  Popup overlay, Tiny, Mapping Overlay, Section Header, Beat Grid and the Alert styles on screen.
- Which font the Apache licence file in the fonts folder covers, and whether the Creative Commons licence file
  there is CPMono's.

### T1. Ask for a font style by name

**Should**

A style carries face, size and the user's scaling. A face and a size of your own carry none of that and break
when Bitwig changes its fonts.

- **Do:** look up one of the 29 run-time styles, with a fallback style for a name that is missing.
- **Don't:** load a font file by path, or ask for a style name that is not one of the 29.

**Example:** "Console" is a run-time style (Source Code Pro 12). "Fixed Grid FieldFont" is not among the 29.

### T2. Use Default for labels and values

**Should**

Almost all text in Bitwig's panels is one size: Lato Regular 11. A second size inside a panel reads as a
heading even when it is not one.

- **Do:** set labels, values and button text in Default, and keep larger styles for what Bitwig uses them for.
- **Don't:** enlarge text to make it stand out. Use the text colours for that.

**Example:** in the Inspector the button "Show Help", the toggle label "Enable" and the value "16" all measure the same
cap height, 7.5.

### T3. Follow Bitwig letter case

**Should**

Case tells the user what a text is: upper case is a header or a toolbar button, sentence case a label, title
case a push button.

- **Do:** copy the case of the same kind of control.
- **Don't:** write Inspector labels in upper case, or change the case of a name the user typed.

**Example:** the toolbar says FILE, the Inspector says "Steal same key", the button says "Show Help".

### T4. Write numbers the way Bitwig does

**Should**

Users compare your numbers with Bitwig's. Another count of decimals or a missing space reads as another value.
See also [K3](input.md#k3-name-things-as-bitwig-names-them).

- **Do:** copy the format from the table above: decimals, the space before the unit, the real sharp sign.
- **Don't:** print raw floats, or glue the unit to the number.

**Example:** track volume reads `−9.0 dB` and delay compensation `16.6 ms`, both with one decimal and a space.

### T5. Align value text as that kind of box does

**Should**

Dark value boxes centre their text and light editable fields align it right. A mix inside one panel looks
unfinished.

- **Do:** centre the value in a dark display box, and right-align it in a light field and in a volume box.
- **Don't:** left-align numbers in a value box.

**Example:** the Inspector's "16" sits centred in its dark box. "57" in the Settings Midtones box sits at the
right edge.
