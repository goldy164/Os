import React, {useState} from 'react';
import {Calendar, Cloud, Layers, Package, Terminal} from 'lucide-react';

type StoreCategory = 'all' | 'productivity' | 'utilities' | 'system';

interface CatalogApp {
  id: string;
  name: string;
  packageName: string;
  category: Exclude<StoreCategory, 'all'>;
  summary: string;
  Icon: React.FC<{className?: string}>;
}

const CATALOG_APPS: CatalogApp[] = [
  {
    id: 'zos-terminal',
    name: 'ZOS Terminal',
    packageName: 'terminal.zos',
    category: 'system',
    summary: 'Command shell for ZOS web utilities and diagnostics.',
    Icon: Terminal,
  },
  {
    id: 'zos-weather',
    name: 'Zeta Weather',
    packageName: 'weather.zos',
    category: 'utilities',
    summary: 'Minimal forecast module with location lookup.',
    Icon: Cloud,
  },
  {
    id: 'zos-calendar',
    name: 'Zeta Calendar',
    packageName: 'calendar.zos',
    category: 'productivity',
    summary: 'Local schedule and event reminders.',
    Icon: Calendar,
  },
  {
    id: 'zos-layers',
    name: 'Theme Studio',
    packageName: 'themes.zos',
    category: 'system',
    summary: 'Custom color palettes and wallpaper packs.',
    Icon: Layers,
  },
];

export const StoreApp: React.FC = () => {
  const [category, setCategory] = useState<StoreCategory>('all');
  const [selectedItem, setSelectedItem] = useState<CatalogApp | null>(null);

  const visibleApps =
    category === 'all'
      ? CATALOG_APPS
      : CATALOG_APPS.filter((item) => item.category === category);

  return (
    <div className="flex h-full flex-col gap-4 p-4">
      {/* Honest .zos Package Roadmap Notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#8DA9FF]/30 bg-[#8DA9FF]/10 p-3.5">
        <Package
          className="mt-0.5 h-4 w-4 shrink-0 text-[#4F6FE8] dark:text-[#8DA9FF]"
          aria-hidden="true"
        />
        <div className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
          <p className="font-semibold text-slate-900 dark:text-white">
            ZOS Package Format (.zos) Planned
          </p>
          <p className="mt-0.5 text-slate-600 dark:text-slate-300">
            Standalone <span className="font-mono-tech">.zos</span> package installation is not yet
            implemented in Pre-Alpha 0.3. Preview upcoming modules below.
          </p>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="flex items-center gap-1 rounded-xl bg-slate-900/[0.05] p-1 dark:bg-white/[0.06]">
        {(['all', 'productivity', 'utilities', 'system'] as StoreCategory[]).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setCategory(tab)}
            className={`min-h-[38px] flex-1 cursor-pointer rounded-lg px-2 py-1.5 text-xs font-medium capitalize transition-colors ${
              category === tab
                ? 'bg-white text-slate-900 shadow-sm dark:bg-[#1E2432] dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* App Catalog */}
      <div className="flex flex-col gap-2.5">
        {visibleApps.map((app) => {
          const IconComponent = app.Icon;
          const isExpanded = selectedItem?.id === app.id;

          return (
            <button
              key={app.id}
              type="button"
              onClick={() => setSelectedItem(isExpanded ? null : app)}
              className="flex cursor-pointer flex-col gap-2 rounded-2xl border border-slate-900/[0.07] bg-white p-4 text-left transition-colors hover:border-[#8DA9FF]/40 dark:border-white/[0.07] dark:bg-[#171B24]"
            >
              <div className="flex w-full items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#8DA9FF]/15 text-[#4F6FE8] dark:text-[#8DA9FF]">
                    <IconComponent className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {app.name}
                    </h3>
                    <p className="font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
                      {app.packageName} · Planned
                    </p>
                  </div>
                </div>

                <span className="text-xs font-medium text-[#4F6FE8] dark:text-[#8DA9FF]">
                  {isExpanded ? 'Hide' : 'Details'}
                </span>
              </div>

              {isExpanded && (
                <p className="border-t border-slate-900/[0.06] pt-2.5 text-xs leading-relaxed text-slate-600 dark:border-white/[0.06] dark:text-slate-300">
                  {app.summary} Package installer support for{' '}
                  <span className="font-mono-tech">{app.packageName}</span> is scheduled for a
                  future ZOS release.
                </p>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
