import type { UpgradeDef, UnlockReq } from '../types';
import { BUILDINGS } from './buildings';
import { formatNum } from '../engine/format';

function buildingUpgrades(): UpgradeDef[] {
  const list: UpgradeDef[] = [];
  for (const b of BUILDINGS) {
    const costA = Math.round(b.baseCost * 12);
    const costB = Math.round(b.baseCost * 120);
    const nameA = BUILDING_FIRST_UPGRADE_NAMES[b.id]?.[0] ?? `${b.name} Methods`;
    const nameB = BUILDING_FIRST_UPGRADE_NAMES[b.id]?.[1] ?? `${b.name} Mastery`;
    const iconA = BUILDING_FIRST_UPGRADE_NAMES[b.id]?.[2] ?? b.icon;
    const iconB = BUILDING_FIRST_UPGRADE_NAMES[b.id]?.[3] ?? b.icon;
    list.push({
      id: `dbl_${b.id}_1`,
      name: String(nameA),
      desc: `All ${b.plural} produce twice as many coins.`,
      flavor: 'Better tools, better margins.',
      cost: costA,
      category: 'guild',
      guild: b.guild,
      icon: iconA as UpgradeDef['icon'],
      requires: [{ kind: 'buildingOwned', buildingId: b.id, count: 10 }],
      effects: [{ kind: 'bldMult', buildingId: b.id, mult: 2 }],
    });
    list.push({
      id: `dbl_${b.id}_2`,
      name: String(nameB),
      desc: `${b.plural} are twice as productive again.`,
      cost: costB,
      category: 'guild',
      guild: b.guild,
      icon: iconB as UpgradeDef['icon'],
      requires: [{ kind: 'buildingOwned', buildingId: b.id, count: 40 }],
      effects: [{ kind: 'bldMult', buildingId: b.id, mult: 2 }],
    });
  }
  return list;
}

const BUILDING_FIRST_UPGRADE_NAMES: Record<string, [string, string, string, string]> = {
  farm: ['Crop Rotation Charters', 'Seed from the Royal Stores', 'wheat', 'farm'],
  forge: ['Bellows of Brass', 'Master Smiths’ Handbook', 'hammers', 'forge'],
  market: ['Cobblestone Stalls', 'Weighed & Stamped Scales', 'market', 'scales'],
  granary: ['Iron-Banded Silos', 'Sun-Dried Wheat Vaults', 'granary', 'wheat'],
  scriptorium: ['Illuminated Folios', 'Paper-Mill Patents', 'book', 'quill'],
  mint: ['Screw-Press Coining', 'Pure Sunsteel Standard', 'coin', 'mint'],
  foundry: ['Blast Furnace Draft', 'Riverwheel Trip Hammers', 'foundry', 'gear'],
  observatory: ['Brass Star Charts', 'Lunar Lens Array', 'observatory', 'moon'],
  fleet: ['Deep-Keel Galleons', 'Trade-Wind Charts', 'fleet', 'compass'],
  exchange: ['Caravan Passports', 'Saffron Monopoly Charter', 'map', 'exchange'],
  sanctum: ['Resonant Quartz', 'The Astral Choir', 'sanctum', 'orb'],
  crucible: ['Phoenix Coal', 'The Eternal Hearthfire', 'flame', 'crucible'],
};

export const UPGRADES: UpgradeDef[] = [
  // --- Click upgrades ---
  {
    id: 'up_seal1',
    name: 'Polished Signet Ring',
    desc: 'Click power ×2.',
    flavor: 'A firmer press of the royal seal makes a deeper impression.',
    cost: 75,
    category: 'click',
    icon: 'ring',
    requires: [],
    effects: [{ kind: 'clickMult', mult: 2 }],
  },
  {
    id: 'up_crit1',
    name: 'Coiner’s Loupe',
    desc: 'Critical click chance +5% (base is 3%).',
    cost: 4_500,
    category: 'click',
    icon: 'magnify',
    requires: [{ kind: 'clicks', count: 80 }],
    effects: [{ kind: 'critChance', add: 0.05 }],
  },
  {
    id: 'up_seal2',
    name: 'Ceremonial Gavel',
    desc: 'Click power ×2.',
    flavor: 'One strike, and no courtier dares haggle.',
    cost: 950,
    category: 'click',
    icon: 'gavel',
    requires: [{ kind: 'clicks', count: 40 }],
    effects: [{ kind: 'clickMult', mult: 2 }],
  },
  {
    id: 'up_click3',
    name: 'Jeweled Sceptre',
    desc: 'Click power ×3.',
    cost: 14_000,
    category: 'click',
    icon: 'scepter',
    requires: [{ kind: 'clicks', count: 150 }],
    effects: [{ kind: 'clickMult', mult: 3 }],
  },
  {
    id: 'up_share1',
    name: 'Tithe on Every Hand',
    desc: 'Each manual click also earns +2% of your Coins/sec.',
    cost: 65_000,
    category: 'click',
    icon: 'coins',
    requires: [{ kind: 'buildingsTotal', count: 25 }],
    effects: [{ kind: 'clickCpsShare', share: 0.02 }],
  },
  {
    id: 'up_crit2',
    name: 'Gilded Edge',
    desc: 'Critical clicks pay +8× more and critical chance +4%.',
    cost: 350_000,
    category: 'click',
    icon: 'sword',
    requires: [{ kind: 'era', era: 2 }],
    effects: [
      { kind: 'critAdd', add: 8 },
      { kind: 'critChance', add: 0.04 },
    ],
  },
  {
    id: 'up_share2',
    name: 'Royal Excise',
    desc: 'Each manual click also earns +4% of your Coins/sec.',
    cost: 3_500_000,
    category: 'click',
    icon: 'scroll',
    requires: [{ kind: 'era', era: 2 }],
    effects: [{ kind: 'clickCpsShare', share: 0.04 }],
  },
  {
    id: 'up_click4',
    name: 'Sovereign’s Unerring Hand',
    desc: 'Click power ×4.',
    cost: 35_000_000,
    category: 'click',
    icon: 'crown',
    requires: [{ kind: 'era', era: 3 }],
    effects: [{ kind: 'clickMult', mult: 4 }],
  },
  {
    id: 'up_crit3',
    name: 'Starforged Coin',
    desc: 'Critical clicks pay +20× more and critical chance +10%.',
    cost: 18_000_000_000,
    category: 'click',
    icon: 'star',
    requires: [{ kind: 'era', era: 4 }],
    effects: [
      { kind: 'critAdd', add: 20 },
      { kind: 'critChance', add: 0.1 },
    ],
  },
  {
    id: 'up_click5',
    name: 'Infinite Minting',
    desc: 'Click power ×5.',
    cost: 750_000_000_000,
    category: 'click',
    icon: 'sun',
    requires: [{ kind: 'era', era: 4 }],
    effects: [{ kind: 'clickMult', mult: 5 }],
  },

  // --- Global & Court upgrades ---
  {
    id: 'up_share3',
    name: 'Crown Excise on the Provinces',
    desc: 'Each manual click also earns +6% of your Coins/sec.',
    cost: 90_000_000,
    category: 'click',
    icon: 'coins',
    requires: [{ kind: 'era', era: 3 }],
    effects: [{ kind: 'clickCpsShare', share: 0.06 }],
  },
  {
    id: 'up_share4',
    name: 'Tribute of the Stars',
    desc: 'Each manual click also earns +8% of your Coins/sec.',
    cost: 12_000_000_000,
    category: 'click',
    icon: 'star',
    requires: [{ kind: 'era', era: 4 }],
    effects: [{ kind: 'clickCpsShare', share: 0.08 }],
  },
  {
    id: 'up_glob1',
    name: 'Sovereign’s Ledger',
    desc: 'All coin income (buildings and clicks) +25%.',
    cost: 5_000,
    category: 'global',
    icon: 'book',
    requires: [{ kind: 'reignEarned', amount: 3_000 }],
    effects: [{ kind: 'allMult', mult: 1.25 }],
  },
  {
    id: 'up_scribe1',
    name: 'The Royal Scribes',
    desc: 'Trained scribes collect tribute for you 1 time per second automatically.',
    cost: 25_000,
    category: 'court',
    icon: 'quill',
    requires: [{ kind: 'reignEarned', amount: 8_000 }],
    effects: [{ kind: 'autoClick', rate: 1 }],
  },
  {
    id: 'up_court1',
    name: 'Beeswax & Gold Leaf',
    desc: 'Royal Decrees last 75 seconds longer (base duration is 150s).',
    cost: 14_000,
    category: 'court',
    icon: 'seal',
    requires: [],
    effects: [{ kind: 'decreeDuration', seconds: 75 }],
  },
  {
    id: 'up_offline',
    name: 'Lantern Night Patrol',
    desc: 'Offline earnings rise from 50% to 80% of normal rate, and away time counts up to 24 hours instead of 8.',
    cost: 30_000,
    category: 'global',
    icon: 'moon',
    requires: [{ kind: 'reignEarned', amount: 12_000 }],
    effects: [{ kind: 'offlineBoost' }],
  },
  {
    id: 'up_glob2',
    name: 'Paved Royal Roads',
    desc: 'All building income +30%.',
    cost: 90_000,
    category: 'global',
    icon: 'bridge',
    requires: [{ kind: 'buildingsTotal', count: 20 }],
    effects: [{ kind: 'buildingMult', mult: 1.3 }],
  },
  {
    id: 'up_court2',
    name: 'The Royal Crier Corps',
    desc: 'Story delegations and royal events arrive 35% more often.',
    cost: 120_000,
    category: 'court',
    icon: 'herald',
    requires: [{ kind: 'era', era: 2 }],
    effects: [{ kind: 'eventRate', add: 0.35 }],
  },
  {
    id: 'up_scribe2',
    name: 'Quicksilver Quills',
    desc: 'Scribes collect +2 more tributes per second (3 per second total).',
    cost: 650_000,
    category: 'court',
    icon: 'quill',
    requires: [{ kind: 'hasUpgrade', id: 'up_scribe1' }],
    effects: [{ kind: 'autoClick', rate: 2 }],
  },
  {
    id: 'up_glob3',
    name: 'Guild Concord',
    desc: 'All coin income (buildings and clicks) +35%.',
    cost: 1_500_000,
    category: 'global',
    icon: 'laurel',
    requires: [{ kind: 'era', era: 2 }],
    effects: [{ kind: 'allMult', mult: 1.35 }],
  },
  {
    id: 'up_decree2',
    name: 'Seals of Law',
    desc: 'Enacting a Royal Decree costs 50% fewer coins.',
    cost: 2_500_000,
    category: 'court',
    icon: 'seal',
    requires: [{ kind: 'decreesEnacted', count: 3 }],
    effects: [{ kind: 'decreeCostMult', mult: 0.5 }],
  },
  {
    id: 'up_scribe3',
    name: 'Clockwork Script Hall',
    desc: 'Mechanical presses collect +6 more tributes per second (9 per second total).',
    cost: 80_000_000,
    category: 'court',
    icon: 'gear',
    requires: [
      { kind: 'hasUpgrade', id: 'up_scribe2' },
      { kind: 'era', era: 3 },
    ],
    effects: [{ kind: 'autoClick', rate: 6 }],
  },
  {
    id: 'up_glob4',
    name: 'Imperial Standard',
    desc: 'All coin income (buildings and clicks) +50%.',
    cost: 65_000_000,
    category: 'global',
    icon: 'flag',
    requires: [{ kind: 'era', era: 3 }],
    effects: [{ kind: 'allMult', mult: 1.5 }],
  },
  {
    id: 'up_glob5',
    name: 'Mythic Mandate',
    desc: 'All coin income (buildings and clicks) doubled.',
    cost: 180_000_000_000,
    category: 'global',
    icon: 'spark',
    requires: [{ kind: 'era', era: 4 }],
    effects: [{ kind: 'allMult', mult: 2 }],
  },

  // --- 24 building-specific upgrades ---
  ...buildingUpgrades(),
];

export const UPGRADE_MAP: Record<string, UpgradeDef> = Object.fromEntries(
  UPGRADES.map((u) => [u.id, u])
);

export function totalBuildingsOwned(state: { buildings: Record<string, number> }): number {
  let sum = 0;
  for (const id of Object.keys(state.buildings)) sum += state.buildings[id] || 0;
  return sum;
}

export function describeReq(req: UnlockReq): string {
  switch (req.kind) {
    case 'era':
      return `Requires ${req.era === 2 ? 'Kingdom' : req.era === 3 ? 'Empire' : req.era === 4 ? 'Legendary Realm' : 'Village'} era`;
    case 'buildingOwned': {
      const b = BUILDINGS.find((x) => x.id === req.buildingId);
      return `Own ${req.count} ${b ? b.plural : 'buildings'}`;
    }
    case 'buildingsTotal':
      return `Own ${req.count} total buildings`;
    case 'clicks':
      return `Make ${req.count} manual clicks`;
    case 'reignEarned':
      return `Earn ${formatNum(req.amount)} coins this reign`;
    case 'hasUpgrade': {
      const u = UPGRADE_MAP[req.id];
      return `Own “${u ? u.name : req.id}”`;
    }
    case 'decreesEnacted':
      return `Enact ${req.count} Royal Decrees`;
  }
}
