import { useState } from 'react';
import { useGame } from '../../state/GameContext';
import { Icon } from '../icons';
import { ACHIEVEMENTS } from '../../data/achievements';
import type { AchievementDef } from '../../types';

const GROUPS: { id: 'all' | AchievementDef['group']; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'treasury', label: 'Treasury' },
  { id: 'realm', label: 'Realm' },
  { id: 'court', label: 'Court' },
  { id: 'dynasty', label: 'Dynasty' },
];

export function AchievementsPanel() {
  const { state, mods } = useGame();
  const [group, setGroup] = useState<'all' | AchievementDef['group']>('all');

  const unlockedCount = state.achievements.length;
  const total = ACHIEVEMENTS.length;
  const shown = ACHIEVEMENTS.filter((a) => group === 'all' || a.group === group);

  return (
    <div className="space-y-4">
      <div className="panel p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border-2" style={{ borderColor: 'var(--gold)', color: 'var(--gold-deep)', background: 'rgba(217,166,46,0.14)' }}>
              <Icon name="medal" size={30} />
            </span>
            <div>
              <h2 className="font-royal text-lg font-bold">
                Commendations of the Realm · {unlockedCount} / {total}
              </h2>
              <p className="text-xs text-muted-c">
                Each medal grants a permanent <strong>+2%</strong> to all coin production — currently{' '}
                <strong className="text-gold-c">+{mods.achievementBonusPct}%</strong>.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full" style={{ background: 'var(--surface-3)' }}>
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{ width: `${(unlockedCount / total) * 100}%`, background: 'var(--gold)' }}
          />
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGroup(g.id)}
              aria-pressed={group === g.id}
              className={`btn px-3 py-1.5 text-xs ${group === g.id ? 'btn-gold' : 'btn-secondary'}`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {shown.map((a) => {
          const earned = state.achievements.includes(a.id);
          return (
            <div
              key={a.id}
              className="flex items-start gap-3 rounded-2xl border p-3"
              style={{
                background: earned ? 'rgba(217,166,46,0.08)' : 'var(--surface)',
                borderColor: earned ? 'var(--gold)' : 'var(--border)',
                opacity: earned ? 1 : 0.85,
              }}
            >
              <div
                className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2"
                style={
                  earned
                    ? { borderColor: '#b8841c', background: 'linear-gradient(145deg, #ffe894, #d49b22)', color: '#5b3803' }
                    : { borderColor: 'var(--border)', background: 'var(--surface-2)', color: 'var(--faint)' }
                }
              >
                <Icon name={a.icon} size={25} />
                {!earned && (
                  <span
                    className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border"
                    style={{ background: 'var(--surface)', borderColor: 'var(--border-strong)', color: 'var(--muted)' }}
                  >
                    <Icon name="lock" size={11} />
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="font-royal text-xs font-bold sm:text-sm">{a.name}</h3>
                  {earned && <Icon name="check" size={13} className="text-[var(--good)]" />}
                </div>
                <p className="mt-0.5 text-[11px] leading-snug text-muted-c">{a.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
