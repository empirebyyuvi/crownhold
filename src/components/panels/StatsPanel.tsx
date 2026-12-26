import { useState } from 'react';
import { useGame } from '../../state/GameContext';
import { Icon, type IconName } from '../icons';
import { GUILDS, GUILD_ORDER } from '../../data/guilds';
import { getEra } from '../../data/eras';
import {
  formatClockTime,
  formatCps,
  formatDuration,
  formatMult,
  formatNum,
  formatPct,
} from '../../engine/format';

export function StatsPanel() {
  const { state, mods } = useGame();
  const [sub, setSub] = useState<'overview' | 'chronicle'>('overview');
  const era = getEra(state.era);
  const s = state.stats;

  const cards: { label: string; value: string; icon: IconName }[] = [
    { label: 'In Treasury', value: formatNum(state.coins), icon: 'coin' },
    { label: 'Earned This Reign', value: formatNum(s.runEarned), icon: 'castle' },
    { label: 'Reign Length', value: formatDuration(s.reignTime), icon: 'hourglass' },
    { label: 'Manual Clicks', value: formatNum(s.totalClicks), icon: 'seal' },
    { label: 'Highest CPS', value: formatCps(s.highestCps), icon: 'star' },
    { label: 'Crown Jewels Held', value: formatNum(state.crowns), icon: 'jewel' },
  ];

  const statRows: [string, string][] = [
    ['Lifetime coins earned', formatNum(s.lifetimeEarned)],
    ['Coins earned from manual clicks', formatNum(s.coinsFromClicks)],
    ['Critical clicks landed', formatNum(s.critClicks)],
    ['Best single click', formatNum(s.bestClick)],
    ['Automatic scribe clicks', formatNum(s.autoClicks)],
    ['Total buildings bought', formatNum(s.buildingsBought)],
    ['Upgrades purchased (lifetime)', formatNum(s.upgradesBought)],
    ['Royal Decrees enacted', formatNum(s.decreesEnacted)],
    ['Story delegations resolved', formatNum(s.eventsResolved)],
    ['Coronations (new dynasties)', formatNum(s.coronations)],
    ['Crown Jewels earned (lifetime)', formatNum(s.crownsEarnedLifetime)],
    ['Coins earned while away (offline)', formatNum(s.offlineEarned)],
    ['Total time in realm', formatDuration(s.playTime)],
    ['Best era ever reached', `Era ${eraName(s.erasReachedBest)}`],
    ['Commendations earned', `${state.achievements.length} / 36`],
    ['Upgrades held this reign', `${state.upgrades.length}`],
  ];

  const guildTotalCps = GUILD_ORDER.reduce((acc, g) => acc + (mods.guildCps[g] || 0), 0);

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setSub('overview')}
          className={`btn px-3.5 py-2 text-xs ${sub === 'overview' ? 'btn-gold' : 'btn-secondary'}`}
          aria-pressed={sub === 'overview'}
        >
          <Icon name="chart" size={15} /> Statistics Dashboard
        </button>
        <button
          type="button"
          onClick={() => setSub('chronicle')}
          className={`btn px-3.5 py-2 text-xs ${sub === 'chronicle' ? 'btn-gold' : 'btn-secondary'}`}
          aria-pressed={sub === 'chronicle'}
        >
          <Icon name="scroll" size={15} /> Full Chronicle ({state.chronicle.length})
        </button>
      </div>

      {sub === 'overview' ? (
        <>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {cards.map((c) => (
              <div key={c.label} className="panel p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted-c">{c.label}</p>
                <p className="tnum font-royal mt-1 text-lg font-bold sm:text-xl">{c.value}</p>
              </div>
            ))}
          </div>

          {/* Guild share */}
          <div className="panel p-4">
            <h3 className="font-royal text-base font-bold">Production by Guild</h3>
            <div className="mt-3 flex h-4 w-full overflow-hidden rounded-full" style={{ background: 'var(--surface-3)' }}>
              {GUILD_ORDER.map((g) => {
                const val = mods.guildCps[g] || 0;
                const pct = guildTotalCps > 0 ? (val / guildTotalCps) * 100 : 0;
                return (
                  <div
                    key={g}
                    style={{ width: `${pct}%`, background: GUILDS[g].color }}
                    title={`${GUILDS[g].name}: ${formatCps(val)}/s`}
                  />
                );
              })}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {GUILD_ORDER.map((g) => {
                const val = mods.guildCps[g] || 0;
                const pct = guildTotalCps > 0 ? (val / guildTotalCps) * 100 : 0;
                return (
                  <div key={g} className="flex items-center gap-2 text-xs">
                    <span className="h-3 w-3 rounded-sm" style={{ background: GUILDS[g].color }} />
                    <span className="font-semibold">{GUILDS[g].name}</span>
                    <span className="tnum ml-auto text-muted-c">
                      {formatCps(val)} ({pct.toFixed(0)}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Formula breakdown */}
          <div className="panel p-4">
            <h3 className="font-royal text-base font-bold">Economy Breakdown</h3>
            <dl className="mt-3 space-y-2 text-xs">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted-c">Building income per second</dt>
                <dd className="tnum font-bold">{formatCps(mods.cps)}/s</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted-c">Base click value (after click & decree multipliers)</dt>
                <dd className="tnum font-bold">{formatNum(mods.clickBase)}</dd>
              </div>
              {mods.clickCpsShare > 0 && (
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-muted-c">Click bonus from CPS share</dt>
                  <dd className="tnum font-bold">+{formatNum(mods.cps * mods.clickCpsShare)} ({formatPct(mods.clickCpsShare)} of CPS)</dd>
                </div>
              )}
              <div className="flex items-center justify-between gap-2 border-t pt-2" style={{ borderColor: 'var(--border)' }}>
                <dt className="font-bold">Total manual click</dt>
                <dd className="tnum text-gold-c font-bold">{formatNum(mods.clickValue)}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted-c">Critical click chance & multiplier</dt>
                <dd className="tnum font-bold">{formatPct(mods.critChance, 1)} · {formatMult(mods.critMult)}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted-c">Building price factor</dt>
                <dd className="tnum font-bold">×{mods.costMult.toFixed(2)}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted-c">Automatic tribute scribes</dt>
                <dd className="tnum font-bold">{mods.autoClickRate} clicks/s</dd>
              </div>
            </dl>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="chip chip-gold">Commendations +{mods.achievementBonusPct}%</span>
              <span className="chip chip-gold">Dynasty Legacy +{mods.dynastyBonusPct}%</span>
              <span className="chip chip-gold">Bloodline +{mods.bloodlineBonusPct}%</span>
            </div>
            <p className="mt-3 text-[11px] text-muted-c">
              Offline earnings rate: {Math.round(mods.offlineEfficiency * 100)}% of building CPS for up to {mods.offlineCapHours} hours away.
            </p>
          </div>

          {/* Lifetime stats table */}
          <div className="panel p-4">
            <h3 className="font-royal text-base font-bold">Hall Records (Lifetime)</h3>
            <table className="mt-2 w-full text-xs">
              <caption className="sr-only">Lifetime statistics for this realm</caption>
              <tbody>
                {statRows.map(([label, val]) => (
                  <tr key={label} className="border-b last:border-0" style={{ borderColor: 'var(--border)' }}>
                    <th scope="row" className="py-2 text-left font-normal text-muted-c">{label}</th>
                    <td className="tnum py-2 text-right font-bold">{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div className="panel p-4">
          <h3 className="font-royal mb-3 text-base font-bold">Chronicle of {state.houseName}</h3>
          <ol className="space-y-2">
            {[...state.chronicle].reverse().map((c) => (
              <li
                key={c.id}
                className="flex items-start gap-2.5 rounded-xl border px-3 py-2 text-xs leading-snug"
                style={{
                  borderColor: c.tone === 'era' ? 'rgba(217,166,46,0.5)' : 'var(--border)',
                  background: c.tone === 'era' ? 'rgba(217,166,46,0.08)' : 'var(--surface-2)',
                }}
              >
                <span className="mt-0.5 shrink-0 text-muted-c">
                  <Icon name={c.icon} size={16} />
                </span>
                <span className="min-w-0 flex-1">{c.text}</span>
                <span className="tnum shrink-0 text-[10px] text-muted-c">{formatClockTime(c.at)}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
      <p className="sr-only">{era.realmName}</p>
    </div>
  );
}

function eraName(n: number): string {
  if (n >= 4) return 'IV — Legendary Realm';
  if (n === 3) return 'III — Empire';
  if (n === 2) return 'II — Kingdom';
  return 'I — Village';
}
