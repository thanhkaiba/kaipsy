import { useEffect, useRef, useState } from 'react';
import type { ExperimentProps } from '../pages/Lab';
import { STROOP_COLORS, STROOP_MAX_MS, makeStroopTrials, summarizeStroop, type StroopAnswer } from '../lib/experiments';

type Phase = 'intro' | 'run' | 'result';
const FIXATION_MS = 500;

export function Stroop({ onDone }: ExperimentProps) {
  const [phase, setPhase] = useState<Phase>('intro');
  const [trials] = useState(() => makeStroopTrials());
  const [index, setIndex] = useState(0);
  // Lượt nào đã hiện chữ. So với `index` nên lượt mới luôn bắt đầu bằng dấu cộng, không lộ chữ sớm.
  const [shownIndex, setShownIndex] = useState(-1);
  const shown = shownIndex === index;
  const answers = useRef<StroopAnswer[]>([]);
  const shownAt = useRef(0);

  useEffect(() => {
    if (phase !== 'run') return;
    const timer = setTimeout(() => {
      shownAt.current = performance.now();
      setShownIndex(index);
    }, FIXATION_MS);
    return () => clearTimeout(timer);
  }, [phase, index]);

  const respond = (color: number) => {
    if (phase !== 'run' || !shown) return;
    const trial = trials[index];
    answers.current.push({
      congruent: trial.congruent,
      correct: color === trial.ink,
      ms: performance.now() - shownAt.current,
    });
    if (index + 1 >= trials.length) {
      setPhase('result');
      onDone();
    } else {
      setIndex(index + 1);
    }
  };

  const respondRef = useRef(respond);
  respondRef.current = respond;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Giữ phím thì bàn phím tự lặp: không tính là câu trả lời.
      if (e.repeat) return;
      const n = Number(e.key);
      if (n >= 1 && n <= STROOP_COLORS.length) respondRef.current(n - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (phase === 'intro') {
    return (
      <div className="stage lab-stage">
        <p className="big-stim" style={{ color: 'var(--s-blue)' }}>
          ĐỎ
        </p>
        <p>
          Một chữ sẽ hiện ra. Hãy bấm <b>màu mực</b> của chữ, đừng bấm theo nghĩa của chữ. Ở ví dụ trên, đáp án là
          Xanh.
        </p>
        <p className="dimmed">Có {trials.length} lượt. Trả lời nhanh nhất có thể mà vẫn đúng.</p>
        <button type="button" className="btn btn-primary" onClick={() => setPhase('run')}>
          Bắt đầu
        </button>
        <p className="trial-count">Nếu bạn khó phân biệt màu sắc, kết quả thí nghiệm này có thể không phản ánh đúng.</p>
      </div>
    );
  }

  if (phase === 'run') {
    const trial = trials[index];
    return (
      <div className="stage lab-stage">
        <span className="trial-count">
          Lượt {index + 1}/{trials.length}
        </span>
        <p className="big-stim" style={{ color: shown ? STROOP_COLORS[trial.ink].css : 'var(--stage-muted)' }} aria-live="off">
          {shown ? STROOP_COLORS[trial.word].word : '+'}
        </p>
        <div className="pad pad-4">
          {STROOP_COLORS.map((c, i) => (
            <button key={c.label} type="button" onClick={() => respond(i)} disabled={!shown}>
              <kbd>{i + 1}</kbd>
              {c.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const s = summarizeStroop(answers.current);
  const max = Math.max(s.congruentMs ?? 0, s.incongruentMs ?? 0, 1);
  const effect = s.effectMs === null ? null : Math.round(s.effectMs);
  return (
    <div className="card step">
      <div>
        <span className="label">Kết quả của bạn</span>
        {effect === null ? (
          <h2>Chưa đủ lượt trả lời đúng để so sánh</h2>
        ) : (
          <p className="result-figure">
            {effect > 0 ? '+' : ''}
            {effect} <small>mili giây khi chữ và màu lệch nhau</small>
          </p>
        )}
      </div>
      <div className="bars">
        <div className="bar-row tone-green">
          <header>
            <span>Chữ khớp với màu mực</span>
            <b>{s.congruentMs === null ? 'không có' : `${Math.round(s.congruentMs)} ms`}</b>
          </header>
          <div className="bar">
            <span style={{ width: `${((s.congruentMs ?? 0) / max) * 100}%` }} />
          </div>
        </div>
        <div className="bar-row tone-red">
          <header>
            <span>Chữ lệch với màu mực</span>
            <b>{s.incongruentMs === null ? 'không có' : `${Math.round(s.incongruentMs)} ms`}</b>
          </header>
          <div className="bar">
            <span style={{ width: `${((s.incongruentMs ?? 0) / max) * 100}%` }} />
          </div>
        </div>
      </div>
      <p className="note">
        Trả lời đúng {s.correct}/{s.total} lượt. Thời gian chỉ tính trên các lượt đúng và bỏ qua lượt lâu hơn{' '}
        {STROOP_MAX_MS / 1000} giây, vì khi đó nhiều khả năng bạn bị ngắt quãng.
      </p>
      <div className="callout">
        <span className="label">Điều gì vừa xảy ra</span>
        <p>
          {effect === null
            ? 'Lần này chưa có đủ lượt đúng ở cả hai loại để đo. Với hầu hết mọi người, lượt lệch màu chậm hơn rõ rệt. '
            : effect > 20
              ? 'Bạn chậm hơn khi chữ và màu mâu thuẫn. '
              : 'Lần này bạn gần như không chậm đi, điều khá hiếm. Với hầu hết mọi người, lượt lệch màu chậm hơn rõ rệt. '}
          Đọc là việc bạn đã luyện hàng chục nghìn giờ nên nó tự chạy, kể cả khi bạn không muốn. Nghĩa của chữ ập đến
          trước, và não phải mất thêm thời gian để gạt nó đi rồi mới gọi được tên màu.
        </p>
      </div>
      <p className="note">
        Hiệu ứng mang tên John Ridley Stroop, người công bố nó năm 1935. Đây là một trong những kết quả được lặp lại
        nhiều nhất trong tâm lý học.
      </p>
    </div>
  );
}
