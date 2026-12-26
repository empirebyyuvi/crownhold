import { useGame } from '../../state/GameContext';
import { Icon } from '../icons';
import { LEGACY_PERKS } from '../../data/legacy';
import {
  CROWN_DIVISOR,
  MIN_PRESTIGE_JEWELS,
  legacyLevel,
} from '../../engine/economy';
import { getPrestigePreview } from '../../engine/actions';
import { formatDuration, formatNum } from '../../engine/format';

export function LegacyPanel() {
  const { state, mods, openModal, doBuyLegacyPerk } = useGame();
  const prev = getPrestigePreview(state);
  const minRunCoins = Math.pow(MIN_PRESTIGE_JEWELS, 3) * CROWN_DIVISOR;
  const totalLegacyLevels = Object.values(state.legacyPerks).reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-5">
      {/* Dynasty & Coronation card */}
      <div
        className="panel p-5"
        style={{
          borderColor: 'var(--gold)',
          background:
            'linear-gradient(135deg, rgba(217,166,46,0.12), rgba(217,166,46,0.03) 55%), var(--surface)',
        }}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold-c">
              Rebirth & Legacy
            </p>
            <h2 className="font-royal text-xl font-bold">Found a New Dynasty</h2>
            <p className="mt-1 text-xs text-muted-c">
              Currently ruling <strong>{state.houseName}</strong> · Dynasty #{state.stats.coronations + 1} ·{' '}
              {state.stats.coronations} Coronation{state.stats.coronations === 1 ? '' : 's'} completed
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-xl border px-3 py-2 text-center" style={{ background: 'var(--surface)', borderColor: 'var(--gold)' }}>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-c">Jewels Held</p>
              <p className="tnum flex items-center justify-center gap-1 font-royal text-lg font-bold text-gold-c">
                <Icon name="jewel" size={18} /> {formatNum(state.crowns)}
              </p>
            </div>
            <div className="rounded-xl border px-3 py-2 text-center" style={{ background: 'var(--surface)', borderColor: 'var(--border-strong)' }}>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-c">Legacy Bonus</p>
              <p className="tnum font-royal text-lg font-bold">+{mods.dynastyBonusPct}%</p>
            </div>
          </div>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-muted-c">
          Pass the crown to a new heir. Your realm resets to a fresh Village, but you earn{' '}
          <strong className="text-gold-c">Crown Jewels</strong> to spend on permanent ancestral blessings
          and keep a permanent <strong>+{perCoronationPct(state)}%</strong> production bonus from each Coronation.
        </p>

        {/* Rewards on coronation */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border p-3.5" style={{ borderColor: 'var(--border)', background: 'var(--surface-2)' }}>
            <p className="text-xs font-bold text-muted-c">Upon Founding You Gain</p>
            <p className="tnum mt-1 flex items-center gap-2 font-royal text-2xl font-bold text-gold-c">
              <Icon name="jewel" size={26} /> +{prev.gain}
            </p>
            <p className="text-xs text-muted-c">Crown Jewels this reign</p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full" style={{ background: 'var(--surface-3)' }}>
              <div
                className="h-full rounded-full"
                style={{ width: `${prev.progress * 100}%`, background: 'var(--gold)' }}
              />
            </div>
            <p className="mt-1.5 text-[10px] text-muted-c">
              Next jewel after {formatNum(prev.nextTargetDelta)} more coins earned this reign
            </p>
          </div>

          <div className="rounded-xl border p-3.5 text-xs" style={{ borderColor: 'var(--border)', background: 'var(--surface-2)' }}>
            <p className="font-bold" style={{ color: 'var(--bad)' }}>Resets this reign</p>
            <p className="mt-1 leading-relaxed text-muted-c">
              Treasury, buildings, ordinary upgrades, Era progress (back to Village), active decrees and blessings.
            </p>
            <p className="mt-2 font-bold" style={{ color: 'var(--good)' }}>Kept forever</p>
            <p className="mt-1 leading-relaxed text-muted-c">
              Crown Jewels, all ancestral perks, all 36 Commendations & bonuses, Dynasty bonus, stats and Chronicle.
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={!prev.canPrestige}
          onClick={() => openModal('prestige')}
          className={`btn mt-4 w-full px-4 py-3 text-sm ${prev.canPrestige ? 'btn-gold' : 'btn-secondary'}`}
        >
          <Icon name="crown" size={20} />
          {prev.canPrestige
            ? `Found a New Dynasty (+${prev.gain} Crown Jewels)`
            : `Requires ${MIN_PRESTIGE_JEWELS} Jewels from this reign`}
        </button>
        {!prev.canPrestige && (
          <p className="mt-1.5 text-center text-[11px] text-muted-c">
            Earn at least {formatNum(minRunCoins)} coins this reign (currently {formatNum(state.stats.runEarned)}).
          </p>
        )}
        <p className="mt-2.5 text-center text-[11px] italic text-muted-c">
          Strategy tip: Founding after 12–20 minutes with ~20–60 Jewels is an excellent early rhythm — or push one grand reign to Legendary!
        </p>
      </div>

      {/* Hall of Ancestors */}
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-royal text-lg font-bold">Hall of Ancestors</h3>
          <span className="chip chip-gold text-xs">
            {totalLegacyLevels} blessing levels active
          </span>
        </div>
        <div className="space-y-2.5">
          {LEGACY_PERKS.map((p) => {
            const lvl = legacyLevel(state, p.id);
            const isMax = lvl >= p.maxLevel;
            const cost = isMax ? 0 : p.costs[lvl];
            const canAfford = !isMax && state.crowns >= cost;
            return (
              <div
                key={p.id}
                className="rounded-2xl border p-3.5"
                style={{
                  background: 'var(--surface)',
                  borderColor: lvl > 0 ? 'rgba(217,166,46,0.45)' : 'var(--border)',
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 flex-1 items-start gap-3">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border"
                      style={{
                        background: 'var(--surface-2)',
                        borderColor: lvl > 0 ? 'var(--gold)' : 'var(--border)',
                        color: 'var(--gold-deep)',
                      }}
                    >
                      <Icon name={p.icon} size={25} />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-royal text-sm font-bold">{p.name}</h4>
                        <div className="flex items-center gap-1" aria-label={`Level ${lvl} of ${p.maxLevel}`}>
                          {Array.from({ length: p.maxLevel }).map((_, i) => (
                            <span
                              key={i}
                              className="h-2 w-3.5 rounded-sm"
                              style={{ background: i < lvl ? 'var(--gold)' : 'var(--surface-3)' }}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="mt-0.5 text-xs text-muted-c">{p.summary}</p>
                      <p className="mt-1.5 text-xs font-semibold" style={{ color: lvl > 0 ? 'var(--good)' : 'var(--ink)' }}>
                        Now: {p.levelText(lvl)}
                      </p>
                      {!isMax && (
                        <p className="text-[11px] text-muted-c">Next: {p.levelText(lvl + 1)}</p>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={!canAfford}
                    onClick={() => doBuyLegacyPerk(p.id)}
                    className={`btn shrink-0 px-3 py-2 text-xs ${canAfford ? 'btn-gold' : 'btn-secondary'}`}
                  >
                    {isMax ? (
                      'Maxed'
                    ) : (
                      <>
                        <Icon name="jewel" size={14} /> {formatNum(cost)}
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Inheritance preview note */}
      {legacyLevel(state, 'inheritance') > 0 && (
        <p className="text-xs text-muted-c">
          <Icon name="info" size={13} className="mr-1 inline-block" />
          Your Inheritance Charter is active and will supply its purse and buildings the moment you Found a New Dynasty.
          Current reign length: {formatDuration(state.stats.reignTime)}.
        </p>
      )}
    </div>
  );
}

function perCoronationPct(state: { legacyPerks: Record<string, number> }): number {
  return 10 + 5 * (state.legacyPerks['dynasty'] ?? 0);
}
