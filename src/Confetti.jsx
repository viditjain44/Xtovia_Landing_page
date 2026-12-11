import { useMemo } from 'react';

const COLORS = ['#ECE0E7', '#F2C9DB', '#A9D1F2', '#FFFFFF', '#E3A6C2', '#7FB8E6'];

// A one-time burst from the centre of its parent: pieces shoot up and out,
// then fall and flutter. Rendered behind the coupon.
export default function Confetti({ desktop }) {
  const pieces = useMemo(() => {
    const cfg = desktop
      ? { n: 130, vmin: 160, vrange: 300, xs: 1.6, fall: 380 }
      : { n: 80, vmin: 120, vrange: 220, xs: 0.9, fall: 380 };
    let s = 17;
    const rnd = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
    return Array.from({ length: cfg.n }, (_, i) => {
      const a = ((-90 + (rnd() - 0.5) * 230) * Math.PI) / 180;
      const v = cfg.vmin + rnd() * cfg.vrange;
      const kind = rnd();
      let w, h, r;
      if (kind < 0.45) { w = 5; h = 12 + Math.round(rnd() * 6); r = '2px'; }
      else if (kind < 0.8) { w = 8 + Math.round(rnd() * 3); h = w; r = '2px'; }
      else { w = 7 + Math.round(rnd() * 3); h = w; r = '50%'; }
      const wave = i % 3 === 0 ? 0.55 : 0.25;
      return {
        outer: {
          width: w,
          height: h,
          marginLeft: -w / 2,
          marginTop: -h / 2,
          '--dx': `${Math.round(Math.cos(a) * v * cfg.xs)}px`,
          '--dy': `${Math.round(Math.sin(a) * v)}px`,
          '--fall': `${Math.round(cfg.fall + rnd() * 240)}px`,
          '--drift': `${Math.round((rnd() - 0.5) * 180)}px`,
          '--rot': `${Math.round((rnd() - 0.5) * 1440)}deg`,
          animationDuration: `${(2.8 + rnd() * 1.4).toFixed(2)}s`,
          animationDelay: `${(wave + rnd() * 0.18).toFixed(2)}s`,
        },
        inner: {
          background: COLORS[i % COLORS.length],
          borderRadius: r,
          animationDuration: `${(0.5 + rnd() * 0.8).toFixed(2)}s`,
        },
      };
    });
  }, [desktop]);

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p, i) => (
        <div key={i} className="confetti-piece" style={p.outer}>
          <div className="confetti-flip" style={p.inner} />
        </div>
      ))}
    </div>
  );
}
