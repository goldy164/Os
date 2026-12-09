import React from 'react';
import {Battery, BatteryCharging, Signal, Wifi, WifiOff} from 'lucide-react';
import {SystemStatusState} from '../../hooks/useSystemStatus';

interface StatusBarProps {
  status: SystemStatusState;
  overlayMode?: boolean;
}

export const StatusBar: React.FC<StatusBarProps> = ({status, overlayMode = true}) => {
  const formattedTime = status.now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const isWifi = status.connectionType === 'wifi';
  const networkLabel = !status.isOnline
    ? 'Offline'
    : status.effectiveType
      ? status.effectiveType.toUpperCase()
      : 'Online';

  const textClass = overlayMode
    ? 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]'
    : 'text-slate-800 dark:text-slate-100';

  const subTextClass = overlayMode
    ? 'text-white/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]'
    : 'text-slate-600 dark:text-slate-300';

  return (
    <header
      aria-label="System Status Bar"
      className={`relative z-30 flex h-11 w-full shrink-0 items-center justify-between px-5 pt-[env(safe-area-inset-top)] text-xs font-semibold ${textClass}`}
    >
      {/* Left: Live Time */}
      <time
        dateTime={status.now.toISOString()}
        className="font-mono-tech tabular-nums tracking-wide"
      >
        {formattedTime}
      </time>

      {/* Right: Labeled Network, Wi-Fi & Battery Indicators */}
      <div className={`flex items-center gap-3 text-[11px] font-medium ${subTextClass}`}>
        <div
          className="flex items-center gap-1"
          title={status.isOnline ? `Network: ${networkLabel}` : 'Offline'}
        >
          <Signal className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-mono-tech text-[10px] tabular-nums">
            {status.isOnline ? (status.effectiveType ? status.effectiveType.toUpperCase() : 'NET') : 'OFF'}
          </span>
        </div>

        <div
          className="flex items-center gap-1"
          title={
            !status.isOnline
              ? 'Wi-Fi Offline'
              : isWifi
                ? 'Wi-Fi Connected'
                : 'Wi-Fi Indicator'
          }
        >
          {!status.isOnline ? (
            <WifiOff className="h-3.5 w-3.5 opacity-60" aria-label="Offline" />
          ) : (
            <Wifi
              className={`h-3.5 w-3.5 ${isWifi ? 'opacity-100' : 'opacity-80'}`}
              aria-label="Wi-Fi"
            />
          )}
          <span className="text-[10px] tracking-tight">Wi-Fi</span>
        </div>

        <div
          className="flex items-center gap-1"
          title={
            status.batteryLevel !== null
              ? `Battery ${status.batteryLevel}%${status.batteryCharging ? ' (Charging)' : ''}`
              : 'Battery status unavailable'
          }
        >
          {status.batteryCharging ? (
            <BatteryCharging className="h-4 w-4 text-cyan-300" aria-hidden="true" />
          ) : (
            <Battery className="h-4 w-4" aria-hidden="true" />
          )}
          <span className="font-mono-tech text-[10px] tabular-nums">
            {status.batteryLevel !== null ? `${status.batteryLevel}%` : '--'}
          </span>
        </div>
      </div>
    </header>
  );
};
