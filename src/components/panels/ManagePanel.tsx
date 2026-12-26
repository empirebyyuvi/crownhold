import { useMemo, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { useGame } from '../../state/GameContext';
import { Icon, type IconName } from '../icons';
import { BuildingsPanel } from './BuildingsPanel';
import { UpgradesPanel } from './UpgradesPanel';
import { DecreesPanel } from './DecreesPanel';
import { LegacyPanel } from './LegacyPanel';
import { AchievementsPanel } from './AchievementsPanel';
import { StatsPanel } from './StatsPanel';
import { UPGRADES } from '../../data/upgrades';
import { isUpgradeUnlocked } from '../../engine/economy';
import { getPrestigePreview } from '../../engine/actions';
import type { ManageTab } from '../../types';

const TABS: { id: ManageTab; label: string; icon: IconName; hint: string }[] = [
  { id: 'realm', label: 'Realm', icon: 'castle', hint: 'Build and upgrade the holdings of your realm. Every 10, 25, 50, 100, 150 and 200 owned doubles their output.' },
  { id: 'upgrades', label: 'Upgrades', icon: 'scepter', hint: 'Charters and inventions that multiply your clicks, guilds, decrees, scribes and offline income.' },
  { id: 'decrees', label: 'Decrees', icon: 'seal', hint: 'Proclaim laws that reshape your economy — see your projected income and click power before you stamp them.' },
  { id: 'legacy', label: 'Legacy', icon: 'crown', hint: 'Found new dynasties to earn Crown Jewels and permanent blessings in the Hall of Ancestors.' },
  { id: 'achievements', label: 'Achievements', icon: 'medal', hint: 'Commendations earned for great deeds. Every medal grants a permanent +2% to all coin production.' },
  { id: 'stats', label: 'Stats', icon: 'chart', hint: 'Inspect your treasury records, production breakdown, guild shares, and the full Royal Chronicle.' },
];

export function ManagePanel() {
  const { state, activeTab, setActiveTab } = useGame();

  const affordableUpgrades = useMemo(
    () =>
      UPGRADES.filter(
        (u) =>
          !state.upgrades.includes(u.id) &&
          isUpgradeUnlocked(state, u) &&
          state.coins >= u.cost
      ).length,
    [state]
  );
  const canPrestigeNow = getPrestigePreview(state).canPrestige;

  const current = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  const onTabKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' ? 1 : -1;
    const nextIdx = (idx + dir + TABS.length) % TABS.length;
    const nextTab = TABS[nextIdx].id;
    setActiveTab(nextTab);
    document.getElementById(`tab-${nextTab}`)?.focus();
  };

  return (
    <div id="manage-panel-box" className="panel overflow-hidden">
      <div
        className="border-b pt-2"
        style={{ borderColor: 'var(--border)', background: 'var(--surface-2)' }}
      >
        <div
          role="tablist"
          aria-label="Realm management sections"
          className="royal-scroll flex gap-0.5 overflow-x-auto px-2"
        >
          {TABS.map((t, idx) => {
            const selected = activeTab === t.id;
            return (
              <button
                key={t.id}
                id={`tab-${t.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="active-manage-tabpanel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(t.id)}
                onKeyDown={(e) => onTabKeyDown(e, idx)}
                title={`${t.label} (shortcut ${idx + 1})`}
                className="tab-btn flex shrink-0 items-center gap-1 whitespace-nowrap px-2 py-2.5 text-xs sm:px-2.5 sm:text-[13px]"
              >
                <Icon name={t.icon} size={16} />
                <span>{t.label}</span>
                {t.id === 'upgrades' && affordableUpgrades > 0 && (
                  <span
                    className="tnum ml-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-extrabold text-white"
                    style={{ background: '#2e8b47' }}
                    title={`${affordableUpgrades} upgrades affordable`}
                  >
                    {affordableUpgrades}
                  </span>
                )}
                {t.id === 'legacy' && canPrestigeNow && (
                  <span
                    className="ml-0.5 h-2 w-2 rounded-full"
                    style={{ background: 'var(--good)' }}
                    title="Ready for a Coronation!"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-3 sm:p-4">
        <div className="mb-4 border-b pb-3" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-royal text-lg font-bold">{current.label === 'Achievements' ? 'Achievements' : current.label}</h2>
            <span className="text-[10px] text-muted-c">
              Keys <kbd className="rounded border px-1 font-mono text-[9px]" style={{ borderColor: 'var(--border-strong)' }}>1</kbd>–<kbd className="rounded border px-1 font-mono text-[9px]" style={{ borderColor: 'var(--border-strong)' }}>6</kbd>
            </span>
          </div>
          <p className="mt-1 text-xs leading-snug text-muted-c">{current.hint}</p>
        </div>

        <div
          id="active-manage-tabpanel"
          role="tabpanel"
          aria-labelledby={`tab-${current.id}`}
          tabIndex={0}
          className="outline-none"
        >
          {current.id === 'realm' && <BuildingsPanel />}
          {current.id === 'upgrades' && <UpgradesPanel />}
          {current.id === 'decrees' && <DecreesPanel />}
          {current.id === 'legacy' && <LegacyPanel />}
          {current.id === 'achievements' && <AchievementsPanel />}
          {current.id === 'stats' && <StatsPanel />}
        </div>
      </div>
    </div>
  );
}
