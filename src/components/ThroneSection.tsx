import { useGame } from '../state/GameContext';
import { KingdomScene } from './KingdomScene';
import { RoyalSeal } from './RoyalSeal';
import { Icon } from './icons';
import { getEra, getNextEra } from '../data/eras';
import { totalBuildingsOwned } from '../data/upgrades';
import { formatCps, formatDuration, formatNum } from '../engine/format';

export function ThroneSection() {
  const { state, mods, openModal, setActiveTab } = useGame();
  const era = getEra(state.era);
  const next = getNextEra(state.era);
  const totalB = totalBuildingsOwned(state);

  const bReqOk = next ? totalB >= next.buildingsToProclaim : false;
  const feeOk = next ? state.coins >= next.costToProclaim : false;
  const canProclaim = Boolean(next && bReqOk && feeOk);
  const autoIncome = mods.autoClickRate * mods.clickValue;

  return (
    <div className="space-y-4">
      {/* Vista + Clicker card */}
      <div className="panel overflow-hidden">
        <div
          className="flex items-center justify-between gap-2 border-b px-4 py-3"
          style={{ borderColor: 'var(--border)', background: 'var(--surface-2)' }}
        >
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-c">
              Era {era.roman} · {era.title}
            </p>
            <h2 id="throne-title" className="font-royal text-base font-bold leading-tight sm:text-lg">
              {era.realmName}
            </h2>
            <p className="mt-0.5 flex items-center gap-1 text-[11px] text-muted-c">
              <Icon name="flag" size={11} /> {state.houseName}
            </p>
          </div>
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border"
            style={{
              background: `${era.accent}22`,
              color: 'var(--ink)',
              borderColor: `${era.accent}55`,
            }}
            title={era.title}
          >
            <Icon name="castle" size={22} />
          </span>
        </div>

        {/* Framed illustration */}
        <div className="relative px-3 pt-3">
          <div
            className="overflow-hidden rounded-xl border-2 shadow-inner"
            style={{ borderColor: 'var(--border-strong)' }}
          >
            <KingdomScene state={state} />
          </div>
        </div>

        <div className="px-3 pt-2">
          <RoyalSeal />
        </div>

        {/* Quick production strip */}
        <div className="mx-3 mb-3 grid grid-cols-3 gap-2 rounded-xl p-2.5 text-center" style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-c">Buildings</p>
            <p className="tnum text-sm font-bold">{formatCps(mods.cps)}/s</p>
          </div>
          <div className="border-x" style={{ borderColor: 'var(--border)' }}>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-c">Holdings</p>
            <p className="tnum text-sm font-bold">{totalB}</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-c">
              {mods.clickCpsShare > 0 ? 'Click +CPS' : 'Crit Chance'}
            </p>
            <p className="tnum text-sm font-bold">
              {mods.clickCpsShare > 0
                ? `+${Math.round(mods.clickCpsShare * 100)}%`
                : `${Math.round(mods.critChance * 100)}%`}
            </p>
          </div>
        </div>

        {mods.autoClickRate > 0 && (
          <div className="mx-3 mb-3 flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs" style={{ background: 'var(--surface-2)' }}>
            <span className="flex items-center gap-1.5 text-muted-c">
              <Icon name="quill" size={14} /> Royal scribes ({mods.autoClickRate}/s)
            </span>
            <span className="tnum font-semibold text-gold-c">+{formatCps(autoIncome)}/s</span>
          </div>
        )}
      </div>

      {/* Active blessings & modifiers */}
      {state.buffs.length > 0 && (
        <div className="panel p-3.5">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="font-royal text-sm font-bold">Blessings & Court Modifiers</h3>
            <span className="chip chip-neutral text-[10px]">{state.buffs.length}</span>
          </div>
          <div className="space-y-2">
            {state.buffs.map((b) => {
              const pct = Math.max(0, Math.min(100, (b.remaining / b.duration) * 100));
              return (
                <div key={b.name} className="rounded-lg border p-2" style={{ borderColor: 'var(--border)', background: 'var(--surface-2)' }}>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="flex min-w-0 items-center gap-1.5 font-semibold">
                      <span style={{ color: b.positive ? 'var(--good)' : 'var(--bad)' }}>
                        <Icon name={b.icon} size={15} />
                      </span>
                      <span className="truncate">{b.name}</span>
                    </span>
                    <span className="tnum shrink-0 font-mono text-[11px] text-muted-c">{formatDuration(b.remaining)}</span>
                  </div>
                  <div className="mt-1.5 h-1 overflow-hidden rounded-full" style={{ background: 'var(--surface-3)' }}>
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${pct}%`,
                        background: b.positive ? 'var(--good)' : 'var(--bad)',
                        transition: 'width 0.15s linear',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Next Era proclamation */}
      {next ? (
        <div
          className={`panel relative overflow-hidden p-4 ${canProclaim ? 'era-ready-glow' : ''}`}
          style={
            canProclaim
              ? { borderColor: 'var(--gold)', boxShadow: '0 0 0 2px rgba(217,166,46,0.25), var(--shadow)' }
              : undefined
          }
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-c">
            Era {next.roman} Proclamation
          </p>
          <h3 className="font-royal mt-0.5 text-lg font-bold">{next.realmName}</h3>
          <p className="mt-1 text-xs italic text-muted-c leading-relaxed">“{next.motto}”</p>

          <div className="mt-3 space-y-2.5">
            <RequirementRow
              ok={bReqOk}
              label={`Own ${next.buildingsToProclaim} buildings`}
              right={`${Math.min(totalB, next.buildingsToProclaim)}/${next.buildingsToProclaim}`}
              pct={(totalB / next.buildingsToProclaim) * 100}
            />
            <RequirementRow
              ok={feeOk}
              label="Proclamation fund"
              right={`${formatNum(Math.min(state.coins, next.costToProclaim))} / ${formatNum(next.costToProclaim)}`}
              pct={(state.coins / next.costToProclaim) * 100}
            />
          </div>

          <button
            type="button"
            disabled={!canProclaim}
            onClick={() => openModal('era')}
            className={`btn mt-3.5 w-full px-3 py-2.5 text-sm ${canProclaim ? 'btn-gold' : 'btn-secondary'}`}
          >
            <Icon name="crown" size={18} />
            Proclaim the {next.title}
          </button>
          <p className="mt-2 text-center text-[11px] text-muted-c">
            Opens {next.title}-tier holdings, 2 Royal Decrees, and a Charter Gift.
          </p>
        </div>
      ) : (
        <div className="panel p-4" style={{ borderColor: 'var(--gold)' }}>
          <div className="flex items-center gap-2">
            <span className="text-gold-c"><Icon name="star" size={22} /></span>
            <h3 className="font-royal text-base font-bold">Legendary Realm Ascended</h3>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-c">
            You reign over the Mythic Vale of Aurelion — the pinnacle of mortal and starlit realms. Buy Mythic holdings, wield the Eternal Jubilee, or pass the crown to found an ever-stronger dynasty.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveTab('legacy');
              scrollManageOnSmall();
            }}
            className="btn btn-gold mt-3 w-full px-3 py-2 text-xs"
          >
            <Icon name="crown" size={16} /> Visit Hall of Legacy
          </button>
        </div>
      )}
    </div>
  );
}

function RequirementRow({
  ok,
  label,
  right,
  pct,
}: {
  ok: boolean;
  label: string;
  right: string;
  pct: number;
}) {
  return (
    <div>
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="flex items-center gap-1.5 font-medium">
          <span style={{ color: ok ? 'var(--good)' : 'var(--faint)' }}>
            <Icon name={ok ? 'check' : 'hourglass'} size={14} />
          </span>
          {label}
        </span>
        <span className="tnum font-semibold text-muted-c">{right}</span>
      </div>
      <div className="mt-1 h-1.5 overflow-hidden rounded-full" style={{ background: 'var(--surface-3)' }}>
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{
            width: `${Math.max(0, Math.min(100, pct))}%`,
            background: ok ? 'var(--good)' : 'var(--gold)',
          }}
        />
      </div>
    </div>
  );
}

export function scrollManageOnSmall() {
  if (typeof window !== 'undefined' && window.innerWidth < 1280) {
    const el = document.getElementById('manage');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
