import { useMemo, useState } from 'react';
import { useGame } from '../../state/GameContext';
import { Icon } from '../../components/icons';
import { UPGRADES, describeReq } from '../../data/upgrades';
import { isUpgradeUnlocked } from '../../engine/economy';
import { GUILDS } from '../../data/guilds';
import { formatNum } from '../../engine/format';
import type { UpgradeCategory } from '../../types';

export function UpgradesPanel() {
  const { state, doBuyUpgrade } = useGame();
  const [cat, setCat] = useState<'all' | UpgradeCategory>('all');
  const [onlyAffordable, setOnlyAffordable] = useState(false);

  const { available, lockedSoon, ownedDefs } = useMemo(() => {
    const avail = UPGRADES.filter((u) => !state.upgrades.includes(u.id) && isUpgradeUnlocked(state, u));
    const byCost = [...avail].sort((a, b) => a.cost - b.cost);
    const locked = UPGRADES.filter(
      (u) => !state.upgrades.includes(u.id) && !isUpgradeUnlocked(state, u)
    ).sort((a, b) => a.cost - b.cost);
    const owned = UPGRADES.filter((u) => state.upgrades.includes(u.id));
    return { available: byCost, lockedSoon: locked, ownedDefs: owned };
  }, [state]);

  const filtered = available.filter((u) => {
    if (cat !== 'all' && u.category !== cat) return false;
    if (onlyAffordable && state.coins < u.cost) return false;
    return true;
  });

  const cats: { id: 'all' | UpgradeCategory; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'click', label: 'Tribute Clicks' },
    { id: 'guild', label: 'Holdings' },
    { id: 'global', label: 'Global Income' },
    { id: 'court', label: 'Court & Decrees' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {cats.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              aria-pressed={cat === c.id}
              className={`btn px-2.5 py-1.5 text-xs ${cat === c.id ? 'btn-gold' : 'btn-secondary'}`}
            >
              {c.label}
            </button>
          ))}
        </div>
        <label className="flex cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-semibold" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
          <input
            type="checkbox"
            checked={onlyAffordable}
            onChange={(e) => setOnlyAffordable(e.target.checked)}
            className="accent-[#b9841d]"
          />
          Affordable only
        </label>
      </div>

      {filtered.length === 0 ? (
        <div className="panel-2 p-6 text-center text-sm text-muted-c">
          {available.length === 0
            ? 'Every unlocked upgrade has been purchased! Grow your holdings and explore new eras to unlock more charters.'
            : 'No upgrades match this filter right now. Try showing all categories or turning off “Affordable only.”'}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {filtered.map((u) => {
            const canAfford = state.coins >= u.cost;
            const accentColor = u.guild ? GUILDS[u.guild].color : 'var(--gold-deep)';
            return (
              <div
                key={u.id}
                className="flex flex-col rounded-2xl border p-3"
                style={{
                  background: 'var(--surface)',
                  borderColor: canAfford ? 'rgba(217,166,46,0.65)' : 'var(--border)',
                }}
              >
                <div className="flex items-start gap-2.5">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                    style={{
                      background: 'var(--surface-2)',
                      borderColor: 'var(--border)',
                      color: accentColor,
                    }}
                  >
                    <Icon name={u.icon} size={24} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-royal text-xs font-bold leading-snug sm:text-sm">{u.name}</h3>
                    <p className="mt-1 text-[11px] leading-snug text-muted-c">{u.desc}</p>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={!canAfford}
                  onClick={() => doBuyUpgrade(u.id)}
                  className={`btn mt-2.5 w-full px-3 py-2 text-xs ${canAfford ? 'btn-gold' : 'btn-secondary'}`}
                >
                  <Icon name="coin" size={14} />
                  Buy · {formatNum(u.cost)}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Locked previews */}
      {lockedSoon.length > 0 && (
        <div className="panel p-4">
          <h3 className="flex items-center gap-1.5 font-royal text-sm font-bold text-muted-c">
            <Icon name="lock" size={15} /> Sealed Blueprints — Next Unlocks
          </h3>
          <div className="mt-2.5 space-y-2">
            {lockedSoon.slice(0, 7).map((u) => {
              const reqs = u.requires.map(describeReq).filter(Boolean).join(' · ');
              return (
                <div
                  key={u.id}
                  className="flex items-center justify-between gap-3 rounded-xl border p-2.5"
                  style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="text-muted-c"><Icon name={u.icon} size={20} /></span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold">{u.name}</p>
                      <p className="text-[10px] text-muted-c">{reqs || 'Requires more realm progress'}</p>
                    </div>
                  </div>
                  <span className="chip chip-neutral shrink-0 text-[10px]">
                    {formatNum(u.cost)}c
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Owned */}
      <details className="panel px-4 py-3">
        <summary className="cursor-pointer list-none text-xs font-bold text-muted-c flex items-center justify-between">
          <span>Charters & Upgrades Owned ({ownedDefs.length} / {UPGRADES.length})</span>
          <Icon name="chevronDown" size={16} />
        </summary>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {ownedDefs.length === 0 && (
            <p className="text-xs text-muted-c">None yet — Polished Signet Ring is available from the start for 75 coins.</p>
          )}
          {ownedDefs.map((u) => (
            <span
              key={u.id}
              title={u.desc}
              className="chip chip-gold text-[10px]"
            >
              <Icon name={u.icon} size={12} />
              {u.name}
            </span>
          ))}
        </div>
      </details>
    </div>
  );
}
