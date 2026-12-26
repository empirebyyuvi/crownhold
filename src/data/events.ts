import type { EventDef } from '../types';

export const EVENT_DURATION_SECONDS = 90; // how long a herald waits for your decision

/**
 * 26 original story events with branching choices and honest, stated odds.
 * Coin grants measured in `coinsCpsSeconds` scale with your economy;
 * `minFlat` keeps them rewarding for brand-new courts with little income.
 */
export const EVENTS: EventDef[] = [
  // --- Era 1 (Village) and onward ---
  {
    id: 'millers_grievance',
    title: 'The Miller’s Grievance',
    speaker: 'Miller Fenwick, flour-dusted and indignant',
    eraMin: 1,
    icon: 'wheat',
    body: '“Three bridges upstream and your toll-keepers still take a cut of my sacks! Lower the bridge tolls and grain will flow to market — or let me pay you for a royal seal on my own mill.”',
    choices: [
      {
        label: 'Lower the bridge tolls',
        detail: 'Harvest income ×1.75 for 90 seconds. Free.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Word spreads along the towpath. Carts of golden grain roll in before noon, and Miller Fenwick names his biggest sack after you.',
            effect: {
              buff: {
                name: 'Full Grain Carts',
                icon: 'wheat',
                durationSec: 90,
                effect: { guildMult: { harvest: 1.75 } },
              },
            },
          },
        ],
      },
      {
        label: 'Auction the toll rights',
        detail: 'Immediate windfall of 75s of production (min 120 coins).',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Three rival millers bid furiously in the great hall. The winner pays in crisp sun-coins and insists on a private bell for his sacks.',
            effect: { coinsCpsSeconds: 75, minFlat: 120 },
          },
        ],
      },
    ],
  },
  {
    id: 'pedlar_miracle_wares',
    title: 'A Pedlar’s Wondrous Crate',
    speaker: 'Pip the Wandering Pedlar',
    eraMin: 1,
    icon: 'market',
    body: 'A mud-splattered pedlar unrolls a velvet cloth and whispers of a crate “guaranteed to double its worth, unless it contains only socks.” His smile is entirely too confident.',
    choices: [
      {
        label: 'Buy the mystery crate',
        detail: 'Pay 10% of treasury. 65%: big windfall + ×2 clicks (45s). 35%: smaller windfall.',
        costPct: 0.1,
        outcomes: [
          {
            weight: 65,
            resultText:
              'Inside the straw: uncut river-amber and old ducal bonds! The court treasurer laughs so hard she drops her abacus.',
            effect: {
              coinsCpsSeconds: 180,
              minFlat: 420,
              buff: {
                name: 'Pedlar’s Luck',
                icon: 'spark',
                durationSec: 45,
                effect: { clickMult: 2 },
                positive: true,
              },
            },
          },
          {
            weight: 35,
            resultText:
              'It is, in fact, mostly socks — very fine wool socks, embroidered with your own motto. The court knits them into a banner.',
            effect: { coinsCpsSeconds: 30, minFlat: 60 },
          },
        ],
      },
      {
        label: 'Charge a stall license fee',
        detail: 'Safe windfall of 40s of production (min 90 coins).',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Pip pays cheerfully, sets up beside the bridge, and sells out of “royally inspected socks” within the hour.',
            effect: { coinsCpsSeconds: 40, minFlat: 90 },
          },
        ],
      },
    ],
  },
  {
    id: 'lanterns_in_square',
    title: 'Lanterns in the Square',
    speaker: 'Revel-master Juniper',
    eraMin: 1,
    icon: 'flame',
    body: 'Paper-makers have crafted thousands of bright lanterns for the autumn festival. They beg leave to hang them from every lintel in the village square.',
    choices: [
      {
        label: 'Fund a grand procession',
        detail: 'Pay 8% of treasury. Click power ×4 and +10% critical chance for 60 seconds.',
        costPct: 0.08,
        outcomes: [
          {
            weight: 100,
            resultText:
              'Golden light fills every street. Pilgrims and carolers flock to your gate, pressing offerings into your treasury with joyful cries.',
            effect: {
              buff: {
                name: 'Procession of Light',
                icon: 'flame',
                durationSec: 60,
                effect: { clickMult: 4, critChanceAdd: 0.1 },
              },
            },
          },
        ],
      },
      {
        label: 'Let artisans export them',
        detail: 'Craft and Commerce income +50% for 90 seconds. Free.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Merchants from three valleys order crates of Brackenford lanterns. Your workshops paint late into the night.',
            effect: {
              buff: {
                name: 'Lantern Exports',
                icon: 'market',
                durationSec: 90,
                effect: { guildMult: { craft: 1.5, commerce: 1.5 } },
              },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'bridge_flood',
    title: 'High Water on the Bracken',
    speaker: 'Warden Tolly of the River Watch',
    eraMin: 1,
    icon: 'drop',
    body: 'Three days of rain have swollen the river. The old wooden crossing groans beneath the current, and farmers are poling their livestock to higher ground.',
    choices: [
      {
        label: 'Organize a levy of laborers',
        detail: 'Receive 2 free Wheatstead Farms and Harvest income +50% for 75 seconds.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Villagers shoulder baskets of earth together, singing work songs. On the new embankment two thriving new fields are sown at once.',
            effect: {
              addBuildings: { farm: 2 },
              buff: {
                name: 'River Embankments',
                icon: 'wheat',
                durationSec: 75,
                effect: { guildMult: { harvest: 1.5 } },
              },
            },
          },
        ],
      },
      {
        label: 'Contract river barges',
        detail: 'Windfall of 85s of production (min 220 coins).',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Flat-bottomed barges tow trapped wagons to dry banks — and collect handsome salvage fees from grateful carters.',
            effect: { coinsCpsSeconds: 85, minFlat: 220 },
          },
        ],
      },
    ],
  },
  {
    id: 'smiths_apprentice',
    title: 'The Prodigy at the Anvil',
    speaker: 'Mistress Dagna, Smith-Guild Elder',
    eraMin: 1,
    icon: 'anvil',
    body: '“A sixteen-year-old from the charcoal burners’ camp just forged a ploughshare that cuts peat like butter. Let me train her openly — or sell her patterns to the highest bidder?”',
    choices: [
      {
        label: 'Sponsor her apprenticeship',
        detail: 'Craft guild income doubled (×2) for 100 seconds.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Under Dagna’s wing the young smith draws thirty apprentices to the forge quarter. Sparks fly in every workshop.',
            effect: {
              buff: {
                name: 'Guild Apprenticeship',
                icon: 'anvil',
                durationSec: 100,
                effect: { guildMult: { craft: 2 } },
              },
            },
          },
        ],
      },
      {
        label: 'Auction the pattern',
        detail: 'Receive 1 free Tinker’s Forge plus 45s of production (min 140 coins).',
        outcomes: [
          {
            weight: 100,
            resultText:
              'A foreign guild pays handsomely for the drawings — and builds you a forge in thanks for the first offer.',
            effect: {
              addBuildings: { forge: 1 },
              coinsCpsSeconds: 45,
              minFlat: 140,
            },
          },
        ],
      },
    ],
  },
  {
    id: 'bridge_keeper_fee',
    title: 'Grum Raises His Fee',
    speaker: 'Grum, Keeper of the Old Crossing',
    eraMin: 1,
    icon: 'bridge',
    body: 'Grum, who has lived in the tollhouse since before your predecessor’s grandfather, has nailed up a new price board: DOUBLE FOR NOBLES, QUADRUPLE FOR SQUIRES.',
    choices: [
      {
        label: 'Back Grum’s tollboard',
        detail: 'Commerce income ×1.8 for 80 seconds, but Harvest ×0.8 over the same time.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Grum polishes the silver toll-bowl twice a day. Farmers grumble at the queue, but every merchant purse gets lighter.',
            effect: {
              buff: {
                name: 'Grum’s Tollboard',
                icon: 'bridge',
                durationSec: 80,
                effect: { guildMult: { commerce: 1.8, harvest: 0.8 } },
              },
            },
          },
        ],
      },
      {
        label: 'Order a polite inspection',
        detail: 'Windfall of 60s of production (min 150 coins). No downside.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Your auditors find Grum’s ledger written in three ciphers and one recipe for onion soup. Shamed into honesty, he pays a “voluntary fine.”',
            effect: { coinsCpsSeconds: 60, minFlat: 150 },
          },
        ],
      },
    ],
  },
  {
    id: 'jester_quince',
    title: 'Jester Quince’s Challenge',
    speaker: 'Quince of the Seven Bells',
    eraMin: 1,
    icon: 'bell',
    body: 'A traveling fool in velvet motley offers to balance on a butter barrel atop your banquet table — for a purse of gold. “If I fall, you may keep my juggling pins.”',
    choices: [
      {
        label: 'Bet on his balance',
        detail: 'Pay 6% of treasury. 72%: ×5 clicks +10% crit for 30s! 28%: windfall of 60s.',
        costPct: 0.06,
        outcomes: [
          {
            weight: 72,
            resultText:
              'Quince juggles three candlesticks on the barrel without spilling a drop of gravy! The roaring hall showers gold for an encore.',
            effect: {
              buff: {
                name: 'Quince’s Encore',
                icon: 'spark',
                durationSec: 30,
                effect: { clickMult: 5, critChanceAdd: 0.1 },
              },
            },
          },
          {
            weight: 28,
            resultText:
              'Down goes the butter barrel — directly onto Chancellor Oswin’s cap. The hall laughs until the rafters shake, and tips overflow.',
            effect: { coinsCpsSeconds: 60, minFlat: 160 },
          },
        ],
      },
      {
        label: 'Hire his troupe for market day',
        detail: 'Click power ×2.5 for 70 seconds (no cost).',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Buskers draw crowds to every stall in town, and spectators press closer whenever the royal seal glitters.',
            effect: {
              buff: {
                name: 'Market-Day Revelry',
                icon: 'bell',
                durationSec: 70,
                effect: { clickMult: 2.5 },
              },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'lady_mirelle_glass',
    title: 'Lady Mirelle’s Glassworks',
    speaker: 'Lady Mirelle of the Amber Glass',
    eraMin: 1,
    icon: 'sun',
    body: 'Lady Mirelle’s furnaces have melted sand into windows the color of autumn honey. “Commission a rose window for your hall, or back my caravan to the southern cities?”',
    choices: [
      {
        label: 'Back her caravan',
        detail: 'Pay 10% of treasury. Commerce income ×2.2 for 120 seconds.',
        costPct: 0.1,
        outcomes: [
          {
            weight: 100,
            resultText:
              'Twelve painted wagons roll south and return laden with chests of southern silver and orders for ten more caravans.',
            effect: {
              buff: {
                name: 'Southern Glass Caravan',
                icon: 'scales',
                durationSec: 120,
                effect: { guildMult: { commerce: 2.2 } },
              },
            },
          },
        ],
      },
      {
        label: 'Commission court windows',
        detail: 'Click power ×2 and all building income +25% for 90 seconds. Free.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Sunlight through honey-colored glass pools across the treasury floor. Even counting coins feels like worship.',
            effect: {
              buff: {
                name: 'Amber Sunlight',
                icon: 'sun',
                durationSec: 90,
                effect: { clickMult: 2, buildingMult: 1.25 },
              },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'weevil_warning',
    title: 'Specks in the Wheat',
    speaker: 'Bailiff Hob, Keeper of Stores',
    eraMin: 1,
    icon: 'wheat',
    body: 'Dark specks scurry through the lower granaries. “Catch it early and we bake bread all winter. Ignore it, and we will be eating sawdust pudding by Candlemas.”',
    choices: [
      {
        label: 'Clean bins & smokehouses',
        detail: 'Pay 12% of treasury. Harvest ×1.6 and Craft ×1.4 for 90 seconds.',
        costPct: 0.12,
        outcomes: [
          {
            weight: 100,
            resultText:
              'Fires of aromatic herbs cleanse every grain bin. The stores emerge spotless — and trade with neighboring towns surges.',
            effect: {
              buff: {
                name: 'Clean Granaries',
                icon: 'wheat',
                durationSec: 90,
                effect: { guildMult: { harvest: 1.6, craft: 1.4 } },
              },
            },
          },
        ],
      },
      {
        label: 'Sell the lot abroad quickly',
        detail: 'Gain 65s of production (min 180 coins) now, but building income −20% for 45s.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'The barges sail at dawn with quick coin in their wake. Buyers inspect the load closely, and a few sharp letters arrive.',
            effect: {
              coinsCpsSeconds: 65,
              minFlat: 180,
              buff: {
                name: 'Sour Reputation',
                icon: 'hourglass',
                durationSec: 45,
                effect: { buildingMult: 0.8 },
                positive: false,
              },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'royal_progress',
    title: 'A Progress Through Your Lands',
    speaker: 'Chancellor Oswin',
    eraMin: 1,
    icon: 'castle',
    body: 'Your chancellor proposes riding out with the full court — trumpets, velvet trappings, and open purses — to show the common folk their sovereign.',
    choices: [
      {
        label: 'Ride out in full splendor',
        detail: 'Pay 10% of treasury. Gain 45s of production back + click power ×2 & +8% crit for 75s.',
        costPct: 0.1,
        outcomes: [
          {
            weight: 100,
            resultText:
              'Cheers follow your horse from hamlet to hamlet. Village reeves step forward with tribute chests wrapped in ribbons.',
            effect: {
              coinsCpsSeconds: 45,
              minFlat: 120,
              buff: {
                name: 'Royal Progress',
                icon: 'castle',
                durationSec: 75,
                effect: { clickMult: 2, critChanceAdd: 0.08 },
              },
            },
          },
        ],
      },
      {
        label: 'Hold open court in the hall',
        detail: 'Building income +45% for 110 seconds without spending a coin.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Petitioners stream into the hall from every parish. Disputes settled over your table let mills and looms run uninterrupted.',
            effect: {
              buff: {
                name: 'Open Court',
                icon: 'scroll',
                durationSec: 110,
                effect: { buildingMult: 1.45 },
              },
            },
          },
        ],
      },
    ],
  },

  // --- Era 2 (Kingdom) and onward ---
  {
    id: 'scriptorium_folio',
    title: 'The Smoke-Stained Folio',
    speaker: 'Abbot Valen of the Hill Archive',
    eraMin: 2,
    icon: 'book',
    body: 'Monks have uncovered a ninth-century folio whose margins describe an alchemical ink “that makes every seal ring true.” Restoration is delicate — and pricey.',
    choices: [
      {
        label: 'Fund the restoration',
        detail: 'Pay 12% of treasury. Arcana ×2.5 and click power ×2 for 110 seconds.',
        costPct: 0.12,
        outcomes: [
          {
            weight: 100,
            resultText:
              'Under glass and lamplight the recipe proves to be a perfect alloy for currency dies — and a magnificent bargaining chip.',
            effect: {
              buff: {
                name: 'Ancient Formula',
                icon: 'orb',
                durationSec: 110,
                effect: { guildMult: { arcana: 2.5 }, clickMult: 2 },
              },
            },
          },
        ],
      },
      {
        label: 'Display it to scholars',
        detail: 'Windfall of 110s of production (min 6,000 coins).',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Scholars travel for weeks and queue around the cloister to glimpse the ink that once outshone kings.',
            effect: { coinsCpsSeconds: 110, minFlat: 2_000 },
          },
        ],
      },
    ],
  },
  {
    id: 'salt_coast_envoy',
    title: 'Envoy of the Salt Coast',
    speaker: 'Ambassador Sera Venn',
    eraMin: 2,
    icon: 'flag',
    body: 'A sea-bronzed envoy unrolls charts of distant coral ports. Her republic offers reduced harbor dues in exchange for a favored trading pavilion in your capital.',
    choices: [
      {
        label: 'Sign the harbor compact',
        detail: 'Pay 10% of treasury. Commerce ×2.2 and building costs −15% for 120 seconds.',
        costPct: 0.1,
        outcomes: [
          {
            weight: 100,
            resultText:
              'Flags of the Salt Coast flutter beside yours on the quay. Ships crowd the harbor and timber arrives at half tariff.',
            effect: {
              buff: {
                name: 'Harbor Compact',
                icon: 'fleet',
                durationSec: 120,
                effect: { guildMult: { commerce: 2.2 }, costMult: -0.15 },
              },
            },
          },
        ],
      },
      {
        label: 'Charge anchorage fees',
        detail: 'Windfall of 120s of production (min 12,000 coins).',
        outcomes: [
          {
            weight: 100,
            resultText:
              'The envoys respect a firm sovereign. They pay the anchorage fees in gold bars stamped with sea-serpents.',
            effect: { coinsCpsSeconds: 120, minFlat: 3_500 },
          },
        ],
      },
    ],
  },
  {
    id: 'counterfeit_molds',
    title: 'The False Sun-Coins',
    speaker: 'Mintmaster Percival',
    eraMin: 2,
    icon: 'coin',
    body: 'Shiny coins with slightly blurred crowns are circulating in tavern debts. The Mintmaster traces the molds to a disused limekiln outside the walls.',
    choices: [
      {
        label: 'Send watchmen at once',
        detail: 'Gain 90s of production (min 9,000 coins) and Craft income ×1.5 for 75s.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Caught red-handed at the kiln, the coiners forfeit every crucible and coffer — and are put to work hammering horseshoes.',
            effect: {
              coinsCpsSeconds: 90,
              minFlat: 2_800,
              buff: {
                name: 'Seized Crucibles',
                icon: 'forge',
                durationSec: 75,
                effect: { guildMult: { craft: 1.5 } },
              },
            },
          },
        ],
      },
      {
        label: 'Set a sting with bait gold',
        detail: 'Pay 8% of treasury. 75% chance of a huge windfall; 25% chance of an ordinary return.',
        costPct: 0.08,
        outcomes: [
          {
            weight: 75,
            resultText:
              'Your gold-leaf bait leads straight to the gang’s hidden vault! The recovery dwarfs what you invested.',
            effect: { coinsCpsSeconds: 260, minFlat: 9_000 },
          },
          {
            weight: 25,
            resultText:
              'The bait is spent on suspiciously large pies, but the informants you hired bring a tidy ledger of debts to collect.',
            effect: { coinsCpsSeconds: 70, minFlat: 2_000 },
          },
        ],
      },
    ],
  },
  {
    id: 'astronomers_comet',
    title: 'A Star with a Tail',
    speaker: 'Royal Astronomer Cael',
    eraMin: 2,
    icon: 'comet',
    body: 'A blazing comet crosses above the towers. Court astrologers disagree wildly: one swears it foretells overflowing mints, another that it blesses patient scribes.',
    choices: [
      {
        label: 'Proclaim a night of watching',
        detail: 'Critical chance +25% and click power ×3 for 50 seconds.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Court and commons alike crane their necks into the chilly night. Every coin struck under the comet’s light gleams strangely.',
            effect: {
              buff: {
                name: 'Comet’s Favor',
                icon: 'comet',
                durationSec: 50,
                effect: { critChanceAdd: 0.25, clickMult: 3 },
              },
            },
          },
        ],
      },
      {
        label: 'Print almanac charts',
        detail: 'Arcana guild income ×2 for 110 seconds.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Printing the charts keeps every scriptorium copyist busy — and abroad buyers pay dearly for Brackenford star-tables.',
            effect: {
              buff: {
                name: 'Almanac Boom',
                icon: 'scriptorium',
                durationSec: 110,
                effect: { guildMult: { arcana: 2 } },
              },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'copper_caravan',
    title: 'Oxide on the Caravan',
    speaker: 'Quartermaster Bren',
    eraMin: 2,
    icon: 'forge',
    body: 'A convoy from the copper hills arrived early, offering ore at a steep discount if you buy the whole lot before rival foundries hear of it.',
    choices: [
      {
        label: 'Buy the entire convoy',
        detail: 'Pay 14% of treasury. Craft income ×3 for 100 seconds.',
        costPct: 0.14,
        outcomes: [
          {
            weight: 100,
            resultText:
              'Wagons groan into the forge yards until the axles bend. Every hammer in the realm rings with cheap, bright copper.',
            effect: {
              buff: {
                name: 'Copper Surplus',
                icon: 'anvil',
                durationSec: 100,
                effect: { guildMult: { craft: 3 } },
              },
            },
          },
        ],
      },
      {
        label: 'Broker to guildmasters',
        detail: 'Collect fees of 95s of production (min 14,000 coins).',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Three guildmasters bid against each other for your contract. You take a cut from all three with a gracious bow.',
            effect: { coinsCpsSeconds: 95, minFlat: 3_500 },
          },
        ],
      },
    ],
  },
  {
    id: 'minstrels_of_vaeloria',
    title: 'Ballad of the Amber Banner',
    speaker: 'Master Skald Orin',
    eraMin: 2,
    icon: 'laurel',
    body: 'A traveling skald has composed a ballad about your house. In his song you personally lifted a drawbridge with one hand. He asks which verses to teach the taverns.',
    choices: [
      {
        label: 'Teach every tavern',
        detail: 'Click power ×4 and Harvest income ×1.4 for 90 seconds.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'By nightfall three hundred fiddlers are singing in passionate, approximate harmony. Taverns overflow, and ale-tithes double.',
            effect: {
              buff: {
                name: 'The Amber Ballad',
                icon: 'laurel',
                durationSec: 90,
                effect: { clickMult: 4, guildMult: { harvest: 1.4 } },
              },
            },
          },
        ],
      },
      {
        label: 'Publish the official verse',
        detail: 'All building income +55% for 100 seconds.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Less dramatic, infinitely more dignified — and beloved by tax collectors, who set it to a very brisk marching beat.',
            effect: {
              buff: {
                name: 'Official Verse',
                icon: 'scroll',
                durationSec: 100,
                effect: { buildingMult: 1.55 },
              },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'guildmasters_banquet',
    title: 'The Guildmasters’ Banquet',
    speaker: 'Steward of the Long Table',
    eraMin: 2,
    icon: 'gavel',
    body: 'Four guildmasters refuse to sit at dinner until their precedence is settled: “Who sits on your right hand — grain, forge, mint, or book?”',
    choices: [
      {
        label: 'Seat all four at round tables',
        detail: 'All four guilds gain +30% income for 130 seconds.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Round tables! A stroke of diplomacy. Toasts are drunk in four directions at once, and business partnerships form over the third course.',
            effect: {
              buff: {
                name: 'The Round Tables',
                icon: 'laurel',
                durationSec: 130,
                effect: {
                  guildMult: { harvest: 1.3, craft: 1.3, commerce: 1.3, arcana: 1.3 },
                },
              },
            },
          },
        ],
      },
      {
        label: 'Hold a public contest of craft',
        detail: 'Gain 100s of production (min 20,000 coins) from exhibition wagers.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'A flour-sack sack race, a horseshoe horseshoe-toss, and an illuminated egg-decorating contest — tickets sell out by noon.',
            effect: { coinsCpsSeconds: 100, minFlat: 5_000 },
          },
        ],
      },
    ],
  },

  // --- Era 3 (Empire) and onward ---
  {
    id: 'rival_prince',
    title: 'A Rival Prince’s Wager',
    speaker: 'Prince Corvax of the Western Marches',
    eraMin: 3,
    icon: 'crown',
    body: 'Prince Corvax challenges you over a chessboard of ivory and jade. “A wager on our next border fair: one of us sponsors the pavilions, the winner takes the customs duty.”',
    choices: [
      {
        label: 'Accept the wager',
        detail: 'Pay 15% of treasury. 60%: 320s of production! 40%: 90s of production.',
        costPct: 0.15,
        outcomes: [
          {
            weight: 60,
            resultText:
              'Corvax’s pavilion roof springs a leak during the opening parade. The crowds flock to your side — and your customs officers smile all week.',
            effect: { coinsCpsSeconds: 320, minFlat: 120_000 },
          },
          {
            weight: 40,
            resultText:
              'The fair is rained out after two days, but Corvax honorably pays half the prize and sends your wine cellar a barrel.',
            effect: { coinsCpsSeconds: 90, minFlat: 40_000 },
          },
        ],
      },
      {
        label: 'Host a joint trade fair',
        detail: 'Building income ×1.8 and building costs −15% for 150 seconds.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Two courts sharing pavilions doubles the spectacle — and doubles the toll collectors’ ledgers from border to border.',
            effect: {
              buff: {
                name: 'Twin-Crown Trade Fair',
                icon: 'exchange',
                durationSec: 150,
                effect: { buildingMult: 1.8, costMult: -0.15 },
              },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'dragon_on_cinder',
    title: 'Wings Above Mount Cinder',
    speaker: 'Scout Captain Rook',
    eraMin: 3,
    icon: 'dragon',
    body: 'A ridge-backed drake has been seen circling Mount Cinder, shadowing our trade convoys. Her scales glint like hammered bronze — and she guards an old hoard.',
    choices: [
      {
        label: 'Mount an expedition',
        detail: 'Spend 15% of treasury. 65% chance of 420s of production; 35% chance of 110s.',
        costPct: 0.15,
        outcomes: [
          {
            weight: 65,
            resultText:
              'After three days in basalt caves your knights return with ancient sovereigns from a kingdom older than maps — and the drake peacefully migrates south.',
            effect: { coinsCpsSeconds: 420, minFlat: 450_000 },
          },
          {
            weight: 35,
            resultText:
              'The drake outflies your banners, leaving behind shed scales worth a fortune in armor trim and a singed but proud expedition.',
            effect: { coinsCpsSeconds: 110, minFlat: 100_000 },
          },
        ],
      },
      {
        label: 'Hire her as sky-warden',
        detail: 'Building income ×2.2 for 120 seconds as convoys travel unthreatened.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Fed on tribute cattle from the hill pastures, the drake drives away mountain bandits and lets our caravans pass in awe.',
            effect: {
              buff: {
                name: 'Dragon-Patrolled Roads',
                icon: 'dragonShield',
                durationSec: 120,
                effect: { buildingMult: 2.2 },
              },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'sunsteel_meteor',
    title: 'Iron from Beyond the Sky',
    speaker: 'Master Smith Dagna',
    eraMin: 3,
    icon: 'spark',
    body: 'Something blazed across the dusk and buried itself smoking in the imperial clay pits. Dagna’s tongs come away bright blue-white — it is a lump of pure sunsteel.',
    choices: [
      {
        label: 'Forge it into royal insignia',
        detail: 'Pay 10% of treasury. Click power ×5, +10% crit chance for 70 seconds.',
        costPct: 0.1,
        outcomes: [
          {
            weight: 100,
            resultText:
              'When your smiths cool the ring in mountain springwater, a sound like a temple bell rings from capital to coast.',
            effect: {
              buff: {
                name: 'Star-Iron Ring',
                icon: 'ring',
                durationSec: 70,
                effect: { clickMult: 5, critChanceAdd: 0.1 },
              },
            },
          },
        ],
      },
      {
        label: 'Sell shares to the foundries',
        detail: 'Craft income ×2 and all building income +30% for 120 seconds.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Every foundry owner in the Empire chips in for a sliver of sky-metal to study. Their furnaces burn hotter for days.',
            effect: {
              buff: {
                name: 'Star-Iron Furnaces',
                icon: 'foundry',
                durationSec: 120,
                effect: { guildMult: { craft: 2 }, buildingMult: 1.3 },
              },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'leviathans_shadow',
    title: 'The Leviathan’s Shadow',
    speaker: 'Harbor Admiral Isolde',
    eraMin: 3,
    icon: 'fleet',
    body: 'Lookouts aboard the Imperial Grain Fleet report something vast swimming beneath the grain galleons. It has not touched a ship — yet every net aboard is full of silver fish.',
    choices: [
      {
        label: 'Escort the silver catch home',
        detail: 'Gain 4 free Sunmeadow Granaries and Harvest income ×2 for 120s.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'The leviathan swims alongside for a league as if escorting you, then dives. You sell the silver fish and expand your grain stores.',
            effect: {
              addBuildings: { granary: 4 },
              buff: {
                name: 'Bountiful Deep',
                icon: 'wheat',
                durationSec: 120,
                effect: { guildMult: { harvest: 2 } },
              },
            },
          },
        ],
      },
      {
        label: 'Sell sailors’ tales & charts',
        detail: 'Windfall of 150s of production (min 40,000,000 coins).',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Illustrated broadsheets of the “Grainless Whale” sell in every port tavern. Nobody agrees on how many legs it had.',
            effect: { coinsCpsSeconds: 150, minFlat: 300_000 },
          },
        ],
      },
    ],
  },
  {
    id: 'porcelain_envoy',
    title: 'The Porcelain Dominion’s Gift',
    speaker: 'Envoy Lin of the Porcelain Dominion',
    eraMin: 3,
    icon: 'exchange',
    body: 'An envoy from beyond the Sunset Mountains presents twelve bowls so thin you can see candlelight through them. She offers the kiln secrets in exchange for a grain concession.',
    choices: [
      {
        label: 'Trade grain for kiln secrets',
        detail: 'Pay 12% of treasury. Commerce ×2.5 and Craft ×1.8 for 130 seconds.',
        costPct: 0.12,
        outcomes: [
          {
            weight: 100,
            resultText:
              'Within a month your own potters are painting cobalt dragons on fine white clay — and charging a king’s ransom per plate.',
            effect: {
              buff: {
                name: 'Cobalt Kilns',
                icon: 'exchange',
                durationSec: 130,
                effect: { guildMult: { commerce: 2.5, craft: 1.8 } },
              },
            },
          },
        ],
      },
      {
        label: 'Display the bowls as art',
        detail: 'All building income +60% for 140 seconds.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Nobles pay coin simply to glance through the porcelain at the garden lamps. Your courtyard becomes the fashion of the age.',
            effect: {
              buff: {
                name: 'Porcelain Fashion',
                icon: 'sun',
                durationSec: 140,
                effect: { buildingMult: 1.6 },
              },
            },
          },
        ],
      },
    ],
  },

  // --- Era 4 (Legendary Realm) ---
  {
    id: 'star_in_well',
    title: 'A Star in the Palace Well',
    speaker: 'Archivist Lyra of the Astral Choir',
    eraMin: 4,
    icon: 'star',
    body: 'At midnight a small, warm star drifted down and settled at the bottom of the palace well. Buckets drawn up come out shining and humming in harmony.',
    choices: [
      {
        label: 'Make a wish of plenty',
        detail: 'Grant a windfall worth 500s of production (min 10 billion coins).',
        outcomes: [
          {
            weight: 100,
            resultText:
              'When morning breaks, the well is full of softly glowing star-gold, cool to the touch and stamped with constellations yet to be named.',
            effect: { coinsCpsSeconds: 500, minFlat: 12_000_000 },
          },
        ],
      },
      {
        label: 'Bottle its light for the court',
        detail: 'Click power ×6 and critical chance +20% for 65 seconds.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Your seal glows with captured starlight. Wherever it touches wax, gold seems to spring forth in sympathy.',
            effect: {
              buff: {
                name: 'Bottled Starlight',
                icon: 'star',
                durationSec: 65,
                effect: { clickMult: 6, critChanceAdd: 0.2 },
              },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'phoenix_courtship',
    title: 'Courtship of the Firebirds',
    speaker: 'Keeper Emberlyn',
    eraMin: 4,
    icon: 'crucible',
    body: 'Two phoenixes have begun building a nest atop your tallest crucible chimney. Every ash fall from their wings turns common sand into glittering crystal.',
    choices: [
      {
        label: 'Let them nest undisturbed',
        detail: 'Craft ×3 and all building income +40% for 150 seconds.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Golden sparks drift down like warm snow. Your smiths collect crystallized sun-ash by the basketful and whisper prayers of thanks.',
            effect: {
              buff: {
                name: 'Phoenix Blessing',
                icon: 'flame',
                durationSec: 150,
                effect: { guildMult: { craft: 3 }, buildingMult: 1.4 },
              },
            },
          },
        ],
      },
      {
        label: 'Offer them a sanctuary spire',
        detail: 'Receive 1 free Starfall Sanctum and Arcana ×1.6 for 120s.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Given a jeweled sanctuary tower of their own, the firebirds sing your dynasty’s name in chords that bend the light.',
            effect: {
              addBuildings: { sanctum: 1 },
              buff: {
                name: 'Hymn of the Spire',
                icon: 'sanctum',
                durationSec: 120,
                effect: { guildMult: { arcana: 1.6 } },
              },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'songs_of_first_crown',
    title: 'Songs of the First Crown',
    speaker: 'The Choir of Echoing Hall',
    eraMin: 4,
    icon: 'laurel',
    body: 'Deep beneath Aurelion, choir-master mages discover a hall where singing makes solid gold resonate. They can tune your economy’s pitch — if your people are ready for the sound.',
    choices: [
      {
        label: 'Sing the Resonant Hymn',
        detail: 'All coin production (buildings and clicks) doubled (×2) for 90 seconds.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'A single pure chord shivers through every coin in the realm — and each coin begins ringing back like a tiny bell.',
            effect: {
              buff: {
                name: 'Resonant Hymn',
                icon: 'orb',
                durationSec: 90,
                effect: { allMult: 2 },
              },
            },
          },
        ],
      },
      {
        label: 'Sell tickets to the raree-show',
        detail: 'Windfall worth 240s of production and building costs −10% for 60s.',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Pilgrims pay in handfuls of gems just to hear a ducal strongbox hum a chord. You save the quietest note for the vaults.',
            effect: {
              coinsCpsSeconds: 240,
              minFlat: 25_000_000,
              buff: {
                name: 'Festival Discounts',
                icon: 'seal',
                durationSec: 60,
                effect: { costMult: -0.1 },
              },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'saffron_horizon',
    title: 'Caravan from the Saffron Horizon',
    speaker: 'Caravan-Mistress Zahra',
    eraMin: 4,
    icon: 'map',
    body: 'A caravan has arrived led by camels with copper bells, carrying spices that change color by moonlight. Their leader asks safe-conduct papers bearing your highest seal.',
    choices: [
      {
        label: 'Stamp her papers in gold',
        detail: 'Pay 8% of treasury. Commerce ×3 and click power ×2.5 for 110 seconds.',
        costPct: 0.08,
        outcomes: [
          {
            weight: 100,
            resultText:
              'With your seal on her caravan bill, Zahra’s partners triple their orders and name you Protector of the Saffron Road.',
            effect: {
              buff: {
                name: 'Saffron Road Protector',
                icon: 'map',
                durationSec: 110,
                effect: { guildMult: { commerce: 3 }, clickMult: 2.5 },
              },
            },
          },
        ],
      },
      {
        label: 'Take a share of cargo',
        detail: 'Windfall of 260s of production (min 25 billion coins).',
        outcomes: [
          {
            weight: 100,
            resultText:
              'Crates of moon-saffron and star-anise fill two whole treasury wings. Appraisers stop counting individual coins and start weighing chests.',
            effect: { coinsCpsSeconds: 260, minFlat: 20_000_000 },
          },
        ],
      },
    ],
  },
];

export const EVENT_MAP: Record<string, EventDef> = Object.fromEntries(
  EVENTS.map((e) => [e.id, e])
);
