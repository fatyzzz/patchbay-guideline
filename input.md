---
title: Keys, mouse and sound
---

Keys, the transport and what comes out of the speakers are Bitwig's. A mod borrows them for a moment and gives
them back.

The examples show how the fatyzzz mods do it today. They are a beta: the Tracker's sound was confirmed through
logs, not yet by a listening test, and Windows and Linux are untested.

### K1. Leave Bitwig shortcuts alone

**Must**

Bitwig's keys are the user's habits and their own shortcut settings. A mod that grabs keys globally breaks both,
and breaks other mods too.

- **Do:** handle keys only while your panel has keyboard focus, pass on what you do not handle, and ship actions
  without a default key.
- **Don't:** bind global keys or swallow Bitwig's shortcuts.

**Example:** the [Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) takes keys only
after a click on the panel, other Cmd keys such as save and Undo go to Bitwig, and Show Tracker has no key until
the user gives it one.

### K2. Give every function a route without Fn

**Should**

Laptop keyboards have no Insert key or keypad, and on a Mac the F-keys need Fn by default. Modifier names differ
per OS.

- **Do:** give each function a second route: a plain key, a toolbar control or a menu item. Show Cmd and Option
  on macOS, Ctrl and Alt elsewhere.
- **Don't:** make an F-key the only way.

**Example:** every F-key action of the
[Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) also has a toolbar control, a menu
item or a Cmd key, and its key list prints the modifier names of the OS it runs on.

### K3. Name things as Bitwig names them

**Should**

Users compare what your mod shows with what Bitwig shows. Two names for one thing read as a bug.

- **Do:** copy Bitwig's names, units and numbering.
- **Don't:** bring another program's convention along.

**Example:** the [Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) writes MIDI note 60
as `C-3`, because Bitwig's piano roll calls that note C3.

### K4. Guarantee a note off for every note on

**Must**

A hanging note is the worst thing an input mod can do in a session.

- **Do:** end every note from a timer of your own that needs neither the panel visible, nor key-ups in order, nor
  focus. Add a stop-all.
- **Don't:** tie the note off to a key-up event alone.

**Example:** the [Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) ends notes from its
own timer, also while the panel is hidden, stops held notes when focus leaves, and has Stop All Notes. Hearing
this was confirmed through logs only; the listening test is still open.

### K5. Play through the track device chain

**Should**

The user wants to hear the sound they will get, with their instrument and their effects.

- **Do:** send notes to the track so its own devices play them.
- **Don't:** bring a private synth or a preview sample.

**Example:** the [Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) plays typed notes
and rows through the track's own instrument. The track does not need to be armed.

### K6. Leave the transport alone

**Must**

Starting playback, moving the playhead or arming a track changes what the user hears and records.

- **Do:** touch the transport only when that is the action the user pressed. Write down any side effect.
- **Don't:** start Bitwig to preview something.

**Example:** Enter in the [Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) plays a row
while Bitwig stays stopped. In Sync mode Space is still Bitwig's play; in Free mode the Tracker uses it for its
own playback. Enter does move Bitwig's playhead and play-start
marker; the README lists that under Known limits.

### K7. Make the mouse behave as in Bitwig

**Should**

Users already know how a Bitwig number field drags, what a right-click does and where to hover.

- **Do:** reuse Bitwig's own drag, open a context menu on right-click, and name range and shortcut in the tooltip.
- **Don't:** invent gestures.

**Example:** a scroll in [fatyzzz Trackpad](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-trackpad)
drives Bitwig's own value drag, so stepped parameters, ranges and automation touch behave like dragging, with one
Undo step per gesture. The
[Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) opens its menu on right-click, and
its tooltips give name and key, and the column tooltips give value ranges.
