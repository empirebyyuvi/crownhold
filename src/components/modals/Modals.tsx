import { useGame } from '../../state/GameContext';
import { Modal } from '../Modal';
import { Icon, RoyalCrest } from '../icons';
import { getEra, getNextEra } from '../../data/eras';
import { BUILDINGS, BUILDING_MAP } from '../../data/buildings';
import { GUILDS } from '../../data/guilds';
import { getPrestigePreview } from '../../engine/actions';
import { perCoronationBonus } from '../../engine/economy';
import { INHERITANCE_BUNDLES } from '../../data/legacy';
import { formatDuration, formatNum } from '../../engine/format';

export function GameModals() {
  return (
    <>
      <HowToPlayModal />
      <EraModal />
      <PrestigeModal />
      <OfflineModal />
    </>
  );
}

function HowToPlayModal() {
  const { modal, closeModal, state } = useGame();
  const isFirst = state.stats.playTime < 20 && state.stats.lifetimeEarned === 0;

  const cards = [
    {
      icon: 'coin' as const,
      title: '1. Fill the Royal Coffers',
      text: 'Click the Royal Seal or press C to collect coins. Buy holdings in the Realm tab — costs grow ×1.15 per building, and owning 10, 25, 50, 100, 150 or 200 doubles a holding’s output.',
    },
    {
      icon: 'seal' as const,
      title: '2. Rule by Decree',
      text: 'Stamp Royal Decrees that reshape your economy — higher taxes, lantern festivals, guild monopolies. Only one decree reigns at a time and you can lift it freely.',
    },
    {
      icon: 'herald' as const,
      title: '3. Answer Story Petitions',
      text: 'Heralds bring original story events with 2 meaningful choices: instant windfalls, guild booms, click frenzies, free buildings, or honest-odds gambles. They wait 90s and depart peacefully if ignored.',
    },
    {
      icon: 'crown' as const,
      title: '4. Grow Across Eras & Dynasties',
      text: 'Own enough buildings and gather the proclamation fund to ascend from Village to Kingdom, Empire and Legendary Realm. Later, pass the crown (Found a New Dynasty) for Crown Jewels and permanent perks.',
    },
  ];

  return (
    <Modal
      open={modal === 'howto'}
      onClose={closeModal}
      title={isFirst ? 'Welcome to Crownhold' : 'How to Play Crownhold'}
      subtitle="Chronicles of the Amber Throne — a royal idle & clicker chronicle"
      icon="crown"
      maxWidthClass="max-w-3xl"
    >
      <div className="flex flex-col items-center text-center sm:flex-row sm:text-left gap-4">
        <RoyalCrest size={60} />
        <div>
          <p className="font-royal text-base font-bold">
            From a muddy crossroads in Brackenford to a starlit mythic realm.
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted-c">
            Everything runs 100% offline in your browser. Your progress autosaves to localStorage every 15 seconds, and your stewards earn coins while you are away (50% rate, up to 8 hours by default).
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {cards.map((c) => (
          <div key={c.title} className="rounded-xl border p-3.5" style={{ borderColor: 'var(--border)', background: 'var(--surface-2)' }}>
            <div className="flex items-center gap-2">
              <span className="text-gold-c"><Icon name={c.icon} size={22} /></span>
              <h3 className="font-royal text-sm font-bold">{c.title}</h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted-c">{c.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border p-3 text-xs" style={{ borderColor: 'var(--border)' }}>
        <p className="font-bold">Keyboard Controls</p>
        <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1.5 text-muted-c">
          <span><kbd className="rounded border px-1.5 font-mono font-bold" style={{ borderColor: 'var(--border-strong)' }}>C</kbd> Collect tribute</span>
          <span><kbd className="rounded border px-1.5 font-mono font-bold" style={{ borderColor: 'var(--border-strong)' }}>1</kbd>–<kbd className="rounded border px-1.5 font-mono font-bold" style={{ borderColor: 'var(--border-strong)' }}>6</kbd> Switch tabs</span>
          <span><kbd className="rounded border px-1.5 font-mono font-bold" style={{ borderColor: 'var(--border-strong)' }}>←</kbd><kbd className="rounded border px-1.5 font-mono font-bold" style={{ borderColor: 'var(--border-strong)' }}>→</kbd> Move between focused tabs</span>
          <span><kbd className="rounded border px-1.5 font-mono font-bold" style={{ borderColor: 'var(--border-strong)' }}>Space</kbd> / <kbd className="rounded border px-1.5 font-mono font-bold" style={{ borderColor: 'var(--border-strong)' }}>Enter</kbd> Activate focused button</span>
          <span><kbd className="rounded border px-1.5 font-mono font-bold" style={{ borderColor: 'var(--border-strong)' }}>Esc</kbd> Close dialogs</span>
        </div>
      </div>

      <div className="mt-5 flex justify-end">
        <button type="button" onClick={closeModal} className="btn btn-gold px-6 py-2.5 text-sm" data-autofocus>
          <Icon name="crown" size={18} /> {isFirst ? 'Begin Your Reign' : 'Back to the Throne'}
        </button>
      </div>
    </Modal>
  );
}

function EraModal() {
  const { modal, closeModal, state, mods, doProclaimEra, eraGiftGranted } = useGame();
  const next = getNextEra(state.era);
  const currentEra = getEra(state.era);

  // Shown once proclaimed: state.era has advanced, so next may be a different era!
  const isCelebrating = modal === 'era' && eraGiftGranted !== null;
  const shownEra = isCelebrating ? currentEra : next;
  if (!shownEra) return null;

  const previewGift = next ? Math.max(next.giftMinFlat, mods.cps * next.giftCpsSeconds) : 0;
  const newBuildings = BUILDINGS.filter((b) => b.era === shownEra.id);

  return (
    <Modal
      open={modal === 'era'}
      onClose={closeModal}
      title={isCelebrating ? 'A New Era Dawns!' : `Proclaim the ${shownEra.title}`}
      subtitle={shownEra.realmName}
      icon="crown"
      maxWidthClass="max-w-xl"
    >
      <div className="flex flex-col items-center text-center">
        <RoyalCrest size={isCelebrating ? 74 : 60} />
        <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-c">
          Era {shownEra.roman} · {shownEra.title}
        </p>
        <h3 className="font-royal mt-1 text-xl font-bold sm:text-2xl">{shownEra.realmName}</h3>
        <p className="mt-1.5 max-w-md text-xs italic text-muted-c">“{shownEra.motto}”</p>
      </div>

      {isCelebrating ? (
        <>
          <div className="mt-4 flex items-center justify-center gap-2 rounded-xl border p-3" style={{ borderColor: 'var(--gold)', background: 'rgba(217,166,46,0.12)' }}>
            <Icon name="coins" size={24} className="text-gold-c" />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-c">Charter Gift Received</p>
              <p className="font-royal text-lg font-bold text-gold-c">+{formatNum(eraGiftGranted ?? 0)} coins</p>
            </div>
          </div>

          <h4 className="font-royal mt-4 text-sm font-bold">New Holdings Unlocked</h4>
          <div className="mt-2 space-y-2">
            {newBuildings.map((b) => (
              <div key={b.id} className="flex items-center gap-3 rounded-xl border p-2.5" style={{ borderColor: 'var(--border)', background: 'var(--surface-2)' }}>
                <span style={{ color: GUILDS[b.guild].color }}>
                  <Icon name={b.icon} size={28} />
                </span>
                <div>
                  <p className="text-xs font-bold">{b.plural}</p>
                  <p className="text-[11px] text-muted-c">{formatCpsOrBase(b.baseCps)} base/s · {GUILDS[b.guild].name} guild</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-center text-xs text-muted-c">
            Your castle, countryside, Royal Decrees and story delegations have grown with your reign!
          </p>
          <button type="button" onClick={closeModal} className="btn btn-gold mt-4 w-full py-2.5 text-sm" data-autofocus>
            <Icon name="crown" size={18} /> Rule the {shownEra.title}
          </button>
        </>
      ) : (
        next && (
          <>
            <p className="mt-4 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink)' }}>
              {next.summary}
            </p>
            <div className="mt-3 rounded-xl border p-3" style={{ borderColor: 'var(--border)', background: 'var(--surface-2)' }}>
              <p className="text-xs font-bold">What this proclamation brings:</p>
              <ul className="mt-2 space-y-1.5 text-xs text-muted-c">
                {next.unlockBlurb.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-0.5 shrink-0" style={{ color: 'var(--good)' }}><Icon name="check" size={14} /></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs" style={{ borderColor: 'var(--border)' }}>
              <span className="text-muted-c">Treasury fee: <strong>{formatNum(next.costToProclaim)} coins</strong></span>
              <span className="text-gold-c font-semibold">Charter Gift: +~{formatNum(previewGift)} coins</span>
            </div>
            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button type="button" onClick={closeModal} className="btn btn-secondary px-4 py-2 text-xs">
                Not Yet
              </button>
              <button type="button" onClick={doProclaimEra} className="btn btn-gold px-5 py-2 text-sm">
                <Icon name="seal" size={17} /> Stamp the Proclamation
              </button>
            </div>
          </>
        )
      )}
    </Modal>
  );
}

function formatCpsOrBase(v: number) {
  return formatNum(v);
}

function PrestigeModal() {
  const { modal, closeModal, state, mods, doPrestige } = useGame();
  const prev = getPrestigePreview(state);
  const perCoro = perCoronationBonus(state);
  const newDynastyBonus = mods.dynastyBonusPct + perCoro;
  const inhLevel = state.legacyPerks['inheritance'] ?? 0;
  const bundle = INHERITANCE_BUNDLES[inhLevel] ?? INHERITANCE_BUNDLES[0];

  return (
    <Modal
      open={modal === 'prestige'}
      onClose={closeModal}
      title="Found a New Dynasty?"
      subtitle="Pass the crown to a worthy heir — keep what matters forever"
      icon="refresh"
      maxWidthClass="max-w-xl"
    >
      <div className="rounded-2xl border p-4 text-center" style={{ borderColor: 'var(--gold)', background: 'rgba(217,166,46,0.1)' }}>
        <p className="text-xs font-semibold text-muted-c">You will receive immediately</p>
        <p className="tnum font-royal mt-1 flex items-center justify-center gap-2 text-3xl font-bold text-gold-c">
          <Icon name="jewel" size={30} /> +{prev.gain} Crown Jewels
        </p>
        <p className="mt-2 text-xs text-muted-c">
          Treasury after founding: {formatNum(bundle.coins)} coins · Dynastic Legacy bonus becomes{' '}
          <strong className="text-gold-c">+{newDynastyBonus}%</strong> all income.
        </p>
        {inhLevel > 0 && (
          <p className="mt-1.5 text-[11px] text-muted-c">
            Inheritance Charter also grants {Object.entries(bundle.buildings).map(([bid, n]) => `${n} ${BUILDING_MAP[bid]?.plural ?? bid}`).join(', ') || 'starter goods'} on arrival.
          </p>
        )}
      </div>

      <div className="mt-4 space-y-2 text-xs leading-relaxed text-muted-c">
        <p>
          <strong className="text-[var(--ink)]">Starts fresh:</strong> Back in Era I (Village of Brackenford), 0 buildings except inheritance gifts, all ordinary upgrades unlocked to buy again at their original prices (rapidly affordable with your permanent bonuses!).
        </p>
        <p>
          <strong className="text-[var(--ink)]">Stays forever:</strong> Your Crown Jewels, Hall of Ancestors perks, all Commendations (+{mods.achievementBonusPct}% income), lifetime stats, and the Royal Chronicle.
        </p>
      </div>

      <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <button type="button" onClick={closeModal} className="btn btn-secondary px-4 py-2 text-xs" data-autofocus>
          Keep Ruling
        </button>
        <button type="button" disabled={!prev.canPrestige} onClick={doPrestige} className="btn btn-gold px-5 py-2 text-sm">
          <Icon name="crown" size={17} /> Found New Dynasty (+{prev.gain})
        </button>
      </div>
    </Modal>
  );
}

function OfflineModal() {
  const { modal, closeModal, offlineReport } = useGame();
  if (!offlineReport) return null;

  return (
    <Modal
      open={modal === 'offline'}
      onClose={closeModal}
      title="While You Were Away…"
      subtitle="Your stewards kept the realm running"
      icon="moon"
      maxWidthClass="max-w-md"
    >
      <div className="flex flex-col items-center text-center">
        <RoyalCrest size={56} />
        <p className="mt-3 text-xs leading-relaxed text-muted-c">
          Ledgers were balanced, tolls were gathered at the bridge, and your holdings continued to produce coin in your absence.
        </p>
        <p className="tnum font-royal mt-4 text-3xl font-bold text-gold-c">+{formatNum(offlineReport.earned)}</p>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-c">Coins Collected</p>

        <dl className="mt-4 w-full space-y-1.5 rounded-xl border p-3 text-left text-xs" style={{ borderColor: 'var(--border)', background: 'var(--surface-2)' }}>
          <div className="flex justify-between"><dt className="text-muted-c">Time away</dt><dd className="font-semibold">{formatDuration(offlineReport.elapsedSec)}</dd></div>
          <div className="flex justify-between"><dt className="text-muted-c">Time rewarded</dt><dd className="font-semibold">{formatDuration(offlineReport.countedSec)}</dd></div>
          <div className="flex justify-between"><dt className="text-muted-c">Offline efficiency</dt><dd className="font-semibold">{Math.round(offlineReport.efficiency * 100)}%</dd></div>
          <div className="flex justify-between"><dt className="text-muted-c">Maximum offline span</dt><dd className="font-semibold">{offlineReport.capHours} hours</dd></div>
        </dl>
        <p className="mt-2.5 text-[11px] text-muted-c">
          Decree, blessing, and story-event timers were paused while you were gone. Upgrade “Lantern Night Patrol” or “Dreaming Treasury” for stronger offline gains!
        </p>

        <button type="button" onClick={closeModal} className="btn btn-gold mt-4 w-full py-2.5 text-sm" data-autofocus>
          Collect & Return to Throne
        </button>
      </div>
    </Modal>
  );
}
