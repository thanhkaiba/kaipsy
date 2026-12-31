import { useState } from 'react';
import type { ExperimentProps } from '../pages/Lab';

interface Frame {
  id: 'gain' | 'loss';
  sure: { name: string; text: string };
  risky: { name: string; text: string };
}

const gain: Frame = {
  id: 'gain',
  sure: { name: 'Phương án A', text: 'Chắc chắn cứu được 200 người.' },
  risky: { name: 'Phương án B', text: 'Có 1/3 khả năng cứu được cả 600 người, và 2/3 khả năng không cứu được ai.' },
};

const loss: Frame = {
  id: 'loss',
  sure: { name: 'Phương án C', text: 'Chắc chắn 400 người sẽ chết.' },
  risky: { name: 'Phương án D', text: 'Có 1/3 khả năng không ai chết, và 2/3 khả năng cả 600 người chết.' },
};

type Choice = 'sure' | 'risky';

export function Framing({ onDone }: ExperimentProps) {
  const [frames] = useState<Frame[]>(() => (Math.random() < 0.5 ? [gain, loss] : [loss, gain]));
  const [choices, setChoices] = useState<Partial<Record<Frame['id'], Choice>>>({});
  const step = Object.keys(choices).length;

  const choose = (frame: Frame, choice: Choice) => {
    setChoices((c) => ({ ...c, [frame.id]: choice }));
    if (step === 1) onDone();
    window.scrollTo(0, 0);
  };

  if (step < 2) {
    const frame = frames[step];
    return (
      <div className="stage lab-stage" key={frame.id}>
        <span className="trial-count">Tình huống {step + 1}/2</span>
        <p>
          {step === 0
            ? 'Một dịch bệnh lạ sắp bùng phát và dự kiến làm 600 người thiệt mạng. Bạn là người quyết định cách ứng phó. Các chuyên gia đưa ra hai phương án:'
            : 'Bây giờ hãy coi như bạn chưa quyết định gì. Vẫn dịch bệnh đó, vẫn 600 người gặp nguy hiểm, nhưng một nhóm chuyên gia khác trình bày hai phương án như sau:'}
        </p>
        <p className="rule">Bạn chọn phương án nào?</p>
        <div className="options-2">
          <button type="button" className="option-card" onClick={() => choose(frame, 'sure')}>
            <b>{frame.sure.name}</b>
            {frame.sure.text}
          </button>
          <button type="button" className="option-card" onClick={() => choose(frame, 'risky')}>
            <b>{frame.risky.name}</b>
            {frame.risky.text}
          </button>
        </div>
        <p className="dimmed">Không có đáp án đúng hay sai.</p>
      </div>
    );
  }

  const consistent = choices.gain === choices.loss;
  const label = (c: Choice | undefined) => (c === 'sure' ? 'phương án chắc chắn' : 'phương án may rủi');
  return (
    <div className="card step">
      <div>
        <span className="label">Kết quả của bạn</span>
        <h2>{consistent ? 'Bạn chọn nhất quán ở cả hai cách hỏi' : 'Bạn đổi lựa chọn khi cách hỏi thay đổi'}</h2>
      </div>
      <p>
        Khi đề bài nói về số người được cứu, bạn chọn {label(choices.gain)}. Khi đề bài nói về số người chết, bạn chọn{' '}
        {label(choices.loss)}.
      </p>
      <div className="bars">
        <div className="bar-row tone-green">
          <header>
            <span>Nói "cứu được": người chọn phương án chắc chắn</span>
            <b>72%</b>
          </header>
          <div className="bar">
            <span style={{ width: '72%' }} />
          </div>
        </div>
        <div className="bar-row tone-red">
          <header>
            <span>Nói "sẽ chết": người chọn phương án chắc chắn</span>
            <b>22%</b>
          </header>
          <div className="bar">
            <span style={{ width: '22%' }} />
          </div>
        </div>
      </div>
      <div className="callout">
        <span className="label">Điều gì vừa xảy ra</span>
        <p>
          A và C là một: cứu 200 người trong 600 nghĩa là 400 người chết. B và D cũng là một. Hai tình huống chỉ khác
          nhau ở cách diễn đạt. Vậy mà trong nghiên cứu gốc, hai nhóm người đọc hai cách diễn đạt đã chọn gần như ngược
          nhau.
        </p>
      </div>
      <p>
        Khi nghĩ về thứ được, ta thích sự chắc chắn. Khi nghĩ về thứ mất, ta sẵn sàng đánh cược để tránh mất mát. Quảng
        cáo, tin tức và cả lời bác sĩ đều có thể đổi quyết định của bạn chỉ bằng cách chọn nói "90% sống sót" hay "10%
        tử vong".
      </p>
      <p className="note">
        {consistent
          ? 'Bạn đọc hai đề liên tiếp nên dễ nhận ra chúng giống nhau. Trong nghiên cứu gốc, mỗi người chỉ đọc một đề. '
          : choices.gain === 'sure'
            ? 'Bạn không hề đơn độc: bạn đổi đúng theo hướng mà nghiên cứu gốc ghi nhận. '
            : 'Bạn đổi theo hướng ngược với số đông trong nghiên cứu gốc, một kiểu hiếm gặp hơn. '}
        Số liệu từ Tversky và Kahneman, 1981.
      </p>
    </div>
  );
}
