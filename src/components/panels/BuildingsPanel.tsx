import { useState } from 'react';
import { useGame } from '../../state/GameContext';
import { Icon } from '../../components/icons';
import { BUILDINGS, BUILDING_MILESTONES, milestoneMultiplier, nextMilestone } from '../../data/buildings';
import { GUILDS, GUILD_ORDER } from '../../data/guilds';
import { getEra } from '../../data/eras';
import { getBuyPreview } from '../../engine/economy';
import { formatCps, formatNum } from '../../engine/format';
import type { GuildId } from '../../types';

export function BuildingsPanel() {
  const { state, mods, doBuyBuilding, changeBuyAmount } = useGame();
  const [guildFilter, setGuildFilter] = useState<'all' | GuildId>('all');

  const availableGuilds = GUILD_ORDER.filter((g) =>
    BUILDINGS.some((b) => b.guild === g && b.era <= state.era)
  );
  const activeFilter =
    guildFilter === 'all' || availableGuilds.includes(guildFilter) ? guildFilter : 'all';

  const unlocked = BUILDINGS.filter(
    (b) => b.era <= state.era && (activeFilter === 'all' || b.guild === activeFilter)
  );
  const locked = BUILDINGS.filter((b) => b.era > state.era);

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {(['all', ...availableGuilds] as const).map((g) => {
            const selected = activeFilter === g;
            const label = g === 'all' ? 'All Guilds' : GUILDS[g].name;
            const icon = g === 'all' ? 'castle' : GUILDS[g].icon;
            return (
              <button
                key={g}
                type="button"
                onClick={() => setGuildFilter(g)}
                aria-pressed={selected}
                className={`btn px-2.5 py-1.5 text-xs ${selected ? 'btn-gold' : 'btn-secondary'}`}
              >
                <Icon name={icon} size={14} />
                {label}
              </button>
            );
          })}
        </div>

        <div
          role="group"
          aria-label="Purchase quantity"
          className="flex rounded-xl border p-0.5"
          style={{ borderColor: 'var(--border-strong)', background: 'var(--surface-2)' }}
        >
          {(
            [
              { v: 1 as const, label: '×1' },
              { v: 10 as const, label: '×10' },
              { v: 'max' as const, label: 'Max' },
            ]
          ).map((opt) => {
            const active = state.settings.buyAmount === opt.v;
            return (
              <button
                key={String(opt.v)}
                type="button"
                aria-pressed={active}
                onClick={() => changeBuyAmount(opt.v)}
                className={`rounded-lg px-3 py-1 text-xs font-bold transition-colors ${
                  active ? 'text-white shadow-sm' : 'text-muted-c hover:text-[var(--ink)]'
                }`}
                style={active ? { background: 'var(--era-accent)' } : undefined}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Building cards */}
      <div className="space-y-2.5">
        {unlocked.map((b) => {
          const owned = state.buildings[b.id] ?? 0;
          const g = GUILDS[b.guild];
          const preview = getBuyPreview(state, b, mods);
          const canAfford = state.coins + 1e-6 >= preview.cost;
          const unitCps = mods.perBuildingUnit[b.id] ?? b.baseCps;
          const totalCps = unitCps * owned;
          const share = mods.cps > 0 ? (totalCps / mods.cps) * 100 : 0;

          // Exact marginal production of buying preview.count (accounts for milestones)
          const baseMilestone = milestoneMultiplier(owned);
          const unitNoMilestone = baseMilestone > 0 ? unitCps / baseMilestone : b.baseCps;
          const afterCount = owned + preview.count;
          const afterTotal =
            unitNoMilestone * afterCount * milestoneMultiplier(afterCount);
          const beforeTotal = unitNoMilestone * owned * baseMilestone;
          const deltaCps = Math.max(0, afterTotal - beforeTotal);

          const nm = nextMilestone(owned);
          const prevMilestone =
            [...BUILDING_MILESTONES].reverse().find((m) => m <= owned) ?? 0;

          return (
            <div
              key={b.id}
              className="rounded-2xl border p-3 transition-colors sm:p-3.5"
              style={{
                background: 'var(--surface)',
                borderColor: canAfford ? `${g.color}66` : 'var(--border)',
              }}
            >
              <div className="flex items-center gap-3">
                {/* Icon tile */}
                <div
                  className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border"
                  style={{ background: g.softBg, borderColor: `${g.color}44`, color: g.color }}
                >
                  <Icon name={b.icon} size={36} />
                  {owned > 0 && (
                    <span
                      className="tnum absolute -right-2 -top-2 min-w-6 rounded-full px-1.5 py-0.5 text-center text-[11px] font-extrabold shadow"
                      style={{ background: 'var(--era-accent)', color: '#fffaf0' }}
                    >
                      {owned}
                    </span>
                  )}
                </div>

                {/* Details */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <h3 className="font-royal text-sm font-bold sm:text-base">{b.name}</h3>
                    <span
                      className="chip text-[10px]"
                      style={{ background: g.softBg, color: g.color }}
                    >
                      {g.name}
                    </span>
                  </div>
                  <p className="tnum mt-0.5 text-xs text-muted-c">
                    <span className="font-semibold" style={{ color: 'var(--ink)' }}>
                      {formatCps(totalCps)}/s
                    </span>
                    {owned > 0 ? ` total · ${formatCps(unitCps)} each` : ` · +${formatCps(unitCps)} each`}
                    {mods.cps > 0 && totalCps > 0 ? ` · ${share.toFixed(0)}% of output` : ''}
                  </p>

                  {/* Milestone progress */}
                  {nm !== null ? (
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="h-1 flex-1 overflow-hidden rounded-full" style={{ background: 'var(--surface-3)' }}>
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${Math.min(100, ((owned - prevMilestone) / (nm - prevMilestone)) * 100)}%`,
                            background: g.color,
                          }}
                        />
                      </div>
                      <span className="shrink-0 text-[10px] text-muted-c">
                        ×2 bonus at {nm}
                      </span>
                    </div>
                  ) : (
                    <p className="mt-1 text-[10px] font-semibold" style={{ color: 'var(--good)' }}>
                      All milestones mastered (×64)!
                    </p>
                  )}
                </div>

                {/* Buy button */}
                <button
                  type="button"
                  disabled={!canAfford}
                  onClick={() => doBuyBuilding(b.id)}
                  title={b.flavor}
                  className={`btn w-28 shrink-0 flex-col !gap-0.5 px-2.5 py-2 text-center sm:w-32 ${
                    canAfford ? 'btn-gold' : 'btn-secondary'
                  }`}
                  aria-label={`Buy ${preview.count} ${b.plural} for ${formatNum(preview.cost)} coins`}
                >
                  <span className="text-xs font-extrabold leading-tight">
                    {state.settings.buyAmount === 'max'
                      ? preview.fallbackOne
                        ? 'Buy Max'
                        : `Max ×${preview.count}`
                      : preview.count > 1
                        ? `Buy ×${preview.count}`
                        : 'Buy 1'}
                  </span>
                  <span className="tnum flex items-center justify-center gap-1 text-xs font-bold leading-tight">
                    <Icon name="coin" size={13} />
                    {formatNum(preview.cost)}
                  </span>
                  <span className="text-[10px] font-semibold opacity-80">
                    +{formatCps(deltaCps)}/s
                  </span>
                </button>
              </div>
              <p className="mt-2 border-t pt-1.5 text-[11px] italic text-muted-c" style={{ borderColor: 'var(--border)' }}>
                {b.flavor}
              </p>
            </div>
          );
        })}
        {unlocked.length === 0 && (
          <p className="panel p-4 text-sm text-muted-c">No holdings in this guild yet.</p>
        )}
      </div>

      {/* Future blueprints */}
      {locked.length > 0 && (
        <details className="panel px-4 py-3">
          <summary className="cursor-pointer list-none text-xs font-semibold text-muted-c flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Icon name="lock" size={14} /> Future-Era Blueprints ({locked.length})
            </span>
            <Icon name="chevronDown" size={16} />
          </summary>
          <div className="mt-3 space-y-2">
            {locked.map((b) => {
              const era = getEra(b.era);
              const g = GUILDS[b.guild];
              return (
                <div
                  key={b.id}
                  className="flex items-center gap-3 rounded-xl border p-2.5 opacity-75"
                  style={{ borderColor: 'var(--border)', background: 'var(--surface-2)' }}
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg" style={{ background: g.softBg, color: g.color }}>
                    <Icon name={b.icon} size={22} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold">{b.name}</p>
                    <p className="text-[10px] text-muted-c">
                      Proclaim {era.title} (Era {era.roman}) to unlock · {g.name} guild
                    </p>
                  </div>
                  <Icon name="lock" size={16} className="text-muted-c" />
                </div>
              );
            })}
          </div>
        </details>
      )}
    </div>
  );
}
