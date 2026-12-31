import { useMemo, useState } from 'react';
import { concepts, getConcept } from '../data';
import { href } from '../lib/router';
import { actions, getProgress, useProgress } from '../lib/store';
import { INTERVALS, MAX_BOX, daysUntilNext, dueIds } from '../lib/srs';
import { useToday } from '../lib/useToday';
import { scenarioQuestion, type ScenarioQuestion } from '../lib/quiz';
import { shuffle } from '../lib/random';
import { Icon } from '../components/Icon';
import { Choices } from '../components/Choices';
import { announce } from '../components/Announcer';
import { useFocusOnChange } from '../lib/useFocusOnChange';

const SESSION_SIZE = 10;

interface Session {
  questions: ScenarioQuestion[];
  /** Phiên luyện thêm không làm thay đổi lịch ôn. */
  practice: boolean;
}

function buildSession(ids: string[], practice: boolean): Session {
  const questions = ids
    .slice(0, SESSION_SIZE)
    .map((id) => getConcept(id))
    .filter((c) => c !== undefined)
    .map((c) => scenarioQuestion(c, concepts));
  return { questions, practice };
}

function Boxes() {
  const { cards } = useProgress();
  const counts = Array.from({ length: MAX_BOX }, (_, i) => Object.values(cards).filter((c) => c.box === i + 1).length);
  return (
    <div className="stack">
      <div className="boxes">
        {counts.map((n, i) => (
          <div className="box" key={i}>
            <b>{n}</b>
            <span>Hộp {i + 1}</span>
            <span>sau {INTERVALS[i + 1]} ngày</span>
          </div>
        ))}
      </div>
      <p className="note">
        Trả lời đúng, thẻ chuyển sang hộp kế tiếp và lâu hơn mới quay lại. Trả lời sai, thẻ về hộp 1. Đây là phương
        pháp hộp Leitner, dựa trên hiệu ứng ngắt quãng mà bạn sẽ gặp trong bài "Đường cong quên lãng".
      </p>
    </div>
  );
}

function Run({ session, onEnd }: { session: Session; onEnd: () => void }) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [right, setRight] = useState(0);
  const total = session.questions.length;
  const top = useFocusOnChange<HTMLDivElement>(index);

  if (index >= total) {
    return (
      <div className="step" ref={top} tabIndex={-1} role="group" aria-label="Kết quả lượt ôn tập">
        <h1>
          Đúng {right}/{total} tình huống
        </h1>
        <p className="lede">
          {session.practice
            ? 'Đây là lượt luyện thêm nên lịch ôn của bạn không đổi.'
            : right === total
              ? 'Tất cả các thẻ này đã lên hộp kế tiếp và sẽ lâu hơn mới quay lại.'
              : 'Những thẻ trả lời sai sẽ quay lại vào ngày mai. Quên rồi nhớ lại chính là lúc trí nhớ được củng cố.'}
        </p>
        <div className="step-actions">
          <button type="button" className="btn btn-primary" onClick={onEnd}>
            Xong
          </button>
        </div>
      </div>
    );
  }

  const q = session.questions[index];
  const target = getConcept(q.conceptId)!;
  const answer = q.options.indexOf(q.conceptId);

  const pick = (i: number) => {
    setPicked(i);
    const correct = i === answer;
    if (correct) setRight((n) => n + 1);
    if (!session.practice) actions.reviewCard(q.conceptId, correct);
    announce(`${correct ? 'Chính xác.' : `Chưa đúng. Đáp án đúng: ${target.name}.`} ${target.tagline}`);
  };

  return (
    <div className="step" key={index} ref={top} tabIndex={-1} role="group" aria-label={`Câu ${index + 1} trên ${total}`}>
      <div className="meter" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={index} aria-label={`Câu ${index + 1} trên ${total}`}>
        <span style={{ width: `${(index / total) * 100}%` }} />
      </div>
      <div className="stage">
        <span className="label">Tình huống</span>
        <p className="scenario">{q.scenario}</p>
      </div>
      <h2>Tình huống này minh họa hiện tượng nào?</h2>
      <Choices options={q.options.map((id) => getConcept(id)!.name)} answer={answer} picked={picked} onPick={pick} />
      {picked !== null && (
        <div className="stack">
          <p className={picked === answer ? 'verdict good' : 'verdict bad'}>
            {picked === answer ? 'Chính xác.' : `Đáp án đúng: ${target.name}.`}
          </p>
          <p>{target.tagline}</p>
          <div className="step-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setPicked(null);
                setIndex(index + 1);
                window.scrollTo(0, 0);
              }}
            >
              {index + 1 === total ? 'Xem kết quả' : 'Câu tiếp theo'} <Icon name="arrow" />
            </button>
            <a className="btn btn-quiet" href={href({ view: 'lesson', id: target.id })}>
              Đọc lại bài này
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export function Review() {
  const progress = useProgress();
  const today = useToday();
  const [session, setSession] = useState<Session | null>(null);
  const due = useMemo(() => dueIds(progress.cards, today), [progress.cards, today]);
  const learned = Object.keys(progress.cards);
  const wait = daysUntilNext(progress.cards, today);

  if (session) {
    return <Run session={session} onEnd={() => setSession(null)} />;
  }

  return (
    <div>
      <header className="page-head">
        <h1>Ôn tập</h1>
        <p className="lede">
          Bạn đọc một tình huống đời thường và gọi tên hiện tượng tâm lý trong đó. Tự nhớ lại giúp bạn nhớ lâu hơn
          nhiều so với đọc lại.
        </p>
      </header>

      <div className="stack-lg">
        {learned.length === 0 ? (
          <div className="card stack">
            <h2 className="section-title">Chưa có gì để ôn</h2>
            <p>Học xong bài đầu tiên, nó sẽ xuất hiện ở đây vào ngày hôm sau.</p>
            <div>
              <a className="btn btn-primary" href={href({ view: 'learn' })}>
                Chọn một bài học <Icon name="arrow" />
              </a>
            </div>
          </div>
        ) : due.length > 0 ? (
          <div className="card stack">
            <h2 className="section-title">{due.length} thẻ đến hạn hôm nay</h2>
            <p>
              {due.length > SESSION_SIZE
                ? `Mỗi lượt gồm ${SESSION_SIZE} thẻ để bạn không bị quá tải.`
                : 'Chỉ mất vài phút.'}
            </p>
            <div>
              <button type="button" className="btn btn-primary" onClick={() => setSession(buildSession(due, false))}>
                Bắt đầu ôn <Icon name="arrow" />
              </button>
            </div>
          </div>
        ) : (
          <div className="card stack">
            <h2 className="section-title">Hôm nay bạn không còn thẻ nào đến hạn</h2>
            <p>
              {wait === null || wait <= 1
                ? 'Thẻ gần nhất sẽ đến hạn vào ngày mai.'
                : `Thẻ gần nhất sẽ đến hạn sau ${wait} ngày.`}{' '}
              Nếu muốn, bạn có thể luyện thêm mà không làm thay đổi lịch ôn.
            </p>
            <div>
              <button
                type="button"
                className="btn"
                onClick={() => setSession(buildSession(shuffle(Object.keys(getProgress().cards)), true))}
              >
                Luyện thêm {Math.min(learned.length, SESSION_SIZE)} thẻ
              </button>
            </div>
          </div>
        )}

        <section className="stack">
          <h2 className="section-title">Thẻ của bạn đang ở đâu</h2>
          <Boxes />
        </section>
      </div>
    </div>
  );
}
