---
title: Project data and safety
---

The project belongs to the user and will outlive your mod. Most rules on this page are Must: ignoring them loses
notes, breaks Undo or takes Bitwig down.

The examples show how the fatyzzz mods do it today. They are a beta, not proof that a rule is fully met.

### D1. Edit the real project data

**Must**

A private copy drifts from what Bitwig plays, saves and undoes. If the mod works on the clip's own notes and
markers, there is nothing to keep in sync.

- **Do:** read and write the clip's real notes, warp markers and automation.
- **Don't:** keep a second model of the music and write it back later.

**Example:** the [Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) edits the open
clip's notes directly, so the piano roll shows the same thing.
[fatyzzz Tempo](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tempo) writes ordinary warp markers and
tempo automation.

### D2. Make one user action one Undo step

**Must**

Users trust Undo to take back exactly what they just did. Several steps for one key press, or none, breaks that
trust.

- **Do:** put everything one action changes into a single step, also the part that arrives late.
- **Don't:** leave half an action behind after one Undo.

**Example:** a MIDI file import in the
[Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) is one Undo step.
[fatyzzz Tempo](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tempo) adds a tempo that arrives after
the import to the import's own step, while that is still the latest one.

### D3. Keep the project playable without the mod

**Must**

Projects are shared and outlive mods. What plays must not depend on the mod being installed, and should sound
the same.

- **Do:** store only what Bitwig understands. Keep view state on your side, where losing it is harmless.
- **Don't:** save anything a stock Bitwig cannot open.

**Example:** the [Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) keeps rows per beat
and column layout in its own settings; the notes are plain notes. An honest exception: F-Beats in
[fatyzzz Stretch](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-slice) opens anywhere as a stock
mode but sounds different there, and its README says so.

### D4. Never show as saved what is not saved

**Must**

If the screen shows something the project does not hold, the user loses it on reload and has no idea why.

- **Do:** show only what is really in the project. Say in words what a one-off command did.
- **Don't:** keep labels or values on screen that live only in memory.

**Example:** an Fx command in the [Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker)
runs once when typed. The cells then show the notes and values it produced and the status line names it. The
command text is not kept, because a clip stores notes, not commands.

### D5. Never destroy neighbouring data

**Must**

Bitwig holds one note per key at a time and cuts whatever a new note overlaps. An edit that ignores this deletes
notes the user never touched.

- **Do:** make room first. Test the edges: same pitch, overlap, clip end, odd grids.
- **Don't:** leave it to Bitwig to resolve overlaps.

**Example:** in the [Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) a new note ends
before the next note of its pitch, and a note whose transposed pitch would overlap another note there is not moved.
This is checked by its offline self-test, not by a full live pass.

### D6. Keep settings and state in the mod data folder

**Should**

Patchbay gives each mod a data folder that survives updates and is right on every OS. A path built by hand is
wrong somewhere.

- **Do:** ask Patchbay for the settings store or the folder. See
  [What a BML mod is](https://github.com/shaboogen-dev/Patchbay/blob/main/docs/sdk/mods.md).
- **Don't:** assemble a path from the home folder and a guess about the OS.

**Example:** the [Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) keeps options, key
remaps and view state in its settings store, but builds its MIDI export folder, `~/Music/fatyzzz-tracker`, by
hand. The map cache of [fatyzzz Tempo](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tempo) also
sits in a folder of its own.

### D7. Keep callbacks short and edit after the click

**Must**

Callbacks run on Bitwig's UI thread: slow work freezes Bitwig. Changing the project while Bitwig is still
handling the click or value change can leave it half updated.

- **Do:** analyse in the background. Make the edit once Bitwig has finished the event. See
  [Using the frameworks](https://github.com/shaboogen-dev/Patchbay/blob/main/docs/sdk/frameworks.md) and
  `PianoRoll.later` in the
  [Piano Roll framework](https://github.com/shaboogen-dev/Patchbay/blob/main/frameworks/piano-roll-framework/README.md).
- **Don't:** decode files or wait for anything inside a callback.

**Example:** [fatyzzz Chords](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-chords) runs each
Inspector button's edit after Bitwig has finished handling the click.
[fatyzzz Tempo](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tempo) analyses in the background and
writes the tempo when it is ready.

### D8. Guard every entry point and fall back to stock

**Must**

An exception that escapes your code lands in Bitwig's. A patch applied to a build you do not know can do
anything.

- **Do:** catch at every handler, log one line, carry on as stock Bitwig. On an unknown build do nothing.
- **Don't:** retry, show dialogs or guess.

**Example:** the
[Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) handlers each catch and log one
line, but after an error the key handler swallows the key instead of passing it on.
[fatyzzz Engine](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-engine) checks the audio
engine it lands in and leaves it stock on a build it does not recognise.

### D9. Never ship Bitwig files

**Must**

Bitwig's icons, fonts and images belong to Bitwig. Copies in your zip are a licence problem and go stale with
the next version.

- **Do:** reference Bitwig's own file, or draw your own. See
  [What a BML mod is](https://github.com/shaboogen-dev/Patchbay/blob/main/docs/sdk/mods.md).
- **Don't:** bundle copies of Bitwig's assets.

**Example:** [fatyzzz Quantize](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-quantize) declares its
action icon as a reference to Bitwig's own quantize icon and ships no image. The
[Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) ships only its own button icon and
reads Bitwig's monospace font from the installed Bitwig.
