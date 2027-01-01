import { useEffect, useState, type FormEvent } from 'react';
import type { ExperimentProps } from '../pages/Lab';
import { average, crowdGuesses, pullToCrowd, scatterDots, type Dot } from '../lib/experiments';
import { shuffle } from '../lib/random';

type Phase = 'intro' | 'look' | 'first' | 'second' | 'result';
const LOOK_MS = 1500;
const W = 300;
const H = 210;

interface Round {
  dots: Dot[];
  direction: 'up' | 'down';
}

interface Answer {
  real: number;
  first: number;
  crowd: number[];
  final: number;
}

function makeRounds(): Round[] {
  const directions = shuffle(['up', 'up', 'down', 'down'] as const);
  return shuffle([38, 49, 62, 77]).map((n, i) => ({ dots: scatterDots(n, W, H, 12), direction: directions[i] }));
}

function GuessForm({ label, button, onGuess }: { label: string; button: string; onGuess: (n: number) => void }) {
  const [text, setText] = useState('');
  const value = Number(text);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (value > 0) onGuess(value);
  };
  return (
    <form className="guess-form" onSubmit={submit}>
      <label htmlFor="guess" className="rule">
        {label}
      </label>
      <input
        id="guess"
        className="guess-input"
        type="text"
        inputMode="numeric"
        autoComplete="off"
        autoFocus
        value={text}
        onChange={(e) => setText(e.target.value.replace(/\D/g, '').slice(0, 3))}
      />
      <button type="submit" className="btn btn-primary" disabled={!(value > 0)}>
        {button}
      </button>
    </form>
  );
}

export function DotCrowd({ onDone }: ExperimentProps) {
  const [rounds] = useState(makeRounds);
  const [phase, setPhase] = useState<Phase>('intro');
  const [index, setIndex] = useState(0);
  const [first, setFirst] = useState(0);
  const [crowd, setCrowd] = useState<number[]>([]);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const round = rounds[index];

  useEffect(() => {
    if (phase !== 'look') return;
    const timer = setTimeout(() => setPhase('first'), LOOK_MS);
    return () => clearTimeout(timer);
  }, [phase, index]);

  if (phase === 'intro') {
    return (
      <div className="stage lab-stage">
        <p className="big-stim" aria-hidden="true">
          ∴ ∷ ∵
        </p>
        <p>
          Một đám chấm hiện ra rất nhanh, không kịp đếm. Bạn đoán xem có bao nhiêu chấm. Sau đó bạn xem năm người khác
          đoán thế nào, rồi chốt câu trả lời cuối cùng.
        </p>
        <p className="dimmed">Bốn lượt, mỗi lượt khoảng nửa phút. Cuối bài có một điều cần nói thêm với bạn.</p>
        <button type="button" className="btn btn-primary" onClick={() => setPhase('look')}>
          Bắt đầu
        </button>
      </div>
    );
  }

  const count = (
    <span className="trial-count">
      Lượt {index + 1}/{rounds.length}
    </span>
  );

  if (phase === 'look') {
    return (
      <div className="stage lab-stage">
        {count}
        <svg className="dot-field" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Rất nhiều chấm nằm rải rác">
          {round.dots.map((d, i) => (
            <circle key={i} cx={d.x} cy={d.y} r="4" />
          ))}
        </svg>
      </div>
    );
  }

  if (phase === 'first') {
    return (
      <div className="stage lab-stage" key={`first-${index}`}>
        {count}
        <GuessForm
          label="Bạn đoán có bao nhiêu chấm?"
          button="Chốt lần đoán đầu"
          onGuess={(n) => {
            setFirst(n);
            setCrowd(crowdGuesses(n, round.direction));
            setPhase('second');
          }}
        />
      </div>
    );
  }

  if (phase === 'second') {
    return (
      <div className="stage lab-stage" key={`second-${index}`}>
        {count}
        <div>
          <p className="dimmed">Năm người khác đoán:</p>
          <p className="crowd">
            {crowd.map((n, i) => (
              <span key={i}>{n}</span>
            ))}
          </p>
        </div>
        <p>
          Lúc đầu bạn đoán <b>{first}</b>. Bạn có thể giữ nguyên hoặc sửa.
        </p>
        <GuessForm
          label="Câu trả lời cuối cùng của bạn?"
          button="Chốt"
          onGuess={(n) => {
            setAnswers((a) => [...a, { real: round.dots.length, first, crowd, final: n }]);
            if (index + 1 < rounds.length) {
              setIndex(index + 1);
              setPhase('look');
            } else {
              setPhase('result');
              onDone();
            }
          }}
        />
      </div>
    );
  }

  const pull = Math.round(average(answers.map((a) => pullToCrowd(a.first, a.crowd, a.final))) * 100);
  return (
    <div className="card step">
      <div>
        <span className="label">Kết quả của bạn</span>
        <p className="result-figure">
          {pull}% <small>quãng đường từ ý của bạn tới ý của nhóm mà bạn đã dịch sang</small>
        </p>
      </div>
      <div className="callout tone-red">
        <span className="label">Điều cần nói thêm</span>
        <p>
          Không có năm người nào cả. Máy bịa ra các con số đó, cố ý lệch hẳn khỏi lần đoán đầu của bạn. Chúng không
          dựa vào số chấm thật.
        </p>
      </div>
      <table className="lab-table">
        <caption className="sr-only">Bốn lượt đoán của bạn</caption>
        <thead>
          <tr>
            <th scope="col">Lần đầu</th>
            <th scope="col">"Nhóm"</th>
            <th scope="col">Chốt</th>
            <th scope="col">Số thật</th>
          </tr>
        </thead>
        <tbody>
          {answers.map((a, i) => (
            <tr key={i}>
              <td>{a.first}</td>
              <td>{Math.round(average(a.crowd))}</td>
              <td>
                <b>{a.final}</b>
              </td>
              <td>{a.real}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="callout">
        <span className="label">Điều gì vừa xảy ra</span>
        <p>
          {pull < 10
            ? 'Bạn gần như giữ nguyên ý mình. Nhiều người thì dịch một đoạn về phía nhóm. '
            : pull < 60
              ? 'Bạn dịch một đoạn về phía nhóm nhưng vẫn giữ phần nào ý mình, như cách nhiều người vẫn làm. '
              : 'Bạn nghiêng hẳn về phía nhóm. '}
          Khi không chắc, ta coi ý kiến của người khác là một nguồn thông tin. Việc đó thường hợp lý, vì người khác có
          thể thấy điều ta bỏ sót.
        </p>
      </div>
      <p>
        Chỗ nguy hiểm là ta hiếm khi hỏi các con số ấy từ đâu ra. Lượt thích, số sao hay "đã bán 10.000" đều có thể bị
        làm giả. Hãy tự đoán trước, rồi mới xem người khác nói gì.
      </p>
      <p className="note">
        Đây là kiểu hùa theo vì thiếu thông tin. Trong thí nghiệm của Asch, người tham gia thấy rõ đáp án mà vẫn nói
        theo nhóm, vì ngại khác mọi người. Cách đo mức dịch chuyển dựa theo các nghiên cứu về nghe lời khuyên, như của
        Yaniv và Kleinberger, 2000.
      </p>
    </div>
  );
}
