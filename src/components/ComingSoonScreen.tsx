import React from 'react';
import {ZosLogo} from './ZosLogo';

export const ComingSoonScreen: React.FC = () => {
  return (
    <main
      aria-label="XZNOS Coming Soon"
      className="animate-zos-screen2-enter relative flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#03050A] px-6 py-10 pb-[max(2.25rem,env(safe-area-inset-bottom))] pt-[max(2.25rem,env(safe-area-inset-top))]"
    >
      {/* Subtle animated electric blue & violet background lighting (GPU-composited) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="animate-zos-aurora-blue absolute -top-[18%] left-1/2 h-[65vh] w-[95vw] max-w-[920px] -translate-x-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(37, 99, 235, 0.22) 0%, rgba(56, 189, 248, 0.11) 38%, rgba(3, 5, 10, 0) 72%)',
          }}
        />

        <div
          className="animate-zos-aurora-violet absolute -bottom-[22%] left-1/2 h-[62vh] w-[92vw] max-w-[880px] -translate-x-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(124, 58, 237, 0.2) 0%, rgba(99, 102, 241, 0.09) 42%, rgba(3, 5, 10, 0) 74%)',
          }}
        />

        <div
          className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[580px] sm:w-[580px]"
          style={{
            background:
              'radial-gradient(circle, rgba(59, 130, 246, 0.09) 0%, rgba(124, 58, 237, 0.05) 45%, rgba(3, 5, 10, 0) 72%)',
          }}
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, transparent 42%, rgba(0, 0, 0, 0.72) 100%)',
          }}
        />
      </div>

      {/* Center Hero Announcement */}
      <section className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
        <div className="animate-zos-hero-logo">
          <ZosLogo variant="hero" animate={false} />
        </div>

        <h1 className="animate-zos-hero-heading mt-8 text-[clamp(2rem,6vw,3.5rem)] font-semibold leading-[1.08] tracking-[0.22em] text-slate-50 [text-wrap:balance] sm:mt-10 sm:tracking-[0.26em]">
          COMING SOON
        </h1>

        <p className="animate-zos-hero-subtitle mt-4 max-w-md text-[15px] font-light leading-relaxed tracking-[0.04em] text-slate-300/90 sm:mt-5 sm:text-lg">
          A New Digital Experience Is Coming.
        </p>
      </section>
    </main>
  );
};
