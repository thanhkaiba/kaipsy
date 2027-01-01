import { useState } from 'react';
import { concepts, labs, myths } from '../data';
import { ReminderSetting } from '../components/Reminder';
import { actions, useProgress, type ThemeChoice } from '../lib/store';

const themes: { value: ThemeChoice; label: string }[] = [
  { value: 'auto', label: 'Theo máy' },
  { value: 'light', label: 'Sáng' },
  { value: 'dark', label: 'Tối' },
];

export function About() {
  const { theme, done } = useProgress();
  const [confirming, setConfirming] = useState(false);
  const [wiped, setWiped] = useState(false);

  return (
    <div className="prose">
      <header className="page-head">
        <h1>Về Kaipsy</h1>
        <p className="lede">
          Kaipsy giúp bạn hiểu tâm lý học bằng cách tự mình trải qua các hiện tượng trước, rồi mới đọc lời giải thích.
        </p>
      </header>

      <h2>Trong ứng dụng có gì</h2>
      <ul>
        <li>{concepts.length} bài học ngắn, mỗi bài bắt đầu từ một tình huống đời thường.</li>
        <li>{labs.length} thí nghiệm ngắn mà bạn là người tham gia.</li>
        <li>{myths.length} câu nói phổ biến về tâm trí để bạn thử phân biệt lầm tưởng với điều có cơ sở.</li>
        <li>Phần ôn tập ngắt quãng, tự nhắc lại bài cũ sau những khoảng nghỉ dài dần.</li>
      </ul>

      <h2>Về độ tin cậy</h2>
      <p>
        Mỗi bài đều ghi nghiên cứu gốc và nói rõ khi bằng chứng còn yếu, khó lặp lại, hoặc hay bị kể sai. Tâm lý học là
        khoa học đang tự sửa mình, nên một kết quả nổi tiếng chưa chắc đã vững.
      </p>
      <p>
        Kết quả thí nghiệm của bạn ở đây chỉ để minh họa. Chúng không phải bài kiểm tra trí tuệ hay công cụ chẩn đoán.
      </p>

      <div className="callout tone-red">
        <span className="label">Khi bạn cần được giúp đỡ</span>
        <p>
          Kaipsy là tài liệu học, không thay thế cho bác sĩ hay nhà tâm lý. Nếu bạn buồn bã, lo âu hay kiệt sức kéo dài,
          hãy tìm gặp chuyên gia sức khỏe tinh thần. Nếu bạn đang nghĩ tới việc làm hại bản thân, đừng ở một mình: hãy
          nói ngay với một người bạn tin cậy và tới bệnh viện gần nhất, hoặc gọi cấp cứu 115 hay 113. Trẻ em và người lo cho trẻ
          có thể gọi Tổng đài quốc gia bảo vệ trẻ em 111, miễn phí, suốt ngày đêm.
        </p>
      </div>

      <h2>Giao diện</h2>
      <div>
        <div className="seg" role="group" aria-label="Chọn giao diện">
          {themes.map((t) => (
            <button key={t.value} type="button" aria-pressed={theme === t.value} onClick={() => actions.setTheme(t.value)}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <ReminderSetting />

      <h2>Dữ liệu của bạn</h2>
      <p>
        Tiến độ học được lưu ngay trên thiết bị này và không gửi đi đâu. Đổi máy, gỡ ứng dụng hoặc xóa dữ liệu của ứng
        dụng thì tiến độ sẽ mất.
      </p>
      {wiped && <p className="verdict good">Đã xóa tiến độ. Bạn có thể bắt đầu lại từ đầu.</p>}
      {confirming ? (
        <div className="confirm">
          <p>
            Xóa {Object.keys(done).length} bài đã học, lịch ôn tập và chuỗi ngày học? Việc này không hoàn tác được.
          </p>
          <div className="row">
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => {
                actions.reset();
                setConfirming(false);
                setWiped(true);
              }}
            >
              Xóa toàn bộ tiến độ
            </button>
            <button type="button" className="btn btn-quiet" onClick={() => setConfirming(false)}>
              Giữ lại
            </button>
          </div>
        </div>
      ) : (
        <div>
          <button
            type="button"
            className="btn btn-quiet"
            onClick={() => {
              setConfirming(true);
              setWiped(false);
            }}
          >
            Xóa tiến độ và học lại từ đầu
          </button>
        </div>
      )}
    </div>
  );
}
