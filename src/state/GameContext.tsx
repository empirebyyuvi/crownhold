import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type {
  GameState,
  ManageTab,
  Modifiers,
  OfflineReport,
  ToastItem,
  ToastTone,
} from '../types';
import type { IconName } from '../components/icons';
import {
  createNewState,
  readLocalSave,
  writeLocalSave,
  clearLocalSave,
  encodeSave,
  decodeSave,
} from '../engine/save';
import { computeModifiers } from '../engine/economy';
import { stepGame, applyOfflineProgress } from '../engine/tick';
import {
  clickRoyalSeal,
  buyBuilding,
  buyUpgrade,
  enactDecree,
  liftDecree,
  resolveEventChoice,
  proclaimNextEra,
  performPrestige,
  buyLegacyPerk,
  setBuyAmount,
  patchSettings,
  setHouseName,
} from '../engine/actions';
import { ACHIEVEMENT_MAP } from '../data/achievements';
import { formatDuration, formatNum } from '../engine/format';
import { EVENT_MAP } from '../data/events';

export type ModalKind = 'howto' | 'settings' | 'era' | 'prestige' | 'offline' | null;

export interface EventResultView {
  title: string;
  text: string;
  summary: string;
}

interface GameContextValue {
  state: GameState;
  mods: Modifiers;
  toasts: ToastItem[];
  dismissToast: (id: number) => void;
  modal: ModalKind;
  openModal: (m: Exclude<ModalKind, null>) => void;
  closeModal: () => void;
  offlineReport: OfflineReport | null;
  eraGiftGranted: number | null;
  activeTab: ManageTab;
  setActiveTab: (tab: ManageTab) => void;
  eventResult: EventResultView | null;
  dismissEventResult: () => void;
  heraldPulse: boolean;
  liveMessage: string;
  lastSavedLabel: string | null;
  hasCourtesyNotification: boolean;

  performClick: () => { gained: number; isCrit: boolean };
  doBuyBuilding: (id: string) => number;
  doBuyUpgrade: (id: string) => void;
  doEnactDecree: (id: string) => void;
  doLiftDecree: () => void;
  doChooseEvent: (index: number) => void;
  doProclaimEra: () => void;
  doPrestige: () => void;
  doBuyLegacyPerk: (id: string) => void;
  changeBuyAmount: (mode: GameState['settings']['buyAmount']) => void;
  updateSettings: (patch: Partial<GameState['settings']>) => void;
  updateHouseName: (name: string) => void;

  saveNow: (quiet?: boolean) => boolean;
  exportSaveCode: () => string;
  importSaveText: (text: string) => { ok: boolean; error?: string };
  hardReset: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

interface InitResult {
  state: GameState;
  hadSave: boolean;
  offlineReport: OfflineReport | null;
}

function initGame(): InitResult {
  const loaded = readLocalSave();
  if (!loaded) {
    return { state: createNewState(), hadSave: false, offlineReport: null };
  }
  const elapsedSec = Math.max(0, (Date.now() - loaded.lastSavedAt) / 1000);
  if (elapsedSec >= 60) {
    const res = applyOfflineProgress(loaded, elapsedSec);
    return { state: res.next, hadSave: true, offlineReport: res.report };
  }
  return { state: loaded, hadSave: true, offlineReport: null };
}

export function GameProvider({ children }: { children: ReactNode }) {
  const initRef = useRef<InitResult | null>(null);
  if (!initRef.current) initRef.current = initGame();

  const [state, setState] = useState<GameState>(initRef.current.state);
  const stateRef = useRef<GameState>(state);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [modal, setModal] = useState<ModalKind>(() =>
    initRef.current && initRef.current.offlineReport && initRef.current.offlineReport.earned >= 1
      ? 'offline'
      : !initRef.current?.hadSave
        ? 'howto'
        : null
  );
  const modalRef = useRef<ModalKind>(modal);
  modalRef.current = modal;

  const offlineReport: OfflineReport | null = initRef.current?.offlineReport ?? null;
  const [eraGiftGranted, setEraGiftGranted] = useState<number | null>(null);
  const [activeTab, setActiveTabState] = useState<ManageTab>('realm');
  const activeTabRef = useRef<ManageTab>(activeTab);
  activeTabRef.current = activeTab;
  const [eventResult, setEventResult] = useState<EventResultView | null>(null);
  const [heraldPulse, setHeraldPulse] = useState(false);
  const [liveMessage, setLiveMessage] = useState('');
  const [lastSavedLabel, setLastSavedLabel] = useState<string | null>(null);

  const toastIdRef = useRef(1);
  const heraldTimerRef = useRef<number | null>(null);

  const announce = useCallback((msg: string) => {
    setLiveMessage('');
    window.setTimeout(() => setLiveMessage(msg), 40);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (title: string, body: string | undefined, icon: IconName, tone: ToastTone = 'gold') => {
      const id = toastIdRef.current++;
      setToasts((prev) => [...prev.slice(-3), { id, title, body, icon, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4600);
    },
    []
  );

  const openModal = useCallback((m: Exclude<ModalKind, null>) => {
    if (m === 'era') setEraGiftGranted(null);
    setModal(m);
  }, []);

  const closeModal = useCallback(() => setModal(null), []);

  const commit = useCallback(
    (next: GameState, opts?: { silentAchievements?: boolean }) => {
      const prev = stateRef.current;
      if (!opts?.silentAchievements && next.achievements.length > prev.achievements.length) {
        const freshIds = next.achievements.filter((id) => !prev.achievements.includes(id));
        const names = freshIds.map((id) => ACHIEVEMENT_MAP[id]?.name ?? id);
        pushToast(
          freshIds.length === 1
            ? `Commendation: ${names[0]}`
            : `${freshIds.length} New Commendations!`,
          freshIds.length === 1
            ? "+2% all coin production forever — see the Achievements tab."
            : `+2% all coin production each (+${freshIds.length * 2}% combined). Open Achievements to view them.`,
          'medal',
          'gold'
        );
        announce(`Commendation unlocked: ${names.join(', ')}`);
      }
      stateRef.current = next;
      setState(next);
    },
    [pushToast, announce]
  );

  const commitRef = useRef(commit);
  commitRef.current = commit;
  const pushToastRef = useRef(pushToast);
  pushToastRef.current = pushToast;
  const announceRef = useRef(announce);
  announceRef.current = announce;

  // Apply theme & motion classes to <html> too for root background consistency
  useEffect(() => {
    const rootEl = document.documentElement;
    rootEl.style.backgroundColor =
      state.settings.theme === 'midnight' ? '#121622' : '#efe6d2';
  }, [state.settings.theme]);

  // Main game loop (10 Hz with wall-clock dt for accuracy in throttled tabs)
  useEffect(() => {
    let lastWall = Date.now();
    let lastAutosave = Date.now();
    const id = window.setInterval(() => {
      const now = Date.now();
      const rawDt = (now - lastWall) / 1000;
      if (rawDt < 0.02) return;
      lastWall = now;

      const current = stateRef.current;
      let next = current;

      if (rawDt >= 60) {
        const off = applyOfflineProgress(current, rawDt);
        next = off.next;
        if (off.report.earned >= 1) {
          pushToastRef.current(
            'Stewards Worked in Your Absence',
            `+${formatNum(off.report.earned)} coins gathered over ${formatDuration(off.report.elapsedSec)} (${Math.round(off.report.efficiency * 100)}% offline efficiency).`,
            'moon',
            'info'
          );
        }
      } else if (rawDt < 5) {
        const res = stepGame(current, rawDt);
        next = res.next;
        for (const n of res.notices) {
          if (n.kind === 'event-arrived') {
            pushToastRef.current('A Herald at the Gates!', `“${n.title}” awaits your decision.`, 'herald', 'info');
            setHeraldPulse(true);
            if (heraldTimerRef.current) window.clearTimeout(heraldTimerRef.current);
            heraldTimerRef.current = window.setTimeout(() => setHeraldPulse(false), 3500);
            announceRef.current(`A herald arrives at the gates with a petition: ${n.title}`);
          }
        }
      } else {
        // Medium background gap: simulate in 1s chunks at full active speed
        let left = rawDt;
        let guard = 0;
        while (left > 0.0001 && guard < 200) {
          const chunk = Math.min(1, left);
          next = stepGame(next, chunk).next;
          left -= chunk;
          guard++;
        }
      }

      if (next.settings.autosave && now - lastAutosave >= 15_000) {
        const ok = writeLocalSave(next);
        lastAutosave = now;
        next.lastSavedAt = ok ? now : next.lastSavedAt;
        if (ok) setLastSavedLabel(new Date(now).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      }

      commitRef.current(next);
    }, 100);

    const onHideOrUnload = () => {
      if (stateRef.current.settings.autosave) {
        writeLocalSave(stateRef.current);
      }
    };
    const onVis = () => {
      if (document.visibilityState === 'hidden') onHideOrUnload();
      else lastWall = Date.now();
    };
    window.addEventListener('beforeunload', onHideOrUnload);
    window.addEventListener('pagehide', onHideOrUnload);
    document.addEventListener('visibilitychange', onVis);

    // Save immediately after initial offline catch-up so refresh is consistent
    writeLocalSave(stateRef.current);
    setLastSavedLabel(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

    return () => {
      window.clearInterval(id);
      window.removeEventListener('beforeunload', onHideOrUnload);
      window.removeEventListener('pagehide', onHideOrUnload);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  const mods = useMemo(() => computeModifiers(state), [state]);

  // --- Action dispatchers ---
  const clickWithAchievements = useCallback(() => {
    const prev = stateRef.current;
    const res = clickRoyalSeal(prev);
    commit(res.state);
    return { gained: res.gained, isCrit: res.isCrit };
  }, [commit]);

  // Keyboard shortcuts: C to collect tribute, 1..6 management tabs
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (modalRef.current !== null) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'c' || e.key === 'C') {
        e.preventDefault();
        const r = clickWithAchievements();
        window.dispatchEvent(
          new CustomEvent('crownhold:keyboard-click', { detail: r })
        );
      } else if (['1', '2', '3', '4', '5', '6'].includes(e.key)) {
        const tabs: ManageTab[] = ['realm', 'upgrades', 'decrees', 'legacy', 'achievements', 'stats'];
        const t = tabs[Number(e.key) - 1];
        if (t) {
          activeTabRef.current = t;
          setActiveTabState(t);
          window.dispatchEvent(new CustomEvent('crownhold:tab-change', { detail: t }));
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [clickWithAchievements]);

  const setActiveTab = useCallback((tab: ManageTab) => {
    setActiveTabState(tab);
  }, []);

  const doBuyBuilding = useCallback(
    (id: string) => {
      const res = buyBuilding(stateRef.current, id);
      if (res.bought > 0) commit(res.state);
      return res.bought;
    },
    [commit]
  );

  const doBuyUpgrade = useCallback(
    (id: string) => {
      const res = buyUpgrade(stateRef.current, id);
      if (res.bought) commit(res.state);
    },
    [commit]
  );

  const doEnactDecree = useCallback(
    (id: string) => {
      const res = enactDecree(stateRef.current, id);
      if (res.ok) {
        commit(res.state);
      } else {
        pushToast('Decree Unaffordable', 'Grow your treasury to proclaim this decree.', 'seal', 'warn');
      }
    },
    [commit, pushToast]
  );

  const doLiftDecree = useCallback(() => {
    commit(liftDecree(stateRef.current).state);
  }, [commit]);

  const doChooseEvent = useCallback(
    (index: number) => {
      const cur = stateRef.current.currentEvent;
      const res = resolveEventChoice(stateRef.current, index);
      if (res.ok) {
        commit(res.state);
        setEventResult({
          title: eventTitleOf(cur?.id),
          text: res.resultText ?? '',
          summary: res.summary ?? '',
        });
      } else if (res.error) {
        pushToast('Cannot Decide Just Yet', res.error, 'info', 'warn');
      }
    },
    [commit, pushToast]
  );

  const doProclaimEra = useCallback(() => {
    const res = proclaimNextEra(stateRef.current);
    if (res.ok) {
      commit(res.state);
      setEraGiftGranted(res.gift);
      announce(`Your realm has ascended to ${res.era ? res.era.realmName : "a new Era"}!`);
    }
  }, [commit, announce]);

  const doPrestige = useCallback(() => {
    const res = performPrestige(stateRef.current);
    if (res.ok) {
      commit(res.state);
      setEventResult(null);
      setModal(null);
      writeLocalSave(res.state);
      pushToast(
        `Dynasty #${res.state.stats.coronations + 1} Begins!`,
        `+${res.gained} Crown Jewels earned. Permanent legacy bonuses are active!`,
        'crown',
        'era'
      );
      announce(`New dynasty founded. You gained ${res.gained} Crown Jewels.`);
    }
  }, [commit, pushToast, announce]);

  const doBuyLegacyPerk = useCallback(
    (id: string) => {
      const res = buyLegacyPerk(stateRef.current, id);
      if (res.ok) commit(res.state);
    },
    [commit]
  );

  const changeBuyAmount = useCallback(
    (mode: GameState['settings']['buyAmount']) => {
      commit(setBuyAmount(stateRef.current, mode));
    },
    [commit]
  );

  const updateSettings = useCallback(
    (patch: Partial<GameState['settings']>) => {
      commit(patchSettings(stateRef.current, patch));
    },
    [commit]
  );

  const updateHouseName = useCallback(
    (name: string) => {
      commit(setHouseName(stateRef.current, name));
    },
    [commit]
  );

  const saveNow = useCallback(
    (quiet = false) => {
      const s = { ...stateRef.current, lastSavedAt: Date.now() };
      stateRef.current = s;
      const ok = writeLocalSave(s);
      if (ok) {
        setLastSavedLabel(new Date(s.lastSavedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
        setState({ ...s });
      }
      if (!quiet) {
        pushToast(
          ok ? 'Realm Saved' : 'Save Failed',
          ok ? 'Your progress is safely stored in this browser.' : 'Browser storage was unavailable. Export a save code instead.',
          ok ? 'save' : 'info',
          ok ? 'gold' : 'warn'
        );
      }
      return ok;
    },
    [pushToast]
  );

  const exportSaveCode = useCallback(() => {
    return encodeSave({ ...stateRef.current, lastSavedAt: Date.now() });
  }, []);

  const importSaveText = useCallback(
    (text: string) => {
      try {
        const loaded = decodeSave(text);
        commit(loaded, { silentAchievements: true });
        writeLocalSave(loaded);
        setEventResult(null);
        setModal(null);
        setLastSavedLabel(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        pushToast('Realm Imported!', 'Your imported court now sits upon the throne.', 'upload', 'era');
        announce('Save imported successfully.');
        return { ok: true };
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Could not import that save.';
        return { ok: false, error: msg };
      }
    },
    [commit, pushToast, announce]
  );

  const hardReset = useCallback(() => {
    clearLocalSave();
    const fresh = createNewState(stateRef.current.settings);
    commit(fresh);
    writeLocalSave(fresh);
    setEventResult(null);
    setModal(null);
    setActiveTabState('realm');
    pushToast('A New Chronicle Begins', 'All progress reset. Brackenford’s timber hall awaits you.', 'crown', 'info');
    announce('Game progress has been reset.');
  }, [commit, pushToast, announce]);

  const value: GameContextValue = {
    state,
    mods,
    toasts,
    dismissToast,
    modal,
    openModal,
    closeModal,
    offlineReport,
    eraGiftGranted,
    activeTab,
    setActiveTab,
    eventResult,
    dismissEventResult: () => setEventResult(null),
    heraldPulse,
    liveMessage,
    lastSavedLabel,
    hasCourtesyNotification: false,

    performClick: clickWithAchievements,
    doBuyBuilding,
    doBuyUpgrade,
    doEnactDecree,
    doLiftDecree,
    doChooseEvent,
    doProclaimEra,
    doPrestige,
    doBuyLegacyPerk,
    changeBuyAmount,
    updateSettings,
    updateHouseName,

    saveNow,
    exportSaveCode,
    importSaveText,
    hardReset,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

function eventTitleOf(id?: string): string {
  return (id && EVENT_MAP[id]?.title) || 'Royal Petition';
}

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within a GameProvider');
  return ctx;
}
