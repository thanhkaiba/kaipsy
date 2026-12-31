import type { ComponentType } from 'react';
import { Arrow, Bubble, Person, Scene, at } from './parts';

/**
 * Hùa theo số đông (Asch): tấm bìa cho thấy đoạn B dài bằng đoạn mẫu.
 * Bốn người lần lượt nói "A", người cuối nghĩ "B?" rồi cũng nói "A".
 */
function TuanThu() {
  const crowd = [138, 172, 206, 240];
  const me = 288;
  return (
    <Scene title="Tấm bìa có đoạn mẫu và ba đoạn A, B, C, trong đó B dài bằng mẫu. Bốn người lần lượt trả lời A. Người thứ năm nghĩ là B nhưng cũng trả lời A.">
      {/* Tấm bìa so độ dài */}
      <g className="a-fade" style={at(0)}>
        <rect className="soft c-muted" x="12" y="22" width="100" height="126" rx="10" />
        <path className="ln thin dash c-muted" d="M46 34V136" />
        <path className="ln c-green" strokeWidth="5" d="M30 56V116" />
        <text className="t-sm mid c-green" x="30" y="134">
          mẫu
        </text>
        <path className="ln" strokeWidth="5" d="M62 78V116" />
        <path className="ln c-green" strokeWidth="5" d="M80 56V116" />
        <path className="ln" strokeWidth="5" d="M98 36V116" />
        <text className="mid" x="62" y="134">
          A
        </text>
        <text className="mid c-green" x="80" y="134">
          B
        </text>
        <text className="mid" x="98" y="134">
          C
        </text>
      </g>

      {/* Bốn người trả lời trước, cùng nói sai */}
      {crowd.map((x, i) => (
        <g key={x}>
          <Person className="c-muted a-fade" style={at(0.3)} x={x} y={132} mood="flat" />
          <Bubble className="c-red a-pop" style={at(0.9 + i * 0.55)} x={x} y={98} w={28} text="A" />
        </g>
      ))}
      <text className="t-sm mid c-muted a-fade" style={at(3)} x="189" y="70">
        4 người trước cùng nói sai
      </text>

      {/* Người thứ năm: nghĩ B, nói A */}
      <Person className="c-yellow a-fade" style={at(0.3)} x={me} y={132} mood="sad" />
      <g className="a-dim" style={at(4.6)}>
        <Bubble className="c-green a-pop" style={at(3.5)} x={me} y={60} w={36} text="B?" tail="right" />
      </g>
      <Bubble className="c-red a-pop" style={at(4.8)} x={me} y={98} w={28} text="A" />
      <text className="mid a-rise" style={at(5.5)} x="215" y="190">
        Thấy B nhưng vẫn nói A
      </text>
    </Scene>
  );
}

/**
 * Vâng lời (Milgram): thang điện áp từ 15 đến 450 vôn được lấp đầy dần
 * trong lúc người có thẩm quyền nói "Xin hãy tiếp tục". 26 trên 40 chấm chuyển đỏ.
 */
function VangLoi() {
  const x0 = 28;
  const w = 264;
  const volt = (v: number) => x0 + (w * (v - 15)) / 435;
  return (
    <Scene title="Người điều khiển thí nghiệm nói xin hãy tiếp tục. Thang điện áp tăng dần từ 15 lên 450 vôn. Trong 40 người tham gia, 26 người bấm tới mức cao nhất.">
      <Person className="c-ink a-fade" style={at(0.1)} x={34} y={26} mood="flat" />
      <Bubble className="c-yellow a-pop" style={at(0.6)} x={124} y={30} w={126} h={26} text="Xin hãy tiếp tục" tail="none" />
      <Arrow className="thin c-yellow a-fade" style={at(1)} x1={194} y1={32} x2={246} y2={36} />
      <Person className="c-blue a-fade" style={at(0.1)} x={272} y={26} mood="sad" />

      {/* Thang điện áp */}
      <rect className="soft c-muted a-fade" style={at(0.2)} x={x0} y="84" width={w} height="20" rx="6" />
      <rect className="fill c-red a-grow-x" style={at(1.3, 3)} x={x0} y="84" width={w} height="20" rx="6" />
      {[15, 150, 300, 450].map((v) => (
        <g key={v} className="c-muted a-fade" style={at(0.2)}>
          <path className="ln thin" d={`M${volt(v)} 106v6`} />
          <text className={`t-sm ${v === 15 ? '' : v === 450 ? 'end' : 'mid'}`} x={v === 450 ? x0 + w : volt(v)} y="124">
            {v} V
          </text>
        </g>
      ))}
      <text className="t-sm mid a-fade" style={at(3.3)} x={volt(300)} y="78">
        nạn nhân đập tường
      </text>

      {/* 40 người tham gia, 26 người đi tới cùng */}
      {Array.from({ length: 40 }, (_, i) => {
        const cx = x0 + 6 + (i % 20) * 13.2;
        const cy = 146 + Math.floor(i / 20) * 14;
        return (
          <g key={i}>
            <circle className="fill c-muted a-fade" style={at(0.2)} cx={cx} cy={cy} r="4.5" opacity="0.55" />
            {i < 26 && <circle className="fill c-red a-pop" style={at(4.4 + i * 0.03, 0.3)} cx={cx} cy={cy} r="4.5" />}
          </g>
        );
      })}
      <text className="a-rise" style={at(5.4)} x={x0} y="190">
        26 trong 40 người bấm tới 450 V
      </text>
    </Scene>
  );
}

/**
 * Người ngoài cuộc (Darley & Latané): hai trường hợp đặt cạnh nhau.
 * Một mình nghe tiếng kêu cứu: 85% đi tìm trợ giúp. Có thêm bốn người: 31%.
 */
function NguoiNgoaiCuoc() {
  const base = 174;
  const full = 70;
  const others = [206, 236, 266, 296];
  return (
    <Scene title="Bên trái, một người nghe tiếng kêu cứu một mình và cột trợ giúp cao 85 phần trăm. Bên phải, có thêm bốn người cùng nghe, ai cũng nghĩ người khác sẽ giúp, cột chỉ còn 31 phần trăm.">
      <path className="ln thin c-muted" d={`M20 ${base}H300`} />
      <text className="t-sm mid c-muted" x="160" y="192">
        tỷ lệ người đi tìm trợ giúp
      </text>

      {/* Trường hợp một mình */}
      <g className="a-fade" style={at(0.2)}>
        <text className="mid" x="80" y="18">
          Chỉ mình bạn nghe
        </text>
        <Person className="c-yellow" x={80} y={40} mood="flat" />
      </g>
      <rect className="fill c-green a-grow-y" style={at(1, 0.9)} x="54" y={base - full * 0.85} width="52" height={full * 0.85} rx="5" />
      <text className="t-xl mid c-green a-pop" style={at(1.8)} x="80" y={base - full * 0.85 - 7}>
        85%
      </text>

      {/* Trường hợp có thêm bốn người */}
      <g className="a-fade" style={at(2.6)}>
        <text className="mid" x="236" y="18">
          Thêm 4 người cùng nghe
        </text>
        <Person className="c-yellow" x={176} y={40} mood="flat" />
      </g>
      {others.map((x, i) => (
        <Person key={x} className="c-muted a-pop" style={at(2.9 + i * 0.2)} x={x} y={40} />
      ))}
      <Bubble className="c-muted a-pop" style={at(3.9)} x={236} y={100} w={138} text="Chắc ai đó giúp rồi" tail="none" />
      <rect className="fill c-red a-grow-y" style={at(4.6, 0.7)} x="210" y={base - full * 0.31} width="52" height={full * 0.31} rx="5" />
      <text className="t-xl mid c-red a-pop" style={at(5.2)} x="236" y={base - full * 0.31 - 7}>
        31%
      </text>
    </Scene>
  );
}

/**
 * Lỗi quy kết cơ bản: cùng một việc là đi trễ. Người khác trễ thì ta đổ cho tính cách,
 * mình trễ thì ta kể ra hoàn cảnh (kẹt xe).
 */
function QuyKetCoBan() {
  const car = (x: number, y: number) => (
    <g>
      <rect className="fill" x={x} y={y} width="26" height="11" rx="4" />
      <rect className="fill" x={x + 6} y={y - 6} width="13" height="8" rx="3" />
      <circle className="fill c-stage" cx={x + 7} cy={y + 11} r="3" />
      <circle className="fill c-stage" cx={x + 19} cy={y + 11} r="3" />
    </g>
  );
  return (
    <Scene title="Cùng một việc là đi trễ. Bên trái, khi người khác trễ, bạn nghĩ người đó lười. Bên phải, khi chính bạn trễ, bạn giải thích là tại kẹt xe.">
      <text className="t-lg mid a-fade" style={at(0)} x="160" y="20">
        Cùng một việc: đi trễ
      </text>
      <path className="ln thin dash c-muted a-fade" style={at(2.8)} d="M160 34V192" />

      {/* Người khác đi trễ */}
      <g className="a-fade" style={at(0.4)}>
        <Person className="c-yellow" x={40} y={104} mood="flat" />
        <text className="t-sm mid c-muted" x="40" y="152">
          bạn
        </text>
        <Person className="c-blue" x={118} y={104} mood="sad" />
        <text className="t-sm mid c-muted" x="118" y="152">
          người khác
        </text>
      </g>
      <Arrow className="c-red a-fade" style={at(1)} x1={60} y1={118} x2={96} y2={118} />
      <Bubble className="c-red a-pop" style={at(1.4)} x={66} y={64} w={100} h={26} text="Đồ lười!" />
      <text className="mid c-red a-rise" style={at(2.2)} x="80" y="180">
        Do tính cách
      </text>

      {/* Chính mình đi trễ */}
      <g className="a-fade" style={at(3.1)}>
        <Person className="c-yellow" x={240} y={104} mood="flat" />
        <text className="t-sm mid c-muted" x="240" y="152">
          bạn
        </text>
      </g>
      <g className="a-fade" style={at(3.5, 0.4)}>
        <g className="c-muted a-slide" style={at(3.5, 0.7, { '--from': '-24px' })}>
          {car(176, 122)}
        </g>
        <g className="c-muted a-slide" style={at(3.5, 0.7, { '--from': '24px' })}>
          {car(278, 122)}
        </g>
      </g>
      <Bubble className="c-green a-pop" style={at(4.2)} x={260} y={64} w={96} h={26} text="Tại kẹt xe" />
      <text className="mid c-green a-rise" style={at(5)} x="240" y="180">
        Do hoàn cảnh
      </text>
    </Scene>
  );
}

/**
 * Bất hòa nhận thức (Festinger & Carlsmith): hai người cùng nói việc chán là vui.
 * Người nhận 1 đô la thiếu lý do nên tự tin là việc vui thật; người nhận 20 đô la thì không cần.
 */
function BatHoaNhanThuc() {
  return (
    <Scene title="Hai người cùng nói một việc nhàm chán là vui. Người chỉ nhận 1 đô la không đủ lý do để nói dối nên tin rằng việc vui thật. Người nhận 20 đô la đã có lý do nên vẫn thấy việc chán.">
      <text className="mid a-fade" style={at(0.1)} x="160" y="18">
        Cùng nói dối: "Việc này vui lắm"
      </text>
      <path className="ln thin dash c-muted a-fade" style={at(0.1)} d="M160 30V192" />

      {/* Nhận 1 đô la */}
      <g className="a-fade" style={at(0.6)}>
        <Person className="c-ink" x={98} y={48} mood="happy" />
        <circle className="soft c-yellow" cx="50" cy="62" r="17" />
        <text className="mid c-yellow" x="50" y="66">
          1 $
        </text>
      </g>
      {/* Nhận 20 đô la */}
      <g className="a-fade" style={at(1.2)}>
        <Person className="c-ink" x={262} y={48} mood="flat" />
        <rect className="soft c-green" x="180" y="48" width="60" height="28" rx="5" />
        <text className="mid c-green" x="210" y="66">
          20 $
        </text>
      </g>

      <text className="mid c-red a-rise" style={at(2)} x="80" y="104">
        Lý do quá nhỏ
      </text>
      <text className="mid c-green a-rise" style={at(2.6)} x="240" y="104">
        Đủ lý do: vì tiền
      </text>

      {/* Sau đó họ thấy công việc thú vị đến đâu */}
      <text className="t-sm mid c-muted a-fade" style={at(3.3)} x="80" y="128">
        thấy việc thú vị
      </text>
      <text className="t-sm mid c-muted a-fade" style={at(3.3)} x="240" y="128">
        thấy việc thú vị
      </text>
      <rect className="soft c-muted a-fade" style={at(3.3)} x="20" y="136" width="120" height="16" rx="6" />
      <rect className="soft c-muted a-fade" style={at(3.3)} x="180" y="136" width="120" height="16" rx="6" />
      <rect className="fill c-yellow a-grow-x" style={at(3.7, 0.9)} x="20" y="136" width="92" height="16" rx="6" />
      <rect className="fill c-muted a-grow-x" style={at(4.2, 0.5)} x="180" y="136" width="30" height="16" rx="6" />

      <text className="mid c-yellow a-rise" style={at(4.9)} x="80" y="176">
        Tin là vui thật
      </text>
      <text className="mid c-muted a-rise" style={at(5.3)} x="240" y="176">
        Vẫn thấy chán
      </text>
    </Scene>
  );
}

/**
 * Đèn sân khấu (Gilovich): bạn đoán một nửa căn phòng để ý tới mình,
 * thực tế chỉ khoảng một phần tư.
 */
function DenSanKhau() {
  const cols = [0, 32, 64, 96];
  const rows = [58, 108];
  const room = (x0: number, noticed: number[], start: number, lit: boolean) => (
    <g>
      {lit && (
        <g className="c-yellow a-fade" style={at(start + 0.5, 0.8)}>
          <path className="fill" opacity="0.13" d={`M${x0 + 40} 38L${x0 - 22} 154H${x0 + 118}L${x0 + 56} 38z`} />
          <path className="fill" d={`M${x0 + 43} 30h10l5 8h-20z`} />
        </g>
      )}
      {rows.map((y, r) =>
        cols.map((dx, c) => {
          const i = r * 4 + c;
          const order = noticed.indexOf(i);
          return (
            <g key={i}>
              <Person className="c-muted a-fade" style={at(start)} x={x0 + dx} y={y} />
              {order >= 0 && <Person className="c-yellow a-pop" style={at(start + 1 + order * 0.2)} x={x0 + dx} y={y} mood="happy" />}
            </g>
          );
        }),
      )}
    </g>
  );
  return (
    <Scene title="Hai căn phòng, mỗi phòng tám người. Bên trái là điều bạn đoán: bốn người để ý tới bạn. Bên phải là thực tế: chỉ hai người để ý.">
      <text className="t-lg mid a-fade" style={at(0.1)} x="80" y="22">
        Bạn đoán
      </text>
      {room(32, [1, 2, 4, 7], 0.3, true)}
      <text className="mid c-yellow a-rise" style={at(2.3)} x="80" y="176">
        khoảng một nửa để ý
      </text>

      <path className="ln thin dash c-muted a-fade" style={at(2.9)} d="M160 12V192" />
      <text className="t-lg mid a-fade" style={at(2.9)} x="240" y="22">
        Thực tế
      </text>
      {room(192, [2, 5], 3.1, false)}
      <text className="mid c-yellow a-rise" style={at(4.8)} x="240" y="176">
        chỉ khoảng một phần tư
      </text>
    </Scene>
  );
}

/** Hình minh họa của chủ đề, theo id khái niệm. */
export const xaHoiIllus: Record<string, ComponentType> = {
  'tuan-thu': TuanThu,
  'vang-loi': VangLoi,
  'nguoi-ngoai-cuoc': NguoiNgoaiCuoc,
  'quy-ket-co-ban': QuyKetCoBan,
  'bat-hoa-nhan-thuc': BatHoaNhanThuc,
  'den-san-khau': DenSanKhau,
};
