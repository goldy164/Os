import React, {useRef} from 'react';
import {ChevronLeft} from 'lucide-react';

interface AppWindowProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

export const AppWindow: React.FC<AppWindowProps> = ({title, onClose, children}) => {
  const touchStartY = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent<HTMLButtonElement>) => {
    touchStartY.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLButtonElement>) => {
    if (touchStartY.current === null) return;
    const endY = e.changedTouches[0]?.clientY ?? touchStartY.current;
    const deltaY = touchStartY.current - endY;
    touchStartY.current = null;

    // Swipe up by >= 24px triggers Home navigation
    if (deltaY >= 24) {
      onClose();
    }
  };

  return (
    <section
      aria-label={`${title} Application`}
      className="animate-zos-app-open relative z-20 flex flex-1 flex-col overflow-hidden bg-[#F4F6FA] text-slate-900 dark:bg-[#101319] dark:text-slate-100"
    >
      {/* Top App Navigation Bar */}
      <div className="flex h-12 shrink-0 items-center justify-between border-b border-slate-900/[0.07] px-2 dark:border-white/[0.08]">
        <button
          type="button"
          onClick={onClose}
          className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center gap-1 rounded-xl px-2 text-sm font-medium text-[#4F6FE8] transition-colors hover:bg-slate-900/[0.04] active:scale-95 dark:text-[#8DA9FF] dark:hover:bg-white/[0.05]"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          <span className="whitespace-nowrap">Back</span>
        </button>

        <h2 className="truncate text-sm font-semibold tracking-wide text-slate-900 dark:text-slate-100">
          {title}
        </h2>

        {/* Optical spacer matching Back button width */}
        <div className="w-[68px]" aria-hidden="true" />
      </div>

      {/* Scrollable App Content (contained overscroll prevents accidental page scroll) */}
      <div className="flex-1 overflow-y-auto overscroll-contain">{children}</div>

      {/* Bottom Home Gesture Bar (tap or swipe up to return Home) */}
      <div className="flex shrink-0 items-center justify-center border-t border-slate-900/[0.05] bg-[#F4F6FA]/95 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2 dark:border-white/[0.06] dark:bg-[#101319]/95">
        <button
          type="button"
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          aria-label="Return to ZOS Home Screen"
          style={{touchAction: 'none'}}
          className="flex min-h-[36px] w-44 cursor-pointer flex-col items-center justify-center gap-1 rounded-full transition-opacity active:opacity-60 focus-visible:outline-2 focus-visible:outline-[#8DA9FF]"
        >
          <span className="h-1.5 w-28 rounded-full bg-slate-900/25 dark:bg-white/30" />
        </button>
      </div>
    </section>
  );
};
