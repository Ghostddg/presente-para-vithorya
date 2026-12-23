const dust = [
  { left: "8%", top: "16%", size: 2, delay: "-3s", duration: "12s" },
  { left: "18%", top: "72%", size: 3, delay: "-8s", duration: "15s" },
  { left: "31%", top: "28%", size: 2, delay: "-5s", duration: "14s" },
  { left: "44%", top: "84%", size: 2, delay: "-11s", duration: "17s" },
  { left: "57%", top: "12%", size: 2, delay: "-7s", duration: "13s" },
  { left: "69%", top: "63%", size: 3, delay: "-2s", duration: "16s" },
  { left: "81%", top: "24%", size: 2, delay: "-10s", duration: "14s" },
  { left: "92%", top: "79%", size: 2, delay: "-6s", duration: "18s" },
];

const petals = [
  { left: "12%", delay: "-7s", duration: "22s", rotate: "28deg" },
  { left: "39%", delay: "-17s", duration: "27s", rotate: "-18deg" },
  { left: "73%", delay: "-11s", duration: "25s", rotate: "42deg" },
  { left: "89%", delay: "-23s", duration: "30s", rotate: "-35deg" },
];

export function AmbientScene() {
  return (
    <div className="ambient-scene" aria-hidden="true">
      <div className="ambient-glow" />
      <div className="ambient-grain" />
      {dust.map((particle) => (
        <span
          className="dust-particle"
          key={`${particle.left}-${particle.top}`}
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            animationDelay: particle.delay,
            animationDuration: particle.duration,
          }}
        />
      ))}
      {petals.map((petal) => (
        <span
          className="floating-petal"
          key={petal.left}
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            rotate: petal.rotate,
          }}
        />
      ))}
      <div className="ambient-vignette" />
    </div>
  );
}
