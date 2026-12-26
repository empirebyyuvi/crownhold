import { useGame } from '../state/GameContext';
import { Icon } from './icons';
import { EVENT_MAP, EVENT_DURATION_SECONDS } from '../data/events';
import { DECREE_MAP } from '../data/decrees';
import { decreeEnactCost, getChoiceCost, getChoiceCostLabel } from '../engine/economy';
import { formatClockTime, formatDuration, formatNum } from '../engine/format';
import { scrollManageOnSmall } from './ThroneSection';

export function CourtSection() {
  const {
    state,
    mods,
    eventResult,
    dismissEventResult,
    heraldPulse,
    doChooseEvent,
    doLiftDecree,
    setActiveTab,
  } = useGame();

  const currentEventDef = state.currentEvent ? EVENT_MAP[state.currentEvent.id] : undefined;
  const activeDecree = state.activeDecree ? DECREE_MAP[state.activeDecree.id] : undefined;
  const nextInSec = Math.max(0, state.eventTimer / mods.eventRateMult);
  const miniLog = [...state.chronicle].slice(-5).reverse();

  const goToDecrees = () => {
    setActiveTab('decrees');
    scrollManageOnSmall();
  };

  return (
    <div className="space-y-4">
      {/* Royal Herald story event card */}
      <div
        className="panel overflow-hidden transition-shadow"
        style={
          heraldPulse
            ? { borderColor: 'var(--gold)', boxShadow: '0 0 0 4px rgba(217, 166, 46, 0.32), var(--shadow)' }
            : undefined
        }
      >
        <div
          className="flex items-center justify-between border-b px-4 py-3"
          style={{ borderColor: 'var(--border)', background: 'var(--surface-2)' }}
        >
          <div className="flex items-center gap-2">
            <span className="text-gold-c"><Icon name="herald" size={20} /></span>
            <h2 id="court-title" className="font-royal text-base font-bold">The Royal Court</h2>
          </div>
          {state.currentEvent ? (
            <span className="chip chip-gold text-[10px]">Decision Needed</span>
          ) : (
            <span className="chip chip-neutral text-[10px]">{state.stats.eventsResolved} resolved</span>
          )}
        </div>

        <div className="p-4">
          {state.currentEvent && currentEventDef ? (
            <div key={currentEventDef.id} className="fade-in">
              <div className="flex items-start gap-3">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2"
                  style={{
                    background: 'var(--surface-2)',
                    borderColor: 'var(--gold)',
                    color: 'var(--gold-deep)',
                  }}
                >
                  <Icon name={currentEventDef.icon} size={28} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-royal text-base font-bold leading-snug">{currentEventDef.title}</h3>
                  <p className="text-[11px] italic text-muted-c">{currentEventDef.speaker}</p>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed sm:text-[13px]" style={{ color: 'var(--ink)' }}>
                {currentEventDef.body}
              </p>

              {/* Countdown bar */}
              <div className="mt-3">
                <div className="flex items-center justify-between text-[10px] font-semibold text-muted-c">
                  <span>Herald’s patience</span>
                  <span className="tnum">{Math.ceil(state.currentEvent.remaining)}s left</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full" style={{ background: 'var(--surface-3)' }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.max(0, (state.currentEvent.remaining / EVENT_DURATION_SECONDS) * 100)}%`,
                      background: state.currentEvent.remaining < 20 ? 'var(--bad)' : 'var(--gold)',
                      transition: 'width 0.15s linear',
                    }}
                  />
                </div>
              </div>

              <div className="mt-3.5 space-y-2">
                {currentEventDef.choices.map((choice, idx) => {
                  const cost = getChoiceCost(choice, state.coins);
                  const canAfford = state.coins + 1e-6 >= cost;
                  const costLabel = getChoiceCostLabel(choice, state.coins);
                  return (
                    <button
                      key={`${currentEventDef.id}-${idx}`}
                      type="button"
                      disabled={!canAfford}
                      onClick={() => doChooseEvent(idx)}
                      className={`w-full rounded-xl border p-2.5 text-left transition-all ${
                        canAfford
                          ? 'btn btn-secondary !justify-start !p-2.5 !items-start flex-col !gap-1 hover:border-[var(--gold)]'
                          : 'btn btn-secondary !justify-start !p-2.5 !items-start flex-col !gap-1'
                      }`}
                    >
                      <span className="text-xs font-bold leading-snug">{choice.label}</span>
                      <span className="block text-[11px] font-normal leading-snug text-muted-c">
                        {choice.detail}
                      </span>
                      {costLabel && (
                        <span
                          className="chip mt-0.5 text-[10px]"
                          style={{
                            background: canAfford ? 'rgba(217,166,46,0.15)' : 'var(--bad-bg)',
                            color: canAfford ? 'var(--gold-deep)' : 'var(--bad)',
                          }}
                        >
                          <Icon name="coin" size={12} />
                          {costLabel}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-center text-[10px] leading-relaxed text-muted-c">
                If left unanswered, delegations depart peacefully. Timers pause while offline.
              </p>
            </div>
          ) : eventResult ? (
            <div className="fade-in">
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-lg"
                  style={{ background: 'var(--good-bg)', color: 'var(--good)' }}
                >
                  <Icon name="scroll" size={24} />
                </span>
                <h3 className="font-royal text-base font-bold leading-tight">{eventResult.title}</h3>
              </div>
              <p className="mt-3 rounded-xl border p-3 text-xs leading-relaxed sm:text-[13px]" style={{ borderColor: 'var(--border)', background: 'var(--surface-2)' }}>
                {eventResult.text}
              </p>
              {eventResult.summary && (
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {eventResult.summary.split(' · ').map((part, i) => (
                    <span key={i} className={`chip text-[11px] ${part.startsWith('-') ? 'chip-bad' : 'chip-good'}`}>
                      {part}
                    </span>
                  ))}
                </div>
              )}
              <button
                type="button"
                onClick={dismissEventResult}
                className="btn btn-gold mt-3 w-full px-3 py-2 text-xs"
              >
                Return to the Hall
              </button>
            </div>
          ) : (
            <div className="rounded-xl border p-4 text-center" style={{ borderColor: 'var(--border)', background: 'var(--surface-2)' }}>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full" style={{ background: 'var(--surface)', color: 'var(--muted)' }}>
                <Icon name="bell" size={24} />
              </div>
              <h3 className="font-royal mt-2 text-sm font-bold">Court Is In Session</h3>
              <p className="mt-1 text-[11px] leading-relaxed text-muted-c">
                Ambassadors, merchants, guildmasters, and wandering folk arrive with petitions that can reshape your economy.
              </p>
              <div className="mt-3 text-xs font-semibold text-gold-c">
                Next delegation in about {formatDuration(nextInSec)}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Active Decree mini-card */}
      <div className="panel p-3.5">
        <div className="flex items-center justify-between">
          <h3 className="font-royal text-sm font-bold">Active Royal Decree</h3>
          <button
            type="button"
            onClick={goToDecrees}
            className="btn btn-ghost px-2 py-1 text-[11px] font-semibold"
          >
            Decrees →
          </button>
        </div>
        {state.activeDecree && activeDecree ? (
          <div className="mt-2">
            <div className="flex items-center gap-2">
              <span className="text-gold-c"><Icon name={activeDecree.icon} size={20} /></span>
              <span className="font-semibold text-xs">{activeDecree.name}</span>
              <span className="tnum ml-auto text-[11px] font-semibold text-muted-c">
                {formatDuration(state.activeDecree.remaining)}
              </span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full" style={{ background: 'var(--surface-3)' }}>
              <div
                className="h-full rounded-full"
                style={{
                  width: `${Math.max(0, (state.activeDecree.remaining / state.activeDecree.duration) * 100)}%`,
                  background: 'var(--gold)',
                }}
              />
            </div>
            <div className="mt-2 flex flex-wrap gap-1">
              {activeDecree.tags.map((t, i) => (
                <span key={i} className={`chip text-[10px] ${t.good ? 'chip-good' : 'chip-bad'}`}>
                  {t.text}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={doLiftDecree}
              className="btn btn-ghost mt-2 w-full py-1 text-[11px]"
            >
              Lift decree early (free)
            </button>
          </div>
        ) : (
          <p className="mt-1.5 text-xs leading-relaxed text-muted-c">
            No decree is stamped right now. Enact laws that boost specific guilds, clicks, or building discounts.
          </p>
        )}
        <div className="mt-2 border-t pt-2 text-[10px] text-muted-c" style={{ borderColor: 'var(--border)' }}>
          Enactment fee: ~{formatNum(decreeEnactCost(state, mods))} coins
        </div>
      </div>

      {/* Mini Chronicle */}
      <div className="panel p-3.5">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="font-royal text-sm font-bold">Royal Chronicle</h3>
          <button
            type="button"
            onClick={() => {
              setActiveTab('stats');
              scrollManageOnSmall();
            }}
            className="btn btn-ghost px-2 py-1 text-[11px]"
          >
            All →
          </button>
        </div>
        <ol className="space-y-2">
          {miniLog.map((c) => (
            <li key={c.id} className="flex items-start gap-2 text-[11px] leading-snug">
              <span
                className="mt-0.5 shrink-0"
                style={{
                  color:
                    c.tone === 'good'
                      ? 'var(--good)'
                      : c.tone === 'warn'
                        ? 'var(--bad)'
                        : c.tone === 'era'
                          ? 'var(--gold-deep)'
                          : 'var(--muted)',
                }}
              >
                <Icon name={c.icon} size={14} />
              </span>
              <span className="min-w-0 flex-1">{c.text}</span>
              <span className="shrink-0 text-[9px] text-muted-c tnum">{formatClockTime(c.at)}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
