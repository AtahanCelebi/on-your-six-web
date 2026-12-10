---
title: Hostages, objectives and an armoured entry
date: 2026-12-07
summary: Mission objectives moved into the level data, hostages got their own behaviour, and each mission now opens with the squad arriving in an armoured truck.
sources:
  - docs/DECISIONS.md D45–D50
  - docs/PROJECT_STATUS.md
---

Objectives and suspect behaviour are now part of each level's data rather than code. In Safe House the team has to neutralise every suspect, reach both hostages alive and, if possible, take one suspect alive.

Hostages react to what happens around them: they cower when shots or explosions come close, comply when an operator is near, and one of them may try to run for the exit. A hostage taker watches his hostage: a kicked door, gunfire in the room or seeing the team, and he shoots three ticks later unless a flashbang stops him. The last suspect standing may surrender.

Missions also open with a short sequence: the armoured truck pulls up, the doors open and the four operators take their starting positions before the first plan. On success the survivors and rescued hostages walk back to the truck before the debrief. Locked doors arrived too: trying to open one quietly fails and costs the points, and the team remembers it for the next plan.
