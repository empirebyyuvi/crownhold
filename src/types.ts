import type { IconName } from './components/icons';

export type GuildId = 'harvest' | 'craft' | 'commerce' | 'arcana';

export interface GuildInfo {
  id: GuildId;
  name: string;
  adjective: string;
  icon: IconName;
  color: string;
  softBg: string;
  description: string;
}

export interface BuildingDef {
  id: string;
  name: string;
  plural: string;
  era: number; // 1..4
  guild: GuildId;
  baseCost: number;
  baseCps: number;
  icon: IconName;
  flavor: string;
}

export type UpgradeEffect =
  | { kind: 'bldMult'; buildingId: string; mult: number }
  | { kind: 'guildMult'; guild: GuildId; mult: number }
  | { kind: 'buildingMult'; mult: number }
  | { kind: 'allMult'; mult: number }
  | { kind: 'clickMult'; mult: number }
  | { kind: 'clickFlat'; add: number }
  | { kind: 'clickCpsShare'; share: number }
  | { kind: 'critChance'; add: number }
  | { kind: 'critAdd'; add: number }
  | { kind: 'autoClick'; rate: number }
  | { kind: 'decreeDuration'; seconds: number }
  | { kind: 'decreeCostMult'; mult: number }
  | { kind: 'eventRate'; add: number }
  | { kind: 'offlineBoost' };

export type UnlockReq =
  | { kind: 'era'; era: number }
  | { kind: 'buildingOwned'; buildingId: string; count: number }
  | { kind: 'buildingsTotal'; count: number }
  | { kind: 'clicks'; count: number }
  | { kind: 'reignEarned'; amount: number }
  | { kind: 'hasUpgrade'; id: string }
  | { kind: 'decreesEnacted'; count: number };

export type UpgradeCategory = 'click' | 'guild' | 'global' | 'court';

export interface UpgradeDef {
  id: string;
  name: string;
  desc: string;
  flavor?: string;
  cost: number;
  category: UpgradeCategory;
  guild?: GuildId;
  icon: IconName;
  requires: UnlockReq[];
  effects: UpgradeEffect[];
}

export interface BuffEffect {
  allMult?: number;
  buildingMult?: number;
  clickMult?: number;
  guildMult?: Partial<Record<GuildId, number>>;
  critChanceAdd?: number;
  costMult?: number; // negative reduces cost, positive increases cost (additive on cost pool)
}

export interface DecreeDef {
  id: string;
  name: string;
  era: number;
  icon: IconName;
  motto: string;
  flavor: string;
  effect: BuffEffect;
  tags: { text: string; good: boolean }[];
}

export interface EventBuffSpec {
  name: string;
  icon: IconName;
  durationSec: number;
  effect: BuffEffect;
  positive?: boolean;
}

export interface EventEffect {
  coinsCpsSeconds?: number;
  minFlat?: number;
  flatCoins?: number;
  addBuildings?: Record<string, number>;
  buff?: EventBuffSpec;
}

export interface EventOutcome {
  weight: number;
  resultText: string;
  effect: EventEffect;
}

export interface EventChoice {
  label: string;
  detail: string;
  costPct?: number; // fraction of current treasury paid up front
  costFlat?: number; // flat minimum/absolute cost paid up front
  outcomes: EventOutcome[];
}

export interface EventDef {
  id: string;
  title: string;
  speaker: string;
  eraMin: number;
  eraMax?: number;
  icon: IconName;
  body: string;
  choices: EventChoice[];
}

export interface EraDef {
  id: number;
  title: string; // Village, Kingdom, Empire, Legendary Realm
  realmName: string; // Village of Brackenford, etc.
  roman: string;
  costToProclaim: number; // coins paid from treasury to hold the coronation
  buildingsToProclaim: number; // total buildings owned required
  giftCpsSeconds: number; // proclamation charter gift measured in seconds of CPS
  giftMinFlat: number;
  motto: string;
  summary: string;
  unlockBlurb: string[];
  skyTop: string;
  skyBottom: string;
  accent: string;
}

export interface LegacyPerkDef {
  id: string;
  name: string;
  icon: IconName;
  maxLevel: number;
  costs: number[];
  summary: string;
  levelText: (level: number) => string;
}

export interface AchievementDef {
  id: string;
  name: string;
  desc: string;
  icon: IconName;
  group: 'treasury' | 'realm' | 'court' | 'dynasty';
  check: (state: GameState, mods: Modifiers) => boolean;
}

export interface ActiveBuff {
  name: string;
  icon: IconName;
  remaining: number;
  duration: number;
  effect: BuffEffect;
  positive: boolean;
}

export interface ChronicleEntry {
  id: number;
  text: string;
  icon: IconName;
  tone: 'good' | 'warn' | 'info' | 'era';
  at: number; // Date.now()
}

export interface GameStats {
  totalClicks: number;
  critClicks: number;
  autoClicks: number;
  coinsFromClicks: number;
  lifetimeEarned: number;
  runEarned: number;
  reignTime: number;
  playTime: number;
  decreesEnacted: number;
  eventsResolved: number;
  buildingsBought: number;
  upgradesBought: number;
  coronations: number;
  crownsEarnedLifetime: number;
  highestCps: number;
  bestClick: number;
  offlineEarned: number;
  erasReachedBest: number;
}

export interface GameSettings {
  autosave: boolean;
  theme: 'parchment' | 'midnight';
  calmMotion: boolean;
  buyAmount: 1 | 10 | 'max';
}

export interface GameState {
  version: number;
  houseName: string;
  coins: number;
  era: number;
  buildings: Record<string, number>;
  upgrades: string[];
  achievements: string[];
  legacyPerks: Record<string, number>;
  crowns: number;
  stats: GameStats;
  activeDecree: { id: string; remaining: number; duration: number } | null;
  buffs: ActiveBuff[];
  currentEvent: { id: string; remaining: number } | null;
  eventTimer: number;
  recentEventIds: string[];
  chronicle: ChronicleEntry[];
  lastSavedAt: number;
  settings: GameSettings;
}

export interface Modifiers {
  cps: number;
  guildCps: Record<GuildId, number>;
  perBuildingUnit: Record<string, number>;
  clickBase: number;
  clickValue: number;
  clickCpsShare: number;
  critChance: number;
  critMult: number;
  costMult: number;
  decreeDuration: number;
  decreeCostMult: number;
  eventRateMult: number;
  autoClickRate: number;
  offlineEfficiency: number;
  offlineCapHours: number;
  achievementBonusPct: number;
  dynastyBonusPct: number;
  bloodlineBonusPct: number;
  breakdown: { label: string; value: string }[];
}

export interface OfflineReport {
  elapsedSec: number;
  countedSec: number;
  earned: number;
  efficiency: number;
  capHours: number;
}

export type ManageTab =
  | 'realm'
  | 'upgrades'
  | 'decrees'
  | 'legacy'
  | 'achievements'
  | 'stats';

export type ToastTone = 'gold' | 'info' | 'era' | 'warn';

export interface ToastItem {
  id: number;
  title: string;
  body?: string;
  icon: IconName;
  tone: ToastTone;
}
