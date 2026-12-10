import type { ImageMetadata } from 'astro';

import heroNightStreet from '~/assets/media/hero-night-street.webp';
import ctaNightStreet from '~/assets/media/cta-night-street.webp';
import heroArmoredEntry from '~/assets/media/hero-armored-entry.webp';
import introArrival from '~/assets/media/intro-arrival.webp';
import planStackAndBreach from '~/assets/media/plan-stack-and-breach.webp';
import planFlashbangThrow from '~/assets/media/plan-flashbang-throw.webp';
import planTurnOneOverview from '~/assets/media/plan-turn-one-overview.webp';
import resolveBreached from '~/assets/media/resolve-breached.webp';
import resolveEntry from '~/assets/media/resolve-entry.webp';
import hostageTaker from '~/assets/media/hostage-taker.webp';
import hostageFlashbang from '~/assets/media/hostage-flashbang.webp';
import squadStacked from '~/assets/media/squad-stacked.webp';
import hudPlanning from '~/assets/media/hud-planning.webp';
import hudResolving from '~/assets/media/hud-resolving.webp';
import menuMain from '~/assets/media/menu-main.webp';
import menuCampaignMap from '~/assets/media/menu-campaign-map.webp';
import menuBriefing from '~/assets/media/menu-briefing.webp';
import menuDebrief from '~/assets/media/menu-debrief.webp';
import cineSide from '~/assets/media/cine-side.webp';
import cineLowWide from '~/assets/media/cine-low-wide.webp';
import cineShoulder from '~/assets/media/cine-shoulder.webp';
import cineReverse from '~/assets/media/cine-reverse.webp';

export type MediaCategory = 'planning' | 'room-clearing' | 'hostage-rescue' | 'operators' | 'cinematic' | 'menus';

export const categoryLabels: Record<MediaCategory, string> = {
  planning: 'Tactical planning',
  'room-clearing': 'Room clearing',
  'hostage-rescue': 'Hostage rescue',
  operators: 'Operators',
  cinematic: 'Cinematic camera',
  menus: 'Campaign and menus',
};

export interface MediaItem {
  id: string;
  image: ImageMetadata;
  alt: string;
  caption: string;
  category: MediaCategory;
  /** Where the frame comes from. Every image is an unedited in-engine capture (only cropped). */
  source: string;
}

/**
 * Every screenshot on the site. All are captured from the Godot project (build 0.1.0, December 2026)
 * with tools/capture.gd or the game's own menu scene; none is painted over or composited.
 * See website/ASSET_MANIFEST.md for capture commands and licence notes.
 */
export const media: MediaItem[] = [
  {
    id: 'plan-stack-and-breach',
    image: planStackAndBreach,
    alt: 'Top-down view of four SWAT operators stacked outside a door. Labels on the map read Kick, Waits for flashbang and Waits for door; coloured route lines lead from each operator.',
    caption: 'Planning turn 1: the breacher will kick the door and throw a flashbang; the leader waits for the door.',
    category: 'planning',
    source: 'Mission 01, demo plan, turn 1 (planning)',
  },
  {
    id: 'plan-flashbang-throw',
    image: planFlashbangThrow,
    alt: 'Planning view of a house interior. A pale arc marks where a flashbang will land inside the entrance hall, with the note 6 pts left; the order queue lists each operator’s steps.',
    caption: 'A flashbang uses every point the operator has left, so it is always the last order of a turn.',
    category: 'planning',
    source: 'Mission 01, demo plan, turn 1 (planning)',
  },
  {
    id: 'plan-turn-one-overview',
    image: planTurnOneOverview,
    alt: 'Wider planning view of the house with the order queue on the left, operator cards along the top, the action bar with Facing, Open door, Kick door, Flashbang and Grenade buttons, and a Play turn button.',
    caption: 'The full planning screen: operator cards, the order queue and the action bar with point costs.',
    category: 'planning',
    source: 'Mission 01, demo plan, turn 1 (planning)',
  },
  {
    id: 'hud-planning',
    image: hudPlanning,
    alt: 'Top-down view of the house at the start of the mission. One room holds a hostage marked Hostage; the operators wait outside near the armoured truck.',
    caption: 'The start of mission 01. Rooms nobody has seen stay unlit until an operator looks in.',
    category: 'planning',
    source: 'Mission 01, turn 1, English interface (docs/screens/i18n)',
  },
  {
    id: 'resolve-breached',
    image: resolveBreached,
    alt: 'Close top-down view of the front door after the kick: the word Breached over the doorway, splinters on the floor and two operators entering.',
    caption: 'Resolving the turn: the door is down and the team moves in behind the flash.',
    category: 'room-clearing',
    source: 'Mission 01, demo plan, turn 1 (resolving)',
  },
  {
    id: 'resolve-entry',
    image: resolveEntry,
    alt: 'The order queue shows checkmarks next to completed orders while operators move through the breached front door.',
    caption: 'While a turn resolves, the order queue ticks off each order as it happens.',
    category: 'room-clearing',
    source: 'Mission 01, demo plan, turns 1 to 2',
  },
  {
    id: 'hud-resolving',
    image: hudResolving,
    alt: 'Wide view of the house during turn 3, operators inside the rooms and the hostage room partly revealed.',
    caption: 'Turn 3 resolving: the house opens up room by room as operators see into it.',
    category: 'room-clearing',
    source: 'Mission 01, turn 3, English interface (docs/screens/i18n)',
  },
  {
    id: 'hostage-taker',
    image: hostageTaker,
    alt: 'Close top-down view of a hostage in a yellow top sitting on the floor, with an armed suspect marked by a red ring standing beside her.',
    caption: 'A hostage taker: a kicked door, gunfire in the room or seeing the team, and he shoots the hostage three ticks later.',
    category: 'hostage-rescue',
    source: 'Mission 01, hostage room, map revealed for the capture',
  },
  {
    id: 'hostage-flashbang',
    image: hostageFlashbang,
    alt: 'Top-down view of the bedroom with the hostage on the floor while operators wait outside; a caption from the hostage reads Don’t, please!',
    caption: 'A flashbang stops the hostage taker. The hostage is rescued when an operator stands next to her.',
    category: 'hostage-rescue',
    source: 'Mission 01, flashbang scenario',
  },
  {
    id: 'squad-stacked',
    image: squadStacked,
    alt: 'Angled close view of four armoured operators with helmets and rifles, each standing in a coloured ring: blue, green, yellow and purple.',
    caption: 'The four operators. Each keeps their own colour on the map, the routes and the order queue.',
    category: 'operators',
    source: 'Mission 01, perspective camera',
  },
  {
    id: 'intro-arrival',
    image: introArrival,
    alt: 'An armoured truck with red and blue light bars pulls up on a night street beside the house.',
    caption: 'Each mission opens with the team arriving in an armoured truck; survivors return to it on success.',
    category: 'operators',
    source: 'Mission 01, opening sequence (1.2 s)',
  },
  {
    id: 'hero-armored-entry',
    image: heroArmoredEntry,
    alt: 'Operators climbing out of the back doors of the armoured truck onto the pavement beside the house at night.',
    caption: 'The opening sequence ends with the squad on the pavement, ready for the first plan.',
    category: 'operators',
    source: 'Mission 01, opening sequence (1.9 s)',
  },
  {
    id: 'cine-side',
    image: cineSide,
    alt: 'Side view inside a living room: an operator aims a rifle at a suspect across the room; a tracer line connects them.',
    caption: 'Now and then a shot is replayed from a low cinematic camera in slow motion.',
    category: 'cinematic',
    source: 'Cinematic camera, staged capture',
  },
  {
    id: 'cine-low-wide',
    image: cineLowWide,
    alt: 'Low wide angle from behind an operator’s legs looking across a sitting room at a suspect in a doorway.',
    caption: 'The low wide shot, one of the cinematic camera’s framings.',
    category: 'cinematic',
    source: 'Cinematic camera, staged capture',
  },
  {
    id: 'cine-shoulder',
    image: cineShoulder,
    alt: 'Over-the-shoulder view of an operator with SWAT printed on his vest aiming at a suspect between two doors.',
    caption: 'Over the shoulder, as the operator fires.',
    category: 'cinematic',
    source: 'Cinematic camera, staged capture',
  },
  {
    id: 'cine-reverse',
    image: cineReverse,
    alt: 'Reverse angle of a suspect in a white tracksuit holding a rifle beside a doorway, shell casings in the air.',
    caption: 'The reverse angle, from a real exchange of fire during a turn.',
    category: 'cinematic',
    source: 'Cinematic camera, mission 01 turn 3',
  },
  {
    id: 'menu-campaign-map',
    image: menuCampaignMap,
    alt: 'Campaign map titled Urban Crisis with linked mission markers: Safe House, Warehouse, Apartment, Extraction, Hostage Site and Office Complex, and a side panel showing the stars earned.',
    caption: 'The Urban Crisis campaign map. Stars and best results are saved per mission.',
    category: 'menus',
    source: 'Campaign map, demo progress',
  },
  {
    id: 'menu-briefing',
    image: menuBriefing,
    alt: 'Mission briefing for Safe House listing the objectives, the star goal and Easy, Medium and Hard difficulty buttons next to Start operation.',
    caption: 'The briefing lists the objectives and the star goal, and sets the difficulty.',
    category: 'menus',
    source: 'Mission briefing, demo progress',
  },
  {
    id: 'menu-debrief',
    image: menuDebrief,
    alt: 'Debrief screen reading Mission accomplished with four of five stars, losses, turns and score, and buttons Back to map and Replay.',
    caption: 'The debrief: stars, losses, turns and score, and what the result unlocked.',
    category: 'menus',
    source: 'Mission debrief, demo progress',
  },
  {
    id: 'menu-main',
    image: menuMain,
    alt: 'Main menu over a night street scene: the title Pointman Tactics, the campaign button, a greyed-out Defense entry marked Coming soon, Settings and Credits.',
    caption: 'The main menu. Defense missions are listed but not available yet.',
    category: 'menus',
    source: 'Main menu, demo progress',
  },
];

export const byId = (id: string): MediaItem => {
  const item = media.find((m) => m.id === id);
  if (!item) throw new Error(`Unknown media id: ${id}`);
  return item;
};

/** Full-bleed backgrounds from the game's own main-menu scene, rendered without the menu. */
export const backgrounds = {
  hero: {
    image: heroNightStreet,
    alt: 'Three SWAT operators advance down a night street lined with lit tower blocks, a police light bar glowing behind them.',
    source: 'Main menu scene (scripts/menu/backdrop/menu_backdrop.gd), rendered without the interface',
  },
  closing: {
    image: ctaNightStreet,
    alt: 'Operators gathered beside a patrol vehicle under street lights in a narrow city street at night.',
    source: 'Main menu scene, briefing framing, rendered without the interface',
  },
} as const;
