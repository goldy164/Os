import React, {useEffect, useState} from 'react';
import {CloudSun, Search, Sparkles, X} from 'lucide-react';
import {ZosAppId} from '../../types/zos';
import {AppIcon, ZOS_APPS, ZOS_DOCK_APP_IDS} from './AppIcon';

interface HomeScreenProps {
  now: Date;
  onOpenApp: (appId: ZosAppId) => void;
  onUnlockSecretWallpaper: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  now,
  onOpenApp,
  onUnlockSecretWallpaper,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [secretUnlockedNotice, setSecretUnlockedNotice] = useState(false);

  useEffect(() => {
    if (!secretUnlockedNotice) {
      return;
    }
    const timer = window.setTimeout(() => {
      setSecretUnlockedNotice(false);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [secretUnlockedNotice]);

  const digitalTime = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const formattedDate = now.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const filteredApps = trimmedQuery
    ? ZOS_APPS.filter((app) => app.name.toLowerCase().includes(trimmedQuery))
    : ZOS_APPS;

  const webSearchUrl = trimmedQuery
    ? `https://www.google.com/search?q=${encodeURIComponent(searchQuery.trim())}`
    : null;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trimmedQuery === '6756') {
      onUnlockSecretWallpaper();
      setSearchQuery('');
      setSecretUnlockedNotice(true);
      return;
    }
    if (filteredApps.length === 1) {
      onOpenApp(filteredApps[0].id);
      setSearchQuery('');
    }
  };

  return (
    <div className="animate-zos-home-enter relative z-10 flex flex-1 flex-col justify-between overflow-hidden px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2">
      {/* Top Area: Combined Weather & Clock Glass Widget + Search Pill */}
      <div className="flex flex-col gap-3.5">
        {/* One UI Combined Clock & Weather Widget */}
        <section
          aria-label="Clock and Weather Widget"
          className="animate-zos-widget-1 flex items-center justify-between rounded-3xl border border-white/20 bg-white/15 p-4 text-white shadow-[0_8px_28px_rgba(0,0,0,0.18)] backdrop-blur-md"
        >
          <div>
            <h1 className="text-3xl font-bold leading-none tracking-tight tabular-nums">
              {digitalTime}
            </h1>
            <p className="mt-1 text-xs font-medium text-blue-100">{formattedDate}</p>
          </div>

          <div className="flex items-center gap-2.5 text-right">
            <div>
              <p className="text-2xl font-bold leading-none tabular-nums">--°</p>
              <p className="mt-1 text-[11px] text-blue-100/90">Weather unavailable</p>
            </div>
            <CloudSun className="h-6 w-6 shrink-0 text-amber-200" aria-hidden="true" />
          </div>
        </section>

        {/* Functional Search Pill */}
        <form
          onSubmit={handleSearchSubmit}
          className="animate-zos-widget-2 flex min-h-[44px] items-center gap-2 rounded-full bg-white/92 px-4 py-2 text-slate-800 shadow-sm"
        >
          <Search className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search apps or web..."
            aria-label="Search ZOS apps or web"
            className="w-full bg-transparent text-xs font-semibold text-slate-800 placeholder:text-slate-500 focus:outline-none"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-slate-500 hover:bg-slate-200/70"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : (
            <span className="font-mono-tech shrink-0 text-[10px] font-semibold tracking-wider text-indigo-600">
              ZOS
            </span>
          )}
        </form>

        {secretUnlockedNotice && (
          <div
            role="status"
            className="flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-black/55 px-3.5 py-2 text-xs font-medium text-white shadow-lg backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-fuchsia-300" aria-hidden="true" />
            <span>Secret wallpaper unlocked &amp; applied in Settings</span>
          </div>
        )}
      </div>

      {/* 4-Column Colorful App Grid */}
      <section aria-label="Applications" className="animate-zos-widget-grid my-auto py-4">
        {filteredApps.length > 0 ? (
          <div className="grid grid-cols-4 gap-x-3 gap-y-5 text-center">
            {filteredApps.map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  onOpenApp(app.id);
                }}
                className="group flex min-h-[78px] cursor-pointer flex-col items-center justify-start gap-1.5 rounded-2xl p-0.5 transition-transform duration-150 active:scale-90 focus-visible:outline-2 focus-visible:outline-white"
              >
                <div className="transition-transform duration-150 group-hover:scale-105">
                  <AppIcon appId={app.id} size="grid" />
                </div>
                <span className="max-w-full truncate text-[11px] font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]">
                  {app.name}
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-white/15 bg-white/10 p-5 text-center text-white backdrop-blur-md">
            <p className="text-xs font-medium text-white/90">
              No matching ZOS app for &ldquo;{searchQuery.trim()}&rdquo;
            </p>
            {webSearchUrl && (
              <a
                href={webSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-[40px] items-center rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-indigo-900 shadow-sm transition-transform active:scale-95"
              >
                Search Web in Chrome
              </a>
            )}
          </div>
        )}
      </section>

      {/* One UI Frosted Bottom Dock */}
      <nav aria-label="Quick Dock" className="animate-zos-dock-enter flex flex-col items-center gap-2.5">
        <div className="flex w-full items-center justify-around rounded-3xl border border-white/15 bg-white/15 p-3 shadow-[0_12px_32px_rgba(0,0,0,0.24)] backdrop-blur-md">
          {ZOS_DOCK_APP_IDS.map((dockId) => {
            const meta = ZOS_APPS.find((item) => item.id === dockId);
            return (
              <button
                key={dockId}
                type="button"
                aria-label={`Open ${meta?.name ?? dockId}`}
                onClick={() => onOpenApp(dockId)}
                className="flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center rounded-[16px] transition-transform duration-150 hover:scale-105 active:scale-90 focus-visible:outline-2 focus-visible:outline-white"
              >
                <AppIcon appId={dockId} size="dock" />
              </button>
            );
          })}
        </div>

        {/* Home Indicator Bar */}
        <div aria-hidden="true" className="h-1 w-28 rounded-full bg-white/35" />
      </nav>
    </div>
  );
};
