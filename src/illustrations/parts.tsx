import type { CSSProperties, ReactNode } from 'react';

/** Khung vẽ chung: mọi hình minh họa dùng hệ tọa độ 320 x 200. */
export function Scene({ title, children }: { title: string; children: ReactNode }) {
  return (
    <svg className="illus" viewBox="0 0 320 200" role="img" aria-label={title}>
      {children}
    </svg>
  );
}

/**
 * Thời điểm cho một lớp chuyển động: at(1.2) nghĩa là bắt đầu sau 1,2 giây.
 * Tham số thứ hai là thời lượng (giây). `extra` để truyền thêm biến như --from.
 */
export function at(delay: number, duration?: number, extra?: Record<string, string>): CSSProperties {
  return {
    ['--d' as string]: `${delay}s`,
    ...(duration === undefined ? {} : { ['--t' as string]: `${duration}s` }),
    ...extra,
  } as CSSProperties;
}

interface PersonProps {
  x: number;
  /** Tọa độ y của tâm đầu. Cả người cao khoảng 44 đơn vị tính từ đỉnh đầu. */
  y: number;
  mood?: 'happy' | 'sad' | 'flat';
  className?: string;
  style?: CSSProperties;
}

/** Hình người tối giản: đầu tròn và thân bo vai. Màu lấy từ `color` (dùng lớp c-*). */
export function Person({ x, y, mood, className, style }: PersonProps) {
  return (
    <g className={className} style={style}>
      <circle className="fill" cx={x} cy={y} r="9" />
      <path className="fill" d={`M${x - 14} ${y + 34}v-6a14 14 0 0 1 28 0v6z`} />
      {mood && (
        <path
          className="ln thin c-stage"
          d={
            mood === 'happy'
              ? `M${x - 4} ${y + 2}q4 4 8 0`
              : mood === 'sad'
                ? `M${x - 4} ${y + 4.5}q4 -4 8 0`
                : `M${x - 4} ${y + 3}h8`
          }
        />
      )}
    </g>
  );
}

interface BubbleProps {
  /** Tâm của bong bóng. */
  x: number;
  y: number;
  w: number;
  h?: number;
  text: string;
  /** Đuôi bong bóng chĩa xuống ở bên trái, bên phải, hoặc không có. */
  tail?: 'left' | 'right' | 'none';
  className?: string;
  style?: CSSProperties;
}

/** Bong bóng lời nói hoặc ý nghĩ ngắn. Chữ nên dưới 20 ký tự. */
export function Bubble({ x, y, w, h = 24, text, tail = 'left', className, style }: BubbleProps) {
  const left = x - w / 2;
  const top = y - h / 2;
  const tx = tail === 'left' ? left + 14 : left + w - 14;
  return (
    <g className={className} style={style}>
      <rect className="soft" x={left} y={top} width={w} height={h} rx={h / 2} />
      {tail !== 'none' && <path className="fill" opacity="0.5" d={`M${tx - 4} ${top + h}l4 7 4-7z`} />}
      <text className="mid" x={x} y={y + 4}>
        {text}
      </text>
    </g>
  );
}

interface ArrowProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  className?: string;
  style?: CSSProperties;
}

/** Mũi tên thẳng từ (x1, y1) tới (x2, y2). */
export function Arrow({ x1, y1, x2, y2, className, style }: ArrowProps) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = 7;
  const a = angle + Math.PI * 0.82;
  const b = angle - Math.PI * 0.82;
  const p = (n: number) => n.toFixed(1);
  return (
    <path
      className={`ln ${className ?? ''}`}
      style={style}
      d={`M${x1} ${y1}L${x2} ${y2}M${p(x2 + head * Math.cos(a))} ${p(y2 + head * Math.sin(a))}L${x2} ${y2}L${p(x2 + head * Math.cos(b))} ${p(y2 + head * Math.sin(b))}`}
    />
  );
}
