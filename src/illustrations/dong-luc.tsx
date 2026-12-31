import type { ComponentType, CSSProperties } from 'react';
import { Arrow, Bubble, Scene, at } from './parts';

/** Nhãn dạng viên thuốc: khung bo tròn có chữ ở giữa. */
function Pill({
  x,
  y,
  w,
  text,
  className,
  style,
}: {
  x: number;
  y: number;
  w: number;
  text: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <g className={className} style={style}>
      <rect className="soft" x={x - w / 2} y={y - 14} width={w} height={28} rx={14} />
      <text className="mid c-ink" x={x} y={y + 4}>
        {text}
      </text>
    </g>
  );
}

/**
 * Động lực bên trong (Lepper, Greene & Nisbett, 1973): hai cột thời gian tự vẽ trong giờ chơi tự do.
 * Ban đầu hai nhóm thích vẽ như nhau. Tờ giấy khen được hứa trước rơi xuống cột phải,
 * và nửa trên của cột ấy tan đi: 17% còn 9%.
 */
function DongLucNoiTai() {
  return (
    <Scene title="Hai cột so sánh thời gian trẻ tự vẽ khi chơi tự do. Nhóm không được hứa thưởng vẽ 17% thời gian, nhóm được hứa giấy khen từ trước chỉ còn 9%.">
      <text className="t-sm c-muted a-fade" style={at(0.1)} x="14" y="20">
        Bé tự vẽ lúc chơi tự do
      </text>
      <path className="ln c-muted a-fade" style={at(0.1)} d="M20 160H300" />
      <text className="mid a-fade" style={at(0.3)} x="80" y="180">
        Không hứa thưởng
      </text>
      <text className="mid a-fade" style={at(0.3)} x="240" y="180">
        Hứa thưởng trước
      </text>

      {/* Cột trái: giữ nguyên */}
      <rect className="fill c-green a-grow-y" style={at(0.5, 0.8)} x="40" y="56" width="80" height="104" rx="4" />
      <text className="t-lg mid a-fade" style={at(1.3)} x="80" y="46">
        17%
      </text>

      {/* Cột phải: lúc đầu cao bằng cột trái, sau khi có giấy khen thì mất nửa trên */}
      <rect
        className="ln thin dash c-muted a-fade"
        style={at(3.1)}
        x="200"
        y="56"
        width="80"
        height="104"
        rx="4"
      />
      <g className="a-grow-y" style={at(0.5, 0.8)}>
        <rect className="fill c-green a-out" style={at(3.1, 0.9)} x="200" y="56" width="80" height="56" rx="4" />
        <rect className="fill c-green" x="200" y="108" width="80" height="52" rx="4" />
      </g>

      {/* Tờ giấy khen được hứa trước */}
      <g className="c-yellow a-drop" style={at(2.0)}>
        <rect className="soft" x="222" y="16" width="36" height="28" rx="3" />
        <path className="ln thin" d="M229 25h22M229 32h12" />
        <circle className="fill" cx="251" cy="35" r="4.5" />
      </g>

      <text className="t-sm mid c-red a-fade" style={at(4.3)} x="240" y="76">
        còn một nửa
      </text>
      <text className="t-lg mid c-red a-pop" style={at(3.9)} x="240" y="98">
        9%
      </text>
    </Scene>
  );
}

/**
 * Vòng lặp thói quen (Lally và cộng sự, 2010): bên trái là vòng tín hiệu, hành động, phần thưởng.
 * Bên phải là đường cong mức tự động, tăng nhanh rồi chững lại quanh ngày 66.
 */
function VongLapThoiQuen() {
  return (
    <Scene title="Bên trái là vòng lặp tín hiệu, hành động, phần thưởng. Bên phải là đường cong mức tự động tăng nhanh rồi đi ngang, đánh dấu ở ngày 66.">
      {/* Vòng lặp */}
      <Pill className="c-blue a-pop" style={at(0.2)} x={90} y={36} w={76} text="Tín hiệu" />
      <Arrow className="c-muted a-fade" style={at(0.7)} x1={108} y1={56} x2={130} y2={130} />
      <Pill className="c-green a-pop" style={at(1.0)} x={136} y={150} w={80} text="Hành động" />
      <Arrow className="c-muted a-fade" style={at(1.5)} x1={94} y1={150} x2={80} y2={150} />
      <Pill className="c-yellow a-pop" style={at(1.8)} x={44} y={150} w={66} text="Thưởng" />
      <Arrow className="c-muted a-fade" style={at(2.3)} x1={50} y1={130} x2={72} y2={56} />
      <text className="t-sm mid c-muted a-fade" style={at(2.5)} x="90" y="100">
        lặp lại
      </text>

      {/* Biểu đồ mức tự động */}
      <path className="ln c-muted a-fade" style={at(2.9)} d="M190 34V160H310" />
      <text className="t-sm c-muted a-fade" style={at(2.9)} x="194" y="24">
        mức tự động
      </text>
      <path
        className="ln thin dash c-muted a-fade"
        style={at(5.0)}
        d="M283 68V160"
      />
      <path
        className="ln c-green a-draw"
        style={{ ...at(3.3, 1.6), strokeWidth: 3.5 }}
        pathLength={1}
        d="M190 160C206 92 236 64 308 60"
      />
      <circle className="fill c-yellow a-pop" style={at(4.9)} cx="283" cy="62" r="7" />
      <text className="mid c-yellow a-fade" style={at(5.1)} x="278" y="178">
        ngày 66
      </text>
    </Scene>
  );
}

/**
 * Kế hoạch "nếu-thì": ý định mơ hồ ở trên trôi về một dấu hỏi rồi mờ đi.
 * Ở dưới, tình huống "nếu" và hành động "thì" được nối bằng một mối nối, và việc được làm.
 */
function NeuThi() {
  return (
    <Scene title="Phía trên, ý định mơ hồ sẽ đọc sách nhiều hơn dẫn tới một dấu hỏi rồi mờ đi. Phía dưới, ô nếu rửa bát xong được nối chặt với ô thì đọc 10 trang, kèm dấu tích hoàn thành.">
      {/* Ý định mơ hồ */}
      <text className="t-sm c-muted a-fade" style={at(0.1)} x="16" y="20">
        ý định mơ hồ
      </text>
      <style>{'@keyframes neu-thi-nhat { to { opacity: 0.5; } }'}</style>
      <g style={{ animation: 'neu-thi-nhat 0.6s ease 2.3s both' }}>
        <Bubble
          className="a-pop"
          style={at(0.2)}
          x={100}
          y={48}
          w={168}
          h={30}
          tail="none"
          text="Sẽ đọc sách nhiều hơn"
        />
        <path
          className="ln a-draw c-muted"
          style={at(0.9, 0.6)}
          pathLength={1}
          d="M192 48q24 -14 48 0"
        />
        <text className="t-xl mid c-muted a-pop" style={at(1.5)} x="266" y="57">
          ?
        </text>
      </g>

      {/* Kế hoạch nếu-thì */}
      <text className="t-sm c-muted a-fade" style={at(2.6)} x="16" y="98">
        kế hoạch nếu-thì
      </text>
      <g className="c-blue a-rise" style={at(2.8)}>
        <rect className="soft" x="14" y="108" width="132" height="64" rx="10" />
        <text className="t-lg" x="26" y="132">
          NẾU
        </text>
        <text className="mid c-ink" x="80" y="158">
          rửa bát xong
        </text>
      </g>
      <g className="c-green a-rise" style={at(3.4)}>
        <rect className="soft" x="174" y="108" width="132" height="64" rx="10" />
        <text className="t-lg" x="186" y="132">
          THÌ
        </text>
        <text className="mid c-ink" x="240" y="158">
          đọc 10 trang
        </text>
      </g>

      {/* Mối nối bật vào */}
      <path
        className="ln c-yellow a-draw"
        style={{ ...at(4.1, 0.3), strokeWidth: 5 }}
        pathLength={1}
        d="M146 140H174"
      />
      <circle className="fill c-yellow a-pop" style={at(4.3)} cx="160" cy="140" r="8" />

      {/* Việc đã làm */}
      <g className="a-pop" style={at(4.9)}>
        <circle className="fill c-green" cx="296" cy="110" r="12" />
        <path className="ln c-stage" d="M290 110l4.5 4.5 8-9" />
      </g>
    </Scene>
  );
}

function Face({ x, y, happy }: { x: number; y: number; happy: boolean }) {
  return (
    <g className="c-muted">
      <circle className="ln thin" cx={x} cy={y} r="9" />
      <circle className="fill" cx={x - 3} cy={y - 2.5} r="1.2" />
      <circle className="fill" cx={x + 3} cy={y - 2.5} r="1.2" />
      <path className="ln thin" d={happy ? `M${x - 4} ${y + 2}q4 4 8 0` : `M${x - 4} ${y + 5}q4 -4 8 0`} />
    </g>
  );
}

/**
 * Trì hoãn: biểu đồ tâm trạng theo thời gian, từ bây giờ tới hạn nộp.
 * Đường đỏ (hoãn) vọt lên ngay rồi rơi sâu khi hạn tới gần.
 * Đường xanh (bắt đầu nhỏ) hơi chùng lúc đầu rồi lên dần.
 */
function TriHoan() {
  return (
    <Scene title="Biểu đồ tâm trạng từ bây giờ tới hạn nộp. Đường hoãn việc nhẹ nhõm ngay rồi tụt sâu khi gần hạn. Đường bắt đầu bằng một bước nhỏ hơi khó chịu lúc đầu rồi dễ chịu dần.">
      <g className="a-fade" style={at(0.1)}>
        <path className="ln c-muted" d="M40 28V164H304" />
        <path className="ln thin dash c-muted" d="M40 104H304" />
        <Face x={20} y={46} happy />
        <Face x={20} y={146} happy={false} />
        <text className="t-sm c-muted" x="44" y="182">
          bây giờ
        </text>
        <text className="t-sm end c-muted" x="304" y="182">
          hạn nộp
        </text>
      </g>

      <circle className="fill a-pop" style={at(0.6)} cx="52" cy="116" r="6" />

      {/* Hoãn: nhẹ ngay, lo về sau */}
      <path
        className="ln c-red a-draw"
        style={{ ...at(1.0, 0.7), strokeWidth: 3.5 }}
        pathLength={1}
        d="M52 116C72 116 80 54 106 52"
      />
      <text className="c-red a-fade" style={at(1.7)} x="112" y="40">
        hoãn: nhẹ ngay
      </text>
      <path
        className="ln c-red a-draw"
        style={{ ...at(2.2, 1.3), strokeWidth: 3.5 }}
        pathLength={1}
        d="M106 52C152 50 202 92 294 156"
      />
      <circle className="fill c-red a-pop" style={at(3.5)} cx="294" cy="156" r="6" />
      <text className="mid c-red a-fade" style={at(3.6)} x="214" y="152">
        về sau lo hơn
      </text>

      {/* Bắt đầu nhỏ: hơi khó chịu rồi lên dần */}
      <path
        className="ln c-green a-draw"
        style={{ ...at(4.1, 1.5), strokeWidth: 3.5 }}
        pathLength={1}
        d="M52 116C72 134 92 136 112 130C172 112 232 72 294 46"
      />
      <circle className="fill c-green a-pop" style={at(5.6)} cx="294" cy="46" r="6" />
      <text className="c-green a-fade" style={at(5.2)} x="60" y="154">
        bắt đầu nhỏ
      </text>
    </Scene>
  );
}

/**
 * Trạng thái dòng chảy: biểu đồ thử thách theo kỹ năng với dải "dòng chảy" chạy chéo.
 * Trên dải là vùng lo âu, dưới dải là vùng chán. Đường vàng đi theo bậc thang:
 * kỹ năng tăng thì rơi vào vùng chán, nâng thử thách thì trở lại dải.
 */
function DongChay() {
  return (
    <Scene title="Biểu đồ thử thách theo kỹ năng. Dải chéo ở giữa là dòng chảy, phía trên là lo âu, phía dưới là chán. Một đường bậc thang cho thấy khi kỹ năng tăng thì phải nâng thử thách để quay lại dải.">
      <polygon
        className="soft c-green a-fade"
        style={at(0.6, 0.8)}
        points="40,140 248,20 300,20 300,50 92,170 40,170"
      />
      <g className="a-fade" style={at(0.1)}>
        <path className="ln c-muted" d="M40 22V170H306" />
        <text className="t-sm c-muted" x="46" y="16">
          thử thách
        </text>
        <text className="t-sm end c-muted" x="306" y="186">
          kỹ năng
        </text>
      </g>
      <g transform="rotate(-30 118 120)">
        <text className="mid c-green a-fade" style={at(1.2)} x="118" y="124">
          dòng chảy
        </text>
      </g>
      <text className="t-lg c-red a-pop" style={at(1.7)} x="56" y="64">
        LO ÂU
      </text>
      <text className="t-lg c-blue a-pop" style={at(2.1)} x="232" y="146">
        CHÁN
      </text>

      <circle className="fill c-yellow a-pop" style={at(2.7)} cx="70" cy="153" r="7" />
      <path
        className="ln c-yellow a-draw"
        style={{ ...at(3.1, 2.4), strokeWidth: 3.5 }}
        pathLength={1}
        d="M70 153H170V95H262V42"
      />
      <circle className="fill c-yellow a-pop" style={at(5.5)} cx="262" cy="42" r="8" />
    </Scene>
  );
}

/**
 * Phần thưởng bất định (Ferster & Skinner, 1957): trục ngang là thời gian, mỗi vạch là một lần làm,
 * mỗi chấm vàng là một lần được thưởng. Hàng trên thưởng đều: làm thưa, ngừng thưởng là dừng.
 * Hàng dưới thưởng thất thường: làm dày, ngừng thưởng vẫn làm tiếp.
 */
function PhanThuongBatDinh() {
  const delay = (x: number) => 0.4 + ((x - 20) / 180) * 2.6;
  const STOP = 207;
  const steady = [20, 36, 52, 68, 84, 100, 116, 132, 148, 164, 180, 196, 220, 244];
  const steadyRewards = [68, 132, 196];
  const variable = Array.from({ length: 32 }, (_, i) => 20 + i * 9);
  const variableRewards = [38, 56, 101, 128, 191];
  const row = (y: number, ticks: number[], rewards: number[]) => (
    <g>
      {ticks.map((x) => (
        <path
          key={x}
          className="ln a-fade"
          style={{ ...at(delay(x), 0.15), strokeWidth: 3 }}
          d={`M${x} ${y - 16}V${y}`}
        />
      ))}
      {rewards.map((x) => (
        <circle key={x} className="fill c-yellow a-pop" style={at(delay(x), 0.3)} cx={x} cy={y - 26} r="5.5" />
      ))}
    </g>
  );
  return (
    <Scene title="Hai hàng vạch theo thời gian, mỗi vạch là một lần làm, chấm vàng là phần thưởng. Thưởng đều đặn thì làm thưa và dừng sớm khi hết thưởng. Thưởng thất thường thì làm dày và vẫn tiếp tục sau khi hết thưởng.">
      <text className="a-fade" style={at(0.1)} x="14" y="32">
        Thưởng đều đặn
      </text>
      <text className="a-fade" style={at(0.1)} x="14" y="110">
        Thưởng thất thường
      </text>
      <path className="ln thin c-muted a-fade" style={at(0.1)} d="M14 78H306M14 160H306" />

      {row(78, steady, steadyRewards)}
      {row(160, variable, variableRewards)}

      <g className="c-muted a-fade" style={at(delay(STOP), 0.3)}>
        <path className="ln thin dash" d={`M${STOP} 24V172`} />
        <text className="t-sm mid" x={STOP + 44} y="18">
          ngừng thưởng
        </text>
      </g>
      <text className="t-sm mid c-muted a-fade" style={at(4.6)} x="274" y="62">
        dừng sớm
      </text>
      <text className="mid c-red a-fade" style={at(4.8)} x="260" y="182">
        vẫn làm tiếp
      </text>
    </Scene>
  );
}

/** Hình minh họa của chủ đề, theo id khái niệm. */
export const dongLucIllus: Record<string, ComponentType> = {
  'dong-luc-noi-tai': DongLucNoiTai,
  'vong-lap-thoi-quen': VongLapThoiQuen,
  'neu-thi': NeuThi,
  'tri-hoan': TriHoan,
  'dong-chay': DongChay,
  'phan-thuong-bat-dinh': PhanThuongBatDinh,
};
