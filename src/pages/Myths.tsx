import { useState } from 'react';
import { myths } from '../data';
import { actions, getProgress } from '../lib/store';
import { shuffle } from '../lib/random';
import { Icon } from '../components/Icon';
import { announce } from '../components/Announcer';
import { useFocusOnChange } from '../lib/useFocusOnChange';
import { useReveal } from '../lib/useReveal';
import { href } from '../lib/router';

/** Câu chưa trả lời lần nào đứng trước, mỗi nhóm được xáo trộn. */
function order(): string[] {
  const seen = getProgress().myths;
  const fresh = myths.filter((m) => !(m.id in seen)).map((m) => m.id);
  const old = myths.filter((m) => m.id in seen).map((m) => m.id);
  return [...shuffle(fresh), ...shuffle(old)];
}

export function Myths() {
  const [ids, setIds] = useState(order);
  const [index, setIndex] = useState(0);
  const [guess, setGuess] = useState<boolean | null>(null);
  const [right, setRight] = useState(0);
  const total = ids.length;
  const top = useFocusOnChange<HTMLDivElement>(index);
  const feedback = useReveal<HTMLDivElement>(guess !== null);

  if (index >= total) {
    return (
      <div className="step" ref={top} tabIndex={-1} role="group" aria-label="Kết quả">
        <h1>
          Bạn phán đoán đúng {right}/{total} câu
        </h1>
        <p className="lede">
          Nếu vài câu làm bạn bất ngờ thì cũng dễ hiểu: lầm tưởng sống lâu vì chúng nghe hợp lý và được nhắc lại nhiều.
          Lần tới nghe một "sự thật tâm lý học" trên mạng, hãy hỏi nó đến từ nghiên cứu nào.
        </p>
        <div className="step-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setIds(order());
              setIndex(0);
              setRight(0);
              setGuess(null);
            }}
          >
            Làm lại từ đầu
          </button>
          <a className="btn" href={href({ view: 'learn' })}>
            Xem các bài học <Icon name="arrow" />
          </a>
        </div>
      </div>
    );
  }

  const myth = myths.find((m) => m.id === ids[index])!;
  const answer = (value: boolean) => {
    const correct = value === myth.truth;
    setGuess(value);
    if (correct) setRight((n) => n + 1);
    actions.answerMyth(myth.id, correct);
    announce(
      `${correct ? 'Bạn đoán đúng.' : 'Bạn đoán chưa đúng.'} Câu này ${myth.truth ? 'có cơ sở' : 'là lầm tưởng'}. ${myth.explain}`,
    );
  };

  return (
    <div>
      <header className="page-head">
        <h1>Lầm tưởng hay có cơ sở?</h1>
        <p className="lede">Những câu bạn hay nghe về tâm trí. Câu nào đứng vững trước bằng chứng?</p>
      </header>
      <div className="stack">
        <div className="meter" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={index} aria-label={`Câu ${index + 1} trên ${total}`}>
          <span style={{ width: `${(index / total) * 100}%` }} />
        </div>
        <div className="stage myth-stage" key={myth.id} ref={top} tabIndex={-1} role="group" aria-label={`Câu ${index + 1} trên ${total}`}>
          <div className="stack">
            <span className="label">
              Câu {index + 1}/{total}
            </span>
            <p className="claim">"{myth.claim}"</p>
          </div>
          {guess === null ? (
            <div className="myth-buttons">
              <button type="button" className="btn" onClick={() => answer(false)}>
                Lầm tưởng
              </button>
              <button type="button" className="btn" onClick={() => answer(true)}>
                Có cơ sở
              </button>
            </div>
          ) : (
            <div>
              <span className={myth.truth ? 'stamp fact' : 'stamp myth'}>{myth.truth ? 'Có cơ sở' : 'Lầm tưởng'}</span>
            </div>
          )}
        </div>
        {guess !== null && (
          <div className="step reveal" ref={feedback}>
            <p className={guess === myth.truth ? 'verdict good' : 'verdict bad'}>
              {guess === myth.truth ? 'Bạn đoán đúng.' : 'Bạn đoán chưa đúng.'}
            </p>
            <p>{myth.explain}</p>
            <p className="note">Nguồn: {myth.source}</p>
            <div className="step-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setGuess(null);
                  setIndex(index + 1);
                  window.scrollTo(0, 0);
                }}
              >
                {index + 1 === total ? 'Xem kết quả' : 'Câu tiếp theo'} <Icon name="arrow" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
