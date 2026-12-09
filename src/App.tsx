import {useEffect, useState} from 'react';
import {BootScreen} from './components/BootScreen';
import {ZosShell} from './components/os/ZosShell';

type StartupPhase = 'boot' | 'transitioning' | 'home';

export default function App() {
  const [phase, setPhase] = useState<StartupPhase>('boot');

  useEffect(() => {
    // Preserve existing 7-second ZOS boot sequence, then open ZOS Home Screen
    const startTransitionTimer = window.setTimeout(() => {
      setPhase('transitioning');
    }, 6850);

    const completeTransitionTimer = window.setTimeout(() => {
      setPhase('home');
    }, 7550);

    return () => {
      window.clearTimeout(startTransitionTimer);
      window.clearTimeout(completeTransitionTimer);
    };
  }, []);

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-black">
      {phase !== 'boot' && <ZosShell />}
      {phase !== 'home' && <BootScreen isExiting={phase === 'transitioning'} />}
    </div>
  );
}
