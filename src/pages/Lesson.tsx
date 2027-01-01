import { useEffect, useRef, useState } from 'react';
import { concepts, getConcept, labs, topics } from '../data';
import { currentStep, href, onwardLink, pushStep, upLink } from '../lib/router';
import { actions, getProgress, useProgress } from '../lib/store';
import { dayNumber } from '../lib/days';
import { ReminderOffer } from '../components/Reminder';
import { Icon } from '../components/Icon';
import { Choices } from '../components/Choices';
import { announce } from '../components/Announcer';
import { Illustration } from '../illustrations';
import { useReveal } from '../lib/useReveal';

const STEP_NAMES = ['Tình huống', 'Giải thích', 'Ví dụ', 'Nghiên cứu', 'Áp dụng', 'Kiểm tra'];
/** Bước sau cùng: màn hình "đã học xong". */
const FINISHED = STEP_NAMES.length;

function savedStep(): number {
  const step = currentStep();
  return Number.isInteger(step) && step >= 0 && step <= FINISHED ? step : 0;
}

export function Lesson({ id }: { id: string }) {
  const concept = getConcept(id);
  const { done } = useProgress();
  // Mỗi bước là một mục lịch sử, nên nút Back của Android lùi đúng một bước thay vì thoát khỏi bài.
  const [step, setStep] = useState(savedStep);
  const [picked, setPicked] = useState<number | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const lastStep = useRef(step);
  const feedback = useReveal<HTMLDivElement>(picked !== null);

  useEffect(() => {
    // Chỉ nhận khi vẫn ở bài này; rời sang trang khác thì component sắp bị gỡ.
    const onPop = () => {
      if (window.location.hash === href({ view: 'lesson', id })) setStep(savedStep());
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [id]);

  // Sang bước mới: cuộn lên đầu và đưa tiêu điểm tới nội dung mới cho người dùng bàn phím, trình đọc màn hình.
  useEffect(() => {
    if (lastStep.current === step) return;
    lastStep.current = step;
    window.scrollTo(0, 0);
    top.current?.focus({ preventScroll: true });
  }, [step]);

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

  const go = (n: number) => {
    pushStep(n);
    setStep(n);
  };

  const finish = () => {
    actions.completeConcept(concept.id);
    go(FINISHED);
  };

  // Màn hình "đã học xong" có thể được mở lại từ lịch sử sau khi tiến độ bị xóa: khi đó quay về bước đầu.
  const view = step === FINISHED && !done[concept.id] ? 0 : step;

  if (view === FINISHED) {
    const card = getProgress().cards[concept.id];
    const wait = card ? card.due - dayNumber() : 1;
    return (
      <div className={`step tone-${topic.color}`} ref={top} tabIndex={-1} role="group" aria-label={`Đã học xong: ${concept.name}`}>
        <span className="pill">
          <Icon name="check" /> Đã học xong
        </span>
        <h1>{concept.name}</h1>
        <p className="hook">{concept.tagline}</p>
        {wait <= 0 ? (
          <div className="callout">
            <span className="label">Bài này đang đến hạn ôn</span>
            <p>
              Bạn vừa đọc lại bài, giờ là lúc tốt để tự kiểm tra. Mở mục <a href={href({ view: 'review' })}>Ôn tập</a>{' '}
              để trả lời tình huống của bài này.
            </p>
          </div>
        ) : (
          <div className="callout">
            <span className="label">{wait === 1 ? 'Hẹn gặp lại ngày mai' : `Hẹn gặp lại sau ${wait} ngày`}</span>
            <p>
              Bài này nằm trong danh sách ôn tập. Kaipsy sẽ hỏi lại bạn sau {wait} ngày, rồi thưa dần. Nhớ lại sau
              một khoảng nghỉ giúp giữ kiến thức lâu hơn học dồn.
            </p>
          </div>
        )}
        {/* Mời đúng một lần, ngay sau bài đầu tiên. Về sau lời mời chỉ còn ở trang Ôn tập. */}
        {Object.keys(done).length === 1 && <ReminderOffer />}
        {nextConcept && (
          <p className="note">
            Bài tiếp theo: <b>{nextConcept.name}</b>
          </p>
        )}
        <div className="step-actions">
          {lab && (
            <a className="btn btn-primary" {...onwardLink({ view: 'lab', id: lab.id })}>
              <Icon name="flask" /> Làm thí nghiệm của bài này
            </a>
          )}
          {nextConcept && (
            <a className={lab ? 'btn' : 'btn btn-primary'} {...onwardLink({ view: 'lesson', id: nextConcept.id })}>
              Học bài tiếp theo <Icon name="arrow" />
            </a>
          )}
          <a className="btn btn-quiet" {...upLink({ view: 'learn' })}>
            Về danh sách bài học
          </a>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`tone-${topic.color}`}
      ref={top}
      tabIndex={-1}
      role="group"
      aria-label={`${concept.name}, bước ${view + 1} trên ${STEP_NAMES.length}: ${STEP_NAMES[view]}`}
    >
      <div className="lesson-top">
        {view === 0 ? (
          <a className="icon-btn" {...upLink({ view: 'learn' })} aria-label="Về danh sách bài học">
            <Icon name="back" />
          </a>
        ) : (
          <button type="button" className="icon-btn" onClick={() => window.history.back()} aria-label="Quay lại bước trước">
            <Icon name="back" />
          </button>
        )}
        <div
          className="steps"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={STEP_NAMES.length}
          aria-valuenow={view + 1}
          aria-label={`Bước ${view + 1} trên ${STEP_NAMES.length}: ${STEP_NAMES[view]}`}
        >
          {STEP_NAMES.map((name, i) => (
            <span key={name} className={i <= view ? 'on' : ''} />
          ))}
        </div>
      </div>

      {view === 0 && (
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

      {view === 1 && (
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

      {view === 2 && (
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

      {view === 3 && (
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

      {view === 4 && (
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

      {view === 5 && (
        <div className="step" key="quiz">
          <div>
            <span className="label">Kiểm tra</span>
            <h2>{concept.quiz.q}</h2>
          </div>
          <Choices
            options={concept.quiz.options}
            answer={concept.quiz.answer}
            picked={picked}
            onPick={(i) => {
              setPicked(i);
              announce(`${i === concept.quiz.answer ? 'Chính xác.' : 'Chưa đúng.'} ${concept.quiz.why}`);
            }}
          />
          {picked !== null && (
            <div className="stack reveal" ref={feedback}>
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
