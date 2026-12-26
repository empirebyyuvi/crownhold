import type { LegacyPerkDef } from '../types';

export interface InheritanceBundle {
  coins: number;
  buildings: Record<string, number>;
}

export const INHERITANCE_BUNDLES: InheritanceBundle[] = [
  { coins: 0, buildings: {} },
  { coins: 6_000, buildings: { farm: 6 } },
  { coins: 150_000, buildings: { farm: 12, forge: 4 } },
  { coins: 3_000_000, buildings: { farm: 20, forge: 8, market: 3 } },
];

export const LEGACY_PERKS: LegacyPerkDef[] = [
  {
    id: 'bloodline',
    name: 'Royal Bloodline',
    icon: 'crown',
    maxLevel: 5,
    costs: [3, 8, 20, 60, 180],
    summary: 'Ancient royal lineage deepens every source of coin.',
    levelText: (lvl) =>
      lvl === 0 ? 'No bonus yet' : `+${lvl * 25}% all coin production (buildings and clicks)`,
  },
  {
    id: 'signet',
    name: 'Signet of Command',
    icon: 'ring',
    maxLevel: 4,
    costs: [2, 7, 25, 90],
    summary: 'Multiplies your base click power permanently.',
    levelText: (lvl) => `Click power from your hand ×${Math.pow(2, lvl)}`,
  },
  {
    id: 'tithe',
    name: 'Hereditary Tax Code',
    icon: 'scroll',
    maxLevel: 3,
    costs: [6, 25, 100],
    summary: 'Manual clicks draw directly from your realm’s economy.',
    levelText: (lvl) =>
      `Each manual click also earns +${lvl * 3}% of your Coins/sec`,
  },
  {
    id: 'inheritance',
    name: 'Inheritance Charter',
    icon: 'castle',
    maxLevel: 3,
    costs: [4, 20, 90],
    summary: 'Begin every new dynasty (after Founding a New Dynasty) with a starter purse and free buildings.',
    levelText: (lvl) => {
      const b = INHERITANCE_BUNDLES[lvl] ?? INHERITANCE_BUNDLES[0];
      if (lvl === 0) return 'Begin new reigns with an empty treasury';
      const parts: string[] = [];
      for (const [bid, count] of Object.entries(b.buildings)) {
        const label =
          bid === 'farm' ? 'Farms' : bid === 'forge' ? 'Forges' : bid === 'market' ? 'Markets' : bid;
        parts.push(`${count} ${label}`);
      }
      return `Start new reigns with ${b.coins.toLocaleString('en-US')} coins and ${parts.join(', ')}`;
    },
  },
  {
    id: 'tollkeeper',
    name: 'Tollkeeper’s Seal',
    icon: 'key',
    maxLevel: 4,
    costs: [5, 18, 65, 240],
    summary: 'Cheaper buildings in every dynasty.',
    levelText: (lvl) => `${lvl * 4}% reduction on all building purchase costs`,
  },
  {
    id: 'herald',
    name: 'Wings on Every Herald',
    icon: 'herald',
    maxLevel: 3,
    costs: [10, 45, 180],
    summary: 'Story delegations find your court sooner.',
    levelText: (lvl) =>
      lvl === 0 ? 'Normal story event pacing' : `Story events arrive ${lvl * 20}% more often`,
  },
  {
    id: 'scribe',
    name: 'Clockwork Scribes',
    icon: 'gear',
    maxLevel: 3,
    costs: [12, 55, 240],
    summary: 'Permanent automatic clicking in every dynasty, stacking with scribe upgrades.',
    levelText: (lvl) =>
      lvl === 0 ? 'No automatic clicks from legacy' : `+${lvl} automatic click${lvl === 1 ? '' : 's'} per second`,
  },
  {
    id: 'slumber',
    name: 'Dreaming Treasury',
    icon: 'moon',
    maxLevel: 3,
    costs: [6, 28, 120],
    summary: 'Your stewards work harder while you are away.',
    levelText: (lvl) => {
      const eff = Math.min(1, 0.5 + 0.15 * lvl); // upgrade adds more below
      return `Base offline efficiency ${Math.round(eff * 100)}% and base offline limit ${8 + lvl * 4} hours`;
    },
  },
  {
    id: 'eternal',
    name: 'Eternal Wax',
    icon: 'seal',
    maxLevel: 3,
    costs: [14, 60, 260],
    summary: 'Royal Decrees remain stamped in law for longer.',
    levelText: (lvl) =>
      `Royal Decrees last ${150 + lvl * 45}s${lvl > 0 ? ` (+${lvl * 45}s)` : ''}`,
  },
  {
    id: 'dynasty',
    name: 'Dynastic Momentum',
    icon: 'laurel',
    maxLevel: 5,
    costs: [20, 100, 500, 2500, 12500],
    summary: 'Increases the permanent production bonus earned from each Coronation.',
    levelText: (lvl) =>
      `Each Coronation grants +${10 + lvl * 5}% all coin production`,
  },
];

export const LEGACY_PERK_MAP: Record<string, LegacyPerkDef> = Object.fromEntries(
  LEGACY_PERKS.map((p) => [p.id, p])
);
