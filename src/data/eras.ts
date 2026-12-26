import type { EraDef } from '../types';

export const ERAS: EraDef[] = [
  {
    id: 1,
    roman: 'I',
    title: 'Village',
    realmName: 'Village of Brackenford',
    costToProclaim: 0,
    buildingsToProclaim: 0,
    giftCpsSeconds: 0,
    giftMinFlat: 0,
    motto: 'A muddy crossroads, a wooden hall, and a crown of oak.',
    summary:
      'Your tiny court holds court beneath timber beams. Earn coin by hand, buy your first holdings, and win the trust of farmers and smiths.',
    unlockBlurb: [
      'Three founding holdings: Wheatstead Farms, Tinker’s Forges, and Tollbridge Markets',
      'Two founding decrees: The Golden Tithe and Feast of Lanterns',
      'Local petitions from millers, pedlars, and villagers',
    ],
    skyTop: '#7ab4d8',
    skyBottom: '#e9d9a6',
    accent: '#3f6f47',
  },
  {
    id: 2,
    roman: 'II',
    title: 'Kingdom',
    realmName: 'Kingdom of Vaeloria',
    costToProclaim: 30_000,
    buildingsToProclaim: 25,
    giftCpsSeconds: 60,
    giftMinFlat: 5_000,
    motto: 'Stone walls rise where wooden fences once stood.',
    summary:
      'Your hall becomes a castle and your charters draw scribes, scholars, and royal moneyers to your banner.',
    unlockBlurb: [
      'Three Kingdom holdings: Sunmeadow Granaries, Crown Scriptoria, and Sovereign Mints',
      'Arcana guild unlocked, bringing lore-driven wealth',
      'Two Kingdom decrees: Charter of Guilds and Harvest of Plenty',
      'New story delegations and a stone-crowned castle in your vista',
    ],
    skyTop: '#4e84c4',
    skyBottom: '#f2cf88',
    accent: '#2c4f88',
  },
  {
    id: 3,
    roman: 'III',
    title: 'Empire',
    realmName: 'Empire of the Amber Throne',
    costToProclaim: 30_000_000,
    buildingsToProclaim: 110,
    giftCpsSeconds: 60,
    giftMinFlat: 500_000,
    motto: 'Banners from three horizons dip before the Amber Throne.',
    summary:
      'High walls of sun-baked stone overlook highways, foundries, and trade winds that carry your coin to distant ports.',
    unlockBlurb: [
      'Three Imperial holdings: Imperial Foundries, Astral Observatories, and Imperial Grain Fleets',
      'Two Imperial decrees: The Scholar’s Patronage and Coinage Reform',
      'Grand diplomatic and imperial story events',
      'Imperial crimson-and-gold banners and a fortified citadel',
    ],
    skyTop: '#434978',
    skyBottom: '#f0a868',
    accent: '#962c2c',
  },
  {
    id: 4,
    roman: 'IV',
    title: 'Legendary Realm',
    realmName: 'The Mythic Vale of Aurelion',
    costToProclaim: 25_000_000_000,
    buildingsToProclaim: 260,
    giftCpsSeconds: 60,
    giftMinFlat: 150_000_000,
    motto: 'Where starlight is minted and the phoenix nests in stone.',
    summary:
      'Beyond mortal maps, your realm floats on ancient song. Spiceway caravans cross starlit passes and sanctums drink the dawn.',
    unlockBlurb: [
      'Three Mythic holdings: Spiceway Exchanges, Starfall Sanctums, and Phoenix Crucibles',
      'Two Mythic decrees: Crown of Stars and The Eternal Jubilee',
      'Mythic story delegations and endless dynasty ascensions',
      'Floating crystal spires, starfall, and the radiant Palace of Aurelion',
    ],
    skyTop: '#191e47',
    skyBottom: '#6d4f9e',
    accent: '#6d4fc4',
  },
];

export function getEra(id: number): EraDef {
  return ERAS.find((e) => e.id === id) ?? ERAS[0];
}

export function getNextEra(currentId: number): EraDef | null {
  return ERAS.find((e) => e.id === currentId + 1) ?? null;
}
