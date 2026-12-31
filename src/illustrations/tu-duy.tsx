import type { ComponentType } from 'react';
import { Arrow, Scene, at } from './parts';

/**
 * Hiệu ứng mỏ neo: hai thước đo 0-100%, mỗi thước có một mỏ neo rơi xuống ở vị trí khác nhau.
 * Chấm ước lượng xuất phát từ giữa rồi bị kéo về phía mỏ neo của thước mình.
 * Số liệu theo Tversky & Kahneman, 1974: neo 10 thì đoán 25%, neo 65 thì đoán 45%.
 */
function MoNeo() {
  const x = (pct: number) => 30 + pct * 2.6;
  const rows = [
    { y: 70, anchor: 10, guess: 25, t: 0.2 },
    { y: 156, anchor: 65, guess: 45, t: 2.6 },
  ];
  return (
    <Scene title="Hai thước đo từ 0 đến 100 phần trăm. Mỏ neo rơi ở số 10 thì chấm ước lượng trượt từ giữa về 25. Mỏ neo rơi ở số 65 thì chấm ước lượng chỉ lùi về 45.">
      {rows.map((r) => {
        const ax = x(r.anchor);
        return (
          <g key={r.y}>
            <path className="ln c-muted" strokeWidth="4" d={`M${x(0)} ${r.y}H${x(100)}`} />
            <path className="ln c-muted" d={`M${x(0)} ${r.y - 7}v14M${x(50)} ${r.y - 5}v10M${x(100)} ${r.y - 7}v14`} />
            <text className="t-sm mid c-muted" x={x(0)} y={r.y + 22}>
              0%
            </text>
            <text className="t-sm mid c-muted" x={x(100)} y={r.y + 22}>
              100%
            </text>
            {/* Mỏ neo rơi xuống */}
            <g className="c-yellow a-drop" style={at(r.t)}>
              <circle className="ln" strokeWidth="3" cx={ax} cy={r.y - 40} r="5" />
              <path
                className="ln"
                strokeWidth="3"
                d={`M${ax} ${r.y - 35}V${r.y - 8}M${ax - 7} ${r.y - 28}h14M${ax - 12} ${r.y - 18}q12 18 24 0`}
              />
              <text className="mid" x={ax} y={r.y - 51}>
                mỏ neo {r.anchor}
              </text>
            </g>
            {/* Sợi dây nối mỏ neo với ước lượng */}
            <path
              className="ln c-yellow a-fade"
              strokeWidth="4"
              style={at(r.t + 1.6)}
              d={`M${ax} ${r.y}H${x(r.guess)}`}
            />
            {/* Chấm ước lượng trượt từ giữa thước về gần mỏ neo */}
            <g className="a-slide" style={at(r.t + 0.7, 0.9, { '--from': `${x(50) - x(r.guess)}px` })}>
              <circle className="fill" cx={x(r.guess)} cy={r.y} r="9" />
              <text className="t-lg mid a-fade" style={at(r.t + 1.6)} x={x(r.guess)} y={r.y + 28}>
                đoán {r.guess}%
              </text>
            </g>
          </g>
        );
      })}
    </Scene>
  );
}

/**
 * Thiên kiến xác nhận: tám mẩu bằng chứng, một nửa ủng hộ, một nửa trái chiều.
 * Chỉ những mẩu ủng hộ đi qua được "bộ lọc niềm tin" sang phía được ghi nhớ.
 */
function ThienKienXacNhan() {
  // Vị trí ban đầu trên lưới 4 x 2 bên trái, xen kẽ ủng hộ và trái chiều.
  const cells = [0, 1, 2, 3].flatMap((c) => [0, 1].map((r) => ({ c, r, ok: (c + r) % 2 === 0 })));
  const homes = [
    { x: 232, y: 62 },
    { x: 272, y: 62 },
    { x: 232, y: 102 },
    { x: 272, y: 102 },
  ];
  let moved = 0;
  return (
    <Scene title="Tám mẩu bằng chứng, bốn ủng hộ và bốn trái chiều. Bốn mẩu ủng hộ đi qua bộ lọc niềm tin và được ghi nhớ, bốn mẩu trái chiều mờ đi vì bị lướt qua.">
      <rect className="soft c-violet a-grow-y" style={at(1.1, 0.6)} x="172" y="40" width="14" height="88" rx="7" />
      <text className="mid c-violet a-fade" style={at(1.4)} x="179" y="28">
        niềm tin sẵn có
      </text>
      {cells.map(({ c, r, ok }, i) => {
        const startX = 36 + c * 36;
        const y = 62 + r * 40;
        const pop = at(0.1 + i * 0.1);
        if (!ok) {
          return (
            <g key={i} className="c-red a-dim" style={at(3.2, 0.6)}>
              <g className="a-shake" style={at(2.4 + c * 0.1)}>
                <g className="a-pop" style={pop}>
                  <circle className="soft" cx={startX} cy={y} r="13" />
                  <path className="ln" d={`M${startX - 5} ${y - 5}l10 10M${startX + 5} ${y - 5}l-10 10`} />
                </g>
              </g>
            </g>
          );
        }
        const k = moved++;
        const home = homes[r * 2 + (c > 1 ? 1 : 0)];
        return (
          <g
            key={i}
            className="c-green a-slide"
            style={at(2 + k * 0.3, 0.8, { '--from': `${startX - home.x}px` })}
          >
            <g className="a-pop" style={pop}>
              <circle className="soft" cx={home.x} cy={home.y} r="13" />
              <path className="ln" d={`M${home.x - 6} ${home.y}l4 5 8-9`} />
            </g>
          </g>
        );
      })}
      <text className="mid c-red a-fade" style={at(3.6)} x="90" y="142">
        bị lướt qua
      </text>
      <text className="mid c-green a-fade" style={at(3.9)} x="252" y="142">
        được ghi nhớ
      </text>
      <text className="t-lg mid c-yellow a-rise" style={at(4.6)} x="160" y="180">
        Chỉ thấy điều mình tin
      </text>
    </Scene>
  );
}

/**
 * Lối tắt sẵn có: so sánh máy bay và đường bộ.
 * Càng nhiều tin nóng thì nỗi sợ càng lớn, trong khi nguy cơ thật lại ngược lại.
 */
function SanCo() {
  const rows = [
    { y: 30, name: 'Máy bay', cards: 4, note: 'lên tin liên tục', fear: 172, real: 16 },
    { y: 118, name: 'Đường bộ', cards: 1, note: 'ít khi lên tin', fear: 44, real: 172 },
  ];
  const BAR_X = 130;
  return (
    <Scene title="Máy bay: bốn bản tin nóng, thanh nỗi sợ rất dài, thanh nguy cơ thật rất ngắn. Đường bộ: một bản tin, thanh nỗi sợ ngắn, thanh nguy cơ thật rất dài.">
      <path className="ln thin dash c-muted" d="M14 102H306" />
      {rows.map((r) => (
        <g key={r.name}>
          <text className="t-lg" x="14" y={r.y + 12}>
            {r.name}
          </text>
          {/* Các bản tin nóng */}
          {Array.from({ length: r.cards }, (_, i) => (
            <g key={i} className="c-red a-pop" style={at(0.4 + i * 0.25)}>
              <rect className="soft" x={14 + i * 26} y={r.y + 22} width="22" height="17" rx="3" />
              <path className="ln thin" d={`M${18 + i * 26} ${r.y + 28}h14M${18 + i * 26} ${r.y + 33.5}h8`} />
            </g>
          ))}
          <text className="t-sm c-muted a-fade" style={at(1.4)} x="14" y={r.y + 56}>
            {r.note}
          </text>
          {/* Nỗi sợ */}
          <rect
            className="fill c-yellow a-grow-x"
            style={at(2, 0.9)}
            x={BAR_X}
            y={r.y}
            width={r.fear}
            height="20"
            rx="4"
          />
          <text
            className={`a-fade ${r.fear > 100 ? 'c-stage' : 'c-yellow'}`}
            style={at(2.8)}
            x={r.fear > 100 ? BAR_X + 8 : BAR_X + r.fear + 7}
            y={r.y + 14}
          >
            nỗi sợ
          </text>
          {/* Nguy cơ thật */}
          <rect
            className="fill c-blue a-grow-x"
            style={at(3.5, 0.9)}
            x={BAR_X}
            y={r.y + 28}
            width={r.real}
            height="20"
            rx="4"
          />
          <text
            className={`a-fade ${r.real > 100 ? 'c-stage' : 'c-blue'}`}
            style={at(4.3)}
            x={r.real > 100 ? BAR_X + 8 : BAR_X + r.real + 7}
            y={r.y + 42}
          >
            nguy cơ thật
          </text>
        </g>
      ))}
    </Scene>
  );
}

/**
 * Sợ mất mát: chiếc cân bị lệch. Một quả "mất 100k" nặng hơn một quả "được 100k",
 * phải thêm quả "được" thứ hai thì đòn cân mới về thăng bằng.
 */
function SoMatMat() {
  return (
    <Scene title="Một chiếc cân đĩa. Bên trái đặt một quả cân mất 100 nghìn, bên phải đặt một quả được 100 nghìn thì cân nghiêng về bên mất. Thêm quả được thứ hai thì cân mới thăng bằng.">
      <style>{`
        @keyframes tdsm-tilt {
          0% { transform: rotate(0deg); }
          22%, 70% { transform: rotate(-9deg); }
          100% { transform: rotate(0deg); }
        }
        .illus .tdsm-beam {
          transform-box: view-box;
          transform-origin: 160px 44px;
          animation: tdsm-tilt 2.8s ease-in-out 1.6s both;
        }
      `}</style>
      {/* Chân cân */}
      <path className="ln c-muted" strokeWidth="4" d="M160 44V152M130 152h60" />
      <g className="tdsm-beam">
        <path className="ln" strokeWidth="4" d="M70 44H250" />
        <path className="ln thin" d="M70 44L34 116M70 44L106 116M250 44L214 116M250 44L286 116" />
        <path className="ln" strokeWidth="4" d="M28 116h84M208 116h84" />
        {/* Quả cân "mất" */}
        <path className="fill c-red a-drop" style={at(0.4)} d="M55 114h30l-5-24h-20z" />
        <text className="mid c-red a-fade" style={at(0.7)} x="70" y="138">
          mất 100k
        </text>
        {/* Hai quả cân "được" */}
        <path className="fill c-green a-drop" style={at(0.9)} d="M222 114h27l-4.5-24h-18z" />
        <path className="fill c-green a-drop" style={at(3.2)} d="M251 114h27l-4.5-24h-18z" />
        <g className="a-out" style={at(3.5, 0.3)}>
          <text className="mid c-green a-fade" style={at(1.2)} x="250" y="138">
            được 100k
          </text>
        </g>
        <text className="mid c-green a-fade" style={at(3.8)} x="250" y="138">
          được 200k
        </text>
      </g>
      <circle className="fill" cx="160" cy="44" r="5" />
      <text className="t-lg mid c-yellow a-rise" style={at(4.6)} x="160" y="184">
        Mất 1 đau bằng được 2
      </text>
    </Scene>
  );
}

/**
 * Chi phí chìm: tiền đã bỏ ra chìm xuống nước và không lấy lại được.
 * Nó vẫn kéo ta về phía "bỏ thêm vào", trong khi lựa chọn chỉ nên tính từ bây giờ.
 */
function ChiPhiChim() {
  const coins = [
    { x: 50, y: 152 },
    { x: 72, y: 152 },
    { x: 94, y: 152 },
    { x: 61, y: 135 },
    { x: 83, y: 135 },
  ];
  return (
    <Scene title="Bên trái, năm đồng tiền đã bỏ ra chìm xuống nước và không lấy lại được. Bên phải là hai lựa chọn từ bây giờ: dừng lại để giữ phần còn lại, hoặc bỏ thêm vào chỉ vì tiếc tiền cũ. Sợi dây kéo từ tiền đã chìm sang lựa chọn bỏ thêm bị gạch bỏ.">
      <text className="mid" x="76" y="30">
        Đã bỏ ra
      </text>
      <Arrow className="c-muted a-fade" style={at(2.7)} x1={76} y1={44} x2={76} y2={86} />
      {/* Bể nước */}
      <rect className="fill c-blue" opacity="0.14" x="16" y="98" width="120" height="68" />
      <path className="ln c-blue" d="M16 98q10-7 20 0t20 0 20 0 20 0 20 0 20 0" />
      <path className="ln thin c-blue" d="M16 98V166H136V98" />
      {coins.map((c, i) => (
        <g key={i} className="c-yellow a-dim" style={at(2.7, 0.6)}>
          <g className="a-slide" style={at(0.5 + i * 0.3, 1, { '--from': '0px', '--from-y': '-80px' })}>
            <g className="a-pop" style={at(i * 0.08)}>
              <circle className="fill" cx={c.x} cy={c.y} r="9" />
              <text className="t-sm mid c-stage" x={c.x} y={c.y + 3.5}>
                đ
              </text>
            </g>
          </g>
        </g>
      ))}
      <text className="t-sm mid c-muted a-fade" style={at(2.7)} x="76" y="184">
        không lấy lại được
      </text>
      {/* Vạch "bây giờ" */}
      <g className="c-muted a-fade" style={at(2.9)}>
        <path className="ln thin dash" d="M150 30V190" />
        <text className="mid" x="150" y="20">
          bây giờ
        </text>
      </g>
      {/* Lựa chọn 1: dừng lại */}
      <g className="c-green a-fade" style={at(3.1)}>
        <rect className="soft" x="164" y="40" width="144" height="52" rx="10" />
        <text className="t-lg mid" x="236" y="62">
          Dừng lại
        </text>
        <text className="t-sm mid" x="236" y="80">
          giữ được phần còn lại
        </text>
      </g>
      {/* Lựa chọn 2: bỏ thêm vào */}
      <g className="c-red a-dim" style={at(4.7, 0.5)}>
        <g className="a-fade" style={at(3.3)}>
          <rect className="soft" x="164" y="112" width="144" height="52" rx="10" />
          <text className="t-lg mid" x="236" y="134">
            Bỏ thêm vào
          </text>
          <text className="t-sm mid" x="236" y="152">
            chỉ vì tiếc tiền cũ
          </text>
        </g>
      </g>
      {/* Sức kéo của tiền đã chìm, rồi bị gạch bỏ */}
      <path className="ln dash c-yellow a-fade" style={at(3.8)} d="M106 146Q136 118 164 136" />
      <path className="ln c-red a-pop" strokeWidth="4" style={at(4.4)} d="M128 119l16 16M144 119l-16 16" />
      <g className="a-pop" style={at(4.9)}>
        <circle className="fill c-green" cx="298" cy="46" r="10" />
        <path className="ln c-stage" d="M293 46l4 4 6-8" />
      </g>
    </Scene>
  );
}

/**
 * Dunning-Kruger: hai nhóm, mỗi nhóm hai cột "thực tế" và "tự đánh giá".
 * Nhóm điểm thấp nhất: thực tế hơn 12% người làm bài, tự đánh giá 62% (Kruger & Dunning, 1999).
 * Nhóm điểm cao nhất tự đánh giá thấp hơn thực tế một chút.
 */
function DunningKruger() {
  const BASE = 160;
  const h = (pct: number) => pct * 1.1;
  const groups = [
    { x: 52, name: 'nhóm yếu nhất', real: 12, self: 62 },
    { x: 204, name: 'nhóm giỏi nhất', real: 86, self: 72 },
  ];
  return (
    <Scene title="Biểu đồ cột. Nhóm yếu nhất thực tế chỉ hơn 12 phần trăm số người nhưng tự đánh giá là 62 phần trăm, lệch rất xa. Nhóm giỏi nhất tự đánh giá thấp hơn thực tế một chút.">
      <rect className="fill c-blue" x="20" y="12" width="11" height="11" rx="2" />
      <text x="37" y="22">
        thực tế
      </text>
      <rect className="fill c-yellow" x="104" y="12" width="11" height="11" rx="2" />
      <text x="121" y="22">
        tự đánh giá
      </text>
      <path className="ln c-muted" d={`M40 ${BASE}H292`} />
      {groups.map((g) => (
        <g key={g.name}>
          <rect
            className="fill c-blue a-grow-y"
            style={at(0.6, 0.8)}
            x={g.x}
            y={BASE - h(g.real)}
            width="34"
            height={h(g.real)}
            rx="3"
          />
          <rect
            className="fill c-yellow a-grow-y"
            style={at(2.1, 0.9)}
            x={g.x + 42}
            y={BASE - h(g.self)}
            width="34"
            height={h(g.self)}
            rx="3"
          />
          <text className="mid c-muted" x={g.x + 38} y={BASE + 18}>
            {g.name}
          </text>
        </g>
      ))}
      <text className="t-lg mid c-blue a-fade" style={at(1.4)} x="69" y={BASE - h(12) - 6}>
        12%
      </text>
      <text className="t-lg mid c-yellow a-fade" style={at(3)} x="111" y={BASE - h(62) - 6}>
        62%
      </text>
      {/* Khoảng lệch giữa thực tế và tự đánh giá */}
      <g className="c-red a-fade" style={at(3.8)}>
        <path className="ln" d={`M138 ${BASE - h(12)}V${BASE - h(62)}M133 ${BASE - h(12)}h10M133 ${BASE - h(62)}h10`} />
        <text className="a-pulse" x="146" y="126">
          lệch xa
        </text>
      </g>
      <text className="mid c-green a-fade" style={at(4.5)} x="242" y="54">
        lệch ít
      </text>
    </Scene>
  );
}

/** Hình minh họa của chủ đề, theo id khái niệm. */
export const tuDuyIllus: Record<string, ComponentType> = {
  'mo-neo': MoNeo,
  'thien-kien-xac-nhan': ThienKienXacNhan,
  'san-co': SanCo,
  'so-mat-mat': SoMatMat,
  'chi-phi-chim': ChiPhiChim,
  'dunning-kruger': DunningKruger,
};
