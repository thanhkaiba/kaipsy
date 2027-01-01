import { useState } from 'react';
import type { ExperimentProps } from '../pages/Lab';
import { MullerLyerFigure } from '../components/MullerLyerFigure';

const TOP = 170;
const MIN = 110;
const MAX = 260;

export function MullerLyer({ onDone }: ExperimentProps) {
  // Bắt đầu ở một đầu thanh trượt, chọn ngẫu nhiên, để người học không đoán được theo vị trí giữa.
  const [bottom, setBottom] = useState(() => (Math.random() < 0.5 ? MIN + 6 : MAX - 6));
  const [locked, setLocked] = useState(false);
  const errorPct = Math.round(((bottom - TOP) / TOP) * 100);

  return (
    <div className="stack">
      <div className="stage lab-stage">
        <p>
          {locked
            ? 'Hai đường gióng màu vàng đánh dấu hai đầu của đoạn trên.'
            : 'Kéo thanh trượt cho tới khi bạn thấy đoạn dưới dài đúng bằng đoạn trên.'}
        </p>
        <div style={{ width: '100%', maxWidth: 460 }}>
          <MullerLyerFigure
            top={TOP}
            bottom={bottom}
            guides={locked}
            title="Đoạn trên có các nét xiên chĩa ra ngoài và giữ nguyên độ dài. Đoạn dưới có các nét xiên chĩa vào trong và thay đổi theo thanh trượt."
          />
        </div>
        {!locked && (
          <>
            <label className="sr-only" htmlFor="ml-length">
              Độ dài đoạn dưới
            </label>
            <input
              id="ml-length"
              className="slider"
              type="range"
              min={MIN}
              max={MAX}
              step={1}
              value={bottom}
              onChange={(e) => setBottom(Number(e.target.value))}
            />
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setLocked(true);
                onDone();
              }}
            >
              Tôi thấy bằng nhau rồi
            </button>
          </>
        )}
      </div>

      {locked && (
        <div className="card step">
          <div>
            <span className="label">Kết quả của bạn</span>
            <p className="result-figure">
              {errorPct > 0 ? '+' : ''}
              {errorPct}% <small>{errorPct === 0 ? 'chính xác tuyệt đối' : errorPct > 0 ? 'bạn kéo đoạn dưới dài hơn đoạn trên' : 'bạn kéo đoạn dưới ngắn hơn đoạn trên'}</small>
            </p>
          </div>
          <div className="callout">
            <span className="label">Điều gì vừa xảy ra</span>
            <p>
              {errorPct >= 3
                ? 'Bạn đã kéo đoạn dưới dài hơn mức cần thiết, giống phần lớn mọi người. '
                : errorPct <= -3
                  ? 'Bạn kéo đoạn dưới ngắn hơn, điều khá hiếm gặp. Phần lớn mọi người kéo dài hơn mức cần thiết. '
                  : 'Bạn gần như không bị lừa. Phần lớn mọi người kéo đoạn dưới dài hơn mức cần thiết. '}
              Các nét xiên chĩa vào trong làm đoạn thẳng trông ngắn lại, nên ta bù bằng cách kéo nó dài ra. Đây là ảo ảnh
              Müller-Lyer, được mô tả từ năm 1889.
            </p>
          </div>
          <p>
            Điều đáng nhớ nhất: biết rõ đây là ảo ảnh cũng không làm nó biến mất. Mắt không đo đạc như cây thước. Não
            dựng nên hình ảnh từ các manh mối xung quanh, và phần lớn thời gian cách làm đó rất hiệu quả.
          </p>
          <p className="note">
            Vì sao ảo ảnh này xảy ra vẫn còn được tranh luận. Một giả thuyết nổi tiếng cho rằng não đọc các nét xiên
            như góc tường gần và xa. Một nghiên cứu năm 1966 báo cáo mức độ bị lừa khác nhau giữa các
            nền văn hóa, nhưng bằng chứng này còn gây tranh cãi.
          </p>
        </div>
      )}
    </div>
  );
}
