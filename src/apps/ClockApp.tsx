import React, {useEffect, useRef, useState} from 'react';
import {Flag, Pause, Play, RotateCcw} from 'lucide-react';
import {useSystemStatus} from '../hooks/useSystemStatus';

type ClockTab = 'clock' | 'stopwatch';

function formatStopwatch(ms: number): string {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const centiseconds = Math.floor((ms % 1000) / 10);
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centiseconds).padStart(2, '0')}`;
}

export const ClockApp: React.FC = () => {
  const {now} = useSystemStatus();
  const [tab, setTab] = useState<ClockTab>('clock');
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const lastTickRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isRunning) {
      lastTickRef.current = null;
      return;
    }

    lastTickRef.current = performance.now();
    const id = window.setInterval(() => {
      const current = performance.now();
      const delta = current - (lastTickRef.current ?? current);
      lastTickRef.current = current;
      setElapsedMs((prev) => prev + delta);
    }, 30);

    return () => window.clearInterval(id);
  }, [isRunning]);

  const timeString = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const dateString = now.toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local Time';

  return (
    <div className="flex h-full flex-col gap-5 p-4">
      {/* Mode Switch */}
      <div className="flex items-center gap-1 rounded-xl bg-slate-900/[0.06] p-1 dark:bg-white/[0.06]">
        {(['clock', 'stopwatch'] as ClockTab[]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`min-h-[40px] flex-1 cursor-pointer rounded-lg text-xs font-medium capitalize transition-colors ${
              tab === t
                ? 'bg-white text-slate-900 shadow-sm dark:bg-[#1E2432] dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'clock' ? (
        <div className="flex flex-1 flex-col items-center justify-center rounded-3xl border border-slate-900/[0.07] bg-white p-6 text-center dark:border-white/[0.07] dark:bg-[#171B24]">
          <p className="font-mono-tech text-xs font-medium tracking-widest text-[#4F6FE8] dark:text-[#8DA9FF]">
            {timeZone}
          </p>
          <p className="mt-3 text-5xl font-light tracking-tight text-slate-900 tabular-nums dark:text-slate-50">
            {timeString}
          </p>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{dateString}</p>
        </div>
      ) : (
        <div className="flex flex-1 flex-col gap-4">
          <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-900/[0.07] bg-white py-8 dark:border-white/[0.07] dark:bg-[#171B24]">
            <p className="font-mono-tech text-4xl font-light tracking-tight text-slate-900 tabular-nums dark:text-slate-50">
              {formatStopwatch(elapsedMs)}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsRunning((r) => !r)}
                className="flex min-h-[48px] min-w-[116px] cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#4F6FE8] px-5 text-sm font-medium text-white transition-transform active:scale-95 dark:bg-[#8DA9FF] dark:text-[#0C1018]"
              >
                {isRunning ? (
                  <>
                    <Pause className="h-4 w-4" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    <span>Start</span>
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={!isRunning && elapsedMs === 0}
                onClick={() => {
                  if (isRunning) {
                    setLaps((prev) => [elapsedMs, ...prev]);
                  } else {
                    setElapsedMs(0);
                    setLaps([]);
                  }
                }}
                className="flex min-h-[48px] min-w-[96px] cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-slate-900/[0.08] bg-slate-100 px-4 text-sm font-medium text-slate-700 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/[0.08] dark:bg-[#232938] dark:text-slate-200"
              >
                {isRunning ? (
                  <>
                    <Flag className="h-4 w-4" aria-hidden="true" />
                    <span>Lap</span>
                  </>
                ) : (
                  <>
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Reset</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {laps.length > 0 && (
            <div className="flex-1 overflow-y-auto rounded-2xl border border-slate-900/[0.07] bg-white p-2 dark:border-white/[0.07] dark:bg-[#171B24]">
              {laps.map((lapMs, idx) => (
                <div
                  key={`${lapMs}-${idx}`}
                  className="flex items-center justify-between border-b border-slate-900/[0.05] px-3 py-2.5 text-xs last:border-b-0 dark:border-white/[0.05]"
                >
                  <span className="text-slate-500 dark:text-slate-400">
                    Lap {laps.length - idx}
                  </span>
                  <span className="font-mono-tech font-medium tabular-nums text-slate-900 dark:text-slate-100">
                    {formatStopwatch(lapMs)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
