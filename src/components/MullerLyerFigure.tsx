interface Props {
  /** Độ dài đoạn trên (đuôi chĩa ra ngoài), theo đơn vị của viewBox. */
  top: number;
  /** Độ dài đoạn dưới (đầu mũi tên chĩa vào trong). */
  bottom: number;
  /** Ẩn các nét xiên để lộ ra hai đoạn thẳng trần. */
  bare?: boolean;
  /** Hiện hai đường gióng theo hai đầu của đoạn trên. */
  guides?: boolean;
  title: string;
}

const W = 320;
const FIN = 22;

function Line({ y, len, outward, bare }: { y: number; len: number; outward: boolean; bare?: boolean }) {
  const x1 = (W - len) / 2;
  const x2 = x1 + len;
  const d = outward ? -FIN : FIN;
  return (
    <g>
      <path d={`M${x1} ${y}H${x2}`} />
      <path
        className="fin"
        opacity={bare ? 0 : 1}
        d={`M${x1 + d} ${y - FIN}L${x1} ${y}L${x1 + d} ${y + FIN}M${x2 - d} ${y - FIN}L${x2} ${y}L${x2 - d} ${y + FIN}`}
      />
    </g>
  );
}

export function MullerLyerFigure({ top, bottom, bare, guides, title }: Props) {
  const gx1 = (W - top) / 2;
  const gx2 = gx1 + top;
  return (
    <svg
      className="ml-svg"
      viewBox={`0 0 ${W} 170`}
      role="img"
      aria-label={title}
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path className="guide" strokeWidth="2" opacity={guides ? 1 : 0} d={`M${gx1} 14V156M${gx2} 14V156`} />
      <Line y={48} len={top} outward bare={bare} />
      <Line y={122} len={bottom} outward={false} bare={bare} />
    </svg>
  );
}
