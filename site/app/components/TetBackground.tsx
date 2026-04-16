"use client";

const PETAL_COUNT = 24;
const SPARKLE_COUNT = 16;

const petals = Array.from({ length: PETAL_COUNT }, (_, i) => ({
  id: i,
  left: (i * 7 + 3) % 100,
  delay: (i * 0.8) % 12,
  duration: 14 + (i % 4),
  size: 6 + (i % 5),
  hue: 340 + (i % 25),
}));

const sparkles = Array.from({ length: SPARKLE_COUNT }, (_, i) => ({
  id: i,
  left: (i * 11 + 5) % 100,
  top: (i * 13 + 7) % 100,
  delay: (i * 0.5) % 3,
  size: 2 + (i % 2),
}));

export default function TetBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    >
      {/* Nền gradient Tết: đỏ cổ truyền → vàng gold */}
      <div
        className="absolute inset-0 opacity-95"
        style={{
          background:
            "linear-gradient(165deg, #1a0a0a 0%, #450a0a 25%, #7f1d1d 50%, #991b1b 75%, #0c0a09 100%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 100% 80% at 50% 0%, rgba(202,138,4,0.25) 0%, transparent 50%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 20% 80%, rgba(185,28,28,0.4) 0%, transparent 50%), radial-gradient(ellipse 60% 80% at 80% 70%, rgba(202,138,4,0.2) 0%, transparent 50%)",
        }}
      />

      {/* Hoa đào rơi (petals) */}
      <div className="absolute inset-0">
        {petals.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full blur-[0.5px]"
            style={{
              left: `${p.left}%`,
              width: p.size,
              height: p.size * 1.4,
              background: `linear-gradient(135deg, hsl(${p.hue}, 70%, 75%) 0%, hsl(${p.hue}, 60%, 65%) 100%)`,
              boxShadow: `0 0 ${p.size}px hsl(${p.hue}, 60%, 70%)`,
              animation: `tet-fall ${p.duration}s ease-in-out infinite`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Hạt vàng lấp lánh */}
      <div className="absolute inset-0">
        {sparkles.map((s) => (
          <div
            key={s.id}
            className="absolute rounded-full bg-amber-300"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              boxShadow: "0 0 6px rgba(251,191,36,0.8)",
              animation: "tet-sparkle 2.5s ease-in-out infinite",
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
