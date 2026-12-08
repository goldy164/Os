import {useEffect, useState} from 'react';
import {BootScreen} from './components/BootScreen';
import {ComingSoonScreen} from './components/ComingSoonScreen';

type ScreenPhase = 'boot' | 'transitioning' | 'coming-soon';

export default function App() {
  const [phase, setPhase] = useState<ScreenPhase>('boot');

  useEffect(() => {
    // 7-second startup sequence before transitioning smoothly to Coming Soon
    const startTransitionTimer = window.setTimeout(() => {
      setPhase('transitioning');
    }, 6850);

    const completeTransitionTimer = window.setTimeout(() => {
      setPhase('coming-soon');
    }, 7550);

    return () => {
      window.clearTimeout(startTransitionTimer);
      window.clearTimeout(completeTransitionTimer);
    };
  }, []);

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-black">
      {phase !== 'boot' && <ComingSoonScreen />}
      {phase !== 'coming-soon' && <BootScreen isExiting={phase === 'transitioning'} />}
    </div>
  );
}
