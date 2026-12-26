import type { BuffEffect, GameSettings, GameState } from '../types';
import { BUILDING_MAP, BUILDINGS } from '../data/buildings';
import { UPGRADE_MAP } from '../data/upgrades';
import { DECREE_MAP } from '../data/decrees';
import { EVENT_MAP } from '../data/events';
import {
  LEGACY_PERK_MAP,
  INHERITANCE_BUNDLES,
} from '../data/legacy';
import { getNextEra } from '../data/eras';
import {
  computeModifiers,
  getBuyPreview,
  bulkBuildingCost,
  isUpgradeUnlocked as checkUpgradeUnlocked,
  decreeEnactCost,
  crownsForRun,
  perCoronationBonus,
  getChoiceCost,
  addChronicle,
  MIN_PRESTIGE_JEWELS,
  legacyLevel,
} from './economy';
import { cloneState, runAchievementChecks, nextEventInterval } from './tick';
import { formatDuration, formatNum } from './format';

export interface ClickResult {
  state: GameState;
  gained: number;
  isCrit: boolean;
}

export function clickRoyalSeal(prev: GameState, forceCrit?: boolean): ClickResult {
  const mods = computeModifiers(prev);
  const isCrit = forceCrit ?? Math.random() < mods.critChance;
  const gained = mods.clickValue * (isCrit ? mods.critMult : 1);
  const s = cloneState(prev);
  s.coins += gained;
  s.stats.lifetimeEarned += gained;
  s.stats.runEarned += gained;
  s.stats.totalClicks += 1;
  s.stats.coinsFromClicks += gained;
  if (isCrit) s.stats.critClicks += 1;
  if (gained > s.stats.bestClick) s.stats.bestClick = gained;
  runAchievementChecks(s);
  return { state: s, gained, isCrit };
}

export function buyBuilding(prev: GameState, buildingId: string) {
  const def = BUILDING_MAP[buildingId];
  const s = cloneState(prev);
  if (!def || s.era < def.era) {
    return { state: prev, bought: 0, spent: 0 };
  }
  const mods = computeModifiers(s);
  const preview = getBuyPreview(s, def, mods);
  const targetCount = preview.count;
  // Compute exact cost of the amount we intend to buy.
  const owned = s.buildings[def.id] ?? 0;
  const cost = bulkBuildingCost(def, owned, targetCount, mods.costMult);
  if (s.coins + 1e-6 < cost || targetCount < 1) {
    return { state: prev, bought: 0, spent: 0 };
  }
  s.coins = Math.max(0, s.coins - cost);
  s.buildings[def.id] = owned + targetCount;
  s.stats.buildingsBought += targetCount;
  runAchievementChecks(s);
  return { state: s, bought: targetCount, spent: cost };
}

export function buyUpgrade(prev: GameState, upgradeId: string) {
  const u = UPGRADE_MAP[upgradeId];
  const s = cloneState(prev);
  if (!u || s.upgrades.includes(upgradeId) || !checkUpgradeUnlocked(s, u)) {
    return { state: prev, bought: false };
  }
  if (s.coins < u.cost) return { state: prev, bought: false };
  s.coins = Math.max(0, s.coins - u.cost);
  s.upgrades.push(upgradeId);
  s.stats.upgradesBought += 1;
  addChronicle(s, `Royal charter adopted: “${u.name}”.`, 'scroll', 'good');
  runAchievementChecks(s);
  return { state: s, bought: true };
}

export function enactDecree(prev: GameState, decreeId: string) {
  const d = DECREE_MAP[decreeId];
  const s = cloneState(prev);
  if (!d || s.era < d.era) return { state: prev, ok: false };
  const mods = computeModifiers(s);
  const cost = decreeEnactCost(s, mods);
  if (s.coins < cost) return { state: prev, ok: false };
  s.coins = Math.max(0, s.coins - cost);
  s.activeDecree = {
    id: decreeId,
    remaining: mods.decreeDuration,
    duration: mods.decreeDuration,
  };
  s.stats.decreesEnacted += 1;
  addChronicle(s, `Royal Decree proclaimed: “${d.name}” — ${d.motto}`, 'seal', 'era');
  runAchievementChecks(s);
  return { state: s, ok: true, cost };
}

export function liftDecree(prev: GameState) {
  const s = cloneState(prev);
  s.activeDecree = null;
  return { state: s };
}

export function resolveEventChoice(
  prev: GameState,
  choiceIndex: number,
  rng: () => number = Math.random
): { state: GameState; ok: boolean; error?: string; resultText?: string; summary?: string } {
  const ce = prev.currentEvent;
  if (!ce) return { state: prev, ok: false, error: 'There is no delegation waiting right now.' };
  const ev = EVENT_MAP[ce.id];
  if (!ev) return { state: prev, ok: false, error: 'This petition could not be found.' };
  const choice = ev.choices[choiceIndex];
  if (!choice) return { state: prev, ok: false, error: 'Invalid choice.' };

  const cost = getChoiceCost(choice, prev.coins);
  if (prev.coins + 1e-6 < cost) {
    return { state: prev, ok: false, error: 'Not enough coins in the treasury for that option.' };
  }

  const s = cloneState(prev);
  s.coins = Math.max(0, s.coins - cost);

  // Compute production windfall from pre-buff CPS so buffs don't compound twice.
  const cpsBefore = computeModifiers(s).cps;

  let totalWeight = 0;
  for (const o of choice.outcomes) totalWeight += Math.max(0, o.weight);
  let roll = rng() * Math.max(totalWeight, 1);
  let picked = choice.outcomes[choice.outcomes.length - 1];
  for (const o of choice.outcomes) {
    roll -= Math.max(0, o.weight);
    if (roll <= 0) {
      picked = o;
      break;
    }
  }

  const eff = picked.effect;
  const summaryParts: string[] = [];

  if (typeof eff.coinsCpsSeconds === 'number') {
    const grant = Math.max(eff.minFlat ?? 0, cpsBefore * eff.coinsCpsSeconds);
    if (grant > 0) {
      s.coins += grant;
      s.stats.lifetimeEarned += grant;
      s.stats.runEarned += grant;
      summaryParts.push(`+${formatNum(grant)} coins`);
    }
  }

  if (eff.addBuildings) {
    for (const [bid, amount] of Object.entries(eff.addBuildings)) {
      const b = BUILDING_MAP[bid];
      if (!b || amount <= 0) continue;
      s.buildings[bid] = (s.buildings[bid] ?? 0) + amount;
      summaryParts.push(`+${amount} ${b.plural}`);
    }
  }

  if (eff.buff) {
    const spec = eff.buff;
    const positive = spec.positive ?? true;
    const cleanEffect: BuffEffect = { ...spec.effect };
    const existingIdx = s.buffs.findIndex((b) => b.name === spec.name);
    if (existingIdx >= 0) {
      s.buffs[existingIdx] = {
        name: spec.name,
        icon: spec.icon,
        remaining: Math.max(s.buffs[existingIdx].remaining, spec.durationSec),
        duration: spec.durationSec,
        effect: cleanEffect,
        positive,
      };
    } else {
      s.buffs.push({
        name: spec.name,
        icon: spec.icon,
        remaining: spec.durationSec,
        duration: spec.durationSec,
        effect: cleanEffect,
        positive,
      });
    }
    summaryParts.push(`${spec.name} (${formatDuration(spec.durationSec)})`);
  }

  s.currentEvent = null;
  s.eventTimer = nextEventInterval(rng);
  s.stats.eventsResolved += 1;
  addChronicle(s, `“${ev.title}”: You chose “${choice.label}”.`, ev.icon, 'info');
  runAchievementChecks(s);

  return {
    state: s,
    ok: true,
    resultText: picked.resultText,
    summary: summaryParts.join(' · ') || 'Your decision is recorded in the royal annals.',
  };
}

export function proclaimNextEra(prev: GameState) {
  const next = getNextEra(prev.era);
  if (
    !next ||
    prev.coins < next.costToProclaim ||
    totalOwned(prev) < next.buildingsToProclaim
  ) {
    return { state: prev, ok: false, gift: 0 };
  }
  const mods = computeModifiers(prev);
  const gift = Math.max(next.giftMinFlat, mods.cps * next.giftCpsSeconds);
  const s = cloneState(prev);
  s.coins = Math.max(0, s.coins - next.costToProclaim) + gift;
  s.era = next.id;
  s.stats.erasReachedBest = Math.max(s.stats.erasReachedBest, next.id);
  s.stats.lifetimeEarned += gift;
  addChronicle(
    s,
    `A new era dawns! Your realm ascends to ${next.realmName} (${next.title}).`,
    'crown',
    'era'
  );
  runAchievementChecks(s);
  return { state: s, ok: true, gift, era: next };
}

export function performPrestige(prev: GameState) {
  const gain = crownsForRun(prev.stats.runEarned);
  if (gain < MIN_PRESTIGE_JEWELS) {
    return { state: prev, ok: false, gained: 0 };
  }

  const s = cloneState(prev);
  const inhLvl = legacyLevel(s, 'inheritance');
  const bundle = INHERITANCE_BUNDLES[inhLvl] ?? INHERITANCE_BUNDLES[0];

  s.era = 1;
  s.coins = bundle.coins;
  for (const b of BUILDINGS) s.buildings[b.id] = bundle.buildings[b.id] ?? 0;
  s.upgrades = [];
  s.activeDecree = null;
  s.buffs = [];
  s.currentEvent = null;
  s.eventTimer = 50;
  s.recentEventIds = [];
  s.crowns = prev.crowns + gain;
  s.stats.coronations += 1;
  s.stats.crownsEarnedLifetime += gain;
  s.stats.runEarned = 0;
  s.stats.reignTime = 0;
  s.lastSavedAt = Date.now();

  addChronicle(
    s,
    `A new dynasty begins! ${s.houseName} founds dynasty number ${s.stats.coronations + 1} (+${gain} Crown Jewels).`,
    'crown',
    'era'
  );
  runAchievementChecks(s);
  return { state: s, ok: true, gained: gain };
}

export function buyLegacyPerk(prev: GameState, perkId: string) {
  const p = LEGACY_PERK_MAP[perkId];
  const s = cloneState(prev);
  if (!p) return { state: prev, ok: false };
  const lvl = s.legacyPerks[perkId] ?? 0;
  if (lvl >= p.maxLevel) return { state: prev, ok: false };
  const cost = p.costs[lvl];
  if (s.crowns < cost) return { state: prev, ok: false };
  s.crowns -= cost;
  s.legacyPerks[perkId] = lvl + 1;
  addChronicle(s, `Ancestral blessing secured: “${p.name}” (Level ${lvl + 1}).`, 'jewel', 'good');
  runAchievementChecks(s);
  return { state: s, ok: true };
}

export function setBuyAmount(prev: GameState, buyAmount: GameSettings['buyAmount']) {
  const s = cloneState(prev);
  s.settings.buyAmount = buyAmount;
  return s;
}

export function patchSettings(prev: GameState, patch: Partial<GameSettings>) {
  const s = cloneState(prev);
  s.settings = { ...s.settings, ...patch };
  return s;
}

export function setHouseName(prev: GameState, name: string) {
  const s = cloneState(prev);
  const clean = name.trim().replace(/\s+/g, ' ').slice(0, 28);
  s.houseName = clean || 'House Vaelen';
  return s;
}

function totalOwned(s: GameState): number {
  let sum = 0;
  for (const id of Object.keys(s.buildings)) sum += s.buildings[id] || 0;
  return sum;
}

export function getPrestigePreview(state: GameState) {
  const gain = crownsForRun(state.stats.runEarned);
  const nextTargetRun = Math.pow(gain + 1, 3) * 2_000;
  const prevTargetRun = Math.pow(gain, 3) * 2_000;
  return {
    gain,
    canPrestige: gain >= MIN_PRESTIGE_JEWELS,
    nextTargetRun,
    nextTargetDelta: Math.max(0, nextTargetRun - state.stats.runEarned),
    progress:
      nextTargetRun > prevTargetRun
        ? Math.min(1, Math.max(0, (state.stats.runEarned - prevTargetRun) / (nextTargetRun - prevTargetRun)))
        : 0,
    newPerCoronationBonus: perCoronationBonus(state),
  };
}
