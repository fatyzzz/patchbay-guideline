---
title: Patchbay mod guideline
---

A design guideline for mods that run in Bitwig Studio through Patchbay (BML). It is about how a mod should feel
and behave for the person using it: where it lives, what it does to the project, how it looks, what it does with
keys and sound, and what it says about itself.

It is not about how to build a mod. For that, read
[Patchbay's SDK docs](https://github.com/shaboogen-dev/Patchbay/tree/main/docs/sdk).

## Disclaimer

Unofficial. Written by fatyzzz, the author of fatyzzz tools, as a v0 draft: it is one author's opinion on what
makes a mod feel like a part of Bitwig. Not by the authors of Patchbay (shaboogen), of Patchbay Launcher
(Marius R.) or by Bitwig GmbH. Disagree or miss a rule: open an Issue or a pull request.

## The seven principles

1. It lives where Bitwig would have put it. ([Where things go](place.md))
2. It edits the real project. ([Project data and safety](data.md))
3. Without the mod the project is the same. ([Project data and safety](data.md))
4. It looks like the theme the user chose. ([Look](look.md))
5. It never takes a key or the transport from Bitwig. ([Keys, mouse and sound](input.md))
6. When it fails, Bitwig is stock. ([Project data and safety](data.md))
7. It says honestly what was tested. ([Words, docs and releases](words.md))

## Pages

- [Where things go](place.md): menus, Inspector, Settings, actions, names, switches.
- [Project data and safety](data.md): real data, Undo, projects without the mod, failing safely.
- [Look](look.md): theme colours, fonts, contrast, layout.
- [Colour](colour.md): theme keys by role with stock values, the grey ladder, the accent, track colours, contrast, how themes apply.
- [Type](type.md): font styles, letter case, number formats, alignment in value boxes.
- [Metrics](metrics.md): control heights, row pitches, insets, radii, strokes, text boxes.
- [Components](components.md): each stock control with its sizes, captured states, theme keys and a drawn sample.
- [Keys, mouse and sound](input.md): shortcuts, note offs, the transport, the mouse.
- [Words, docs and releases](words.md): labels, README, support table, changelog, releases, tests.
- [Checklist](checklist.md): every rule as a tick box.

## How to read a rule

Each rule has a stable ID (P1, D3, L2, K4, W5), so it can be cited in a review or an Issue, and one mark:

- **Must**: ignoring it can break a user's project or data, Bitwig itself, or another mod.
- **Should**: taste and polish. Break it when you have a reason, and know that you did.

Then come the reason, one Do, one Don't and one real example.

## About the examples

Every example is taken from the public
[fatyzzz tools](https://github.com/fatyzzz/fatyzzz-tools) and says how that mod does it, not that the mod is
finished. Those mods are a beta. The Tracker is at version 0.1.0: parts of it were checked by its offline
self-test only, hearing its notes was confirmed through logs and not yet by ear, and Windows and Linux are
untested. Several rules name a place where the mods themselves fall short.

## Credits

Some starting points came from [zezic/bitwig-research](https://github.com/zezic/bitwig-research) (GPL-3.0);
every number here was re-checked on 6.1.10.

## Propose a change

Open an Issue or a pull request at
[fatyzzz/patchbay-guideline](https://github.com/fatyzzz/patchbay-guideline). A new rule needs the same parts as
the others: an imperative sentence, the reason, a Do, a Don't and a real example from a public mod. Rules keep
their IDs; a removed rule's ID is not reused.
