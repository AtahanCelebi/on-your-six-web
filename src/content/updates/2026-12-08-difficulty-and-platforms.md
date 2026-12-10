---
title: Difficulty levels, an in-mission guide and first platform checks
date: 2026-12-08
summary: Easy, Medium and Hard difficulty, a tactics guide inside the mission, and the first Android and iOS build checks.
sources:
  - docs/DECISIONS.md D55, D56
  - docs/RELEASE_READINESS.md
---

The briefing now offers three difficulty levels. On Easy suspects hit 65% of the time and mostly hold their ground; on Medium they hit 70% and go down in four carbine hits; on Hard they hit 80% and take five. Stars are kept separately per difficulty.

A tactics guide can be opened during a mission. Its cards cover techniques such as stacking on a door, flashbang entries, slicing the pie, the fatal funnel and overwatch, each with a small diagram drawn by the game.

We also checked the platforms the game is made for. Android test builds export and run on an emulator, from the menu through a mission turn. They have not yet been tested on a real phone, so we are not claiming Android support. An iOS project can be generated, but building it needs a Mac, which the project does not have yet.
