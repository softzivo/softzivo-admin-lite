import type { PartKind } from "@/lib/data";

const ring = (count: number, draw: (x: number, y: number, i: number) => React.ReactNode, radius: number) =>
  Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2;
    return draw(+(60 + Math.cos(a) * radius).toFixed(1), +(60 + Math.sin(a) * radius).toFixed(1), i);
  });

const art: Record<PartKind, { back: string; draw: React.ReactNode }> = {
  chain: {
    back: "#cfe3e4",
    draw: [0, 1, 2, 3].map((i) => (
      <g key={i} transform={`translate(${14 + i * 24} ${84 - i * 18}) rotate(-37)`}>
        <rect x="-4" y="-9" width="38" height="18" rx="9" fill={i % 2 ? "#0a6570" : "#5b7f95"} />
        <circle cx="5" r="4" fill="#cfe3e4" />
        <circle cx="25" r="4" fill="#cfe3e4" />
      </g>
    )),
  },
  brake: {
    back: "#f3ddd6",
    draw: (
      <>
        <circle cx="60" cy="60" r="38" fill="none" stroke="#a8412d" strokeWidth="13" />
        {ring(16, (x, y, i) => <circle key={i} cx={x} cy={y} r="2.6" fill="#f3ddd6" />, 38)}
        {ring(6, (x, y, i) => <line key={i} x1="60" y1="60" x2={x} y2={y} stroke="#a8412d" strokeWidth="6" />, 32)}
        <circle cx="60" cy="60" r="11" fill="#7d2d1e" />
      </>
    ),
  },
  tyre: {
    back: "#dfe6e9",
    draw: (
      <>
        <circle cx="60" cy="60" r="38" fill="none" stroke="#14252d" strokeWidth="14" />
        {ring(26, (x, y, i) => <circle key={i} cx={x} cy={y} r="2" fill="#5b7f95" />, 41)}
        <circle cx="60" cy="60" r="30" fill="none" stroke="#e0a030" strokeWidth="3" />
      </>
    ),
  },
  wheel: {
    back: "#d3e7e8",
    draw: (
      <>
        {ring(20, (x, y, i) => <line key={i} x1="60" y1="60" x2={x} y2={y} stroke="#456a80" strokeWidth="1.6" />, 40)}
        <circle cx="60" cy="60" r="41" fill="none" stroke="#0a6570" strokeWidth="7" />
        <circle cx="60" cy="60" r="8" fill="#0b3b43" />
      </>
    ),
  },
  pedal: {
    back: "#fbe9c8",
    draw: (
      <g transform="rotate(-18 60 60)">
        <rect x="26" y="34" width="56" height="52" rx="8" fill="#9a5b13" />
        <rect x="38" y="45" width="32" height="30" rx="4" fill="#fbe9c8" />
        <rect x="50" y="55" width="54" height="10" rx="4" fill="#14252d" />
        {[34, 54, 74].map((x) => (
          <g key={x} fill="#e0a030">
            <circle cx={x} cy="39" r="3" />
            <circle cx={x} cy="81" r="3" />
          </g>
        ))}
      </g>
    ),
  },
  light: {
    back: "#dedcec",
    draw: (
      <>
        <path d="M62 60 118 30v60z" fill="#e0a030" opacity=".45" />
        <rect x="18" y="44" width="42" height="32" rx="9" fill="#5d5a8a" />
        <path d="M56 40h10v40H56z" fill="#14252d" />
        <circle cx="33" cy="60" r="5" fill="#dedcec" />
      </>
    ),
  },
};

/** A small drawing of a part. Swap it for your own product photos. */
export function PartArt({ kind, className }: { kind: PartKind; className?: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={className} preserveAspectRatio="xMidYMid slice" style={{ background: art[kind].back }}>
      {art[kind].draw}
    </svg>
  );
}
