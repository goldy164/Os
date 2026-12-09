import React from 'react';
import {ZosWallpaperId} from '../../types/zos';

interface WallpaperLayerProps {
  wallpaper: ZosWallpaperId;
  customWallpaperUrl?: string | null;
}

export const XZNOS_WALLPAPER_SRC = './assets/aistudio/1796815842882_2eada0f2.jpg';
export const VICE_WALLPAPER_SRC = './assets/aistudio/c50739a3b02f4fad6420539aca8b7649_1b402915.jpg';

export const WallpaperLayer: React.FC<WallpaperLayerProps> = ({
  wallpaper,
  customWallpaperUrl,
}) => {
  if (wallpaper === 'xznos' || wallpaper === 'vice' || wallpaper === 'custom') {
    const src =
      wallpaper === 'custom' && customWallpaperUrl
        ? customWallpaperUrl
        : wallpaper === 'vice'
          ? VICE_WALLPAPER_SRC
          : XZNOS_WALLPAPER_SRC;
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0B1018]"
      >
        <img
          src={src}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(6, 10, 18, 0.28) 0%, rgba(6, 10, 18, 0.06) 45%, rgba(6, 10, 18, 0.34) 100%)',
          }}
        />
      </div>
    );
  }

  const palettes: Record<
    Exclude<ZosWallpaperId, 'xznos' | 'vice' | 'custom'>,
    {
      base: string;
      orb1: string;
      orb2: string;
      orb3: string;
    }
  > = {
    oneui: {
      base: 'linear-gradient(145deg, #312E81 0%, #1E40AF 48%, #0891B2 100%)',
      orb1: 'radial-gradient(circle, rgba(56, 189, 248, 0.42) 0%, rgba(37, 99, 235, 0.2) 45%, rgba(0, 0, 0, 0) 74%)',
      orb2: 'radial-gradient(circle, rgba(129, 140, 248, 0.42) 0%, rgba(79, 70, 229, 0.22) 46%, rgba(0, 0, 0, 0) 74%)',
      orb3: 'radial-gradient(circle, rgba(34, 211, 238, 0.36) 0%, rgba(14, 116, 144, 0.2) 48%, rgba(0, 0, 0, 0) 76%)',
    },
    aurora: {
      base: 'linear-gradient(155deg, #0E173A 0%, #1F1854 38%, #36185B 72%, #14193D 100%)',
      orb1: 'radial-gradient(circle, rgba(56, 189, 248, 0.5) 0%, rgba(59, 130, 246, 0.26) 42%, rgba(0, 0, 0, 0) 72%)',
      orb2: 'radial-gradient(circle, rgba(236, 72, 153, 0.46) 0%, rgba(168, 85, 247, 0.28) 45%, rgba(0, 0, 0, 0) 74%)',
      orb3: 'radial-gradient(circle, rgba(139, 92, 246, 0.48) 0%, rgba(37, 99, 235, 0.22) 48%, rgba(0, 0, 0, 0) 76%)',
    },
    sunset: {
      base: 'linear-gradient(160deg, #1E1348 0%, #4A1C5E 44%, #7A285B 76%, #24143B 100%)',
      orb1: 'radial-gradient(circle, rgba(251, 146, 60, 0.44) 0%, rgba(244, 63, 94, 0.26) 45%, rgba(0, 0, 0, 0) 74%)',
      orb2: 'radial-gradient(circle, rgba(232, 121, 249, 0.42) 0%, rgba(124, 58, 237, 0.24) 46%, rgba(0, 0, 0, 0) 74%)',
      orb3: 'radial-gradient(circle, rgba(56, 189, 248, 0.32) 0%, rgba(99, 102, 241, 0.18) 50%, rgba(0, 0, 0, 0) 76%)',
    },
  };

  const p = palettes[wallpaper] ?? palettes.oneui;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{background: p.base}}
    >
      <div
        className="animate-zos-wp-1 absolute -left-[20%] -top-[14%] h-[60%] w-[92%] rounded-full"
        style={{background: p.orb1}}
      />
      <div
        className="animate-zos-wp-2 absolute -right-[22%] top-[20%] h-[62%] w-[92%] rounded-full"
        style={{background: p.orb2}}
      />
      <div
        className="animate-zos-wp-3 absolute -bottom-[18%] -left-[10%] h-[56%] w-[92%] rounded-full"
        style={{background: p.orb3}}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(6, 10, 28, 0.2) 0%, rgba(6, 10, 28, 0.02) 40%, rgba(6, 10, 28, 0.22) 100%)',
        }}
      />
    </div>
  );
};
