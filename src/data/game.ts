/**
 * Verified game facts. Every value is copied from the Godot project, not from design ideas.
 * Sources (repository root):
 *  - rules:      scripts/tactics/tactical_rules.gd (defaults) + resources/tactics/rules.tres (overrides)
 *  - strings:    resources/i18n/strings.csv (English column)
 *  - campaign:   resources/campaign/urban_crisis.tres + resources/campaign/missions/*.tres
 *  - squad:      resources/tactics/levels/house_01.json + in-game operator cards
 *  - platforms:  docs/RELEASE_READINESS.md (2026-12-08) + export_presets.cfg
 * When the game changes, update this file and docs/WEBSITE_DESIGN_BRIEF.md together.
 */

export const rules = {
  pointsPerTurn: 10,
  turnLimit: 20,
  stepCost: 1,
  openDoorCost: 2,
  kickDoorCost: 1,
  facingCost: 0,
  /** Flashbang and frag grenade end the operator's turn: they use every point left. */
  grenadeCost: 'all remaining points',
  operatorFovDeg: 120,
  hostileFovDeg: 100,
  sightRangeM: 14,
  gridCellM: 1,
  hostageTakerTicks: 3,
  surrenderChancePct: 60,
} as const;

export type OperatorColor = 'blue' | 'green' | 'yellow' | 'purple';

export interface Operator {
  name: string;
  role: string;
  weapon: string;
  color: OperatorColor;
}

/** The four operators of the playable mission, as their HUD cards show them. */
export const squad: Operator[] = [
  { name: 'Michael Hayes', role: 'Team leader', weapon: 'Carbine', color: 'blue' },
  { name: 'Daniel Cruz', role: 'Assault', weapon: 'Carbine', color: 'green' },
  { name: 'Ryan Walker', role: 'Assault', weapon: 'Carbine', color: 'yellow' },
  { name: 'Lucas Brennan', role: 'Support', weapon: 'Shotgun', color: 'purple' },
];

export type ActionKind = 'move' | 'door' | 'throw' | 'wait' | 'face';

export interface PlannedAction {
  kind: ActionKind;
  label: string;
  /** Points this action costs. Throws use whatever is left. */
  cost: number;
  /** Optional note shown under the action. */
  note?: string;
}

export interface PlannedLane {
  operator: string;
  color: OperatorColor;
  actions: PlannedAction[];
  /** What the HUD card reads after planning. */
  left: number;
}

/**
 * Turn 1 of the demo plan on mission 01 (scripts/tactics/demo_squad_plan.gd, `_opening` turn 1),
 * as the in-game order queue lists it. Hayes's "pass when the door opens" is a hold, not a cost:
 * he spends 2 + 2 points and keeps 6 (the card reads "6 pts left").
 */
export const turnOnePlan: PlannedLane[] = [
  {
    operator: 'Daniel Cruz',
    color: 'green',
    left: 0,
    actions: [
      { kind: 'move', label: 'Move 1 m', cost: 1 },
      { kind: 'door', label: 'Kick the door', cost: 1, note: 'Loud: rooms nearby hear it' },
      { kind: 'throw', label: 'Flashbang into the entrance', cost: 8, note: 'Uses all points left' },
    ],
  },
  {
    operator: 'Michael Hayes',
    color: 'blue',
    left: 6,
    actions: [
      { kind: 'move', label: 'Move 2 m', cost: 2 },
      { kind: 'wait', label: 'Pass when the door opens', cost: 0, note: 'Holds at the door' },
      { kind: 'move', label: 'Go in after the flashbang', cost: 2 },
      { kind: 'face', label: 'Face north and watch', cost: 0 },
    ],
  },
  {
    operator: 'Ryan Walker',
    color: 'yellow',
    left: 0,
    actions: [{ kind: 'move', label: 'Move 10 m around the house', cost: 10 }],
  },
  {
    operator: 'Lucas Brennan',
    color: 'purple',
    left: 0,
    actions: [{ kind: 'move', label: 'Move 10 m around the house', cost: 10 }],
  },
];

export type MissionStatus = 'playable' | 'in-development';

export interface Mission {
  id: string;
  title: string;
  summary: string;
  status: MissionStatus;
  /** Optional branch, unlocked by total stars. */
  special?: { requiresStars: number };
}

/** Campaign "Urban Crisis": the mission graph from urban_crisis.tres, texts from strings.csv. */
export const campaign = {
  title: 'Urban Crisis',
  summary: 'Coordinated attacks across the north of the city. Clear them in order.',
  missions: [
    {
      id: 'M01',
      title: 'Safe House',
      summary:
        'Two hostages held in a house. Clear the rooms and reach each hostage. The last suspect may surrender.',
      status: 'playable',
    },
    {
      id: 'M02',
      title: 'Warehouse',
      summary: 'Arms smugglers in the harbour warehouses. Wide area, little cover.',
      status: 'in-development',
    },
    {
      id: 'M03',
      title: 'Apartment',
      summary: 'Narrow corridors, closed doors, close-quarters fighting.',
      status: 'in-development',
    },
    {
      id: 'M04',
      title: 'Extraction',
      summary: 'Get a wounded informant out along the street.',
      status: 'in-development',
    },
    {
      id: 'M05',
      title: 'Hostage Site',
      summary: 'Special operation: the hidden address holding the hostages.',
      status: 'in-development',
      special: { requiresStars: 3 },
    },
    {
      id: 'M06',
      title: 'Office Complex',
      summary: 'Finale: the lead target in a multi-storey office block.',
      status: 'in-development',
    },
  ] satisfies Mission[],
} as const;

/** Star rating per mission (StarRules + the briefing's star line). */
export const starTable = [
  { result: 'Success, no operator lost', stars: 5 },
  { result: 'Success, one lost', stars: 4 },
  { result: 'Success, two lost', stars: 3 },
  { result: 'Success, three or more lost', stars: 2 },
  { result: 'Mission failed', stars: 0 },
] as const;

/** Difficulty summaries exactly as the briefing screen shows them. */
export const difficulties = [
  { name: 'Easy', summary: 'Suspects hit 65% and mostly hold their ground.' },
  { name: 'Medium', summary: 'Suspects hit 70% and go down in 4 carbine hits.' },
  { name: 'Hard', summary: 'Suspects hit 80% and go down in 5 carbine hits.' },
] as const;

export type PlatformState = 'in-development' | 'build-only' | 'planned';

export interface Platform {
  name: string;
  state: PlatformState;
  detail: string;
}

/** Platform status from docs/RELEASE_READINESS.md. No store listing exists anywhere. */
export const platforms: Platform[] = [
  {
    name: 'Android',
    state: 'build-only',
    detail: 'Target platform. Test builds install on an emulator; not yet tested on a real phone.',
  },
  {
    name: 'iOS',
    state: 'planned',
    detail: 'Target platform. Builds need a Mac, which the project does not have yet.',
  },
  {
    name: 'Windows',
    state: 'in-development',
    detail: 'Where the game is developed and tested. No public build.',
  },
];
