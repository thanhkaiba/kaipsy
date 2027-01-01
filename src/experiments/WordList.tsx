import { useEffect, useState } from 'react';
import type { ExperimentProps } from '../pages/Lab';
import { byThirds, pickWords } from '../lib/experiments';
import { recalled } from '../lib/text';

type Phase = 'intro' | 'show' | 'recall' | 'result';
const WORD_MS = 1300;
const GAP_MS = 300;

export function WordList({ onDone }: ExperimentProps) {
  const [phase, setPhase] = useState<Phase>('intro');
  const [words] = useState(() => pickWords());
  const [tick, setTick] = useState(0);
  const [text, setText] = useState('');

  useEffect(() => {
    if (phase !== 'show') return;
    if (tick >= words.length * 2) {
      setPhase('recall');
      return;
    }
    const timer = setTimeout(() => setTick((t) => t + 1), tick % 2 === 0 ? WORD_MS : GAP_MS);
    return () => clearTimeout(timer);
  }, [phase, tick, words.length]);

  if (phase === 'intro') {
    return (
      <div className="stage lab-stage">
        <p className="big-stim">15 từ</p>
        <p>
          Mười lăm từ quen thuộc sẽ hiện ra, mỗi lần một từ. Sau đó bạn gõ lại tất cả những từ mình nhớ được, theo thứ
          tự nào cũng được.
        </p>
        <p className="dimmed">Mất khoảng nửa phút để xem hết danh sách.</p>
        <button type="button" className="btn btn-primary" onClick={() => setPhase('show')}>
          Bắt đầu
        </button>
      </div>
    );
  }

  if (phase === 'show') {
    const i = tick / 2;
    return (
      <div className="stage lab-stage">
        <span className="trial-count">
          Từ {Math.min(Math.floor(i) + 1, words.length)}/{words.length}
        </span>
        <p className="big-stim" aria-live="off">
          {tick % 2 === 0 && i < words.length ? words[i] : '\u00a0'}
        </p>
      </div>
    );
  }

  if (phase === 'recall') {
    return (
      <div className="stage lab-stage">
        <label htmlFor="recall" className="rule">
          Bạn nhớ được những từ nào?
        </label>
        <textarea
          id="recall"
          className="recall-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Gõ các từ, cách nhau bằng dấu cách hoặc dấu phẩy"
          autoFocus
          autoCapitalize="none"
          spellCheck={false}
        />
        <p className="dimmed">Gõ không dấu cũng được. Thứ tự không quan trọng.</p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            setPhase('result');
            onDone();
          }}
        >
          Tôi chỉ nhớ được chừng này
        </button>
      </div>
    );
  }

  const hits = recalled(text, words);
  const total = hits.filter(Boolean).length;
  const [first, middle, last] = byThirds(hits);
  const curve = first > middle && last > middle;
  return (
    <div className="card step">
      <div>
        <span className="label">Kết quả của bạn</span>
        <p className="result-figure">
          {total}/{words.length} <small>từ nhớ được</small>
        </p>
      </div>
      <div>
        <div className="positions" role="img" aria-label={`Đầu danh sách nhớ ${first} từ, giữa ${middle} từ, cuối ${last} từ`}>
          {hits.map((hit, i) => (
            <span key={i} className={hit ? 'hit' : ''} />
          ))}
        </div>
        <div className="positions-axis">
          <span>5 từ đầu: {first}</span>
          <span>5 từ giữa: {middle}</span>
          <span>5 từ cuối: {last}</span>
        </div>
      </div>
      <div className="word-chips" aria-label="Danh sách từ theo thứ tự đã hiện">
        {words.map((w, i) => (
          <span key={w} className={hits[i] ? 'hit' : ''}>
            {w}
          </span>
        ))}
      </div>
      <div className="callout">
        <span className="label">Điều gì vừa xảy ra</span>
        <p>
          {curve
            ? 'Bạn nhớ phần đầu và phần cuối tốt hơn phần giữa, đúng như mẫu hình kinh điển. '
            : 'Khi gộp kết quả của nhiều người, phần đầu và phần cuối danh sách thường được nhớ tốt hơn phần giữa. Một lần làm của một người thì có thể lệch khỏi mẫu hình đó. '}
          Những từ đầu tiên có nhiều thời gian được nhẩm lại nên kịp đi vào trí nhớ dài hạn. Những từ cuối cùng có lẽ
          vẫn còn nằm trong trí nhớ ngắn hạn lúc bạn bắt đầu gõ, dù cách giải thích này còn được tranh luận. Các từ ở
          giữa không có lợi thế nào.
        </p>
      </div>
      <p>
        Vì vậy, trong một buổi học hay một bài thuyết trình, điều quan trọng nhất nên nằm ở đầu hoặc cuối. Và khi học
        một danh sách dài, hãy đổi thứ tự giữa các lần ôn để phần giữa không bị thiệt mãi.
      </p>
      <p className="note">Hiệu ứng vị trí trong chuỗi được Murdock đo kỹ năm 1962 và đã được lặp lại rất nhiều lần.</p>
    </div>
  );
}
