import type { BuffEffect, GameSettings, GameState } from '../types';
import { BUILDINGS } from '../data/buildings';
import { UPGRADE_MAP } from '../data/upgrades';
import { DECREE_MAP } from '../data/decrees';
import { ACHIEVEMENTS } from '../data/achievements';
import { LEGACY_PERKS } from '../data/legacy';
import { EVENT_MAP, EVENT_DURATION_SECONDS } from '../data/events';
import type { IconName } from '../components/icons';

type GS = GameState;

export const STORAGE_KEY = 'crownhold.save.v1';
export const BACKUP_KEY = 'crownhold.save.v1.bak';
export const SAVE_CODE_PREFIX = 'CH1.';
export const SAVE_VERSION = 1;

const VALID_ICONS = new Set<string>([
  'coin', 'coins', 'crown', 'jewel', 'seal', 'scroll', 'scepter', 'gavel', 'shield',
  'castle', 'sword', 'quill', 'book', 'hourglass', 'chart', 'medal', 'trophy', 'laurel',
  'star', 'spark', 'sun', 'moon', 'gear', 'key', 'lock', 'check', 'cross', 'info', 'help',
  'herald', 'bell', 'flame', 'wheat', 'anvil', 'scales', 'orb', 'farm', 'forge', 'market',
  'granary', 'scriptorium', 'mint', 'foundry', 'observatory', 'fleet', 'exchange',
  'sanctum', 'crucible', 'compass', 'map', 'flag', 'bolt', 'ring', 'bridge', 'drop',
  'comet', 'dragon', 'dragonShield', 'refresh',
]);

function iconOr(name: unknown, fallback: IconName): IconName {
  return typeof name === 'string' && VALID_ICONS.has(name) ? (name as IconName) : fallback;
}

export function createNewState(settings?: Partial<GameSettings>): GS {
  const prefersCalm =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const now = Date.now();
  const state: GS = {
    version: SAVE_VERSION,
    houseName: 'House Vaelen',
    coins: 0,
    era: 1,
    buildings: Object.fromEntries(BUILDINGS.map((b) => [b.id, 0])),
    upgrades: [],
    achievements: [],
    legacyPerks: {},
    crowns: 0,
    stats: {
      totalClicks: 0,
      critClicks: 0,
      autoClicks: 0,
      coinsFromClicks: 0,
      lifetimeEarned: 0,
      runEarned: 0,
      reignTime: 0,
      playTime: 0,
      decreesEnacted: 0,
      eventsResolved: 0,
      buildingsBought: 0,
      upgradesBought: 0,
      coronations: 0,
      crownsEarnedLifetime: 0,
      highestCps: 0,
      bestClick: 0,
      offlineEarned: 0,
      erasReachedBest: 1,
    },
    activeDecree: null,
    buffs: [],
    currentEvent: null,
    eventTimer: 40, // first herald arrives after 40 seconds of play
    recentEventIds: [],
    chronicle: [
      {
        id: 1,
        text: 'A tiny court gathers in the timber hall of Brackenford. Long live the Sovereign!',
        icon: 'crown',
        tone: 'era',
        at: now,
      },
    ],
    lastSavedAt: now,
    settings: {
      autosave: true,
      theme: 'parchment',
      calmMotion: Boolean(prefersCalm),
      buyAmount: 1,
      ...settings,
    },
  };
  return state;
}

function finiteNonNeg(v: unknown, fallback = 0, max = 1e250): number {
  return typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.min(v, max) : fallback;
}

function sanitizeBuffEffect(raw: unknown): BuffEffect {
  if (!raw || typeof raw !== 'object') return {};
  const r = raw as Record<string, unknown>;
  const out: BuffEffect = {};
  if (typeof r.allMult === 'number' && Number.isFinite(r.allMult) && r.allMult > 0) out.allMult = Math.min(r.allMult, 1e6);
  if (typeof r.buildingMult === 'number' && Number.isFinite(r.buildingMult) && r.buildingMult > 0) out.buildingMult = Math.min(r.buildingMult, 1e6);
  if (typeof r.clickMult === 'number' && Number.isFinite(r.clickMult) && r.clickMult > 0) out.clickMult = Math.min(r.clickMult, 1e6);
  if (typeof r.critChanceAdd === 'number' && Number.isFinite(r.critChanceAdd)) out.critChanceAdd = Math.max(-0.8, Math.min(0.8, r.critChanceAdd));
  if (typeof r.costMult === 'number' && Number.isFinite(r.costMult)) out.costMult = Math.max(-0.75, Math.min(1.5, r.costMult));
  if (r.guildMult && typeof r.guildMult === 'object') {
    const gm = r.guildMult as Record<string, unknown>;
    const clean: NonNullable<BuffEffect['guildMult']> = {};
    for (const k of ['harvest', 'craft', 'commerce', 'arcana'] as const) {
      const val = gm[k];
      if (typeof val === 'number' && Number.isFinite(val) && val > 0) clean[k] = Math.min(val, 1e5);
    }
    if (Object.keys(clean).length > 0) out.guildMult = clean;
  }
  return out;
}

export function sanitizeState(raw: unknown): GS | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  // Require at least a couple of plausible save fields
  if (typeof r.coins !== 'number' || typeof r.era !== 'number') return null;

  const base = createNewState();
  base.coins = finiteNonNeg(r.coins, 0);
  base.era = Math.max(1, Math.min(4, Math.floor(finiteNonNeg(r.era, 1, 4))));
  if (typeof r.houseName === 'string' && r.houseName.trim().length > 0) {
    base.houseName = r.houseName.trim().slice(0, 28);
  }

  if (r.buildings && typeof r.buildings === 'object') {
    const b = r.buildings as Record<string, unknown>;
    for (const def of BUILDINGS) {
      base.buildings[def.id] = Math.floor(finiteNonNeg(b[def.id], 0, 1_000_000_000));
    }
  }
  if (Array.isArray(r.upgrades)) {
    const allowed = new Set(UPGRADE_MAP ? Object.keys(UPGRADE_MAP) : []);
    base.upgrades = Array.from(
      new Set(r.upgrades.filter((id): id is string => typeof id === 'string' && allowed.has(id)))
    );
  }
  if (Array.isArray(r.achievements)) {
    const allowed = new Set(ACHIEVEMENTS.map((a) => a.id));
    base.achievements = Array.from(
      new Set(r.achievements.filter((id): id is string => typeof id === 'string' && allowed.has(id)))
    );
  }
  if (r.legacyPerks && typeof r.legacyPerks === 'object') {
    const lp = r.legacyPerks as Record<string, unknown>;
    for (const perk of LEGACY_PERKS) {
      const lvl = Math.floor(finiteNonNeg(lp[perk.id], 0, perk.maxLevel));
      if (lvl > 0) base.legacyPerks[perk.id] = lvl;
    }
  }
  base.crowns = Math.floor(finiteNonNeg(r.crowns, 0, 1e12));

  if (r.stats && typeof r.stats === 'object') {
    const rs = r.stats as Record<string, unknown>;
    const bs = base.stats as unknown as Record<string, number>;
    for (const key of Object.keys(bs)) {
      bs[key] = finiteNonNeg(rs[key], bs[key]);
    }
    base.stats.erasReachedBest = Math.max(
      base.era,
      Math.min(4, Math.max(1, Math.floor(base.stats.erasReachedBest)))
    );
  }

  if (r.activeDecree && typeof r.activeDecree === 'object') {
    const ad = r.activeDecree as Record<string, unknown>;
    const d = typeof ad.id === 'string' ? DECREE_MAP[ad.id] : undefined;
    if (d && base.era >= d.era) {
      const dur = Math.max(10, finiteNonNeg(ad.duration, 150, 100_000));
      base.activeDecree = {
        id: d.id,
        remaining: Math.max(1, Math.min(dur, finiteNonNeg(ad.remaining, dur, dur))),
        duration: dur,
      };
    }
  }

  if (Array.isArray(r.buffs)) {
    for (const item of r.buffs.slice(0, 40)) {
      if (!item || typeof item !== 'object') continue;
      const b = item as Record<string, unknown>;
      const rem = finiteNonNeg(b.remaining, 0, 100_000);
      if (rem <= 0 || typeof b.name !== 'string') continue;
      const dur = Math.max(rem, finiteNonNeg(b.duration, rem, 100_000));
      base.buffs.push({
        name: b.name.slice(0, 60),
        icon: iconOr(b.icon, 'spark'),
        remaining: rem,
        duration: dur,
        effect: sanitizeBuffEffect(b.effect),
        positive: b.positive !== false,
      });
    }
  }

  if (r.currentEvent && typeof r.currentEvent === 'object') {
    const ce = r.currentEvent as Record<string, unknown>;
    if (typeof ce.id === 'string' && EVENT_MAP[ce.id]) {
      base.currentEvent = {
        id: ce.id,
        remaining: Math.max(5, Math.min(EVENT_DURATION_SECONDS, finiteNonNeg(ce.remaining, EVENT_DURATION_SECONDS, EVENT_DURATION_SECONDS))),
      };
    }
  }
  base.eventTimer = Math.max(5, Math.min(600, finiteNonNeg(r.eventTimer, 60, 600)));
  if (Array.isArray(r.recentEventIds)) {
    base.recentEventIds = r.recentEventIds
      .filter((x): x is string => typeof x === 'string' && Boolean(EVENT_MAP[x]))
      .slice(0, 6);
  }
  if (Array.isArray(r.chronicle)) {
    const cleaned: GS['chronicle'] = [];
    for (const item of r.chronicle.slice(-150)) {
      if (!item || typeof item !== 'object') continue;
      const c = item as Record<string, unknown>;
      if (typeof c.text !== 'string') continue;
      const tone =
        c.tone === 'good' || c.tone === 'warn' || c.tone === 'info' || c.tone === 'era'
          ? c.tone
          : 'info';
      cleaned.push({
        id: typeof c.id === 'number' ? c.id : cleaned.length + 1,
        text: c.text.slice(0, 260),
        icon: iconOr(c.icon, 'scroll'),
        tone,
        at: finiteNonNeg(c.at, Date.now(), Date.now() + 86_400_000),
      });
    }
    if (cleaned.length > 0) base.chronicle = cleaned;
  }
  base.lastSavedAt = finiteNonNeg(r.lastSavedAt, Date.now(), Date.now() + 60_000) || Date.now();

  if (r.settings && typeof r.settings === 'object') {
    const s = r.settings as Record<string, unknown>;
    if (typeof s.autosave === 'boolean') base.settings.autosave = s.autosave;
    if (s.theme === 'parchment' || s.theme === 'midnight') base.settings.theme = s.theme;
    if (typeof s.calmMotion === 'boolean') base.settings.calmMotion = s.calmMotion;
    if (s.buyAmount === 1 || s.buyAmount === 10 || s.buyAmount === 'max') {
      base.settings.buyAmount = s.buyAmount;
    }
  }
  return base;
}

function toBase64Utf8(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

function fromBase64Utf8(b64: string): string {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export function encodeSave(state: GS): string {
  return SAVE_CODE_PREFIX + toBase64Utf8(JSON.stringify(state));
}

export function decodeSave(input: string): GS {
  const trimmed = input.trim();
  if (!trimmed) throw new Error('Save code is empty. Paste a saved realm code or JSON first.');
  let jsonText: string;
  if (trimmed.startsWith(SAVE_CODE_PREFIX)) {
    const body = trimmed.slice(SAVE_CODE_PREFIX.length).replace(/\s+/g, '');
    try {
      jsonText = fromBase64Utf8(body);
    } catch {
      throw new Error('This save code is damaged or incomplete (could not decode).');
    }
  } else if (trimmed.startsWith('{')) {
    jsonText = trimmed;
  } else {
    throw new Error('Unrecognized format. Paste a CH1. save code or exported JSON.');
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    throw new Error('Save data could not be read as valid JSON.');
  }
  const clean = sanitizeState(parsed);
  if (!clean) throw new Error('That save data does not look like a Crownhold realm.');
  return clean;
}

export function writeLocalSave(state: GS): boolean {
  if (typeof localStorage === 'undefined') return false;
  try {
    const serialized = JSON.stringify({ ...state, lastSavedAt: Date.now() });
    const existing = localStorage.getItem(STORAGE_KEY);
    if (existing) {
      try {
        localStorage.setItem(BACKUP_KEY, existing);
      } catch {
        // backup failing is non-fatal
      }
    }
    localStorage.setItem(STORAGE_KEY, serialized);
    return true;
  } catch {
    return false;
  }
}

export function readLocalSave(): GS | null {
  if (typeof localStorage === 'undefined') return null;
  for (const key of [STORAGE_KEY, BACKUP_KEY]) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      const parsed: unknown = JSON.parse(raw);
      const clean = sanitizeState(parsed);
      if (clean) return clean;
    } catch {
      // try next key
    }
  }
  return null;
}

export function clearLocalSave() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(BACKUP_KEY);
  } catch {
    // ignore
  }
}
