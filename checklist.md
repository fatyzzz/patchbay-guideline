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
