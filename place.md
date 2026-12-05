---
title: Where things go
---

A mod should feel like a part of Bitwig that was always there. That starts with where the user finds it. How to
build any of this is in [Patchbay's SDK docs](https://github.com/shaboogen-dev/Patchbay/tree/main/docs/sdk); this
page is only about where things go.

The examples show how the fatyzzz mods do it today. They are a beta, not proof that a rule is fully met.

### P1. Put it where Bitwig keeps it

**Should**

Users look where Bitwig keeps things of that kind: a menu, the Inspector, a Settings section, the Commander, a
mode list. A separate window is the last resort.

- **Do:** add to the place that already holds the same kind of control.
- **Don't:** open your own window when Bitwig has a home for it.

**Example:** [fatyzzz Stretch](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-slice) adds F-Beats to
the Inspector's stretch Mode menu. [fatyzzz Tempo](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tempo)
has its Tempo changes row in Settings > Behavior > Audio import. The
[Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) is a panel in Bitwig's lower panel
with a bottom-bar button.

### P2. Use the frameworks for shared surfaces

**Must**

Bitwig builds its actions, menus, Settings pages, Inspector, panels and notifications once. Two mods that patch
the same builder break each other; the frameworks let them share it.

- **Do:** register through the framework. See
  [Using the frameworks](https://github.com/shaboogen-dev/Patchbay/blob/main/docs/sdk/frameworks.md).
- **Don't:** add a hook of your own on something a framework already covers.

**Example:** the [Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) gets its panel,
actions and settings through the frameworks; its mod.json declares no hooks of its own. Not every mod follows yet:
fatyzzz Chords and Transients still hook Inspector block building themselves, which the Inspector framework covers.

### P3. Put mod rows below Bitwig rows

**Should**

Bitwig's layout is muscle memory. A mod that pushes in between Bitwig's rows, or reorders them, moves things the
user finds by position.

- **Do:** add after Bitwig's own entries and leave their order alone.
- **Don't:** reorder, rename or hide Bitwig's UI to make room.

**Example:** the [Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) button comes after
Detail Editor, Devices and Mixer in the bottom bar. The
[fatyzzz Transients](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-transients) block sits at the end
of the audio event Inspector.

### P4. Register only actions that work on their own

**Should**

Every registered action shows up in Settings > Shortcuts and in the Commander. A control that only makes sense
inside your panel is noise there.

- **Do:** register what is useful from anywhere; keep the rest as keys and controls of the panel.
- **Don't:** register one action per button.

**Example:** the [Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) has dozens of keys
but registers three actions: Step Audition, Step Audition All Tracks and Stop All Notes. Show Tracker comes from
the Panels framework.

### P5. Prefix action IDs and never change them

**Must**

Bitwig stores a user's shortcut under the action's ID. A changed ID silently drops the shortcut, and an ID
without a prefix can collide with another mod's.

- **Do:** start every ID with your mod ID, hyphens as underscores (`my_mod_…`), and treat it as frozen once
  released. See [Using the frameworks](https://github.com/shaboogen-dev/Patchbay/blob/main/docs/sdk/frameworks.md).
- **Don't:** rename an ID to tidy up. Change the label instead.

**Example:** the [Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) uses
`fatyzzz_tracker_step_audition`, `fatyzzz_tracker_step_audition_all` and `fatyzzz_tracker_panic`. It is at its
first release, so "never change" is a promise here, not a record.

### P6. Name the mod as Area then what it does

**Should**

The part before the colon tells the user, and a launcher's list, which part of Bitwig the mod changes.

- **Do:** name it `Area: What it does`, where the area is a place in Bitwig: Piano Roll, Audio Editor, Arranger.
  See [What a BML mod is](https://github.com/shaboogen-dev/Patchbay/blob/main/docs/sdk/mods.md).
- **Don't:** lead with your brand or a version number.

**Example:** the fatyzzz mods break this: "Piano Roll: fatyzzz Tracker" and "Audio Editor: fatyzzz Tempo" put
the brand right after the colon. The
[Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) does set its `area` field.

### P7. Make every feature switchable

**Must**

A user must be able to get stock Bitwig back without uninstalling. Tools for developers must not run on a normal
user's machine at all.

- **Do:** give each feature a switch; off means Bitwig's own behaviour. Ship developer tools switched off.
- **Don't:** leave part of a feature active while it is off.

**Example:** in [fatyzzz Tempo](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tempo), switching off
"Use fatyzzz tempo detection for audio files" gives Bitwig's detection back.
[fatyzzz Devtools](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-devtools) does nothing until the
developer creates a marker file.
