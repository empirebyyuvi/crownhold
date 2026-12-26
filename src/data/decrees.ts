import type { DecreeDef } from '../types';

export const DECREE_BASE_DURATION = 150; // seconds
export const EVENT_BASE_INTERVAL_MIN = 80; // seconds at base rate
export const EVENT_BASE_INTERVAL_SPREAD = 45; // + random(0..45)

export const DECREES: DecreeDef[] = [
  {
    id: 'golden_tithe',
    name: 'The Golden Tithe',
    era: 1,
    icon: 'coins',
    motto: 'Every hearth gives to the crown.',
    flavor:
      'Collectors weigh each household’s share twice. Vaults fill quickly, but your heralds grumble that nobody has spare coin for spectacles.',
    effect: { buildingMult: 1.5, clickMult: 0.65 },
    tags: [
      { text: 'Building income +50%', good: true },
      { text: 'Click power −35%', good: false },
    ],
  },
  {
    id: 'lantern_feast',
    name: 'Feast of Lanterns',
    era: 1,
    icon: 'flame',
    motto: 'Open the squares and let the realm rejoice.',
    flavor:
      'Lanterns drift above the square and crowds gather to touch the royal seal. Work in the fields slows while generosity and fortune soar.',
    effect: { clickMult: 5, critChanceAdd: 0.15, buildingMult: 0.8 },
    tags: [
      { text: 'Click power ×5', good: true },
      { text: 'Critical chance +15%', good: true },
      { text: 'Building income −20%', good: false },
    ],
  },
  {
    id: 'guild_charter',
    name: 'Charter of Guilds',
    era: 2,
    icon: 'scales',
    motto: 'Grant patents to masters of hammer and coin.',
    flavor:
      'The Smiths’ and Merchants’ Guilds receive exclusive seals of trade. Their workshops hum while the farmsteads outside the walls go unpatented.',
    effect: { guildMult: { craft: 2.5, commerce: 1.5, harvest: 0.6 } },
    tags: [
      { text: 'Craft income ×2.5', good: true },
      { text: 'Commerce income ×1.5', good: true },
      { text: 'Harvest income −40%', good: false },
    ],
  },
  {
    id: 'harvest_plenty',
    name: 'Harvest of Plenty',
    era: 2,
    icon: 'wheat',
    motto: 'Every hand to the scythe, and lumber at half price.',
    flavor:
      'Monastic lands are requisitioned for grain while royal carpenters are put to work on barns and wagons. Scholars find their margins pillaged for ink-money.',
    effect: { guildMult: { harvest: 3, arcana: 0.6 }, costMult: -0.2 },
    tags: [
      { text: 'Harvest income ×3', good: true },
      { text: 'Building costs −20%', good: true },
      { text: 'Arcana income −40%', good: false },
    ],
  },
  {
    id: 'scholar_patronage',
    name: 'The Scholar’s Patronage',
    era: 3,
    icon: 'orb',
    motto: 'Fund the observatories; let the counting-houses wait.',
    flavor:
      'Imperial stipends pour into observatories and scriptoria. Your personal decrees carry strange, almost starlit authority — though merchants pay new tolls.',
    effect: { guildMult: { arcana: 3, commerce: 0.6 }, clickMult: 2 },
    tags: [
      { text: 'Arcana income ×3', good: true },
      { text: 'Click power ×2', good: true },
      { text: 'Commerce income −40%', good: false },
    ],
  },
  {
    id: 'coinage_reform',
    name: 'Imperial Coinage Reform',
    era: 3,
    icon: 'mint',
    motto: 'Restrike the coinage and rebuild the vaults.',
    flavor:
      'Old debased pennies are recalled and stamped anew. Contract prices tumble and trade quickens, but ancient coin-spells stored in libraries unravel.',
    effect: { costMult: -0.3, buildingMult: 1.25, guildMult: { arcana: 0.65 } },
    tags: [
      { text: 'Building income +25%', good: true },
      { text: 'Building costs −30%', good: true },
      { text: 'Arcana income −35%', good: false },
    ],
  },
  {
    id: 'crown_of_stars',
    name: 'Crown of Stars',
    era: 4,
    icon: 'star',
    motto: 'Rule by prophecy and by starlight.',
    flavor:
      'The Court of Stars binds the motion of heavens to your seal. Fortune bends toward your hand and your sanctums blaze — earthly exchange floors fall quiet.',
    effect: { guildMult: { arcana: 4, commerce: 0.5 }, critChanceAdd: 0.25 },
    tags: [
      { text: 'Arcana income ×4', good: true },
      { text: 'Critical chance +25%', good: true },
      { text: 'Commerce income −50%', good: false },
    ],
  },
  {
    id: 'eternal_jubilee',
    name: 'The Eternal Jubilee',
    era: 4,
    icon: 'crown',
    motto: 'A golden age proclaimed for all eternity.',
    flavor:
      'Your name is sung in every province from Brackenford to the Starfall Vale. Guilds compete to outgive one another and the royal mint works in celebration.',
    effect: { buildingMult: 1.75, clickMult: 3, costMult: -0.15 },
    tags: [
      { text: 'Building income ×1.75', good: true },
      { text: 'Click power ×3', good: true },
      { text: 'Building costs −15%', good: true },
    ],
  },
];

export const DECREE_MAP: Record<string, DecreeDef> = Object.fromEntries(
  DECREES.map((d) => [d.id, d])
);
