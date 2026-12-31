import type { ComponentType, CSSProperties } from 'react';
import { Arrow, Bubble, Person, Scene, at } from './parts';

const bold: CSSProperties = { strokeWidth: 3.5 };

/**
 * Đường cong quên lãng: đường đỏ tụt dốc khi không ôn.
 * Đường xanh được kéo lên lại ở mỗi lần ôn, và sau mỗi lần thì dốc thoải hơn.
 */
function DuongCongQuen() {
  const reviews = [
    { x: 84, t: 2.3 },
    { x: 150, t: 3.4 },
    { x: 232, t: 4.4 },
  ];
  return (
    <Scene title="Biểu đồ trí nhớ theo thời gian. Đường không ôn tụt nhanh về gần đáy. Đường ôn cách quãng được kéo lên lại sau mỗi lần ôn và mỗi lần lại giảm chậm hơn.">
      <path className="ln c-muted" d="M36 22V168H306" />
      <text className="t-sm end c-muted" x="30" y="34">
        nhớ
      </text>
      <text className="t-sm end c-muted" x="306" y="186">
        thời gian
      </text>

      {/* Không ôn: quên nhanh rồi chậm dần */}
      <path
        className="ln c-red a-draw"
        pathLength="1"
        style={{ ...at(0.3, 1.2), ...bold }}
        d="M36 30C60 120 120 150 300 158"
      />
      <text className="end c-red a-fade" style={at(1.5)} x="304" y="146">
        không ôn
      </text>

      {/* Ôn cách quãng: mỗi lần ôn kéo trí nhớ lên lại, lần sau quên chậm hơn */}
      <path
        className="ln c-green a-draw"
        pathLength="1"
        style={{ ...at(2.1, 3.2), ...bold }}
        d="M84 109V30C104 70 130 88 150 92V30C180 52 210 62 232 66V30C262 40 285 46 302 48"
      />
      {reviews.map((r, i) => (
        <g key={r.x} className="c-green a-pop" style={at(r.t)}>
          <circle className="fill" cx={r.x} cy="30" r="5.5" />
          <text className="mid" x={r.x + 16} y="22">
            ôn {i + 1}
          </text>
        </g>
      ))}
      <text className="end c-green a-fade" style={at(5.4)} x="304" y="92">
        ôn cách quãng
      </text>
    </Scene>
  );
}

/**
 * Hiệu ứng tự kiểm tra (Roediger & Karpicke, 2006): hai cụm cột.
 * Sau 5 phút đọc lại nhỉnh hơn (81% so với 75%), sau một tuần tự nhớ lại thắng (56% so với 42%).
 */
function TuKiemTra() {
  const base = 160;
  const h = (pct: number) => pct * 1.2;
  const groups = [
    { label: 'sau 5 phút', x: 52, reread: 81, recall: 75, t: 0.5 },
    { label: 'sau 1 tuần', x: 190, reread: 42, recall: 56, t: 2.6 },
  ];
  return (
    <Scene title="Hai cụm cột so sánh lượng kiến thức còn nhớ. Sau 5 phút, nhóm đọc lại nhớ 81 phần trăm, nhóm tự nhớ lại 75 phần trăm. Sau một tuần, nhóm đọc lại còn 42 phần trăm, nhóm tự nhớ lại còn 56 phần trăm.">
      <g className="a-fade" style={at(0)}>
        <rect className="fill c-blue" x="58" y="12" width="13" height="13" rx="3" />
        <text x="77" y="23">
          đọc lại
        </text>
        <rect className="fill c-yellow" x="172" y="12" width="13" height="13" rx="3" />
        <text x="191" y="23">
          tự nhớ lại
        </text>
      </g>
      <path className="ln c-muted" d={`M32 ${base}H288`} />
      {groups.map((g) => (
        <g key={g.label}>
          <rect
            className="fill c-blue a-grow-y"
            style={at(g.t, 0.8)}
            x={g.x}
            y={base - h(g.reread)}
            width="36"
            height={h(g.reread)}
            rx="4"
          />
          <rect
            className="fill c-yellow a-grow-y"
            style={at(g.t + 0.3, 0.8)}
            x={g.x + 42}
            y={base - h(g.recall)}
            width="36"
            height={h(g.recall)}
            rx="4"
          />
          <text className="mid c-blue a-fade" style={at(g.t + 0.9)} x={g.x + 18} y={base - h(g.reread) - 6}>
            {g.reread}%
          </text>
          <text className="mid c-yellow a-fade" style={at(g.t + 1.2)} x={g.x + 60} y={base - h(g.recall) - 6}>
            {g.recall}%
          </text>
          <text className="mid c-muted a-fade" style={at(g.t)} x={g.x + 39} y={base + 19}>
            {g.label}
          </text>
        </g>
      ))}
      <g className="c-yellow a-rise" style={at(4.6)}>
        <text className="mid" x="250" y="62">
          nhớ lâu hơn
        </text>
        <path className="ln thin" d="M250 68v8" />
      </g>
    </Scene>
  );
}

/**
 * Trí nhớ làm việc: mười chữ số rời vượt quá sức chứa nên sáu số cuối mờ đi.
 * Gom thành ba cụm thì cả dãy nằm vừa khay bốn chỗ, còn dư một chỗ.
 */
function TriNhoLamViec() {
  const digits = '0912345678'.split('');
  const chunks = ['0912', '345', '678'];
  const slotX = (k: number) => 16 + k * 72;
  return (
    <Scene title="Hàng trên là mười chữ số rời, sáu số cuối mờ đi vì quá tải. Hàng dưới là một khay bốn chỗ: ba cụm 0912, 345, 678 nằm gọn trong ba chỗ, chỗ thứ tư còn trống.">
      <text className="a-fade" style={at(0)} x="16" y="24">
        10 số rời
      </text>
      {digits.map((digit, i) => {
        const cx = 28 + i * 29.3;
        const body = (
          <g className="a-pop" style={at(0.2 + i * 0.14)}>
            <circle className="soft" cx={cx} cy="52" r="12.5" />
            <text className="t-lg mid" x={cx} y="57.5">
              {digit}
            </text>
          </g>
        );
        return i < 4 ? (
          <g key={i}>{body}</g>
        ) : (
          <g key={i} className="a-dim" style={at(2.0, 0.6)}>
            {body}
          </g>
        );
      })}
      <text className="end c-red a-fade" style={at(2.2)} x="304" y="24">
        quá tải: rơi mất 6 số
      </text>

      {/* Khay bốn chỗ của trí nhớ làm việc */}
      {[0, 1, 2, 3].map((k) => (
        <rect
          key={k}
          className="ln thin dash c-muted a-fade"
          style={at(0)}
          x={slotX(k)}
          y="114"
          width="64"
          height="48"
          rx="10"
        />
      ))}
      <text className="c-yellow a-fade" style={at(3.0)} x="16" y="104">
        gom thành 3 cụm
      </text>
      {chunks.map((chunk, k) => (
        <g key={chunk} className="c-yellow a-drop" style={at(3.4 + k * 0.45)}>
          <rect className="soft" x={slotX(k) + 5} y="120" width="54" height="36" rx="8" />
          <text className="t-lg mid" x={slotX(k) + 32} y="144">
            {chunk}
          </text>
        </g>
      ))}
      <text className="t-sm mid c-muted a-fade" style={at(5.0)} x={slotX(3) + 32} y="142">
        còn trống
      </text>
      <text className="t-sm mid c-muted a-fade" style={at(0)} x="160" y="182">
        trí nhớ làm việc: khoảng 4 chỗ
      </text>
    </Scene>
  );
}

/** Nối các điểm thành một đường cong mềm (Catmull-Rom chuyển sang Bézier). */
function smooth(pts: [number, number][]): string {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(i + 2, pts.length - 1)];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += `C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return d;
}

/**
 * Hiệu ứng vị trí: mười hai cột theo thứ tự xuất hiện của từ.
 * Cột mọc lần lượt, rồi đường cong chữ U nối các đỉnh: cao ở đầu, cao nhất ở cuối, trũng ở giữa.
 */
function ViTriChuoi() {
  const base = 166;
  const recall = [70, 55, 42, 33, 28, 25, 25, 27, 33, 48, 72, 92];
  const x = (i: number) => 30 + i * 22;
  const top = (pct: number) => base - pct * 1.2;
  const tone = (i: number) => (i < 3 ? 'c-yellow' : i > 8 ? 'c-green' : 'c-muted');
  const curve = smooth(recall.map((pct, i) => [x(i) + 8, Number(top(pct).toFixed(1))]));
  return (
    <Scene title="Mười hai cột cho thấy tỷ lệ nhớ theo vị trí của từ trong danh sách. Ba cột đầu cao, ba cột cuối cao nhất, các cột ở giữa thấp, tạo thành hình chữ U.">
      <path className="ln c-muted" d={`M24 ${base}H296`} />
      {recall.map((pct, i) => (
        <rect
          key={i}
          className={`fill ${tone(i)} a-grow-y`}
          style={at(0.2 + i * 0.18, 0.45)}
          x={x(i)}
          y={top(pct)}
          width="16"
          height={pct * 1.2}
          rx="3"
        />
      ))}
      <path className="ln a-draw" pathLength="1" style={{ ...at(2.8, 1.2), ...bold }} d={curve} />
      <text className="t-sm c-muted a-fade" style={at(0)} x="30" y="184">
        từ đầu tiên
      </text>
      <text className="t-sm end c-muted a-fade" style={at(0)} x="288" y="184">
        từ cuối cùng
      </text>
      <text className="c-yellow a-fade" style={at(4.1)} x="30" y="66">
        đầu: nhớ tốt
      </text>
      <text className="end c-green a-fade" style={at(4.6)} x="290" y="42">
        cuối: nhớ nhất
      </text>
      <text className="mid c-muted a-fade" style={at(5.1)} x="160" y="110">
        giữa: mờ nhất
      </text>
    </Scene>
  );
}

function Car({ x, y, style }: { x: number; y: number; style?: CSSProperties }) {
  return (
    <g className="a-slide" style={style}>
      <path className="fill" d={`M${x + 9} ${y + 2}l5-11h18l5 11z`} />
      <rect className="fill" x={x} y={y} width="46" height="15" rx="5" />
      <circle className="fill" cx={x + 11} cy={y + 16} r="5.5" />
      <circle className="fill" cx={x + 35} cy={y + 16} r="5.5" />
    </g>
  );
}

/**
 * Ký ức giả (Loftus & Palmer, 1974): cùng một vụ va chạm, hai cách hỏi.
 * Hỏi "chạm vào nhau" thì nhớ 51 km/h. Hỏi "đâm nát vào nhau" thì nhớ 65 km/h và "thấy" cả kính vỡ.
 */
function KyUcGia() {
  return (
    <Scene title="Hai chiếc xe va vào nhau. Hỏi bằng chữ chạm vào nhau, người xem nhớ tốc độ 51 kilômét một giờ. Hỏi bằng chữ đâm nát vào nhau, họ nhớ 65 kilômét một giờ và nhớ ra cả kính vỡ không hề có.">
      <Car x={110} y={38} style={at(0.2, 0.8, { '--from': '-80px' })} />
      <Car x={164} y={38} style={at(0.2, 0.8, { '--from': '80px' })} />
      <path className="ln c-yellow a-pop" style={at(1.0)} d="M160 30v-12M151 32l-7-8M169 32l7-8" />

      {/* Cách hỏi nhẹ */}
      <g className="a-fade" style={at(1.7)}>
        <Arrow className="thin c-muted" x1={138} y1={66} x2={106} y2={78} />
        <Bubble className="c-blue" x={82} y={96} w={136} text={'"chạm vào nhau?"'} tail="none" />
      </g>
      <text className="t-xl mid c-blue a-pop" style={at(2.5)} x="82" y="146">
        51 km/h
      </text>

      {/* Cách hỏi mạnh */}
      <g className="a-fade" style={at(3.3)}>
        <Arrow className="thin c-muted" x1={182} y1={66} x2={214} y2={78} />
        <Bubble className="c-red" x={238} y={96} w={140} text={'"đâm nát vào nhau?"'} tail="none" />
      </g>
      <text className="t-xl mid c-red a-pop" style={at(4.1)} x="238" y="146">
        65 km/h
      </text>
      <g className="c-red">
        <path className="soft a-pop" style={at(4.9)} d="M209 172l8-13 7 13z" />
        <path className="soft a-pop" style={at(5.05)} d="M231 173l7-16 8 16z" />
        <path className="soft a-pop" style={at(5.2)} d="M254 172l5-11 9 11z" />
        <text className="mid a-fade" style={at(5.4)} x="238" y="188">
          "thấy" cả kính vỡ
        </text>
      </g>
    </Scene>
  );
}

/**
 * Chú ý chọn lọc (Simons & Chabris, 1999): vùng sáng là nơi mắt đang dồn vào việc đếm đường chuyền.
 * Con khỉ đột đi vào ngay bên cạnh nhưng nằm ngoài vùng sáng nên mờ nhạt.
 */
function ChuYChonLoc() {
  return (
    <Scene title="Một vùng sáng bao quanh hai người đang chuyền bóng và dòng chữ đếm một, hai, ba. Bên ngoài vùng sáng, một con khỉ đột mờ nhạt đi ngang mà một nửa số người xem không thấy.">
      <ellipse className="soft c-yellow a-pop" style={at(0.2, 0.6)} cx="112" cy="98" rx="98" ry="82" />
      <text className="mid c-yellow a-fade" style={at(0.8)} x="112" y="40">
        vùng chú ý
      </text>
      <g className="a-fade" style={at(1.0)}>
        <Person x={82} y={84} />
        <Person x={146} y={84} />
        <circle
          className="fill c-yellow a-slide"
          style={at(1.5, 0.9, { '--from': '-38px' })}
          cx="130"
          cy="66"
          r="7"
        />
      </g>
      <text className="mid a-fade" style={at(2.4)} x="112" y="148">
        đếm: 1, 2, 3...
      </text>

      {/* Khỉ đột đi vào từ bên phải, nằm ngoài vùng chú ý */}
      <g opacity="0.6">
        <g className="c-muted a-fade" style={at(3.0, 0.7)}>
          <g className="a-slide" style={at(3.0, 1.2, { '--from': '30px' })}>
            <circle className="fill" cx="264" cy="72" r="11" />
            <circle className="fill" cx="254" cy="64" r="4" />
            <circle className="fill" cx="274" cy="64" r="4" />
            <path className="fill" d="M244 130v-24a20 20 0 0 1 40 0v24z" />
            <path className="ln" style={{ strokeWidth: 8 }} d="M246 104l-7 34M282 104l7 34M254 130v16M274 130v16" />
          </g>
        </g>
      </g>
      <text className="t-sm mid c-muted a-fade" style={at(4.3)} x="264" y="166">
        khỉ đột đi ngang
      </text>
      <text className="mid c-red a-pop" style={at(5.0)} x="262" y="34">
        50% không thấy
      </text>
    </Scene>
  );
}

/** Hình minh họa của chủ đề, theo id khái niệm. */
export const triNhoIllus: Record<string, ComponentType> = {
  'duong-cong-quen': DuongCongQuen,
  'tu-kiem-tra': TuKiemTra,
  'tri-nho-lam-viec': TriNhoLamViec,
  'vi-tri-chuoi': ViTriChuoi,
  'ky-uc-gia': KyUcGia,
  'chu-y-chon-loc': ChuYChonLoc,
};
