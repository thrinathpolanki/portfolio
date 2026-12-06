export const FolderIcon = ({ back = "#3a9be0", front = "#7cc8fa", open = false }: { back?: string; front?: string; open?: boolean }) => (
  <svg viewBox="0 0 64 52" width="58" height="47" aria-hidden>
    <path d="M4 8a4 4 0 0 1 4-4h14l6 6h28a4 4 0 0 1 4 4v30a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill={back} />
    {open ? (
      <>
        <rect x="12" y="12" width="40" height="26" rx="3" fill="#fff" />
        <path d="M2 24a2 2 0 0 1 2-2h56a2 2 0 0 1 2 2l-5 24H7z" fill={front} />
      </>
    ) : (
      <path d="M4 18a2 2 0 0 1 2-2h52a2 2 0 0 1 2 2v26a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill={front} />
    )}
  </svg>
);
export const GlossHeart = ({ size = 48 }: { size?: number }) => (
  <svg viewBox="0 0 64 58" width={size} height={size * 0.9} aria-hidden>
    <defs>
      <radialGradient id="glossHeart" cx="35%" cy="28%" r="80%">
        <stop offset="0" stopColor="#7cc4ff" /><stop offset="0.45" stopColor="#1a8cf0" /><stop offset="1" stopColor="#0b4fa8" />
      </radialGradient>
    </defs>
    <path d="M32 56C10 40 2 28 2 17 2 8 9 2 17 2c6 0 11 3 15 9C36 5 41 2 47 2c8 0 15 6 15 15 0 11-8 23-30 39z" fill="url(#glossHeart)" />
    <ellipse cx="19" cy="16" rx="8" ry="5" transform="rotate(-25 19 16)" fill="#fff" opacity="0.55" />
  </svg>
);
export const FileIcon = () => (
  <svg viewBox="0 0 48 60" width="44" height="56" aria-hidden>
    <path d="M4 4a3 3 0 0 1 3-3h24l13 13v42a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="#fff" stroke="#cfd0cc" />
    <path d="M31 1v10a3 3 0 0 0 3 3h10z" fill="#e6e6e3" />
    <path d="M11 26h26M11 33h26M11 40h18" stroke="#c9c9c5" strokeWidth="2" />
  </svg>
);
export const PdfIcon = () => (
  <svg viewBox="0 0 48 60" width="44" height="56" aria-hidden>
    <path d="M4 4a3 3 0 0 1 3-3h24l13 13v42a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="#fff" stroke="#cfd0cc" />
    <path d="M31 1v10a3 3 0 0 0 3 3h10z" fill="#e6e6e3" />
    <rect x="9" y="26" width="30" height="14" rx="2" fill="#e5383b" />
    <text x="24" y="37" fontSize="10" fontWeight="700" fill="#fff" textAnchor="middle" fontFamily="Arial">PDF</text>
  </svg>
);
export function Pixel({ rows, colors, px = 8 }: { rows: string[]; colors: Record<string, string>; px?: number }) {
  return (
    <svg width={rows[0].length * px} height={rows.length * px} viewBox={`0 0 ${rows[0].length} ${rows.length}`} shapeRendering="crispEdges" aria-hidden>
      {rows.flatMap((r, y) => [...r].map((c, x) => (colors[c] ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={colors[c]} /> : null)))}
    </svg>
  );
}
export const HEART = [".xx.xx.", "xxxxxxx", "xxxxxxx", ".xxxxx.", "..xxx..", "...x..."];
export const STAR = ["...x...", "...x...", "xxxxxxx", ".xxxxx.", "..xxx..", ".xx.xx.", "xx...xx"];
export const BOLT = ["...xxx", "..xxx.", ".xxx..", "xxxxxx", "..xxx.", ".xxx..", ".xx...", "xx...."];
