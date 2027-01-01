import { useState } from 'react';
import type { ExperimentProps } from '../pages/Lab';
import { announce } from '../components/Announcer';
import { useReveal } from '../lib/useReveal';

interface Round {
  setup: string;
  rule: string;
  cards: string[];
  /** Chỉ số các lá cần lật. */
  need: number[];
  big: boolean;
  why: string;
}

const rounds: Round[] = [
  {
    setup: 'Mỗi lá bài có một chữ cái ở mặt này và một con số ở mặt kia. Có người nói với bạn:',
    rule: '"Nếu một mặt là nguyên âm thì mặt kia là số chẵn."',
    cards: ['E', 'K', '4', '7'],
    need: [0, 3],
    big: true,
    why: 'Chỉ có hai lá có thể làm câu nói sai. Lá E, nếu mặt sau là số lẻ. Lá 7, nếu mặt sau là nguyên âm. Lá 4 thì mặt sau là gì cũng không phá được quy tắc, vì quy tắc không hề nói "số chẵn thì phải đi với nguyên âm".',
  },
  {
    setup: 'Bạn kiểm tra một quán nước. Mỗi lá bài là một vị khách: một mặt ghi đồ uống, mặt kia ghi tuổi. Quy định là:',
    rule: '"Nếu uống bia thì phải từ 18 tuổi trở lên."',
    cards: ['Uống bia', 'Uống trà đá', '25 tuổi', '16 tuổi'],
    need: [0, 3],
    big: false,
    why: 'Bạn cần xem tuổi của người uống bia và xem đồ uống của người 16 tuổi. Người 25 tuổi uống gì cũng được, người uống trà đá bao nhiêu tuổi cũng được.',
  },
];

function sameSet(a: number[], b: number[]): boolean {
  return a.length === b.length && a.every((x) => b.includes(x));
}

export function Wason({ onDone }: ExperimentProps) {
  const [roundIndex, setRoundIndex] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [scores, setScores] = useState<boolean[]>([]);
  const finished = scores.length === rounds.length && !checked;
  const feedback = useReveal<HTMLDivElement>(checked);

  if (finished) {
    return (
      <div className="card step">
        <div>
          <span className="label">Kết quả của bạn</span>
          <h2>
            Câu chữ và số: {scores[0] ? 'đúng' : 'sai'}. Câu quán nước: {scores[1] ? 'đúng' : 'sai'}.
          </h2>
        </div>
        <div className="bars">
          <div className="bar-row tone-red">
            <header>
              <span>Người trả lời đúng câu chữ và số</span>
              <b>chưa tới 1 trên 10</b>
            </header>
            <div className="bar">
              <span style={{ width: '9%' }} />
            </div>
          </div>
          <div className="bar-row tone-green">
            <header>
              <span>Người trả lời đúng câu quán nước</span>
              <b>khoảng 3 trên 4</b>
            </header>
            <div className="bar">
              <span style={{ width: '73%' }} />
            </div>
          </div>
        </div>
        <div className="callout">
          <span className="label">Điều gì vừa xảy ra</span>
          <p>
            Hai câu đố có cùng một cấu trúc logic và cùng một đáp án: lật lá thứ nhất và lá thứ tư. Vậy mà câu đầu khó
            hơn hẳn. Ở câu chữ và số, lựa chọn phổ biến nhất là E và 4, hoặc chỉ riêng
            E. Có thể người ta tìm những lá xác nhận quy tắc. Cũng có thể họ chỉ chọn lá được nhắc tới trong câu. Muốn
            kiểm tra một quy tắc thì phải tìm trường hợp có thể bác bỏ nó.
          </p>
        </div>
        <p>
          Khi câu đố khoác lên một tình huống quen thuộc về luật lệ và người vi phạm, ta lập tức biết phải soi vào ai.
          Ta thường suy luận tốt hơn với những luật lệ quen thuộc. Chỉ thêm bối cảnh đời thường thôi thì chưa chắc đủ.
        </p>
        <p className="note">
          Câu đố do Peter Wason đưa ra năm 1966. Phiên bản quán nước phỏng theo Griggs và Cox, 1982, trong đó khoảng
          73% sinh viên trả lời đúng.
        </p>
      </div>
    );
  }

  const round = rounds[roundIndex];
  const right = sameSet(picked, round.need);

  const toggle = (i: number) => {
    if (checked) return;
    setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));
  };

  const check = () => {
    setChecked(true);
    setScores((s) => [...s, right]);
    announce(`${right ? 'Chính xác.' : 'Chưa đúng.'} ${round.why}`);
  };

  const next = () => {
    setChecked(false);
    setPicked([]);
    window.scrollTo(0, 0);
    if (roundIndex < rounds.length - 1) setRoundIndex(roundIndex + 1);
    else onDone();
  };

  return (
    <div className="stage lab-stage" key={roundIndex}>
      <span className="trial-count">
        Câu {roundIndex + 1}/{rounds.length}
      </span>
      <p>{round.setup}</p>
      <p className="rule">{round.rule}</p>
      <div className="wason-cards">
        {round.cards.map((face, i) => {
          const need = checked && round.need.includes(i);
          const extra = checked && picked.includes(i) && !round.need.includes(i);
          return (
            <button
              key={face}
              type="button"
              className={`wason-card${round.big ? ' big' : ''}${need ? ' need' : ''}${extra ? ' extra' : ''}`}
              aria-pressed={!checked && picked.includes(i)}
              disabled={checked}
              onClick={() => toggle(i)}
            >
              {face}
              {need && <span className="sr-only"> (cần lật)</span>}
              {extra && <span className="sr-only"> (bạn chọn nhưng không cần lật)</span>}
            </button>
          );
        })}
      </div>
      {!checked ? (
        <>
          <p className="dimmed">Chọn những lá bạn buộc phải lật để biết câu trên có bị vi phạm hay không. Đừng lật thừa.</p>
          <button type="button" className="btn btn-primary" onClick={check} disabled={picked.length === 0}>
            Chốt lựa chọn
          </button>
        </>
      ) : (
        <div className="stack reveal" style={{ alignItems: 'center' }} ref={feedback}>
          <p className="rule">
            {right ? 'Chính xác.' : 'Chưa đúng. Hai lá viền vàng mới là lá cần lật.'}
            {!right && picked.some((i) => !round.need.includes(i)) && ' Lá viền đỏ nét đứt là lá bạn chọn thừa.'}
          </p>
          <p>{round.why}</p>
          <button type="button" className="btn btn-primary" onClick={next}>
            {roundIndex < rounds.length - 1 ? 'Câu tiếp theo' : 'Xem kết quả'}
          </button>
        </div>
      )}
    </div>
  );
}
