import { useState } from 'react';
import { concepts, getConcept, labs, topics } from '../data';
import { href } from '../lib/router';
import { actions, useProgress } from '../lib/store';
import { Icon } from '../components/Icon';
import { Choices } from '../components/Choices';
import { Illustration } from '../illustrations';

const STEP_NAMES = ['Tình huống', 'Giải thích', 'Ví dụ', 'Nghiên cứu', 'Áp dụng', 'Kiểm tra'];

export function Lesson({ id }: { id: string }) {
  const concept = getConcept(id);
  const { done } = useProgress();
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  if (!concept) {
    return (
      <div className="stack">
        <h1>Không tìm thấy bài học này</h1>
        <p className="lede">Có thể đường dẫn đã cũ hoặc bị gõ sai.</p>
        <div>
          <a className="btn btn-primary" href={href({ view: 'learn' })}>
            Xem tất cả bài học
          </a>
        </div>
      </div>
    );
  }

  const topic = topics.find((t) => t.id === concept.topic)!;
  const lab = concept.lab ? labs.find((l) => l.id === concept.lab) : undefined;
  const index = concepts.findIndex((c) => c.id === concept.id);
  const nextConcept = concepts.slice(index + 1).find((c) => !done[c.id]) ?? concepts.find((c) => !done[c.id] && c.id !== concept.id);

  const finish = () => {
    actions.completeConcept(concept.id);
    setFinished(true);
    window.scrollTo(0, 0);
  };

  const go = (n: number) => {
    setStep(n);
    window.scrollTo(0, 0);
  };

  if (finished) {
    return (
      <div className={`step tone-${topic.color}`}>
        <span className="pill">
          <Icon name="check" /> Đã học xong
        </span>
        <h1>{concept.name}</h1>
        <p className="hook">{concept.tagline}</p>
        <div className="callout">
          <span className="label">Hẹn gặp lại ngày mai</span>
          <p>
            Bài này đã vào danh sách ôn tập. Kaipsy sẽ hỏi lại bạn sau 1 ngày, rồi thưa dần, vì nhớ lại đúng lúc sắp
            quên là cách giữ kiến thức lâu nhất.
          </p>
        </div>
        <div className="step-actions">
          {lab && (
            <a className="btn btn-primary" href={href({ view: 'lab', id: lab.id })}>
              <Icon name="flask" /> Tự trải nghiệm: {lab.name}
            </a>
          )}
          {nextConcept && (
            <a className={lab ? 'btn' : 'btn btn-primary'} href={href({ view: 'lesson', id: nextConcept.id })}>
              Bài tiếp: {nextConcept.name} <Icon name="arrow" />
            </a>
          )}
          <a className="btn btn-quiet" href={href({ view: 'learn' })}>
            Về danh sách bài học
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={`tone-${topic.color}`}>
      <div className="lesson-top">
        {step === 0 ? (
          <a className="icon-btn" href={href({ view: 'learn' })} aria-label="Về danh sách bài học">
            <Icon name="back" />
          </a>
        ) : (
          <button type="button" className="icon-btn" onClick={() => go(step - 1)} aria-label="Quay lại bước trước">
            <Icon name="back" />
          </button>
        )}
        <div
          className="steps"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={STEP_NAMES.length}
          aria-valuenow={step + 1}
          aria-label={`Bước ${step + 1} trên ${STEP_NAMES.length}: ${STEP_NAMES[step]}`}
        >
          {STEP_NAMES.map((name, i) => (
            <span key={name} className={i <= step ? 'on' : ''} />
          ))}
        </div>
      </div>

      {step === 0 && (
        <div className="step" key="hook">
          <span className="pill">{topic.name}</span>
          <div className="stage">
            <p className="hook">{concept.hook}</p>
          </div>
          <div className="step-actions">
            <button type="button" className="btn btn-primary" onClick={() => go(1)}>
              Vì sao lại thế? <Icon name="arrow" />
            </button>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="step" key="explain">
          <div>
            <h1>{concept.name}</h1>
            <p className="en-name">Tiếng Anh: {concept.en}</p>
          </div>
          <Illustration id={concept.id} caption={concept.illus} />
          {concept.explain.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className="callout">
            <span className="label">Hình dung</span>
            <p>{concept.analogy}</p>
          </div>
          <div className="step-actions">
            <button type="button" className="btn btn-primary" onClick={() => go(2)}>
              Gặp ở đâu ngoài đời? <Icon name="arrow" />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="step" key="examples">
          <div>
            <span className="label">Trong đời sống</span>
            <h2>Bạn gặp hiện tượng này ở đâu</h2>
          </div>
          <ul className="example-list">
            {concept.examples.map((example) => (
              <li key={example}>{example}</li>
            ))}
          </ul>
          <div className="step-actions">
            <button type="button" className="btn btn-primary" onClick={() => go(3)}>
              Bằng chứng ở đâu? <Icon name="arrow" />
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="step" key="study">
          <div>
            <span className="label">Nghiên cứu đứng sau</span>
            <h2>{concept.study.title}</h2>
          </div>
          <p>{concept.study.text}</p>
          {concept.study.caveat && (
            <div className="callout tone-yellow">
              <span className="label">Lưu ý về bằng chứng</span>
              <p>{concept.study.caveat}</p>
            </div>
          )}
          <div className="step-actions">
            <button type="button" className="btn btn-primary" onClick={() => go(4)}>
              Dùng vào việc gì? <Icon name="arrow" />
            </button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="step" key="apply">
          <div>
            <span className="label">Áp dụng</span>
            <h2>Thử ngay trong tuần này</h2>
          </div>
          <ol className="apply-list">
            {concept.apply.map((tip) => (
              <li key={tip}>
                <span>{tip}</span>
              </li>
            ))}
          </ol>
          <div className="step-actions">
            <button type="button" className="btn btn-primary" onClick={() => go(5)}>
              Kiểm tra nhanh <Icon name="arrow" />
            </button>
          </div>
        </div>
      )}

      {step === 5 && (
        <div className="step" key="quiz">
          <div>
            <span className="label">Kiểm tra</span>
            <h2>{concept.quiz.q}</h2>
          </div>
          <Choices options={concept.quiz.options} answer={concept.quiz.answer} picked={picked} onPick={setPicked} />
          {picked !== null && (
            <div className="stack" aria-live="polite">
              <p className={picked === concept.quiz.answer ? 'verdict good' : 'verdict bad'}>
                {picked === concept.quiz.answer ? 'Chính xác.' : 'Chưa đúng, nhưng sai lúc này lại giúp bạn nhớ lâu hơn.'}
              </p>
              <p>{concept.quiz.why}</p>
              <div className="step-actions">
                <button type="button" className="btn btn-primary" onClick={finish}>
                  Hoàn thành bài học <Icon name="check" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
