export function AuroraBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden medprev-aurora-canvas"
      aria-hidden="true"
    >
      {/* Primary luminous green aurora bloom (top-left to center) */}
      <div
        className="animate-aurora-a absolute -top-[18%] -left-[18%] h-[68vh] w-[85vw] max-w-[780px] rounded-full blur-[90px]"
        style={{
          background:
            'radial-gradient(circle at 40% 40%, rgba(66, 214, 107, 0.34) 0%, rgba(22, 171, 82, 0.16) 45%, transparent 75%)',
        }}
      />

      {/* Secondary lime-green specular aurora drift (mid-right) */}
      <div
        className="animate-aurora-b absolute top-[26%] -right-[22%] h-[62vh] w-[78vw] max-w-[700px] rounded-full blur-[100px]"
        style={{
          background:
            'radial-gradient(circle at 55% 45%, rgba(180, 245, 60, 0.19) 0%, rgba(66, 214, 107, 0.14) 42%, transparent 76%)',
        }}
      />

      {/* Deep bottom emerald ambient bounce for Skale signature stage */}
      <div
        className="animate-aurora-a absolute -bottom-[16%] left-[10%] h-[52vh] w-[85vw] max-w-[740px] rounded-full blur-[95px]"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(22, 171, 82, 0.28) 0%, rgba(0, 92, 50, 0.18) 50%, transparent 78%)',
          animationDelay: '-6s',
        }}
      />

      {/* Subtle architectural refraction arcs (purely atmospheric, ultra-low contrast) */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.14]"
        viewBox="0 0 600 1200"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="medprevArcA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B4F53C" stopOpacity="0" />
            <stop offset="48%" stopColor="#42D66B" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#D9FFDF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="medprevArcB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D9FFDF" stopOpacity="0" />
            <stop offset="50%" stopColor="#B4F53C" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#16AB52" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-60 440 C 140 340, 440 520, 660 390"
          stroke="url(#medprevArcA)"
          strokeWidth="1"
        />
        <path
          d="M-40 780 C 190 690, 410 880, 650 720"
          stroke="url(#medprevArcB)"
          strokeWidth="0.9"
        />
      </svg>

      {/* Soft out-of-focus luminous orbs */}
      <div
        className="animate-orb-float absolute top-[44%] left-[12%] h-20 w-20 rounded-full blur-2xl"
        style={{ background: 'rgba(180, 245, 60, 0.14)' }}
      />
      <div
        className="animate-orb-float absolute top-[68%] right-[14%] h-24 w-24 rounded-full blur-2xl"
        style={{
          background: 'rgba(66, 214, 107, 0.16)',
          animationDelay: '-5s',
        }}
      />
    </div>
  );
}
