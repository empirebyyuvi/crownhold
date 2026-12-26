import type {
  BuildingDef,
  BuffEffect,
  EventChoice,
  GameState,
  GuildId,
  Modifiers,
  UnlockReq,
  UpgradeDef,
} from '../types';
import { BUILDINGS, BUILDING_MAP, BUILDING_COST_GROWTH, milestoneMultiplier } from '../data/buildings';
import { UPGRADE_MAP } from '../data/upgrades';
import { DECREES, DECREE_MAP, DECREE_BASE_DURATION } from '../data/decrees';
import { ACHIEVEMENT_BONUS_PCT } from '../data/achievements';
import { GUILD_ORDER } from '../data/guilds';
import { totalBuildingsOwned } from '../data/upgrades';

export const CROWN_DIVISOR = 2_000; // crowns = floor(cbrt(runEarned / 2,000))
export const MIN_PRESTIGE_JEWELS = 4;

const DECREE_COST_FLOOR: Record<number, number> = {
  1: 180,
  2: 5_000,
  3: 450_000,
  4: 80_000_000,
};

export function legacyLevel(state: GameState, id: string): number {
  return state.legacyPerks[id] ?? 0;
}

function applyBuffEffectToPools(
  eff: BuffEffect,
  pools: {
    buildingMult: number;
    clickMult: number;
    allMult: number;
    critChanceAdd: number;
    costAdd: number;
    guildMult: Record<GuildId, number>;
  }
): typeof pools {
  if (typeof eff.allMult === 'number') pools.allMult *= eff.allMult;
  if (typeof eff.buildingMult === 'number') pools.buildingMult *= eff.buildingMult;
  if (typeof eff.clickMult === 'number') pools.clickMult *= eff.clickMult;
  if (typeof eff.critChanceAdd === 'number') pools.critChanceAdd += eff.critChanceAdd;
  if (typeof eff.costMult === 'number') pools.costAdd += eff.costMult;
  if (eff.guildMult) {
    for (const g of GUILD_ORDER) {
      const m = eff.guildMult[g];
      if (typeof m === 'number') pools.guildMult[g] *= m;
    }
  }
  return pools;
}

/**
 * The single source of truth for all production, click, crit, cost and
 * offline numbers. Pure function: given the same state it returns identical
 * values. `decreeOverride` lets the UI preview a hypothetical decree:
 *   undefined = current active decree, null = no decree, string = decree id.
 */
export function computeModifiers(
  state: GameState,
  decreeOverride?: string | null
): Modifiers {
  const activeDecreeId =
    decreeOverride === undefined ? state.activeDecree?.id ?? null : decreeOverride;
  const decree = activeDecreeId ? DECREE_MAP[activeDecreeId] : undefined;

  const pools = {
    buildingMult: 1,
    clickMult: 1,
    allMult: 1,
    critChanceAdd: 0,
    costAdd: 0,
    guildMult: { harvest: 1, craft: 1, commerce: 1, arcana: 1 } as Record<GuildId, number>,
  };

  // Per-building upgrade multipliers
  const bldUpgradeMult: Record<string, number> = {};
  for (const id of BUILDINGS.map((b) => b.id)) bldUpgradeMult[id] = 1;

  let clickFlat = 0;
  let clickCpsShare = 0;
  let critChance = 0.03;
  let critAdd = 7;
  let decreeDuration = DECREE_BASE_DURATION;
  let decreeCostMult = 1;
  let eventRate = 1;
  let autoClickRate = 0;
  let lanternPatrol = false;

  for (const id of state.upgrades) {
    const u = UPGRADE_MAP[id];
    if (!u) continue;
    for (const eff of u.effects) {
      switch (eff.kind) {
        case 'bldMult':
          bldUpgradeMult[eff.buildingId] = (bldUpgradeMult[eff.buildingId] ?? 1) * eff.mult;
          break;
        case 'guildMult':
          pools.guildMult[eff.guild] *= eff.mult;
          break;
        case 'buildingMult':
          pools.buildingMult *= eff.mult;
          break;
        case 'allMult':
          pools.allMult *= eff.mult;
          break;
        case 'clickMult':
          pools.clickMult *= eff.mult;
          break;
        case 'clickFlat':
          clickFlat += eff.add;
          break;
        case 'clickCpsShare':
          clickCpsShare += eff.share;
          break;
        case 'critChance':
          critChance += eff.add;
          break;
        case 'critAdd':
          critAdd += eff.add;
          break;
        case 'autoClick':
          autoClickRate += eff.rate;
          break;
        case 'decreeDuration':
          decreeDuration += eff.seconds;
          break;
        case 'decreeCostMult':
          decreeCostMult *= eff.mult;
          break;
        case 'eventRate':
          eventRate += eff.add;
          break;
        case 'offlineBoost':
          lanternPatrol = true;
          break;
      }
    }
  }

  // Decree effects (applies only to building click? No: each field has its domain)
  if (decree) {
    applyBuffEffectToPools(decree.effect, pools);
  }

  // Timed story-event buffs
  for (const b of state.buffs) {
    if (b.remaining > 0) applyBuffEffectToPools(b.effect, pools);
  }

  // Legacy perks
  const bloodlineLvl = legacyLevel(state, 'bloodline');
  const signetLvl = legacyLevel(state, 'signet');
  const titheLvl = legacyLevel(state, 'tithe');
  const tollkeeperLvl = legacyLevel(state, 'tollkeeper');
  const heraldLvl = legacyLevel(state, 'herald');
  const scribeLvl = legacyLevel(state, 'scribe');
  const slumberLvl = legacyLevel(state, 'slumber');
  const eternalLvl = legacyLevel(state, 'eternal');
  const dynastyLvl = legacyLevel(state, 'dynasty');

  pools.clickMult *= Math.pow(2, signetLvl);
  clickCpsShare += 0.03 * titheLvl;
  pools.costAdd -= 0.04 * tollkeeperLvl;
  decreeDuration += 45 * eternalLvl;
  eventRate += 0.2 * heraldLvl;
  autoClickRate += scribeLvl;

  // Permanent global pool (achievements + dynastic legacy + bloodline)
  const achievementBonusPct = state.achievements.length * ACHIEVEMENT_BONUS_PCT;
  const perCoronation = 10 + 5 * dynastyLvl;
  const dynastyBonusPct = state.stats.coronations * perCoronation;
  const bloodlineBonusPct = bloodlineLvl * 25;
  const prestigePool = 1 + (achievementBonusPct + dynastyBonusPct + bloodlineBonusPct) / 100;

  const allMult = pools.allMult * prestigePool;

  const perBuildingUnit: Record<string, number> = {};
  const guildCps: Record<GuildId, number> = {
    harvest: 0,
    craft: 0,
    commerce: 0,
    arcana: 0,
  };
  let cps = 0;
  for (const b of BUILDINGS) {
    const owned = state.buildings[b.id] ?? 0;
    const unit =
      b.baseCps *
      milestoneMultiplier(owned) *
      (bldUpgradeMult[b.id] ?? 1) *
      pools.guildMult[b.guild] *
      pools.buildingMult *
      allMult;
    perBuildingUnit[b.id] = unit;
    const total = unit * owned;
    guildCps[b.guild] += total;
    cps += total;
  }

  const clickBase = (1 + clickFlat) * pools.clickMult * allMult;
  const clickValue = clickBase + cps * clickCpsShare;
  critChance = Math.min(0.85, Math.max(0, critChance + pools.critChanceAdd));

  const costMult = Math.min(1.5, Math.max(0.25, 1 + pools.costAdd));

  let offlineEfficiency = 0.5 + 0.15 * slumberLvl + (lanternPatrol ? 0.3 : 0);
  offlineEfficiency = Math.min(1, Math.max(0.1, offlineEfficiency));
  const offlineCapHours = 8 + 4 * slumberLvl + (lanternPatrol ? 16 : 0);

  return {
    cps,
    guildCps,
    perBuildingUnit,
    clickBase,
    clickValue,
    clickCpsShare,
    critChance,
    critMult: critAdd,
    costMult,
    decreeDuration,
    decreeCostMult,
    eventRateMult: eventRate,
    autoClickRate,
    offlineEfficiency,
    offlineCapHours,
    achievementBonusPct,
    dynastyBonusPct,
    bloodlineBonusPct,
    breakdown: [
      { label: 'Achievement commendations', value: `+${achievementBonusPct}%` },
      { label: 'Dynastic Legacy (Coronations)', value: `+${dynastyBonusPct}%` },
      { label: 'Royal Bloodline perk', value: `+${bloodlineBonusPct}%` },
      {
        label: 'Purchase cost factor (active decree/buffs/legacy)',
        value: `×${costMult.toFixed(2)}`,
      },
      {
        label: 'Offline efficiency / max away time',
        value: `${Math.round(offlineEfficiency * 100)}% · ${offlineCapHours}h`,
      },
    ],
  };
}

export function bulkBuildingCost(
  def: BuildingDef,
  startOwned: number,
  count: number,
  costMult: number
): number {
  const r = BUILDING_COST_GROWTH;
  const raw =
    (def.baseCost * Math.pow(r, startOwned) * (Math.pow(r, count) - 1)) / (r - 1);
  return raw * costMult;
}

export function maxAffordableCount(
  def: BuildingDef,
  startOwned: number,
  wallet: number,
  costMult: number
): number {
  const r = BUILDING_COST_GROWTH;
  const first = def.baseCost * Math.pow(r, startOwned) * costMult;
  if (first <= 0 || wallet < first) return 0;
  const rawN = Math.floor(
    Math.log((wallet * (r - 1)) / first + 1) / Math.log(r) + 1e-9
  );
  let n = Math.max(0, rawN);
  // Correct any floating-point rounding edge cases.
  while (n > 0 && bulkBuildingCost(def, startOwned, n, costMult) > wallet * 1.0000001) n--;
  while (
    bulkBuildingCost(def, startOwned, n + 1, costMult) <= wallet
  ) {
    n++;
    if (n > 1_000_000) break;
  }
  return n;
}

export function getBuyPreview(
  state: GameState,
  def: BuildingDef,
  mods: Modifiers
): { count: number; cost: number; fallbackOne: boolean } {
  const owned = state.buildings[def.id] ?? 0;
  const mode = state.settings.buyAmount;
  if (mode === 1) {
    return { count: 1, cost: bulkBuildingCost(def, owned, 1, mods.costMult), fallbackOne: false };
  }
  if (mode === 10) {
    return { count: 10, cost: bulkBuildingCost(def, owned, 10, mods.costMult), fallbackOne: false };
  }
  const maxN = maxAffordableCount(def, owned, state.coins, mods.costMult);
  if (maxN < 1) {
    return { count: 1, cost: bulkBuildingCost(def, owned, 1, mods.costMult), fallbackOne: true };
  }
  return { count: maxN, cost: bulkBuildingCost(def, owned, maxN, mods.costMult), fallbackOne: false };
}

export function checkUnlockReq(state: GameState, req: UnlockReq): boolean {
  switch (req.kind) {
    case 'era':
      return state.era >= req.era;
    case 'buildingOwned':
      return (state.buildings[req.buildingId] ?? 0) >= req.count;
    case 'buildingsTotal':
      return totalBuildingsOwned(state) >= req.count;
    case 'clicks':
      return state.stats.totalClicks >= req.count;
    case 'reignEarned':
      return state.stats.runEarned >= req.amount;
    case 'hasUpgrade':
      return state.upgrades.includes(req.id);
    case 'decreesEnacted':
      return state.stats.decreesEnacted >= req.count;
  }
}

export function isUpgradeUnlocked(state: GameState, u: UpgradeDef): boolean {
  return u.requires.every((r) => checkUnlockReq(state, r));
}

export function decreeEnactCost(state: GameState, mods: Modifiers): number {
  const floor = DECREE_COST_FLOOR[state.era] ?? 180;
  const scaled = mods.cps * 45 + mods.clickValue * 20;
  return Math.max(floor, scaled) * mods.decreeCostMult;
}

export function crownsForRun(runEarned: number): number {
  if (!Number.isFinite(runEarned) || runEarned <= 0) return 0;
  return Math.floor(Math.cbrt(runEarned / CROWN_DIVISOR));
}

export function nextCrownTarget(currentCrownsFromRun: number): number {
  return Math.pow(currentCrownsFromRun + 1, 3) * CROWN_DIVISOR;
}

export function perCoronationBonus(state: GameState): number {
  return 10 + 5 * legacyLevel(state, 'dynasty');
}

export function getChoiceCost(choice: EventChoice, coins: number): number {
  const pct = choice.costPct ?? 0;
  const flat = choice.costFlat ?? 0;
  return Math.max(flat, coins * pct);
}

export function getChoiceCostLabel(choice: EventChoice, coins: number): string | null {
  const cost = getChoiceCost(choice, coins);
  if (cost <= 0) return null;
  if (choice.costPct && choice.costPct > 0) {
    const pctText = `${Math.round(choice.costPct * 100)}% of treasury`;
    return `Cost: ${pctText} (${cost.toLocaleString('en-US', { maximumFractionDigits: 0 })})`;
  }
  return `Cost: ${Math.ceil(cost).toLocaleString('en-US')} coins`;
}

export function addChronicle(
  state: GameState,
  text: string,
  icon: ChronicleIcon,
  tone: GameState['chronicle'][number]['tone']
) {
  const lastId = state.chronicle.length > 0 ? state.chronicle[state.chronicle.length - 1].id : 0;
  state.chronicle.push({
    id: lastId + 1,
    text,
    icon,
    tone,
    at: Date.now(),
  });
  if (state.chronicle.length > 150) {
    state.chronicle.splice(0, state.chronicle.length - 150);
  }
}

type ChronicleIcon = GameState['chronicle'][number]['icon'];

export function getAvailableDecrees(state: GameState) {
  return DECREES.filter((d) => state.era >= d.era);
}

export function getBuildingDef(id: string): BuildingDef | undefined {
  return BUILDING_MAP[id];
}
