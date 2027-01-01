import { useEffect, useRef, useState } from 'react';
import type { ExperimentProps } from '../pages/Lab';
import { announce } from '../components/Announcer';
import { makeDigits } from '../lib/experiments';

type Phase = 'intro' | 'show' | 'input' | 'feedback' | 'result';
const START = 3;
const MAX = 12;
const DIGIT_MS = 750;
const GAP_MS = 250;

export function DigitSpan({ onDone }: ExperimentProps) {
  const [phase, setPhase] = useState<Phase>('intro');
  const [length, setLength] = useState(START);
  const [fails, setFails] = useState(0);
  const [best, setBest] = useState(0);
  const [seq, setSeq] = useState<number[]>([]);
  /** Bước chiếu: số chẵn là đang hiện chữ số thứ tick/2, số lẻ là khoảng trống. */
  const [tick, setTick] = useState(0);
  const [typed, setTyped] = useState<number[]>([]);

  const present = (len: number) => {
    setSeq(makeDigits(len));
    setTyped([]);
    setTick(0);
    setPhase('show');
  };

  useEffect(() => {
    if (phase !== 'show') return;
    if (tick >= seq.length * 2) {
      setPhase('input');
      return;
    }
    const timer = setTimeout(() => setTick((t) => t + 1), tick % 2 === 0 ? DIGIT_MS : GAP_MS);
    return () => clearTimeout(timer);
  }, [phase, tick, seq.length]);

  const correct = typed.length === seq.length && typed.every((d, i) => d === seq[i]);

  const submit = () => {
    if (phase !== 'input' || typed.length === 0) return;
    setPhase('feedback');
    announce(correct ? `Đúng cả ${length} số.` : `Chưa khớp. Dãy số là ${seq.join(' ')}. Bạn bấm ${typed.join(' ')}.`);
  };

  const next = () => {
    if (correct) {
      setBest(length);
      if (length >= MAX) {
        setPhase('result');
        onDone();
        return;
      }
      setFails(0);
      setLength(length + 1);
      present(length + 1);
    } else if (fails >= 1) {
      setPhase('result');
      onDone();
    } else {
      setFails(fails + 1);
      present(length);
    }
  };

  const keyRef = useRef<(e: KeyboardEvent) => void>(() => {});
  keyRef.current = (e) => {
    // Enter trên một nút đang được chọn là để bấm nút đó, không phải để nộp dãy số.
    if (e.key === 'Enter' && (e.repeat || e.target instanceof HTMLButtonElement)) return;
    if (phase === 'input') {
      if (/^[0-9]$/.test(e.key)) setTyped((t) => (t.length < MAX ? [...t, Number(e.key)] : t));
      else if (e.key === 'Backspace') setTyped((t) => t.slice(0, -1));
      else if (e.key === 'Enter') submit();
    } else if (phase === 'feedback' && e.key === 'Enter') {
      next();
    }
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => keyRef.current(e);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (phase === 'intro') {
    return (
      <div className="stage lab-stage">
        <p className="big-stim">4 9 1</p>
        <p>
          Các chữ số sẽ hiện ra lần lượt, mỗi lần một số. Khi dãy kết thúc, hãy bấm lại đúng thứ tự. Mỗi lần làm đúng,
          dãy dài thêm một số.
        </p>
        <p className="dimmed">Thí nghiệm dừng khi bạn sai hai lần ở cùng một độ dài. Đừng ghi ra giấy nhé.</p>
        <button type="button" className="btn btn-primary" onClick={() => present(START)}>
          Bắt đầu với {START} số
        </button>
      </div>
    );
  }

  if (phase === 'show') {
    const visible = tick % 2 === 0 && tick / 2 < seq.length;
    return (
      <div className="stage lab-stage">
        <span className="trial-count">Dãy {length} số. Hãy nhìn và ghi nhớ.</span>
        <p className="big-stim" aria-live="off">
          {visible ? seq[tick / 2] : '\u00a0'}
        </p>
      </div>
    );
  }

  if (phase === 'input') {
    return (
      <div className="stage lab-stage">
        <span className="trial-count">Bấm lại {length} số theo đúng thứ tự</span>
        <p className="typed" aria-live="polite">
          {typed.length ? typed.join(' ') : '\u00a0'}
        </p>
        <div className="pad pad-keys">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
            <button key={d} type="button" onClick={() => setTyped((t) => (t.length < MAX ? [...t, d] : t))}>
              {d}
            </button>
          ))}
          <button type="button" className="pad-quiet" onClick={() => setTyped((t) => t.slice(0, -1))} aria-label="Xóa số vừa bấm">
            Xóa
          </button>
          <button type="button" onClick={() => setTyped((t) => (t.length < MAX ? [...t, 0] : t))}>
            0
          </button>
          <button type="button" className="pad-go" onClick={submit} disabled={typed.length === 0}>
            Xong
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'feedback') {
    return (
      <div className="stage lab-stage">
        <p className="rule">{correct ? `Đúng cả ${length} số.` : 'Chưa khớp.'}</p>
        {!correct && (
          <p>
            Dãy số là <b>{seq.join(' ')}</b>
            <br />
            Bạn bấm <b>{typed.join(' ')}</b>
          </p>
        )}
        <p className="dimmed">
          {correct
            ? length >= MAX
              ? 'Bạn đã đi hết độ dài tối đa của thí nghiệm.'
              : `Tiếp theo: ${length + 1} số.`
            : fails >= 1
              ? 'Đây là lần sai thứ hai ở độ dài này.'
              : `Thử thêm một dãy ${length} số khác.`}
        </p>
        <button type="button" className="btn btn-primary" onClick={next}>
          {correct ? (length >= MAX ? 'Xem kết quả' : 'Tiếp tục') : fails >= 1 ? 'Xem kết quả' : 'Thử lại'}
        </button>
      </div>
    );
  }

  return (
    <div className="card step">
      <div>
        <span className="label">Kết quả của bạn</span>
        <p className="result-figure">
          {best} <small>chữ số là dãy dài nhất bạn nhớ đúng</small>
        </p>
      </div>
      <div className="bars">
        <div className="bar-row">
          <header>
            <span>Bạn</span>
            <b>{best}</b>
          </header>
          <div className="bar">
            <span style={{ width: `${(best / MAX) * 100}%` }} />
          </div>
        </div>
        <div className="bar-row tone-green">
          <header>
            <span>Ước lượng thường gặp ở người lớn</span>
            <b>5 đến 9</b>
          </header>
          <div className="bar">
            <span style={{ width: `${(4 / MAX) * 100}%`, marginLeft: `${(5 / MAX) * 100}%` }} />
          </div>
        </div>
      </div>
      <div className="callout">
        <span className="label">Điều gì vừa xảy ra</span>
        <p>
          Bạn vừa chạm trần của trí nhớ làm việc, nơi tâm trí giữ thông tin trong vài chục giây để dùng ngay. Sức chứa của nó
          nhỏ đến bất ngờ: năm 1956, George Miller ước lượng khoảng "7 cộng trừ 2" món. Các nghiên cứu sau này, khi
          không cho người tham gia nhẩm lại hay gom nhóm, đưa con số về gần 4.
        </p>
      </div>
      <div className="callout tone-green">
        <span className="label">Mẹo để làm lại tốt hơn</span>
        <p>
          Hãy gom các số thành từng cụm ba hoặc bốn, như cách bạn đọc số điện thoại: 0912 345 678. Mỗi cụm chỉ chiếm
          một chỗ trong trí nhớ làm việc, nên bạn giữ được nhiều số hơn.
        </p>
      </div>
      <p className="note">Kết quả một lần làm chỉ mang tính minh họa. Mệt, ồn hay mất tập trung đều làm con số dao động.</p>
    </div>
  );
}
