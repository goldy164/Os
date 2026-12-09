import React, {useRef, useState} from 'react';
import {ArrowLeft, ChevronRight, ImagePlus, Info, Monitor, Moon, Sun, Trash2} from 'lucide-react';
import {VICE_WALLPAPER_SRC, XZNOS_WALLPAPER_SRC} from '../components/os/WallpaperLayer';
import {isIndexedDbSupported} from '../storage/zosDb';
import {ZosSettings, ZosTheme, ZosWallpaperId} from '../types/zos';

interface SettingsAppProps {
  settings: ZosSettings;
  onUpdateSettings: (next: ZosSettings) => void;
}

const WALLPAPERS: {
  id: ZosWallpaperId;
  label: string;
  previewBg: string;
  imageSrc?: string;
}[] = [
  {
    id: 'xznos',
    label: 'XZNOS Silk',
    previewBg: '#0B1018',
    imageSrc: XZNOS_WALLPAPER_SRC,
  },
  {
    id: 'oneui',
    label: 'Cobalt Horizon',
    previewBg: 'linear-gradient(145deg, #312E81 0%, #1E40AF 48%, #0891B2 100%)',
  },
  {
    id: 'aurora',
    label: 'Aurora Bloom',
    previewBg: 'linear-gradient(135deg, #0E173A 0%, #3B82F6 38%, #A855F7 72%, #EC4899 100%)',
  },
  {
    id: 'sunset',
    label: 'Sunset Prism',
    previewBg: 'linear-gradient(135deg, #1E1348 0%, #7C3AED 40%, #EC4899 75%, #FB923C 100%)',
  },
];

const SECRET_WALLPAPER = {
  id: 'vice' as ZosWallpaperId,
  label: 'Vice VI',
  previewBg: '#24143B',
  imageSrc: VICE_WALLPAPER_SRC,
};

const MAX_WALLPAPER_DIMENSION = 1440;

async function compressWallpaperImage(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose a valid image file (PNG, JPG, WebP).');
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Could not decode the selected image.'));
      image.src = objectUrl;
    });

    const scale = Math.min(1, MAX_WALLPAPER_DIMENSION / Math.max(img.width, img.height, 1));
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Image processing is unavailable in this browser.');
    }

    ctx.drawImage(img, 0, 0, width, height);
    return canvas.toDataURL('image/jpeg', 0.85);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export const SettingsApp: React.FC<SettingsAppProps> = ({settings, onUpdateSettings}) => {
  const [showSystemInfo, setShowSystemInfo] = useState(false);
  const [isProcessingWallpaper, setIsProcessingWallpaper] = useState(false);
  const [wallpaperError, setWallpaperError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleThemeChange = (theme: ZosTheme) => {
    onUpdateSettings({...settings, theme});
  };

  const handleWallpaperChange = (wallpaper: ZosWallpaperId) => {
    setWallpaperError(null);
    onUpdateSettings({...settings, wallpaper});
  };

  const handleWallpaperUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) {
      return;
    }

    setWallpaperError(null);
    setIsProcessingWallpaper(true);
    try {
      const dataUrl = await compressWallpaperImage(file);
      onUpdateSettings({
        ...settings,
        wallpaper: 'custom',
        customWallpaperDataUrl: dataUrl,
      });
    } catch (err) {
      setWallpaperError(err instanceof Error ? err.message : 'Unable to load image.');
    } finally {
      setIsProcessingWallpaper(false);
    }
  };

  const handleRemoveCustomWallpaper = () => {
    setWallpaperError(null);
    onUpdateSettings({
      ...settings,
      customWallpaperDataUrl: null,
      wallpaper: settings.wallpaper === 'custom' ? 'xznos' : settings.wallpaper,
    });
  };

  if (showSystemInfo) {
    const screenSize =
      typeof window !== 'undefined'
        ? `${window.innerWidth} × ${window.innerHeight}`
        : 'Unavailable';

    return (
      <div className="flex flex-col gap-4 p-4">
        <button
          type="button"
          onClick={() => setShowSystemInfo(false)}
          className="flex min-h-[44px] w-fit cursor-pointer items-center gap-1.5 rounded-xl px-2 text-sm font-medium text-[#4F6FE8] hover:bg-slate-900/[0.04] dark:text-[#8DA9FF] dark:hover:bg-white/[0.05]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Settings</span>
        </button>

        <div className="overflow-hidden rounded-2xl border border-slate-900/[0.07] bg-white dark:border-white/[0.07] dark:bg-[#171B24]">
          <div className="border-b border-slate-900/[0.06] px-4 py-3.5 dark:border-white/[0.06]">
            <p className="text-xs text-slate-500 dark:text-slate-400">System Name</p>
            <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
              ZOS — Zeta Operating System
            </p>
          </div>

          <div className="border-b border-slate-900/[0.06] px-4 py-3.5 dark:border-white/[0.06]">
            <p className="text-xs text-slate-500 dark:text-slate-400">Version</p>
            <p className="font-mono-tech mt-0.5 text-sm font-medium text-slate-900 dark:text-slate-100">
              Pre-Alpha 0.3
            </p>
          </div>

          <div className="border-b border-slate-900/[0.06] px-4 py-3.5 dark:border-white/[0.06]">
            <p className="text-xs text-slate-500 dark:text-slate-400">Runtime Environment</p>
            <p className="mt-0.5 text-sm text-slate-800 dark:text-slate-200">
              Browser Web Application
            </p>
          </div>

          <div className="border-b border-slate-900/[0.06] px-4 py-3.5 dark:border-white/[0.06]">
            <p className="text-xs text-slate-500 dark:text-slate-400">Viewport Resolution</p>
            <p className="font-mono-tech mt-0.5 text-sm tabular-nums text-slate-800 dark:text-slate-200">
              {screenSize}
            </p>
          </div>

          <div className="px-4 py-3.5">
            <p className="text-xs text-slate-500 dark:text-slate-400">Local Persistence</p>
            <p className="mt-0.5 text-sm text-slate-800 dark:text-slate-200">
              {isIndexedDbSupported() ? 'IndexedDB + LocalStorage' : 'LocalStorage'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 p-4">
      {/* System Overview Header */}
      <div className="rounded-2xl border border-slate-900/[0.07] bg-white p-4 dark:border-white/[0.07] dark:bg-[#171B24]">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">ZOS</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Zeta Operating System</p>
          </div>
          <span className="font-mono-tech text-xs font-medium text-[#4F6FE8] dark:text-[#8DA9FF]">
            Pre-Alpha 0.3
          </span>
        </div>
      </div>

      {/* Theme Selection */}
      <div>
        <h4 className="mb-2.5 px-1 text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
          Theme
        </h4>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleThemeChange('dark')}
            className={`flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm font-medium transition-colors ${
              settings.theme === 'dark'
                ? 'border-[#8DA9FF] bg-[#8DA9FF]/15 text-[#4F6FE8] dark:text-[#8DA9FF]'
                : 'border-slate-900/[0.08] bg-white text-slate-700 hover:bg-slate-50 dark:border-white/[0.08] dark:bg-[#171B24] dark:text-slate-300'
            }`}
          >
            <Moon className="h-4 w-4" aria-hidden="true" />
            <span>Dark</span>
          </button>

          <button
            type="button"
            onClick={() => handleThemeChange('light')}
            className={`flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm font-medium transition-colors ${
              settings.theme === 'light'
                ? 'border-[#4F6FE8] bg-[#4F6FE8]/12 text-[#4F6FE8] dark:text-[#8DA9FF]'
                : 'border-slate-900/[0.08] bg-white text-slate-700 hover:bg-slate-50 dark:border-white/[0.08] dark:bg-[#171B24] dark:text-slate-300'
            }`}
          >
            <Sun className="h-4 w-4" aria-hidden="true" />
            <span>Light</span>
          </button>
        </div>
      </div>

      {/* Wallpaper Selection */}
      <div>
        <div className="mb-2.5 flex items-center justify-between px-1">
          <h4 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
            Wallpaper
          </h4>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleWallpaperUpload}
          className="hidden"
          aria-label="Upload custom wallpaper image"
        />

        <div className="grid grid-cols-2 gap-3">
          {(settings.secretWallpaperUnlocked ? [...WALLPAPERS, SECRET_WALLPAPER] : WALLPAPERS).map(
            (wp) => {
              const active = settings.wallpaper === wp.id;
              return (
                <button
                  key={wp.id}
                  type="button"
                  onClick={() => handleWallpaperChange(wp.id)}
                  className={`flex min-h-[76px] cursor-pointer flex-col items-start justify-between rounded-2xl border p-3 text-left transition-all ${
                    active
                      ? 'border-[#4F6FE8] ring-1 ring-[#4F6FE8] dark:border-[#8DA9FF] dark:ring-[#8DA9FF]'
                      : 'border-slate-900/[0.08] bg-white dark:border-white/[0.08] dark:bg-[#171B24]'
                  }`}
                >
                  {wp.imageSrc ? (
                    <img
                      src={wp.imageSrc}
                      alt={wp.label}
                      referrerPolicy="no-referrer"
                      className="h-8 w-full rounded-lg border border-white/10 object-cover object-center"
                    />
                  ) : (
                    <div
                      className="h-8 w-full rounded-lg border border-white/10"
                      style={{background: wp.previewBg}}
                    />
                  )}
                  <span className="mt-2 text-xs font-medium text-slate-800 dark:text-slate-200">
                    {wp.label}
                  </span>
                </button>
              );
            },
          )}

          {settings.customWallpaperDataUrl && (
            <div className="relative">
              <button
                type="button"
                onClick={() => handleWallpaperChange('custom')}
                className={`flex min-h-[76px] w-full cursor-pointer flex-col items-start justify-between rounded-2xl border p-3 text-left transition-all ${
                  settings.wallpaper === 'custom'
                    ? 'border-[#4F6FE8] ring-1 ring-[#4F6FE8] dark:border-[#8DA9FF] dark:ring-[#8DA9FF]'
                    : 'border-slate-900/[0.08] bg-white dark:border-white/[0.08] dark:bg-[#171B24]'
                }`}
              >
                <img
                  src={settings.customWallpaperDataUrl}
                  alt="Custom Photo"
                  referrerPolicy="no-referrer"
                  className="h-8 w-full rounded-lg border border-white/10 object-cover object-center"
                />
                <span className="mt-2 pr-8 text-xs font-medium text-slate-800 dark:text-slate-200">
                  Custom Photo
                </span>
              </button>
              <button
                type="button"
                onClick={handleRemoveCustomWallpaper}
                aria-label="Remove custom wallpaper"
                className="absolute bottom-1 right-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-rose-500/10 hover:text-rose-500 dark:text-slate-400 dark:hover:text-rose-400"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isProcessingWallpaper}
          className="mt-3 flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-[#4F6FE8]/45 bg-[#4F6FE8]/[0.06] px-4 py-3 text-sm font-medium text-[#4F6FE8] transition-colors hover:bg-[#4F6FE8]/[0.12] disabled:cursor-wait disabled:opacity-60 dark:border-[#8DA9FF]/40 dark:bg-[#8DA9FF]/[0.08] dark:text-[#8DA9FF] dark:hover:bg-[#8DA9FF]/[0.14]"
        >
          <ImagePlus className="h-4 w-4" aria-hidden="true" />
          <span>
            {isProcessingWallpaper
              ? 'Applying wallpaper...'
              : settings.customWallpaperDataUrl
                ? 'Change Custom Wallpaper'
                : 'Add Wallpaper'}
          </span>
        </button>

        {wallpaperError && (
          <p className="mt-2 px-1 text-xs text-rose-600 dark:text-rose-400" role="alert">
            {wallpaperError}
          </p>
        )}
      </div>

      {/* System Information Link */}
      <div>
        <h4 className="mb-2.5 px-1 text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
          About Device
        </h4>
        <button
          type="button"
          onClick={() => setShowSystemInfo(true)}
          className="flex min-h-[54px] w-full cursor-pointer items-center justify-between rounded-2xl border border-slate-900/[0.07] bg-white px-4 py-3 text-left transition-colors hover:border-[#8DA9FF]/40 dark:border-white/[0.07] dark:bg-[#171B24]"
        >
          <div className="flex items-center gap-3">
            <Info className="h-4 w-4 text-[#4F6FE8] dark:text-[#8DA9FF]" aria-hidden="true" />
            <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
              System Information
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </div>
        </button>
      </div>
    </div>
  );
};
