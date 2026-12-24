# Reasonable Doubt

A dark comedy puzzle game for phones, played backwards: you are paid to stage a
crime scene and frame someone, then you watch a detective reason through it.

This is a prototype with four settings: an easy kitchen, a theatre, and a
trickier storm and ship. A fifth, the study, uses the original rules and is hidden. It exists to answer one question: is watching the
detective work through your scene tense and funny?

## Play

    npm start        # then open http://localhost:8000
    npm test         # needs Node 20 or later; nothing to install

## How it fits together

- `js/world.js`: the new core, used by every setting but the study. Items react to events
  such as wind, rain and thunder, so they affect each other and order matters.
  The detective retells the evening and stops at the first thing that breaks it.
- `js/levels/kitchen.js`: the easy jobs, with no clock and actions to spare. The cat is
  the mechanic: she can be tempted or let out, but never told what to do.
- `js/levels/ship.js`: a cabin you can lean. Everything loose slides, including the penguin.
- `js/levels/theatre.js`: a rope, a chandelier, a trapdoor and a hook. Things fall.
- `js/levels/storm.js`: the stormy night jobs. Each has 5 to 7 actions, a main ending
  and two secret ones. A secret is a different story that also holds together.
- `js/engine.js`: the original core, used by the other jobs. Pure rules, no randomness. Every change to the
  case is a spoken step, so a player can always see why they failed.
- `js/levels/index.js`: the settings and their jobs. A setting is one room and cast,
  reused. Jobs never depend on each other, and the rules that decide a job are
  shown on its own screen. Each job turns on a single realisation,
  written down as its `aha`. If a new job has no new `aha`, it is not a new job.
- `js/levels/pell.js`: the cast and every clue the study can hold.
- `js/art.js`: the room, drawn as a linoprint. Each room has its own hues (`style.css`). White is
  evidence, marmalade is anything you tampered with, stone grey is
  evidence that only reacts to other things, and red is the detective.
- `js/lino.js`: turns clean shapes into hand-cut ones: uneven edges, gouge marks.
- `js/game.js`: the screens and controls.

The tests play every scene a player can afford. They check that each ending is
reachable, that each failure explains itself, and that the job is hard to win by
accident.
