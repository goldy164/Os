import React from 'react';
import {
  Calculator,
  Clock,
  FolderClosed,
  Globe,
  Images,
  NotebookPen,
  Settings,
  ShoppingBag,
} from 'lucide-react';
import {ZosAppId} from '../../types/zos';

export interface ZosAppMeta {
  id: ZosAppId;
  name: string;
}

export const ZOS_APPS: ZosAppMeta[] = [
  {id: 'gallery', name: 'Gallery'},
  {id: 'settings', name: 'Settings'},
  {id: 'store', name: 'ZOS Store'},
  {id: 'files', name: 'Files'},
  {id: 'clock', name: 'Clock'},
  {id: 'browser', name: 'Browser'},
  {id: 'notes', name: 'Notes'},
  {id: 'calculator', name: 'Calculator'},
];

export const ZOS_DOCK_APP_IDS: ZosAppId[] = ['browser', 'notes', 'gallery', 'settings'];

interface AppIconProps {
  appId: ZosAppId;
  size?: 'grid' | 'dock';
}

export const AppIcon: React.FC<AppIconProps> = ({appId, size = 'grid'}) => {
  const frameClass =
    size === 'dock'
      ? 'h-12 w-12 rounded-[16px]'
      : 'h-[54px] w-[54px] rounded-[18px]';

  const iconClass = size === 'dock' ? 'h-5 w-5' : 'h-6 w-6';

  const palette: Record<
    ZosAppId,
    {bg: string; fg: string; Icon: React.FC<{className?: string}>}
  > = {
    gallery: {
      bg: 'bg-gradient-to-br from-rose-400 to-rose-600',
      fg: 'text-white',
      Icon: Images,
    },
    settings: {
      bg: 'bg-gradient-to-br from-slate-500 to-slate-700',
      fg: 'text-white',
      Icon: Settings,
    },
    store: {
      bg: 'bg-gradient-to-br from-emerald-400 to-emerald-600',
      fg: 'text-white',
      Icon: ShoppingBag,
    },
    files: {
      bg: 'bg-gradient-to-br from-amber-400 to-orange-500',
      fg: 'text-white',
      Icon: FolderClosed,
    },
    clock: {
      bg: 'bg-gradient-to-br from-indigo-400 to-indigo-600',
      fg: 'text-white',
      Icon: Clock,
    },
    browser: {
      bg: 'bg-gradient-to-br from-sky-400 to-blue-600',
      fg: 'text-white',
      Icon: Globe,
    },
    notes: {
      bg: 'bg-gradient-to-br from-yellow-300 to-amber-400',
      fg: 'text-slate-900',
      Icon: NotebookPen,
    },
    calculator: {
      bg: 'bg-gradient-to-br from-violet-500 to-purple-700',
      fg: 'text-white',
      Icon: Calculator,
    },
  };

  const {bg, fg, Icon} = palette[appId];

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden shadow-md ring-1 ring-white/20 transition-transform duration-150 ${frameClass} ${bg}`}
    >
      <Icon className={`${iconClass} ${fg}`} aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent"
      />
    </div>
  );
};
