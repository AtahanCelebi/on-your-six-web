import type { Feature } from '~/components/FeatureList.astro';
import { rules } from './game';

/** The eight core features shown on the home page. All exist in build 0.1.0 (mission 01). */
export const coreFeatures: Feature[] = [
  {
    title: 'Individual operator control',
    body: 'Four named operators, each with their own colour, route line and orders. Give one a long flank and another a single step; nobody moves until you play the turn.',
    data: 'Hayes, Cruz, Walker, Brennan',
  },
  {
    title: 'Route planning on a grid',
    body: 'Tap cells to lay a route. Steps go in eight directions but never cut a corner or slip diagonally through a doorway, so a path is exactly as long as it looks.',
    data: `${rules.stepCost} point per ${rules.gridCellM} m cell, ${rules.pointsPerTurn} points a turn`,
  },
  {
    title: 'Simultaneous turns',
    body: 'You plan, the suspects plan, then both sides act at once, tick by tick. They never see your orders, and you only see them while an operator does.',
    data: `${rules.turnLimit} turns to finish the job`,
  },
  {
    title: 'Doors and breaching',
    body: 'Open a door quietly or kick it in. A kick is quicker and the rooms beyond hear it. Some doors are locked, and the team only finds out by trying one.',
    data: `Open ${rules.openDoorCost} points, kick ${rules.kickDoorCost} point`,
  },
  {
    title: 'Squad coordination',
    body: 'Stack up on a door: whoever has the breach goes first and the others hold until it opens, then flow through one at a time in the order you gave them.',
    data: 'First ordered moves first',
  },
  {
    title: 'Weapons and grenades',
    body: 'Choose a carbine or a shotgun for each operator before the first turn. A flashbang stuns the suspects near where it lands; a frag grenade kills. Either one ends that operator’s turn.',
    data: 'A throw uses every point left',
  },
  {
    title: 'Line of sight and field of view',
    body: 'Each operator sees a forward cone. Walls and closed doors block it, furniture does not. Rooms nobody has looked into stay dark, and you only see a suspect while one of your operators does.',
    data: `${rules.operatorFovDeg}° view, up to ${rules.sightRangeM} m`,
  },
  {
    title: 'Hostage rescue',
    body: 'A hostage taker who hears a kick, hears gunfire in the room or sees the team shoots his hostage a few ticks later, unless a flashbang stops him first. An operator standing next to a hostage rescues them.',
    data: `${rules.hostageTakerTicks} ticks to react`,
  },
];
