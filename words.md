---
title: Words, docs and releases
---

What a mod says about itself is part of the mod: its labels, its README, its changelog and what it claims to
have been tested on.

The examples show how the fatyzzz mods do it today. They are a beta, not proof that a rule is fully met.

### W1. Use plain words and helpful empty states

**Should**

A newcomer reads your labels long before your README. A word Bitwig does not use, or a blank panel, stops them.

- **Do:** use Bitwig's terms. When there is nothing to show, say what to do next.
- **Don't:** leave a panel empty or explain it in jargon.

**Example:** with no clip the [Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) says
"Click a note clip in the arranger or the launcher to edit it here." On an audio clip it says that it edits note
clips. Its README has a Words table.

### W2. Write a README a newcomer can follow

**Should**

The README is the manual. Someone who just ticked the mod wants to find it and try it, not learn how it works
inside.

- **Do:** in this order: where to find it in Bitwig, a first minute, settings, known limits.
- **Don't:** open with the internals.

**Example:** the [Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) README has Where to
find it, First minute, Settings, Known limits and Not there yet. The README of
[fatyzzz Tempo](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tempo) still opens with how it works.

### W3. Publish an honest support table

**Must**

Users decide from it whether to trust a project to your mod. "Should work" is not "tested".

- **Do:** per OS and Bitwig version say which it is: tested live, checked offline, or untested.
- **Don't:** round up.

**Example:** the [Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) README has a table
by Bitwig version and OS: macOS 6.1.7 and 6.1.10 tested live, Windows and Linux not tested.
[fatyzzz Engine](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-engine) marks three of its four
platforms as included but not run live.

### W4. Keep a changelog and one version number

**Should**

Users want to know what changed for them, and which version they have.

- **Do:** keep one CHANGELOG per mod, in sentences a user understands. The version in mod.json is the version of
  the released zip.
- **Don't:** paste commit messages.

**Example:** the changelog of [fatyzzz Tempo](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tempo)
describes each fix as the user saw it. The packaging script names the zip from mod.json and stops when the built
mod.json differs from the repository's. Three of the twelve mods have no changelog yet.

### W5. Release one checked zip per mod

**Should**

One file per mod, the same for every OS, is easy to install, to verify and to roll back.

- **Do:** ship one zip per mod and version, with checksums, and only after it passes Patchbay's offline check. See
  [Building and checking a mod](https://github.com/shaboogen-dev/Patchbay/blob/main/docs/sdk/building.md).
- **Don't:** release a build that was only tried on your machine.

**Example:** each fatyzzz release has one zip per mod, the same for every OS. The build of, say,
[fatyzzz Transients](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-transients) writes a
SHA256SUMS.txt into the mod folder and runs the offline check.

### W6. Test offline what you can and list the live checks

**Should**

Logic that does not need Bitwig can be tested in seconds on every build. What only Bitwig can show needs a
written list, or nobody checks it.

- **Do:** write an offline self-test for the pure logic, and a numbered live check list in the README.
- **Don't:** call something tested because the self-test passed.

**Example:** the core of the [Tracker](https://github.com/fatyzzz/fatyzzz-tools/tree/main/fatyzzz-tracker) has a
self-test that runs without Bitwig, and its README lists twelve live checks under Testing.
