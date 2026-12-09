import React, {useEffect, useState} from 'react';
import {BrowserApp} from '../../apps/BrowserApp';
import {CalculatorApp} from '../../apps/CalculatorApp';
import {ClockApp} from '../../apps/ClockApp';
import {FilesApp} from '../../apps/FilesApp';
import {GalleryApp} from '../../apps/GalleryApp';
import {NotesApp} from '../../apps/NotesApp';
import {SettingsApp} from '../../apps/SettingsApp';
import {StoreApp} from '../../apps/StoreApp';
import {useSystemStatus} from '../../hooks/useSystemStatus';
import {DEFAULT_SETTINGS, loadSettings, saveSettings} from '../../storage/zosDb';
import {ZosAppId, ZosSettings} from '../../types/zos';
import {ZOS_APPS} from './AppIcon';
import {AppWindow} from './AppWindow';
import {HomeScreen} from './HomeScreen';
import {StatusBar} from './StatusBar';
import {WallpaperLayer} from './WallpaperLayer';

export const ZosShell: React.FC = () => {
  const status = useSystemStatus();
  const [settings, setSettings] = useState<ZosSettings>(DEFAULT_SETTINGS);
  const [activeApp, setActiveApp] = useState<ZosAppId | null>(null);

  useEffect(() => {
    let mounted = true;
    loadSettings().then((loaded) => {
      if (mounted) {
        setSettings(loaded);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Sync Tailwind dark class and browser theme-color meta tag
  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute(
        'content',
        activeApp
          ? settings.theme === 'dark'
            ? '#101319'
            : '#F4F6FA'
          : settings.wallpaper === 'vice'
            ? '#24143B'
            : settings.wallpaper === 'xznos' || settings.wallpaper === 'custom'
              ? '#0B1018'
              : '#312E81',
      );
    }
  }, [settings.theme, settings.wallpaper, activeApp]);

  const handleUpdateSettings = (next: ZosSettings) => {
    setSettings(next);
    void saveSettings(next);
  };

  const handleUnlockSecretWallpaper = () => {
    handleUpdateSettings({
      ...settings,
      secretWallpaperUnlocked: true,
      wallpaper: 'vice',
    });
  };

  const activeAppMeta = activeApp ? ZOS_APPS.find((item) => item.id === activeApp) : null;

  const renderAppContent = (appId: ZosAppId) => {
    switch (appId) {
      case 'gallery':
        return <GalleryApp />;
      case 'clock':
        return <ClockApp />;
      case 'calculator':
        return <CalculatorApp />;
      case 'notes':
        return <NotesApp />;
      case 'settings':
        return <SettingsApp settings={settings} onUpdateSettings={handleUpdateSettings} />;
      case 'files':
        return <FilesApp />;
      case 'browser':
        return <BrowserApp />;
      case 'store':
        return <StoreApp />;
    }
  };

  return (
    <div className="flex h-[100dvh] w-full items-center justify-center bg-[#090B0F] sm:p-4">
      {/* Portrait Smartphone Viewport Container */}
      <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#0B1018] sm:h-[min(92dvh,860px)] sm:max-w-[420px] sm:rounded-[38px] sm:border sm:border-white/15 sm:shadow-2xl">
        {/* Full-screen colorful animated wallpaper */}
        <WallpaperLayer
          wallpaper={settings.wallpaper}
          customWallpaperUrl={settings.customWallpaperDataUrl}
        />

        {/* Status Bar blends over wallpaper on Home, or adapts inside open apps */}
        <div
          className={
            activeApp
              ? 'relative z-30 bg-[#F4F6FA] dark:bg-[#101319]'
              : 'relative z-30 bg-transparent'
          }
        >
          <StatusBar status={status} overlayMode={!activeApp} />
        </div>

        {activeApp && activeAppMeta ? (
          <AppWindow title={activeAppMeta.name} onClose={() => setActiveApp(null)}>
            {renderAppContent(activeApp)}
          </AppWindow>
        ) : (
          <HomeScreen
            now={status.now}
            onOpenApp={setActiveApp}
            onUnlockSecretWallpaper={handleUnlockSecretWallpaper}
          />
        )}
      </div>
    </div>
  );
};
