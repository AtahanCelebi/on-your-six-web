---
title: Main menu, campaign map and saved progress
date: 2026-12-06
summary: The game now opens on a main menu, missions sit on a campaign map, and stars and best results are saved between sessions.
sources:
  - docs/DECISIONS.md D42
  - docs/CAMPAIGN_ARCHITECTURE.md
---

The game now starts on a main menu over a night street scene rendered in the engine. From there the Urban Crisis campaign map shows six operations linked in order, with an optional special operation that opens once enough stars have been earned.

Each mission has a briefing with its objectives and star goal, and a debrief that shows losses, turns, score and what the result unlocked. Progress is saved on the device: completed missions, best stars and best results are kept, and the save survives a restart.

Only the first mission, Safe House, has a playable level so far. The others have their place on the map and a briefing, but no level yet.
