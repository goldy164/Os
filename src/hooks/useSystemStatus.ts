import {useEffect, useState} from 'react';

interface BatteryManagerLike extends EventTarget {
  charging: boolean;
  level: number;
}

interface NetworkInformationLike extends EventTarget {
  type?: string;
  effectiveType?: string;
}

export interface SystemStatusState {
  now: Date;
  batteryLevel: number | null;
  batteryCharging: boolean | null;
  isOnline: boolean;
  connectionType: string | null;
  effectiveType: string | null;
}

export function useSystemStatus(): SystemStatusState {
  const [now, setNow] = useState<Date>(() => new Date());
  const [batteryLevel, setBatteryLevel] = useState<number | null>(null);
  const [batteryCharging, setBatteryCharging] = useState<boolean | null>(null);
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );
  const [connectionType, setConnectionType] = useState<string | null>(null);
  const [effectiveType, setEffectiveType] = useState<string | null>(null);

  // Real-time clock synced every second
  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  // Real Battery Status API (no fake values if unsupported)
  useEffect(() => {
    let batteryRef: BatteryManagerLike | null = null;
    let active = true;

    const updateBattery = () => {
      if (!active || !batteryRef) return;
      setBatteryLevel(Math.round(batteryRef.level * 100));
      setBatteryCharging(batteryRef.charging);
    };

    const nav = navigator as Navigator & {
      getBattery?: () => Promise<BatteryManagerLike>;
    };

    if (typeof nav.getBattery === 'function') {
      nav
        .getBattery()
        .then((battery) => {
          if (!active) return;
          batteryRef = battery;
          updateBattery();
          battery.addEventListener('levelchange', updateBattery);
          battery.addEventListener('chargingchange', updateBattery);
        })
        .catch(() => {
          if (!active) return;
          setBatteryLevel(null);
          setBatteryCharging(null);
        });
    }

    return () => {
      active = false;
      if (batteryRef) {
        batteryRef.removeEventListener('levelchange', updateBattery);
        batteryRef.removeEventListener('chargingchange', updateBattery);
      }
    };
  }, []);

  // Real Network & Online API (no fake signals if unsupported)
  useEffect(() => {
    const nav = navigator as Navigator & {
      connection?: NetworkInformationLike;
      mozConnection?: NetworkInformationLike;
      webkitConnection?: NetworkInformationLike;
    };

    const conn = nav.connection ?? nav.mozConnection ?? nav.webkitConnection ?? null;

    const syncNetwork = () => {
      setIsOnline(navigator.onLine);
      if (conn) {
        setConnectionType(typeof conn.type === 'string' ? conn.type : null);
        setEffectiveType(typeof conn.effectiveType === 'string' ? conn.effectiveType : null);
      } else {
        setConnectionType(null);
        setEffectiveType(null);
      }
    };

    syncNetwork();
    window.addEventListener('online', syncNetwork);
    window.addEventListener('offline', syncNetwork);
    conn?.addEventListener('change', syncNetwork);

    return () => {
      window.removeEventListener('online', syncNetwork);
      window.removeEventListener('offline', syncNetwork);
      conn?.removeEventListener('change', syncNetwork);
    };
  }, []);

  return {
    now,
    batteryLevel,
    batteryCharging,
    isOnline,
    connectionType,
    effectiveType,
  };
}
