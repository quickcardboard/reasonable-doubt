# Reasonable Doubt

A dark comedy puzzle game for phones, played backwards: you are paid to stage a
crime scene and frame someone, then you watch a detective reason through it.

This is a one-room prototype with four short jobs. It exists to answer one question: is watching the
detective work through your scene tense and funny?

## Play

    npm start        # then open http://localhost:8000
    npm test         # needs Node 20 or later; nothing to install

## How it fits together

- `js/engine.js`: the detective. Pure rules, no randomness. Every change to the
  case is a spoken step, so a player can always see why they failed.
- `js/levels/index.js`: the jobs, in order. Each one turns on a single realisation,
  written down as its `aha`. If a new job has no new `aha`, it is not a new job.
- `js/levels/pell.js`: the cast and every clue the study can hold.
- `js/art.js`: the room, drawn as a linoprint. Teal is the room, cream is
  evidence, marmalade is anything you tampered with, and red is the detective.
- `js/lino.js`: turns clean shapes into hand-cut ones: uneven edges, gouge marks.
- `js/game.js`: the screens and controls.

The tests play every scene a player can afford. They check that each ending is
reachable, that each failure explains itself, and that the job is hard to win by
accident.
