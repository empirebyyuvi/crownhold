import type {
  AchievementDef as AchDef,
  GameState as GS,
  OfflineReport,
} from '../types';
import { computeModifiers, addChronicle } from './economy';
import { ACHIEVEMENTS, ACHIEVEMENT_BONUS_PCT } from '../data/achievements';
import { EVENTS, EVENT_DURATION_SECONDS } from '../data/events';
import {
  DECREE_MAP,
  EVENT_BASE_INTERVAL_MIN,
  EVENT_BASE_INTERVAL_SPREAD,
} from '../data/decrees';
import { BUILDINGS } from '../data/buildings';
import { LEGACY_PERKS } from '../data/legacy';

export function nextEventInterval(rng: () => number = Math.random): number {
  return EVENT_BASE_INTERVAL_MIN + rng() * EVENT_BASE_INTERVAL_SPREAD;
}

export function cloneState(s: GS): GS {
  const buildings: Record<string, number> = {};
  for (const b of BUILDINGS) buildings[b.id] = s.buildings[b.id] ?? 0;
  const perks: Record<string, number> = {};
  for (const p of LEGACY_PERKS) {
    if (s.legacyPerks[p.id]) perks[p.id] = s.legacyPerks[p.id];
  }
  return {
    version: s.version,
    houseName: s.houseName,
    coins: s.coins,
    era: s.era,
    buildings,
    upgrades: [...s.upgrades],
    achievements: [...s.achievements],
    legacyPerks: perks,
    crowns: s.crowns,
    stats: { ...s.stats },
    activeDecree: s.activeDecree ? { ...s.activeDecree } : null,
    buffs: s.buffs.map((b) => ({ ...b })),
    currentEvent: s.currentEvent ? { ...s.currentEvent } : null,
    eventTimer: s.eventTimer,
    recentEventIds: [...s.recentEventIds],
    chronicle: [...s.chronicle],
    lastSavedAt: s.lastSavedAt,
    settings: { ...s.settings },
  };
}

export function runAchievementChecks(s: GS): AchDef[] {
  if (!s.achievements) return [];
  const unlocked: AchDef[] = [];
  const checkMods = computeModifiers(s);
  for (const a of ACHIEVEMENTS) {
    if (s.achievements.includes(a.id)) continue;
    let ok = false;
    try {
      ok = a.check(s, checkMods);
    } catch {
      ok = false;
    }
    if (ok) unlocked.push(a);
  }
  if (unlocked.length > 0) {
    for (const a of unlocked) {
      s.achievements.push(a.id);
      addChronicle(
        s,
        `Commendation earned: “${a.name}” (+${ACHIEVEMENT_BONUS_PCT}% all coin production).`,
        'medal',
        'good'
      );
    }
  }
  return unlocked;
}

export type StepNotice =
  | { kind: 'event-arrived'; title: string; eventIcon: GS['chronicle'][number]['icon'] }
  | { kind: 'achievement'; title: string; desc: string };

function pickRandomEvent(s: GS, rng: () => number) {
  const eraPool = EVENTS.filter(
    (e) => s.era >= e.eraMin && (!e.eraMax || s.era <= e.eraMax)
  );
  const freshPool = eraPool.filter((e) => !s.recentEventIds.includes(e.id));
  const pool = freshPool.length > 0 ? freshPool : eraPool;
  if (pool.length === 0) return null;
  return pool[Math.floor(rng() * pool.length)] ?? pool[0];
}

export function applyOneStep(s: GS, dt: number, rng: () => number, notices: StepNotice[]) {
  const mods = computeModifiers(s);

  // Building income
  let gain = mods.cps * dt;

  // Automatic tribute scribes (continuous, deterministic rate)
  if (mods.autoClickRate > 0) {
    const autoCount = mods.autoClickRate * dt;
    const autoCoins = autoCount * mods.clickValue;
    gain += autoCoins;
    s.stats.autoClicks += autoCount;
  }

  if (gain > 0) {
    s.coins += gain;
    s.stats.lifetimeEarned += gain;
    s.stats.runEarned += gain;
  }
  s.stats.reignTime += dt;
  s.stats.playTime += dt;
  if (mods.cps > s.stats.highestCps) s.stats.highestCps = mods.cps;

  // Decree duration
  if (s.activeDecree) {
    s.activeDecree.remaining -= dt;
    if (s.activeDecree.remaining <= 0) {
      const d = DECREE_MAP[s.activeDecree.id];
      s.activeDecree = null;
      addChronicle(
        s,
        `Your Royal Decree, “${d ? d.name : 'Royal Law'}”, has run its course.`,
        'seal',
        'info'
      );
    }
  }

  // Timed buffs & modifiers from story events
  for (const b of s.buffs) b.remaining -= dt;
  s.buffs = s.buffs.filter((b) => b.remaining > 0);

  // Active story event expiry
  if (s.currentEvent) {
    s.currentEvent.remaining -= dt;
    if (s.currentEvent.remaining <= 0) {
      s.currentEvent = null;
      s.eventTimer = nextEventInterval(rng);
      addChronicle(
        s,
        'A delegation at the palace gates departed peacefully after receiving no summons.',
        'herald',
        'warn'
      );
    }
  }

  // Schedule next story event
  if (!s.currentEvent) {
    s.eventTimer -= dt * mods.eventRateMult;
    if (s.eventTimer <= 0) {
      const chosen = pickRandomEvent(s, rng);
      s.eventTimer = nextEventInterval(rng);
      if (chosen) {
        s.currentEvent = { id: chosen.id, remaining: EVENT_DURATION_SECONDS };
        s.recentEventIds = [chosen.id, ...s.recentEventIds].slice(0, 6);
        addChronicle(s, `A herald arrives with a petition: “${chosen.title}”.`, 'herald', 'info');
        notices.push({ kind: 'event-arrived', title: chosen.title, eventIcon: chosen.icon });
      }
    }
  }
}

/**
 * Advance active playtime. Pure: clones input and returns next state + notices.
 */
export function stepGame(
  prev: GS,
  dt: number,
  rng: () => number = Math.random
): { next: GS; notices: StepNotice[] } {
  const s = cloneState(prev);
  const notices: StepNotice[] = [];
  applyOneStep(s, dt, rng, notices);
  const unlocked = runAchievementChecks(s);
  for (const a of unlocked) {
    notices.push({ kind: 'achievement', title: a.name, desc: `Commendation unlocked (+${ACHIEVEMENT_BONUS_PCT}% income)` });
  }
  return { next: s, notices };
}

export function applyOfflineProgress(
  prev: GS,
  elapsedSeconds: number
): { next: GS; report: OfflineReport } {
  const s = cloneState(prev);
  const mods = computeModifiers(s);
  const capSec = mods.offlineCapHours * 3600;
  const countedSec = Math.min(Math.max(0, elapsedSeconds), capSec);
  const earned = mods.cps * countedSec * mods.offlineEfficiency;
  s.coins += earned;
  s.stats.lifetimeEarned += earned;
  s.stats.runEarned += earned;
  s.stats.offlineEarned += earned;
  s.lastSavedAt = Date.now();
  if (earned >= 1) {
    addChronicle(
      s,
      `Your stewards gathered ${earned.toLocaleString('en-US', { maximumFractionDigits: 0 })} coins while you were away.`,
      'moon',
      'good'
    );
  }
  runAchievementChecks(s);
  return {
    next: s,
    report: {
      elapsedSec: Math.max(0, elapsedSeconds),
      countedSec,
      earned,
      efficiency: mods.offlineEfficiency,
      capHours: mods.offlineCapHours,
    },
  };
}
