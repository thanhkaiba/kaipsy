import type { ComponentType } from 'react';
import { Arrow, Bubble, Person, Scene, at } from './parts';

/**
 * Gọi tên cảm xúc: cơn sóng lởm chởm bên trái gặp một tấm nhãn ghi tên cảm xúc,
 * sau đó chạy tiếp thành những gợn nhỏ dần bên phải.
 */
function GoiTenCamXuc() {
  return (
    <Scene title="Một đường sóng cảm xúc lởm chởm màu đỏ. Sau khi gắn nhãn ghi tên cảm xúc là tủi thân, đường sóng chuyển sang màu xanh và êm dần.">
      <path className="ln thin dash c-muted" d="M16 122H304" />
      {/* Sóng chưa được gọi tên */}
      <g className="a-fade" style={at(0.2, 0.15)}>
        <path
          className="ln c-red a-draw"
          style={{ ...at(0.2, 1.4), strokeWidth: 4 }}
          pathLength="1"
          d="M16 122L30 84L44 156L58 74L72 160L86 86L100 154L114 80L128 146L142 100L158 122"
        />
      </g>
      <text className="mid c-red a-fade" style={at(1.2)} x="86" y="186">
        chưa gọi tên: rối bời
      </text>
      {/* Tấm nhãn gọi tên */}
      <path className="ln thin dash c-yellow a-fade" style={at(2.2)} d="M160 58V118" />
      <Bubble className="c-yellow a-pop" style={at(2)} x={160} y={40} w={168} h={30} text={'"Mình đang tủi thân"'} tail="none" />
      <circle className="fill c-yellow a-pop" style={at(2.3)} cx="160" cy="122" r="6" />
      {/* Sóng dịu lại */}
      <g className="a-fade" style={at(3.2, 0.15)}>
        <path
          className="ln c-green a-draw"
          style={{ ...at(3.2, 1.6), strokeWidth: 4 }}
          pathLength="1"
          d="M164 122C174 96 186 96 196 122S218 142 230 122S250 108 262 122S282 128 304 122"
        />
      </g>
      <text className="mid c-green a-fade" style={at(4.4)} x="236" y="186">
        gọi đúng tên: dịu dần
      </text>
    </Scene>
  );
}

/**
 * Đánh giá lại: một sự việc ở bên trái rẽ thành hai ý nghĩ, mỗi ý nghĩ dẫn tới một cảm xúc.
 */
function DanhGiaLai() {
  return (
    <Scene title="Một tin nhắn chưa được trả lời. Nghĩ rằng bạn giận mình thì thấy bồn chồn. Nghĩ rằng bạn đang bận thì thấy nhẹ lòng.">
      {/* Sự việc */}
      <g className="a-pop" style={at(0.2)}>
        <rect className="soft" x="16" y="72" width="76" height="46" rx="12" />
        <path className="fill" opacity="0.5" d="M30 118l-2 12 14-12z" />
        <circle className="fill" cx="38" cy="95" r="4" />
        <circle className="fill" cx="54" cy="95" r="4" />
        <circle className="fill" cx="70" cy="95" r="4" />
        <text className="t-sm mid c-muted" x="54" y="60">
          cùng một chuyện:
        </text>
        <text className="t-sm mid c-muted" x="54" y="146">
          tin chưa trả lời
        </text>
      </g>
      {/* Cách nghĩ thứ nhất */}
      <Arrow className="thin c-red a-fade" style={at(1)} x1={96} y1={84} x2={112} y2={58} />
      <Bubble className="c-red a-rise" style={at(1.2)} x={180} y={46} w={130} h={28} text="Chắc nó giận mình" tail="none" />
      <Arrow className="thin c-red a-fade" style={at(1.9)} x1={248} y1={46} x2={262} y2={46} />
      <Person className="c-red a-pop" style={at(2.1)} x={286} y={30} mood="sad" />
      <text className="mid c-red a-fade" style={at(2.4)} x="286" y="82">
        bồn chồn
      </text>
      {/* Cách nghĩ thứ hai */}
      <Arrow className="thin c-green a-fade" style={at(3.4)} x1={96} y1={108} x2={112} y2={134} />
      <Bubble className="c-green a-rise" style={at(3.6)} x={180} y={146} w={130} h={28} text="Chắc nó đang bận" tail="none" />
      <Arrow className="thin c-green a-fade" style={at(4.3)} x1={248} y1={146} x2={262} y2={146} />
      <Person className="c-green a-pop" style={at(4.5)} x={286} y={130} mood="happy" />
      <text className="mid c-green a-fade" style={at(4.8)} x="286" y="182">
        nhẹ lòng
      </text>
    </Scene>
  );
}

/**
 * Méo mó nhận thức: chữ "Ok" đi qua tròng kính xước, biến thành chuỗi ý nghĩ ngày càng tệ.
 * Cuối cùng cả chuỗi được khoanh lại và gọi đúng tên kiểu lệch.
 */
function MeoMoNhanThuc() {
  return (
    <Scene title="Sếp trả lời một chữ Ok. Qua tròng kính bị xước, nó thành ba ý nghĩ ngày càng tệ, kết thúc là sắp mất việc. Cả chuỗi ý nghĩ được khoanh lại và gọi tên là thảm họa hóa.">
      {/* Sự việc */}
      <g className="a-pop" style={at(0.2)}>
        <rect className="soft" x="12" y="68" width="60" height="44" rx="10" />
        <text className="t-lg mid" x="42" y="96">
          "Ok"
        </text>
        <text className="t-sm mid c-muted" x="42" y="130">
          sự việc
        </text>
      </g>
      <Arrow className="thin c-muted a-fade" style={at(0.9)} x1={76} y1={90} x2={90} y2={90} />
      {/* Tròng kính xước */}
      <g className="c-yellow a-pop" style={at(1)}>
        <circle className="soft" cx="122" cy="90" r="28" />
        <path className="ln thin" d="M106 80l10 8-6 7 12 9M128 72l-4 12 12 4-6 12" />
        <text className="t-sm mid" x="122" y="136">
          kính bị xước
        </text>
      </g>
      <Arrow className="thin c-muted a-fade" style={at(1.7)} x1={154} y1={84} x2={174} y2={50} />
      {/* Chuỗi ý nghĩ leo thang */}
      <g>
        <Bubble className="c-red a-rise" style={at(1.9)} x={238} y={36} w={116} h={24} text="Sếp không vui" tail="none" />
        <Arrow className="thin c-red a-fade" style={at(2.5)} x1={238} y1={52} x2={238} y2={66} />
        <Bubble className="c-red a-rise" style={at(2.7)} x={238} y={84} w={128} h={26} text="Mình làm dở quá" tail="none" />
        <Arrow className="thin c-red a-fade" style={at(3.3)} x1={238} y1={101} x2={238} y2={115} />
        <g className="c-red a-pop" style={at(3.5)}>
          <rect className="soft" x="168" y="120" width="140" height="34" rx="17" />
          <text className="t-lg mid" x="238" y="143">
            Sắp mất việc!
          </text>
        </g>
      </g>
      {/* Khoanh cả chuỗi lại và gọi tên kiểu lệch */}
      <rect className="ln thin dash c-green a-fade" style={at(4.6)} x="164" y="18" width="148" height="142" rx="16" />
      <g className="c-green a-pop" style={at(5)}>
        <rect className="soft" x="150" y="166" width="162" height="26" rx="13" />
        <text className="mid" x="231" y="183">
          Tên nó: thảm họa hóa
        </text>
      </g>
    </Scene>
  );
}

/**
 * Thích nghi khoái lạc: đường niềm vui theo thời gian vọt lên khi có đồ mới
 * rồi trôi dần về mức thường ngày.
 */
function ThichNghiKhoaiLac() {
  return (
    <Scene title="Biểu đồ niềm vui theo thời gian. Khi có điện thoại mới, niềm vui vọt lên cao rồi giảm dần và trở về mức thường ngày.">
      {/* Trục và mức thường ngày */}
      <path className="ln thin c-muted a-fade" style={at(0.1)} d="M28 22V164H304" />
      <text className="t-sm c-muted a-fade" style={at(0.1)} x="36" y="28">
        niềm vui
      </text>
      <text className="t-sm end c-muted a-fade" style={at(0.1)} x="304" y="182">
        thời gian
      </text>
      <path className="ln thin dash c-muted a-fade" style={at(0.3)} d="M28 122H304" />
      <text className="t-sm c-muted a-fade" style={at(0.3)} x="36" y="140">
        mức thường ngày
      </text>
      {/* Trước khi mua */}
      <g className="a-fade" style={at(0.6, 0.15)}>
        <path className="ln a-draw" style={{ ...at(0.6, 0.7), strokeWidth: 4 }} pathLength="1" d="M28 122H100" />
      </g>
      {/* Điện thoại mới rơi xuống */}
      <g className="c-yellow a-drop" style={at(1.4)}>
        <rect className="soft" x="100" y="14" width="18" height="28" rx="4" />
        <path className="ln thin" d="M106 37h6" />
        <text x="126" y="33">điện thoại mới</text>
      </g>
      {/* Vọt lên rồi quen dần */}
      <g className="a-fade" style={at(2, 0.15)}>
        <path
          className="ln a-draw"
          style={{ ...at(2, 2.8), strokeWidth: 4 }}
          pathLength="1"
          d="M100 122L109 54C150 58 196 116 296 120"
        />
      </g>
      <g className="c-yellow a-fade" style={at(3.4)}>
        <text x="204" y="78">
          quen dần
        </text>
        <Arrow className="thin" x1={200} y1={82} x2={182} y2={92} />
      </g>
      {/* Về lại mức cũ */}
      <g className="a-fade" style={at(4.8)}>
        <circle className="fill c-yellow a-pulse" style={at(4.8)} cx="296" cy="120" r="7" />
        <text className="end c-yellow" x="300" y="104">
          lại như cũ
        </text>
      </g>
    </Scene>
  );
}

/**
 * Căng thẳng vừa đủ: đường cong chữ U ngược, ba chấm lần lượt hiện ở ba vùng
 * uể oải, vừa đủ và quá tải.
 */
function YerkesDodson() {
  return (
    <Scene title="Đường cong chữ U ngược giữa mức căng thẳng và hiệu suất. Căng thẳng ít thì uể oải, vừa đủ thì làm tốt nhất, quá nhiều thì rối và dễ sai.">
      <path className="ln thin c-muted a-fade" style={at(0.1)} d="M32 20V166H300" />
      <text className="t-sm c-muted a-fade" style={at(0.1)} x="40" y="26">
        hiệu suất
      </text>
      <text className="t-sm c-muted a-fade" style={at(0.1)} x="36" y="184">
        căng thẳng ít
      </text>
      <text className="t-sm end c-muted a-fade" style={at(0.1)} x="300" y="184">
        căng thẳng nhiều
      </text>
      {/* Đường cong */}
      <g className="a-fade" style={at(0.5, 0.15)}>
        <path
          className="ln a-draw"
          style={{ ...at(0.5, 2), strokeWidth: 4 }}
          pathLength="1"
          d="M40 158C100 158 120 46 164 46C208 46 228 158 288 158"
        />
      </g>
      {/* Quá ít */}
      <g className="c-blue a-pop" style={at(2.4)}>
        <circle className="fill" cx="86" cy="134" r="8" />
        <text className="mid" x="72" y="112">
          uể oải
        </text>
      </g>
      {/* Quá nhiều */}
      <g className="c-red a-pop" style={at(3.4)}>
        <circle className="fill" cx="242" cy="134" r="8" />
        <text className="mid" x="262" y="112">
          rối, dễ sai
        </text>
      </g>
      {/* Vừa đủ */}
      <g className="c-green a-pop" style={at(4.4)}>
        <circle className="fill a-pulse" style={at(4.9)} cx="164" cy="46" r="9" />
        <text className="t-lg mid" x="164" y="28">
          vừa đủ
        </text>
        <text className="mid" x="164" y="96">
          làm tốt nhất
        </text>
        <path className="ln thin dash" d="M164 58V80" />
      </g>
    </Scene>
  );
}

/**
 * Tự trắc ẩn: hai người cùng vừa vấp ngã. Bên trái nghe lời tự trách và chùn lại,
 * bên phải nghe lời tử tế và đứng dậy thử tiếp.
 */
function TuTracAn() {
  return (
    <Scene title="Hai người cùng vừa làm hỏng việc. Người bên trái tự mắng mình là đồ vô dụng và chùn lại. Người bên phải tự nhủ ai cũng có lúc sai, rồi nhìn lỗi và thử lại.">
      <path className="ln thin dash c-muted a-fade" style={at(0.1)} d="M160 14V150" />
      <text className="t-sm mid c-muted a-fade" style={at(0.1)} x="160" y="188">
        cùng một lần vấp ngã
      </text>
      {/* Hai người lúc đầu đều buồn */}
      <Person className="c-ink a-pop" style={at(0.3)} x={84} y={98} mood="sad" />
      <g className="a-out" style={at(4.2, 0.4)}>
        <Person className="c-ink a-pop" style={at(0.3)} x={236} y={98} mood="sad" />
      </g>
      {/* Bên trái: tự trách */}
      <text className="mid c-red a-fade" style={at(1)} x="84" y="24">
        Tự trách
      </text>
      <Bubble className="c-red a-pop" style={at(1.3)} x={84} y={52} w={112} h={28} text="Đồ vô dụng!" />
      <g className="c-red a-fade" style={at(2.1)}>
        <Arrow x1={126} y1={100} x2={126} y2={130} />
        <text className="mid" x="84" y="158">
          chùn lại, giấu lỗi
        </text>
      </g>
      {/* Bên phải: tử tế với mình */}
      <text className="mid c-green a-fade" style={at(3)} x="236" y="24">
        Tự trắc ẩn
      </text>
      <Bubble className="c-green a-pop" style={at(3.3)} x={236} y={52} w={136} h={28} text="Ai cũng có lúc sai" />
      <Person className="c-green a-fade" style={at(4.2, 0.6)} x={236} y={98} mood="happy" />
      <g className="c-green a-fade" style={at(4.8)}>
        <Arrow x1={280} y1={130} x2={280} y2={100} />
        <text className="mid" x="236" y="158">
          nhìn lỗi, thử lại
        </text>
      </g>
      <g className="c-green a-pop" style={at(5.2)}>
        <path
          className="fill a-pulse"
          style={at(5.7)}
          d="M198 100c-4-7-13-2-8 6l8 8 8-8c5-8-4-13-8-6z"
        />
      </g>
    </Scene>
  );
}

/** Hình minh họa của chủ đề, theo id khái niệm. */
export const camXucIllus: Record<string, ComponentType> = {
  'goi-ten-cam-xuc': GoiTenCamXuc,
  'danh-gia-lai': DanhGiaLai,
  'meo-mo-nhan-thuc': MeoMoNhanThuc,
  'thich-nghi-khoai-lac': ThichNghiKhoaiLac,
  'yerkes-dodson': YerkesDodson,
  'tu-trac-an': TuTracAn,
};
