import type { CSSProperties } from 'react';
import { GameProvider, useGame } from './state/GameContext';
import { ThroneSection } from './components/ThroneSection';
import { ManagePanel } from './components/panels/ManagePanel';
import { CourtSection } from './components/CourtSection';
import { GameModals } from './components/modals/Modals';
import { SettingsModal } from './components/modals/SettingsModal';
import { Icon, RoyalCrest } from './components/icons';
import { getEra } from './data/eras';
import { formatCps, formatNum } from './engine/format';
import { totalBuildingsOwned } from './data/upgrades';

export function App() {
  return (
    <GameProvider>
      <AppShell />
    </GameProvider>
  );
}

function AppShell() {
  const { state, mods, toasts, dismissToast, openModal, updateSettings, liveMessage } =
    useGame();
  const era = getEra(state.era);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: state.settings.calmMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <div
      className={`game-root ${state.settings.calmMotion ? 'calm-motion' : ''}`}
      data-theme={state.settings.theme}
      style={{ '--era-accent': era.accent } as CSSProperties}
    >
      <a href="#manage" className="skip-link">
        Skip to realm management
      </a>

      {/* Screen-reader polite announcements (never spams per-click coins) */}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {liveMessage}
      </div>

      {/* Sticky top bar */}
      <header
        className="sticky top-0 z-30 border-b shadow-sm"
        style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <div className="mx-auto flex max-w-[1680px] flex-wrap items-center justify-between gap-x-3 gap-y-1.5 px-3 py-2 sm:flex-nowrap sm:px-5">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <RoyalCrest size={32} />
            <div className="leading-tight">
              <h1 className="font-royal text-lg font-bold tracking-wide sm:text-xl">
                Crownhold
              </h1>
              <p className="hidden text-[10px] text-muted-c sm:block">
                Chronicles of the Amber Throne
              </p>
            </div>
          </div>

          {/* Treasury & CPS readouts */}
          <div className="order-3 flex w-full items-center justify-between gap-2 sm:order-none sm:w-auto sm:flex-1 sm:justify-center sm:gap-4">
            <div className="flex items-center gap-1.5 rounded-xl border px-2.5 py-1" style={{ borderColor: 'var(--border-strong)', background: 'var(--surface-2)' }}>
              <span className="text-[var(--gold-deep)]">
                <Icon name="coin" size={20} />
              </span>
              <span className="tnum font-royal text-lg font-bold leading-none sm:text-xl" title={`Exact coins: ${Math.floor(state.coins).toLocaleString('en-US')}`}>
                {formatNum(state.coins)}
              </span>
            </div>

            <div className="text-right sm:text-left">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-c">Per second</p>
              <p className="tnum text-sm font-bold leading-tight sm:text-base text-gold-c">
                +{formatCps(mods.cps)}
              </p>
            </div>

            <div className="hidden text-right md:block">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-c">Holdings</p>
              <p className="tnum text-sm font-bold leading-tight sm:text-base">
                {totalBuildingsOwned(state)}
              </p>
            </div>

            <div
              className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold"
              style={{ background: 'var(--surface-2)', color: 'var(--gold-deep)' }}
              title="Crown Jewels (earned by Founding a New Dynasty)"
            >
              <Icon name="jewel" size={16} />
              <span className="tnum">{formatNum(state.crowns)}</span>
            </div>
          </div>

          {/* Utility buttons */}
          <div className="flex items-center gap-1.5">
            <span
              className="chip hidden text-[11px] lg:inline-flex"
              style={{ background: `${era.accent}22`, color: 'var(--ink)', borderColor: `${era.accent}55` }}
            >
              Era {era.roman} · {era.title}
            </span>
            <button
              type="button"
              onClick={() =>
                updateSettings({
                  theme: state.settings.theme === 'parchment' ? 'midnight' : 'parchment',
                })
              }
              className="btn btn-ghost h-9 w-9 !p-0 rounded-lg"
              aria-label={state.settings.theme === 'parchment' ? 'Switch to Midnight theme' : 'Switch to Parchment theme'}
              title="Toggle light / midnight theme"
            >
              <Icon name={state.settings.theme === 'parchment' ? 'moon' : 'sun'} size={19} />
            </button>
            <button
              type="button"
              onClick={() => openModal('howto')}
              className="btn btn-secondary h-9 px-2.5 text-xs"
              aria-label="How to play and keyboard shortcuts"
              title="How to Play"
            >
              <Icon name="help" size={17} />
              <span className="hidden md:inline">Guide</span>
            </button>
            <button
              type="button"
              onClick={() => openModal('settings')}
              className="btn btn-secondary h-9 px-2.5 text-xs"
              title="Save, export, import, reset and settings"
            >
              <Icon name="save" size={16} />
              <span className="hidden sm:inline">Save & Settings</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main workspace */}
      <main
        id="main-content"
        className="mx-auto w-full max-w-[1680px] px-3 pb-24 pt-4 sm:px-5 xl:pb-8"
      >
        <div className="grid grid-cols-1 items-start gap-4 lg:gap-5 xl:grid-cols-[324px_minmax(0,1fr)_324px]">
          <section
            id="throne"
            aria-labelledby="throne-title"
            className="scroll-mt-20 xl:col-start-1 xl:row-start-1 xl:sticky xl:top-20"
          >
            <ThroneSection />
          </section>

          <section
            id="manage"
            aria-label="Realm management"
            className="min-w-0 scroll-mt-20 xl:col-start-2 xl:row-start-1"
          >
            <ManagePanel />
          </section>

          <section
            id="court"
            aria-labelledby="court-title"
            className="royal-scroll scroll-mt-20 xl:col-start-3 xl:row-start-1 xl:sticky xl:top-20 xl:max-h-[calc(100vh-6rem)] xl:overflow-y-auto xl:pr-1"
          >
            <CourtSection />
          </section>
        </div>

        <footer className="mt-8 border-t pt-4 text-center text-[11px] leading-relaxed text-muted-c" style={{ borderColor: 'var(--border)' }}>
          <p>
            <strong>Crownhold: Chronicles of the Amber Throne</strong> — original open-source game (MIT License). All illustrations and icons are original SVG shapes.
          </p>
          <p className="mt-1">
            100% client-side · No accounts · No external APIs · Autosaves locally in your browser.
          </p>
        </footer>
      </main>

      {/* Mobile/tablet quick-nav bar */}
      <nav
        aria-label="Quick section navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t px-3 py-2 xl:hidden"
        style={{ background: 'var(--surface)', borderColor: 'var(--border-strong)' }}
      >
        <div className="mx-auto flex max-w-xl items-center gap-2">
          <button
            type="button"
            onClick={() => jumpTo('throne')}
            className="btn btn-secondary flex-1 py-2 text-xs"
          >
            <Icon name="castle" size={15} /> Throne
          </button>
          <button
            type="button"
            onClick={() => jumpTo('manage')}
            className="btn btn-secondary flex-1 py-2 text-xs"
          >
            <Icon name="map" size={15} /> Manage
          </button>
          <button
            type="button"
            onClick={() => jumpTo('court')}
            className="btn btn-secondary relative flex-1 py-2 text-xs"
          >
            <Icon name="herald" size={15} /> Court
            {state.currentEvent && (
              <span
                className="absolute right-2 top-1.5 h-2 w-2 rounded-full"
                style={{ background: 'var(--gold)', boxShadow: '0 0 0 2px var(--surface)' }}
                aria-label="Story event awaiting a decision"
              />
            )}
          </button>
        </div>
      </nav>

      {/* Toast stack */}
      <div
        className="pointer-events-none fixed bottom-20 left-3 right-3 z-[60] flex flex-col items-center gap-2 sm:bottom-5 sm:left-auto sm:right-5 sm:items-end"
        aria-label="Game notifications"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className="toast-slide panel pointer-events-auto flex w-full max-w-sm items-start gap-2.5 px-3 py-2.5"
            style={{
              borderColor:
                t.tone === 'gold' || t.tone === 'era' ? 'var(--gold)' : 'var(--border-strong)',
            }}
          >
            <span
              className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
              style={{
                background: 'rgba(217,166,46,0.15)',
                color: t.tone === 'warn' ? 'var(--bad)' : 'var(--gold-deep)',
              }}
            >
              <Icon name={t.icon} size={20} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold leading-snug">{t.title}</p>
              {t.body && <p className="mt-0.5 text-[11px] leading-snug text-muted-c">{t.body}</p>}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(t.id)}
              className="btn btn-ghost h-6 w-6 !p-0 rounded"
              aria-label="Dismiss notification"
            >
              <Icon name="close" size={13} />
            </button>
          </div>
        ))}
      </div>

      <GameModals />
      <SettingsModal />
    </div>
  );
}

export default App;
