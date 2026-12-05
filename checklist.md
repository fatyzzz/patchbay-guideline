---
title: Checklist
---

Every rule of the guideline as one line. Go through it before a release. The ID links to the rule.

## Must

Ignoring one of these can break a user's project or data, Bitwig itself, or another mod.

**Where things go**

- [ ] Shared surfaces (actions, menus, Settings, Inspector, panels, notifications) go through the frameworks, with
  no hooks of your own on them. [P2](place.md#p2-use-the-frameworks-for-shared-surfaces)
- [ ] Action IDs start with the mod's name and have not changed since release.
  [P5](place.md#p5-prefix-action-ids-and-never-change-them)
- [ ] Every feature has a switch, off is stock Bitwig, and developer tools ship switched off.
  [P7](place.md#p7-make-every-feature-switchable)

**Project data and safety**

- [ ] The mod edits the project's real notes, markers and automation, not a copy.
  [D1](data.md#d1-edit-the-real-project-data)
- [ ] One user action is one Undo step. [D2](data.md#d2-make-one-user-action-one-undo-step)
- [ ] The project opens and plays on a Bitwig without the mod.
  [D3](data.md#d3-keep-the-project-playable-without-the-mod)
- [ ] Nothing on screen looks saved that is not in the project.
  [D4](data.md#d4-never-show-as-saved-what-is-not-saved)
- [ ] No edit deletes or cuts data next to it; same pitch, overlap, clip end and odd grids are tested.
  [D5](data.md#d5-never-destroy-neighbouring-data)
- [ ] Callbacks are short, and project edits happen after Bitwig has finished the click.
  [D7](data.md#d7-keep-callbacks-short-and-edit-after-the-click)
- [ ] Every entry point is guarded; an error is one log line and stock Bitwig; an unknown build is left alone.
  [D8](data.md#d8-guard-every-entry-point-and-fall-back-to-stock)
- [ ] The zip holds no copies of Bitwig's files. [D9](data.md#d9-never-ship-bitwig-files)

**Keys, mouse and sound**

- [ ] Keys are taken only while the panel has focus, and unhandled keys go back to Bitwig.
  [K1](input.md#k1-leave-bitwig-shortcuts-alone)
- [ ] Every note on gets its note off without the panel, key-up order or focus.
  [K4](input.md#k4-guarantee-a-note-off-for-every-note-on)
- [ ] The transport, the playhead and record arm change only when the user pressed that action.
  [K6](input.md#k6-leave-the-transport-alone)

**Words, docs and releases**

- [ ] The support table says tested live, checked offline or untested, per OS and Bitwig version.
  [W3](words.md#w3-publish-an-honest-support-table)

## Should

Taste and polish. Break one when you have a reason.

**Where things go**

- [ ] The feature sits where Bitwig keeps that kind of thing. [P1](place.md#p1-put-it-where-bitwig-keeps-it)
- [ ] Mod rows come after Bitwig's own, and Bitwig's UI is not reordered.
  [P3](place.md#p3-put-mod-rows-below-bitwig-rows)
- [ ] Only actions that work on their own are registered.
  [P4](place.md#p4-register-only-actions-that-work-on-their-own)
- [ ] The mod is named `Area: What it does`. [P6](place.md#p6-name-the-mod-as-area-then-what-it-does)

**Project data and safety**

- [ ] Settings and state live in the data folder Patchbay gives the mod.
  [D6](data.md#d6-keep-settings-and-state-in-the-mod-data-folder)

**Look**

- [ ] Colours come from the active theme at run time, with a fallback.
  [L1](look.md#l1-read-colours-from-the-active-theme)
- [ ] Fonts are Bitwig's, and sizes follow the UI scale. [L2](look.md#l2-use-bitwig-fonts-and-follow-the-ui-scale)
- [ ] One accent colour; cursor, selection and playhead each look different.
  [L3](look.md#l3-use-one-accent-and-keep-cursor-selection-and-playhead-apart)
- [ ] Text is readable on its real background, aiming at 4.5:1.
  [L4](look.md#l4-keep-text-readable-on-its-real-background)
- [ ] No state is shown by colour alone. [L5](look.md#l5-never-show-state-by-colour-alone)
- [ ] Bitwig's widgets and icons are used before drawing your own.
  [L6](look.md#l6-use-bitwig-widgets-and-icons-first)
- [ ] Everything stays reachable in a narrow panel and at every zoom.
  [L7](look.md#l7-keep-everything-reachable-in-a-narrow-panel)
- [ ] Advanced columns and options are opt-in. [L8](look.md#l8-show-less-by-default)

**Colour**

- [ ] Colour keys are names of the run-time theme, not names found only in `default.theme`.
  [C1](colour.md#c1-use-the-run-time-key-names)
- [ ] No colour was sampled from a screenshot and pasted in.
  [C2](colour.md#c2-never-copy-a-colour-from-a-screenshot)
- [ ] Surfaces use Grey 0 to Grey 6, the step Bitwig uses for that kind of surface.
  [C3](colour.md#c3-build-surfaces-from-the-grey-ladder)
- [ ] What is on is lit with "Accent (default)", with "Dark Text" on it.
  [C4](colour.md#c4-use-accent-default-for-the-lit-state)
- [ ] Text uses "Light Text", "Medium Light Text" and "Subtle Light Text" by importance.
  [C5](colour.md#c5-use-the-three-levels-of-light-text)
- [ ] Record red and the meter colours are used only for recording and level.
  [C6](colour.md#c6-keep-semantic-colours-for-their-meaning)
- [ ] Track colours are read from the track or clip, not hard-coded.
  [C7](colour.md#c7-take-track-colours-from-the-track)
- [ ] Keys with alpha are drawn with their alpha over the surface they sit on.
  [C8](colour.md#c8-blend-alpha-colours-over-the-real-background)
- [ ] Colours are looked up by key when drawn; no copy of a value is kept and no hex is written in the code.
  [C9](colour.md#c9-ask-for-the-colour-by-key-when-you-draw-and-never-keep-your-own-copy-of-the-value)
- [ ] Colours of your own have names of your own, defaults from Grey N or Accent, and are listed in the README.
  [C10](colour.md#c10-give-your-own-colours-a-name)

**Type**

- [ ] Fonts are asked for by run-time style name, with a fallback style.
  [T1](type.md#t1-ask-for-a-font-style-by-name)
- [ ] Labels, values and button text are set in Default. [T2](type.md#t2-use-default-for-labels-and-values)
- [ ] Letter case copies the same kind of Bitwig control. [T3](type.md#t3-follow-bitwig-letter-case)
- [ ] Numbers are written in Bitwig's formats. [T4](type.md#t4-write-numbers-the-way-bitwig-does)
- [ ] Values are centred in a dark display box and right-aligned in a light field and a volume box.
  [T5](type.md#t5-align-value-text-as-that-kind-of-box-does)

**Metrics**

- [ ] Controls are 21 px high, or 17 px inside dense rows. [M1](metrics.md#m1-make-a-control-21-high)
- [ ] Rows of 21 px are stacked with a gap of 3 px. [M2](metrics.md#m2-step-rows-by-24)
- [ ] Cells of a group overlap by 1 px and have square inner corners.
  [M3](metrics.md#m3-let-neighbours-share-one-border)
- [ ] Panels and cards are 2 px apart, and a card's content is inset by 3 px.
  [M4](metrics.md#m4-inset-by-2-3-and-5)
- [ ] Each shape has the corner radius of the same kind of Bitwig shape. [M5](metrics.md#m5-round-by-role)
- [ ] What can be pressed has an outline; what holds a value is flat.
  [M6](metrics.md#m6-stroke-raised-controls-and-leave-fields-flat)
- [ ] Text sits in a 13 px high box centred in its control. [M7](metrics.md#m7-give-text-a-13-high-box)

**Components**

- [ ] A button is 21 px high with the 1 px outline, top highlight, 3 px radius and a centred label.
  [U1](components.md#u1-make-a-button-a-raised-control-21-high)
- [ ] Toolbar buttons that belong together are joined, with 8 px between groups.
  [U2](components.md#u2-group-toolbar-buttons-that-belong-together)
- [ ] A toggle is a disc lit with "Accent (default)" when on, followed by its label.
  [U3](components.md#u3-show-a-toggle-as-a-lit-disc-with-its-label)
- [ ] A segmented group has cells of one width and exactly one lit.
  [U4](components.md#u4-use-a-segmented-group-for-a-few-exclusive-choices)
- [ ] A value sits centred in the flat dark 42 × 21 px box.
  [U5](components.md#u5-show-a-value-in-a-flat-dark-box)
- [ ] A text field is flat, without an outline, with an italic placeholder.
  [U6](components.md#u6-leave-a-text-field-flat-and-without-an-outline)
- [ ] A dropdown shows the current choice at the left and the small down arrow at the right.
  [U7](components.md#u7-mark-a-dropdown-with-the-small-down-arrow)
- [ ] A checkbox is a 17 px disc, lit with a dark tick when checked.
  [U8](components.md#u8-draw-a-checkbox-as-a-disc-with-a-tick)
- [ ] A slider has its value box 3 px to its right and an accent line at the end of the fill.
  [U9](components.md#u9-pair-a-slider-with-its-value-box)
- [ ] Sections are headed the way the Inspector or Settings heads them.
  [U10](components.md#u10-head-a-section-with-bitwigs-own-bar-or-label)
- [ ] In a row the label is at the left and the value box ends at the shared right edge.
  [U11](components.md#u11-put-the-label-left-and-the-value-right)
- [ ] The selected tab differs from the others by its text colour only.
  [U12](components.md#u12-mark-the-selected-tab-by-its-text-colour-only)
- [ ] A long popup list has group headers and 9 px separator rows.
  [U13](components.md#u13-group-a-long-list-with-headers-and-separators)
- [ ] Menu rows are 25 px high, keep the icon cell, and have the shortcut at the right.
  [U14](components.md#u14-keep-menu-rows-25-high-with-the-shortcut-at-the-right)
- [ ] List rows are 23 px high with a 17 px icon, then the label.
  [U15](components.md#u15-keep-list-rows-23-high-with-icon-then-label)
- [ ] A list scrollbar takes 12 px and shows only a thumb.
  [U16](components.md#u16-keep-a-list-scrollbar-thin-and-flat)
- [ ] Track state in your own panel copies the order, letters and colour of the track header.
  [U17](components.md#u17-leave-the-track-header-to-bitwig)
- [ ] The device frame is used only for a device in the chain.
  [U18](components.md#u18-do-not-frame-your-panel-as-a-device)
- [ ] A knob has its value arc in "Knob Value Color" and a short label under it.
  [U19](components.md#u19-give-a-knob-its-value-ring-and-a-label)
- [ ] Your own numbers are in an ordinary value box, not in the transport look.
  [U20](components.md#u20-keep-the-transport-look-for-the-transport)
- [ ] Bar buttons are flat, and the active view is marked by its label or icon colour.
  [U21](components.md#u21-mark-the-active-view-by-its-label-colour)
- [ ] Per-track controls next to the mixer use columns of 85 px, 1 px apart, in track order.
  [U22](components.md#u22-match-the-strip-width-in-the-mixer)

**Keys, mouse and sound**

- [ ] Every function has a route without Fn, and modifier names match the OS.
  [K2](input.md#k2-give-every-function-a-route-without-fn)
- [ ] Names, units and numbering are Bitwig's. [K3](input.md#k3-name-things-as-bitwig-names-them)
- [ ] Sound comes from the track's own devices. [K5](input.md#k5-play-through-the-track-device-chain)
- [ ] Drags, right-click and tooltips work as in Bitwig. [K7](input.md#k7-make-the-mouse-behave-as-in-bitwig)

**Words, docs and releases**

- [ ] Labels use plain words, and an empty state says what to do next.
  [W1](words.md#w1-use-plain-words-and-helpful-empty-states)
- [ ] The README has: where to find it, a first minute, settings, known limits.
  [W2](words.md#w2-write-a-readme-a-newcomer-can-follow)
- [ ] There is a user-facing CHANGELOG, and mod.json has the version of the zip.
  [W4](words.md#w4-keep-a-changelog-and-one-version-number)
- [ ] One zip per mod, the same for every OS, with checksums, passing Patchbay's offline check.
  [W5](words.md#w5-release-one-checked-zip-per-mod)
- [ ] Pure logic has an offline self-test, and the README lists the live checks.
  [W6](words.md#w6-test-offline-what-you-can-and-list-the-live-checks)

## What this list is for

This list is meant to become the bar for mods that a launcher shows by default: a mod that ticks every Must, and
says which Should it skips, would be listed without a warning. That is an idea, not something in force. No
launcher uses this list today, and nobody but its author has agreed to it.
