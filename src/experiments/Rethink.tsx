import { useState } from 'react';
import type { ExperimentProps } from '../pages/Lab';
import { summarizeFeelings, type FeelingAnswer } from '../lib/experiments';
import { shuffle } from '../lib/random';

interface Story {
  text: string;
  thoughts: string[];
}

const stories: Story[] = [
  {
    text: 'Bạn đã đặt lịch cắt tóc lúc 9 giờ. Tới nơi, tiệm bảo bạn chờ thêm 40 phút.',
    thoughts: [
      'Họ đang làm kỹ cho khách trước. Tới lượt mình, chắc họ cũng làm kỹ như vậy.',
      'Mình có 40 phút không ai giục. Hiếm khi được thế.',
      'Có thể sáng nay tiệm thiếu người, và họ cũng đang cuống.',
    ],
  },
  {
    text: 'Bạn cùng nhóm nộp phần của họ trễ một ngày mà không báo trước.',
    thoughts: [
      'Có thể họ gặp chuyện riêng và ngại nói ra.',
      'Lần này cho mình biết nhóm cần hẹn mốc sớm hơn.',
      'Họ vẫn làm xong, chỉ là chưa biết cách báo khi bị kẹt.',
    ],
  },
  {
    text: 'Trong quán, người bàn bên nói chuyện điện thoại rất to suốt mười phút.',
    thoughts: [
      'Có thể đầu dây bên kia là bố mẹ già nghe không rõ.',
      'Có lẽ họ đang có chuyện gấp nên không để ý giọng mình to.',
      'Cuộc gọi rồi cũng xong, và mình vẫn còn cả buổi ngồi đây.',
    ],
  },
  {
    text: 'Bạn nhắn một tin dài để hỏi ý kiến. Người kia chỉ trả lời một chữ: "Ừ".',
    thoughts: [
      'Có thể họ đang bận, đọc vội rồi định nói kỹ hơn sau.',
      'Với nhiều người, "ừ" đơn giản là đồng ý.',
      'Họ trả lời ngay, tức là có để tâm tới tin của mình.',
    ],
  },
];

const MAX = 10;
const START = 5;

/** Dấu thập phân kiểu Việt Nam, bỏ phần ",0". */
const show = (n: number) => (Math.round(n * 10) / 10).toString().replace('.', ',');

function Rate({ id, question, onRate }: { id: string; question: string; onRate: (n: number) => void }) {
  const [value, setValue] = useState(START);
  return (
    <div className="rate">
      <label htmlFor={id} className="rule">
        {question}
      </label>
      <p className="typed" aria-hidden="true">
        {value}
      </p>
      <input
        id={id}
        className="slider"
        type="range"
        min={0}
        max={MAX}
        step={1}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        aria-valuetext={`${value} trên ${MAX}`}
      />
      <p className="rate-ends" aria-hidden="true">
        <span>0: không hề bực</span>
        <span>10: bực hết mức</span>
      </p>
      <button type="button" className="btn btn-primary" onClick={() => onRate(value)}>
        Chốt mức {value}
      </button>
    </div>
  );
}

export function Rethink({ onDone }: ExperimentProps) {
  const [plan] = useState(() => {
    // Một nửa số chuyện được đổi cách nghĩ, nửa kia chỉ đọc lại, để biết phần giảm nào là nhờ cách nghĩ mới.
    const rethink = shuffle([true, true, false, false]);
    return shuffle(stories).map((s, i) => ({ ...s, rethink: rethink[i] }));
  });
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [before, setBefore] = useState<number | null>(null);
  const [thought, setThought] = useState<string | null>(null);
  const [answers, setAnswers] = useState<FeelingAnswer[]>([]);

  if (!started) {
    return (
      <div className="stage lab-stage">
        <p className="rule">Bốn chuyện nhỏ dễ làm người ta bực</p>
        <p>
          Với mỗi chuyện, hãy tưởng tượng nó vừa xảy ra với mình và chấm xem bạn bực đến mức nào. Sau đó làm theo lời
          nhắc rồi chấm lại.
        </p>
        <p className="dimmed">Hãy chấm theo cảm giác thật. Không có mức nào là đúng.</p>
        <button type="button" className="btn btn-primary" onClick={() => setStarted(true)}>
          Bắt đầu
        </button>
      </div>
    );
  }

  if (index < plan.length) {
    const story = plan[index];
    const count = (
      <span className="trial-count">
        Chuyện {index + 1}/{plan.length}
      </span>
    );
    const finish = (after: number) => {
      setAnswers((a) => [...a, { rethink: story.rethink, before: before!, after }]);
      setBefore(null);
      setThought(null);
      setIndex(index + 1);
      if (index + 1 === plan.length) onDone();
      else window.scrollTo(0, 0);
    };

    if (before === null) {
      return (
        <div className="stage lab-stage" key={`a${index}`}>
          {count}
          <p className="story">{story.text}</p>
          <Rate id="rate-before" question="Bạn bực đến mức nào?" onRate={setBefore} />
        </div>
      );
    }

    if (story.rethink && thought === null) {
      return (
        <div className="stage lab-stage" key={`b${index}`}>
          {count}
          <p className="story">{story.text}</p>
          <p className="rule">Cách nghĩ nào nghe hợp lý nhất với bạn?</p>
          <div className="options-2">
            {story.thoughts.map((t) => (
              <button key={t} type="button" className="option-card" onClick={() => setThought(t)}>
                {t}
              </button>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="stage lab-stage" key={`c${index}`}>
        {count}
        <p className="dimmed">
          {story.rethink ? 'Hãy nhìn lại chuyện này theo cách nghĩ bạn vừa chọn.' : 'Hãy đọc lại câu chuyện một lần nữa, thật chậm.'}
        </p>
        <p className="story">{story.text}</p>
        {thought && <p className="story thought">{thought}</p>}
        <Rate id="rate-after" question="Còn bây giờ, bạn bực đến mức nào?" onRate={finish} />
      </div>
    );
  }

  const fresh = summarizeFeelings(answers, true);
  const again = summarizeFeelings(answers, false);
  const edge = fresh.drop - again.drop;
  const rows = [
    { name: 'Đổi cách nghĩ', tone: 'tone-green', ...fresh },
    { name: 'Chỉ đọc lại', tone: 'tone-blue', ...again },
  ];
  return (
    <div className="card step">
      <div>
        <span className="label">Kết quả của bạn</span>
        <h2>
          {edge >= 0.5
            ? 'Đổi cách nghĩ làm bạn bớt bực nhiều hơn'
            : edge > -0.5
              ? 'Hai cách cho kết quả gần như nhau'
              : 'Lần này, chỉ đọc lại làm bạn bớt bực nhiều hơn'}
        </h2>
      </div>
      <div className="bars">
        {rows.map((r) => (
          <div className={`bar-row ${r.tone}`} key={r.name}>
            <header>
              <span>{r.name}</span>
              <b>
                {show(r.before)} → {show(r.after)}
              </b>
            </header>
            <div className="bar">
              <span style={{ width: `${(r.before / MAX) * 100}%`, opacity: 0.45 }} />
            </div>
            <div className="bar">
              <span style={{ width: `${(r.after / MAX) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
      <p className="note">Thanh nhạt là mức bực lúc đầu, thanh đậm là mức bực khi chấm lại. Thang điểm từ 0 đến 10.</p>
      <div className="callout">
        <span className="label">Điều gì vừa xảy ra</span>
        <p>
          Chuyện xảy ra không đổi, chỉ cách bạn hiểu nó thay đổi. Đó là đánh giá lại tình huống. Hai chuyện "chỉ đọc
          lại" dùng để so sánh, vì cơn bực cũng có thể tự nguội đi theo thời gian.
        </p>
      </div>
      <p>
        Cách nghĩ mới chỉ có tác dụng khi bạn thấy nó hợp lý. Nó cũng không có nghĩa là bỏ qua mọi chuyện: nếu ai đó
        đối xử tệ với bạn, cơn giận là tín hiệu đáng nghe.
      </p>
      <p className="note">
        Bốn câu chuyện là quá ít để kết luận về riêng bạn, và bạn có thể đã đoán được thí nghiệm muốn gì. Khi gộp hàng
        trăm phép so sánh, đổi cách nghĩ giúp điều chỉnh cảm xúc ở mức nhỏ đến vừa (Webb và cộng sự, 2012).
      </p>
    </div>
  );
}
