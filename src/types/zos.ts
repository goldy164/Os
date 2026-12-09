export type ZosAppId =
  | 'gallery'
  | 'files'
  | 'settings'
  | 'calculator'
  | 'notes'
  | 'browser'
  | 'store'
  | 'clock';

export type ZosTheme = 'dark' | 'light';

export type ZosWallpaperId = 'xznos' | 'oneui' | 'aurora' | 'sunset' | 'vice' | 'custom';

export interface ZosSettings {
  theme: ZosTheme;
  wallpaper: ZosWallpaperId;
  customWallpaperDataUrl?: string | null;
  secretWallpaperUnlocked?: boolean;
}

export interface ZosNote {
  id: string;
  title: string;
  content: string;
  updatedAt: number;
}

export interface SelectedFileItem {
  id: string;
  name: string;
  size: number;
  type: string;
  lastModified: number;
}
