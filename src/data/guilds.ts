import type { GuildId, GuildInfo } from '../types';

export const GUILDS: Record<GuildId, GuildInfo> = {
  harvest: {
    id: 'harvest',
    name: 'Harvest',
    adjective: 'Harvest',
    icon: 'wheat',
    color: '#b87a18',
    softBg: 'rgba(196, 134, 30, 0.14)',
    description: 'Farms, granaries, and grain fleets that feed the realm.',
  },
  craft: {
    id: 'craft',
    name: 'Craft',
    adjective: 'Craft',
    icon: 'anvil',
    color: '#a14935',
    softBg: 'rgba(168, 76, 48, 0.14)',
    description: 'Forges, foundries, and crucibles shaping metal and stone.',
  },
  commerce: {
    id: 'commerce',
    name: 'Commerce',
    adjective: 'Commerce',
    icon: 'scales',
    color: '#256e63',
    softBg: 'rgba(36, 118, 104, 0.14)',
    description: 'Markets, mints, and exchanges that move gold across borders.',
  },
  arcana: {
    id: 'arcana',
    name: 'Arcana',
    adjective: 'Arcana',
    icon: 'orb',
    color: '#5b45a8',
    softBg: 'rgba(98, 74, 178, 0.14)',
    description: 'Scriptoria, observatories, and sanctums turning knowledge into gold.',
  },
};

export const GUILD_ORDER: GuildId[] = ['harvest', 'craft', 'commerce', 'arcana'];
