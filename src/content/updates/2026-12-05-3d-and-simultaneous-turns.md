---
title: From a 2D prototype to 3D, and from real time to turns
date: 2026-12-05
summary: The flat 2D prototype was replaced by a 3D top-down view, and the real-time-with-pause model gave way to simultaneous turns on a one-metre grid.
sources:
  - docs/PROJECT_AUDIT.md
  - docs/DECISIONS.md D21–D31
  - docs/TURN_SYSTEM.md
---

The first prototype drew operators as coloured circles on a flat map. It proved the planning idea but did not look or move like a serious tactical game, so the project moved to a 3D top-down presentation: animated operators in armour, a furnished house, walls cut at waist height so the rooms stay readable, and a tilted camera.

The first 3D build ran in real time with a pause button. After playing it, we changed the core model: both sides now plan a turn, then the turn resolves for everyone at once, one tick at a time. Movement sits on a visible one-metre grid and every action costs points from a budget of ten per operator per turn. Suspects are run by the computer with the same rules and only know what they have seen or heard.

The same week added door coordination: the operator with the breach order opens the door, teammates hold their positions until it opens, then pass through one at a time in the order they were given orders.
