import { useMemo } from 'react';
import { useGame } from '../../state/GameContext';
import { Icon } from '../../components/icons';
import { DECREES, DECREE_MAP } from '../../data/decrees';
import { getEra } from '../../data/eras';
import { computeModifiers, decreeEnactCost } from '../../engine/economy';
import { formatCps, formatDuration, formatNum } from '../../engine/format';

export function DecreesPanel() {
  const { state, mods, doEnactDecree, doLiftDecree } = useGame();
  const cost = decreeEnactCost(state, mods);
  const activeDef = state.activeDecree ? DECREE_MAP[state.activeDecree.id] : undefined;

  // Live projection per decree against current economy
  const projections = useMemo(() => {
    const map: Record<string, { cps: number; click: number }> = {};
    for (const d of DECREES) {
      const m = computeModifiers(state, d.id);
      map[d.id] = { cps: m.cps, click: m.clickValue };
    }
    return map;
  }, [state]);

  return (
    <div className="space-y-4">
      <div
        className="rounded-2xl border p-3.5 text-xs leading-relaxed"
        style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}
      >
        <p className="font-semibold" style={{ color: 'var(--ink)' }}>
          Rule by Royal Decree — reshape your economy with law.
        </p>
        <p className="mt-1 text-muted-c">
          One decree reigns at a time. Enacting lasts{' '}
          <strong className="font-semibold">{formatDuration(mods.decreeDuration)}</strong> and can be
          replaced or lifted anytime. Decree timers pause while you are offline.
        </p>
      </div>

      {state.activeDecree && activeDef && (
        <div className="panel border-2 p-4" style={{ borderColor: 'var(--era-accent)' }}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: 'var(--good-bg)', color: 'var(--good)' }}>
                <Icon name={activeDef.icon} size={24} />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--good)' }}>
                  Currently Law of the Realm
                </p>
                <h3 className="font-royal text-base font-bold">{activeDef.name}</h3>
              </div>
            </div>
            <span className="tnum text-sm font-bold text-muted-c">
              {formatDuration(state.activeDecree.remaining)} left
            </span>
          </div>
          <div className="mt-2.5 h-2 overflow-hidden rounded-full" style={{ background: 'var(--surface-3)' }}>
            <div
              className="h-full rounded-full"
              style={{
                width: `${Math.max(0, (state.activeDecree.remaining / state.activeDecree.duration) * 100)}%`,
                background: 'var(--era-accent)',
              }}
            />
          </div>
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {activeDef.tags.map((t, i) => (
                <span key={i} className={`chip ${t.good ? 'chip-good' : 'chip-bad'}`}>{t.text}</span>
              ))}
            </div>
            <button type="button" onClick={doLiftDecree} className="btn btn-secondary px-3 py-1.5 text-xs">
              Lift Decree
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-1">
        {DECREES.map((d) => {
          const unlocked = state.era >= d.era;
          const era = getEra(d.era);
          const isActive = state.activeDecree?.id === d.id;
          const proj = projections[d.id] ?? { cps: mods.cps, click: mods.clickValue };
          const cpsDiffPct = mods.cps > 0 ? ((proj.cps - mods.cps) / mods.cps) * 100 : 0;
          const clickDiffPct = mods.clickValue > 0 ? ((proj.click - mods.clickValue) / mods.clickValue) * 100 : 0;

          return (
            <div
              key={d.id}
              className="rounded-2xl border p-4"
              style={{
                background: 'var(--surface)',
                borderColor: isActive ? 'var(--era-accent)' : 'var(--border)',
                opacity: unlocked ? 1 : 0.72,
              }}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl border"
                    style={{
                      background: unlocked ? 'rgba(217,166,46,0.14)' : 'var(--surface-2)',
                      borderColor: 'var(--border)',
                      color: unlocked ? 'var(--gold-deep)' : 'var(--muted)',
                    }}
                  >
                    <Icon name={unlocked ? d.icon : 'lock'} size={26} />
                  </span>
                  <div>
                    <h3 className="font-royal text-base font-bold">{d.name}</h3>
                    <p className="text-xs italic text-muted-c">“{d.motto}”</p>
                  </div>
                </div>
                <span className="chip chip-neutral text-[10px]">
                  Era {era.roman} · {era.title}
                </span>
              </div>

              {unlocked ? (
                <>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted-c">{d.flavor}</p>

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {d.tags.map((t, i) => (
                      <span key={i} className={`chip ${t.good ? 'chip-good' : 'chip-bad'}`}>
                        {t.text}
                      </span>
                    ))}
                  </div>

                  {/* Projected economy comparison */}
                  <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl border p-2.5 text-xs" style={{ borderColor: 'var(--border)', background: 'var(--surface-2)' }}>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-muted-c">Income if enacted</p>
                      <p className="tnum mt-0.5 font-bold">
                        {formatCps(proj.cps)}/s{' '}
                        {mods.cps > 0 && Math.abs(cpsDiffPct) >= 0.5 && (
                          <span
                            className="text-[11px]"
                            style={{ color: cpsDiffPct > 0 ? 'var(--good)' : 'var(--bad)' }}
                          >
                            ({cpsDiffPct > 0 ? '+' : ''}
                            {Math.round(cpsDiffPct)}%)
                          </span>
                        )}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-muted-c">Click power</p>
                      <p className="tnum mt-0.5 font-bold">
                        {formatNum(proj.click)}{' '}
                        {Math.abs(clickDiffPct) >= 0.5 && (
                          <span
                            className="text-[11px]"
                            style={{ color: clickDiffPct > 0 ? 'var(--good)' : 'var(--bad)' }}
                          >
                            ({clickDiffPct > 0 ? '+' : ''}
                            {Math.round(clickDiffPct)}%)
                          </span>
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] text-muted-c">
                      {isActive ? 'Already in force — enact to refresh its full duration.' : 'Enactment fee (~45s of income):'}
                    </span>
                    <button
                      type="button"
                      disabled={state.coins < cost}
                      onClick={() => doEnactDecree(d.id)}
                      className={`btn px-3.5 py-2 text-xs ${state.coins >= cost ? 'btn-gold' : 'btn-secondary'}`}
                    >
                      <Icon name="seal" size={15} />
                      {isActive ? 'Refresh' : 'Enact'} · {formatNum(cost)}
                    </button>
                  </div>
                </>
              ) : (
                <p className="mt-3 flex items-center gap-1.5 rounded-xl border p-3 text-xs text-muted-c" style={{ borderColor: 'var(--border)', background: 'var(--surface-2)' }}>
                  <Icon name="lock" size={14} />
                  Unlocks when you proclaim Era {era.roman}: {era.realmName}.
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
