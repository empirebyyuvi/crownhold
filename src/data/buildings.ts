import type { BuildingDef } from '../types';

export const BUILDING_COST_GROWTH = 1.15;

/** Ownership milestones that each double a building's output. */
export const BUILDING_MILESTONES = [10, 25, 50, 100, 150, 200];

/**
 * Twelve holdings across four eras and four guilds (3 per guild).
 * Base cost roughly x11 per step while base CPS rises ~x5.6 per step,
 * so cheaper tiers stay worthwhile via upgrades and milestones while new
 * tiers offer fresh scaling rather than instant exponential runaway.
 */
export const BUILDINGS: BuildingDef[] = [
  {
    id: 'farm',
    name: 'Wheatstead Farm',
    plural: 'Wheatstead Farms',
    era: 1,
    guild: 'harvest',
    baseCost: 15,
    baseCps: 0.5,
    icon: 'farm',
    flavor: 'Golden rows of barley and emmer that tithe a modest harvest to the hall.',
  },
  {
    id: 'forge',
    name: "Tinker's Forge",
    plural: "Tinker's Forges",
    era: 1,
    guild: 'craft',
    baseCost: 160,
    baseCps: 3,
    icon: 'forge',
    flavor: 'Anvils ring from dawn to dusk repairing ploughs, pots, and spearheads.',
  },
  {
    id: 'market',
    name: 'Tollbridge Market',
    plural: 'Tollbridge Markets',
    era: 1,
    guild: 'commerce',
    baseCost: 1_800,
    baseCps: 18,
    icon: 'market',
    flavor: 'Every cart crossing the river bridge pays a small copper toll.',
  },
  {
    id: 'granary',
    name: 'Sunmeadow Granary',
    plural: 'Sunmeadow Granaries',
    era: 2,
    guild: 'harvest',
    baseCost: 20_000,
    baseCps: 110,
    icon: 'granary',
    flavor: 'Timber silos tall enough to bank a kingdom against three lean winters.',
  },
  {
    id: 'scriptorium',
    name: 'Crown Scriptorium',
    plural: 'Crown Scriptoria',
    era: 2,
    guild: 'arcana',
    baseCost: 220_000,
    baseCps: 620,
    icon: 'scriptorium',
    flavor: 'Robed copyists illuminate tax rolls so finely that nobles pay to read them.',
  },
  {
    id: 'mint',
    name: 'Sovereign Mint',
    plural: 'Sovereign Mints',
    era: 2,
    guild: 'commerce',
    baseCost: 2_400_000,
    baseCps: 3_500,
    icon: 'mint',
    flavor: 'Balanced silver and sun-gold blanks struck with your likeness.',
  },
  {
    id: 'foundry',
    name: 'Imperial Foundry',
    plural: 'Imperial Foundries',
    era: 3,
    guild: 'craft',
    baseCost: 24_000_000,
    baseCps: 20_000,
    icon: 'foundry',
    flavor: 'Riverwheel bellows breathe fire into furnaces that never sleep.',
  },
  {
    id: 'observatory',
    name: 'Astral Observatory',
    plural: 'Astral Observatories',
    era: 3,
    guild: 'arcana',
    baseCost: 270_000_000,
    baseCps: 115_000,
    icon: 'observatory',
    flavor: 'Court astrologers chart propitious hours for coinage and conquest.',
  },
  {
    id: 'fleet',
    name: 'Imperial Grain Fleet',
    plural: 'Imperial Grain Fleets',
    era: 3,
    guild: 'harvest',
    baseCost: 3_000_000_000,
    baseCps: 660_000,
    icon: 'fleet',
    flavor: 'Hundred-oar galleons carrying Vaelorian wheat to every harbor on the chart.',
  },
  {
    id: 'exchange',
    name: 'Spiceway Exchange',
    plural: 'Spiceway Exchanges',
    era: 4,
    guild: 'commerce',
    baseCost: 33_000_000_000,
    baseCps: 3_800_000,
    icon: 'exchange',
    flavor: 'Saffron, star-amber, and rare inks change hands beneath alabaster domes.',
  },
  {
    id: 'sanctum',
    name: 'Starfall Sanctum',
    plural: 'Starfall Sanctums',
    era: 4,
    guild: 'arcana',
    baseCost: 370_000_000_000,
    baseCps: 22_000_000,
    icon: 'sanctum',
    flavor: 'Levitating crystals hum in harmony with the coins in your vault.',
  },
  {
    id: 'crucible',
    name: 'Phoenix Crucible',
    plural: 'Phoenix Crucibles',
    era: 4,
    guild: 'craft',
    baseCost: 4_100_000_000_000,
    baseCps: 130_000_000,
    icon: 'crucible',
    flavor: 'Forged in undying hearthfire, each bar of sunsteel is worth a province.',
  },
];

export const BUILDING_MAP: Record<string, BuildingDef> = Object.fromEntries(
  BUILDINGS.map((b) => [b.id, b])
);

export function milestoneMultiplier(owned: number): number {
  let m = 1;
  for (const threshold of BUILDING_MILESTONES) {
    if (owned >= threshold) m *= 2;
  }
  return m;
}

export function nextMilestone(owned: number): number | null {
  for (const threshold of BUILDING_MILESTONES) {
    if (owned < threshold) return threshold;
  }
  return null;
}
