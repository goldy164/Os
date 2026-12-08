import React from 'react';
import {ZosLogo} from './ZosLogo';

interface BootScreenProps {
  isExiting: boolean;
}

export const BootScreen: React.FC<BootScreenProps> = ({isExiting}) => {
  return (
    <main
      aria-label="XZNOS Startup"
      className={`fixed inset-0 z-20 flex h-[100dvh] w-full items-center justify-center bg-black px-6 transition-all duration-700 ease-out ${
        isExiting ? 'pointer-events-none scale-[1.03] opacity-0' : 'scale-100 opacity-100'
      }`}
    >
      <ZosLogo variant="boot" animate={true} />
    </main>
  );
};
