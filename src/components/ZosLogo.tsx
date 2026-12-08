import React, {useId} from 'react';

interface ZosLogoProps {
  variant?: 'boot' | 'hero';
  animate?: boolean;
}

interface ShardDef {
  d: string;
  tx: string;
  ty: string;
  rot: string;
  tone: 'light' | 'blue' | 'violet';
}

interface SparkDef {
  cx: number;
  cy: number;
  r: number;
  sx: string;
  sy: string;
  color: string;
}

const Z_SHARDS: ShardDef[] = [
  {d: 'M 120 26 H 152 L 144 40 H 120 Z', tx: '-115px', ty: '-72px', rot: '-68deg', tone: 'light'},
  {d: 'M 152 26 H 182 L 172.1 40 H 144 Z', tx: '-18px', ty: '-105px', rot: '42deg', tone: 'light'},
  {d: 'M 182 26 H 200 L 190.1 40 H 172.1 Z', tx: '98px', ty: '-82px', rot: '78deg', tone: 'blue'},
  {d: 'M 172.1 40 H 190.1 L 179.6 55 H 161.6 Z', tx: '88px', ty: '-36px', rot: '-54deg', tone: 'blue'},
  {d: 'M 161.6 55 H 179.6 L 169 70 H 151 Z', tx: '48px', ty: '-12px', rot: '95deg', tone: 'violet'},
  {d: 'M 151 70 H 169 L 158.4 85 H 140.4 Z', tx: '-56px', ty: '18px', rot: '-88deg', tone: 'blue'},
  {d: 'M 140.4 85 H 158.4 L 147.9 100 H 129.9 Z', tx: '-94px', ty: '48px', rot: '64deg', tone: 'violet'},
  {d: 'M 129.9 100 H 147.9 L 138 114 H 120 Z', tx: '-110px', ty: '84px', rot: '-76deg', tone: 'blue'},
  {d: 'M 147.9 100 H 174 L 166 114 H 138 Z', tx: '12px', ty: '106px', rot: '52deg', tone: 'light'},
  {d: 'M 174 100 H 200 V 114 H 166 Z', tx: '112px', ty: '76px', rot: '-62deg', tone: 'light'},
];

const EXPLOSION_SPARKS: SparkDef[] = [
  {cx: 160, cy: 70, r: 2.4, sx: '-138px', sy: '-44px', color: '#38BDF8'},
  {cx: 160, cy: 70, r: 1.8, sx: '-96px', sy: '-92px', color: '#A78BFA'},
  {cx: 160, cy: 70, r: 2.2, sx: '-24px', sy: '-118px', color: '#E0F2FE'},
  {cx: 160, cy: 70, r: 2.0, sx: '54px', sy: '-108px', color: '#38BDF8'},
  {cx: 160, cy: 70, r: 2.5, sx: '124px', sy: '-62px', color: '#8B5CF6'},
  {cx: 160, cy: 70, r: 1.9, sx: '148px', sy: '-8px', color: '#60A5FA'},
  {cx: 160, cy: 70, r: 2.3, sx: '132px', sy: '58px', color: '#38BDF8'},
  {cx: 160, cy: 70, r: 1.8, sx: '76px', sy: '104px', color: '#C4B5FD'},
  {cx: 160, cy: 70, r: 2.1, sx: '-10px', sy: '118px', color: '#60A5FA'},
  {cx: 160, cy: 70, r: 2.4, sx: '-86px', sy: '96px', color: '#8B5CF6'},
  {cx: 160, cy: 70, r: 1.9, sx: '-142px', sy: '38px', color: '#E0F2FE'},
  {cx: 160, cy: 70, r: 1.7, sx: '-154px', sy: '-6px', color: '#38BDF8'},
  {cx: 160, cy: 70, r: 1.6, sx: '98px', sy: '-92px', color: '#E0F2FE'},
  {cx: 160, cy: 70, r: 1.6, sx: '-112px', sy: '68px', color: '#38BDF8'},
];

export const ZosLogo: React.FC<ZosLogoProps> = ({variant = 'boot', animate = true}) => {
  const uid = useId().replace(/:/g, '');
  const isHero = variant === 'hero';

  const zArmGrad = `zos-z-arm-${uid}`;
  const zBladeGrad = `zos-z-blade-${uid}`;
  const zShardLight = `zos-shard-light-${uid}`;
  const zShardBlue = `zos-shard-blue-${uid}`;
  const zShardViolet = `zos-shard-violet-${uid}`;
  const xznosWhiteGrad = `zos-xznos-white-${uid}`;
  const xznosZGrad = `zos-xznos-z-${uid}`;

  return (
    <div className="relative flex items-center justify-center">
      {/* Core detonation flash & shockwaves (only during boot explosion) */}
      {animate && (
        <>
          <div
            aria-hidden="true"
            className="animate-zos-flash-burst pointer-events-none absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-44 sm:w-44"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 255, 255, 0.9) 0%, rgba(56, 189, 248, 0.55) 32%, rgba(139, 92, 246, 0.25) 62%, rgba(0, 0, 0, 0) 78%)',
            }}
          />

          <div
            aria-hidden="true"
            className="animate-zos-shockwave-1 pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-400/70 shadow-[0_0_24px_rgba(56,189,248,0.45)] sm:h-48 sm:w-48"
          />

          <div
            aria-hidden="true"
            className="animate-zos-shockwave-2 pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-400/55 shadow-[0_0_22px_rgba(139,92,246,0.35)] sm:h-48 sm:w-48"
          />
        </>
      )}

      {/* Ambient electric blue & violet aura behind XZNOS */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ${
          isHero
            ? 'h-44 w-80 sm:h-52 sm:w-96'
            : 'h-36 w-72 sm:h-44 sm:w-88'
        } ${animate ? 'animate-zos-glow-ignite' : 'opacity-85'}`}
        style={{
          background:
            'radial-gradient(ellipse at 48% 50%, rgba(56, 189, 248, 0.3) 0%, rgba(59, 130, 246, 0.18) 40%, rgba(124, 58, 237, 0.16) 66%, rgba(0, 0, 0, 0) 78%)',
        }}
      />

      <div className="relative z-10">
        <svg
          viewBox="0 0 320 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="XZNOS"
          className={
            isHero
              ? 'h-28 w-auto max-w-[92vw] sm:h-36 md:h-40'
              : 'h-28 w-auto max-w-[92vw] sm:h-36'
          }
        >
          <defs>
            <linearGradient id={zArmGrad} x1="120" y1="26" x2="200" y2="114" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>

            <linearGradient id={zBladeGrad} x1="120" y1="26" x2="200" y2="114" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="52%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>

            <linearGradient id={zShardLight} x1="120" y1="26" x2="200" y2="114" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="100%" stopColor="#93C5FD" />
            </linearGradient>

            <linearGradient id={zShardBlue} x1="120" y1="26" x2="200" y2="114" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>

            <linearGradient id={zShardViolet} x1="120" y1="26" x2="200" y2="114" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>

            <linearGradient id={xznosWhiteGrad} x1="28" y1="48" x2="292" y2="92" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>

            <linearGradient id={xznosZGrad} x1="82" y1="48" x2="120" y2="92" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="52%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>

          {/* Boot-only Z charge-up and slow-motion explosion */}
          {animate && (
            <>
              {/* Solid Z that charges up with glowing fracture lines then detonates */}
              <g className="animate-zos-z-charge">
                <path d="M 120 26 H 200 L 190.1 40 H 120 Z" fill={`url(#${zArmGrad})`} />
                <path d="M 182 26 H 200 L 138 114 H 120 Z" fill={`url(#${zBladeGrad})`} />
                <path d="M 129.9 100 H 200 V 114 H 120 Z" fill={`url(#${zArmGrad})`} />

                {/* Glowing energy fractures before explosion */}
                <g className="animate-zos-fracture-glow" stroke="#38BDF8" strokeWidth="1.4">
                  <line x1="152" y1="26" x2="144" y2="40" />
                  <line x1="182" y1="26" x2="172.1" y2="40" />
                  <line x1="161.6" y1="55" x2="179.6" y2="55" />
                  <line x1="151" y1="70" x2="169" y2="70" />
                  <line x1="140.4" y1="85" x2="158.4" y2="85" />
                  <line x1="147.9" y1="100" x2="138" y2="114" />
                  <line x1="174" y1="100" x2="166" y2="114" />
                </g>
              </g>

              {/* 10 Exploding Z Shards flying outward slowly */}
              <g>
                {Z_SHARDS.map((shard, index) => (
                  <path
                    key={index}
                    d={shard.d}
                    fill={`url(#${
                      shard.tone === 'light'
                        ? zShardLight
                        : shard.tone === 'blue'
                          ? zShardBlue
                          : zShardViolet
                    })`}
                    className="animate-zos-shard-explode"
                    style={
                      {
                        '--tx': shard.tx,
                        '--ty': shard.ty,
                        '--rot': shard.rot,
                      } as React.CSSProperties
                    }
                  />
                ))}
              </g>

              {/* 14 Radiating Luminous Sparks */}
              <g>
                {EXPLOSION_SPARKS.map((spark, index) => (
                  <circle
                    key={index}
                    cx={spark.cx}
                    cy={spark.cy}
                    r={spark.r}
                    fill={spark.color}
                    className="animate-zos-spark-fly"
                    style={
                      {
                        '--sx': spark.sx,
                        '--sy': spark.sy,
                      } as React.CSSProperties
                    }
                  />
                ))}
              </g>
            </>
          )}

          {/* Final Brand Mark: XZNOS emerging after the Z explosion */}
          <g className={animate ? 'animate-zos-xznos-emerge' : ''}>
            {/* X */}
            <path
              d="M 31 51 L 61 89 M 61 51 L 31 89"
              stroke={`url(#${xznosWhiteGrad})`}
              strokeWidth="6.5"
              strokeLinecap="round"
            />

            {/* Z (highlighted in electric blue & violet) */}
            <path
              d="M 85 51 H 117 L 85 89 H 117"
              stroke={`url(#${xznosZGrad})`}
              strokeWidth="6.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* N */}
            <path
              d="M 141 89 V 51 L 173 89 V 51"
              stroke={`url(#${xznosWhiteGrad})`}
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* O */}
            <rect
              x="197.2"
              y="51.2"
              width="33.6"
              height="37.6"
              rx="14"
              stroke={`url(#${xznosWhiteGrad})`}
              strokeWidth="6.5"
            />

            {/* S */}
            <path
              d="M 288 55.5 C 285 52 280 51.2 272 51.2 C 261 51.2 255 55.2 255 60.5 C 255 66.2 261 69 272.5 70 C 284 71 290 74 290 79.8 C 290 85.8 283 88.8 272 88.8 C 263 88.8 257 86.5 254.5 82.8"
              stroke={`url(#${xznosWhiteGrad})`}
              strokeWidth="6.5"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>
    </div>
  );
};
