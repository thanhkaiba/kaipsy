import { useState } from 'react';
import { concepts, conceptsOf, labs, topics } from '../data';
import { href } from '../lib/router';
import { activeStreak, useProgress } from '../lib/store';
import { dueIds } from '../lib/srs';
import { useToday } from '../lib/useToday';
import { Icon } from '../components/Icon';
import { TopicGlyph } from '../components/TopicGlyph';
import { MullerLyerFigure } from '../components/MullerLyerFigure';
import { useReveal } from '../lib/useReveal';

type Guess = 'top' | 'bottom' | 'same';

/** `lead`: ảo ảnh đang mở đầu trang (người mới), nên câu hỏi của nó là tiêu đề chính của trang. */
function Hero({ lead }: { lead: boolean }) {
  const [guess, setGuess] = useState<Guess | null>(null);
  const [fins, setFins] = useState(false);
  const Title = lead ? 'h1' : 'h2';
  // Trả lời xong, phần lời dài ra: cuộn vừa đủ để hai nút tiếp theo không nằm dưới thanh tab.
  const actions = useReveal<HTMLDivElement>(guess !== null);
  return (
    <section className="stage hero">
      <Title className="hero-title">{guess ? 'Hai đoạn dài bằng nhau.' : 'Đoạn thẳng nào dài hơn?'}</Title>
      {/* Hình đứng ngay dưới câu hỏi: trả lời xong, phần lời bên dưới dài ra nhưng hình vẫn ở nguyên chỗ. */}
      <div className="hero-figure">
        <MullerLyerFigure
          top={170}
          bottom={170}
          bare={guess !== null && !fins}
          guides={guess !== null}
          title="Hai đoạn thẳng nằm ngang. Đoạn trên có các nét xiên chĩa ra ngoài, đoạn dưới có các nét xiên chĩa vào trong."
        />
      </div>
      <div className="stack hero-body">
        {guess === null && (
          <>
            <p>Chỉ nhìn bằng mắt, đừng đo. Trả lời xong, bạn sẽ hiểu vì sao Kaipsy dạy tâm lý học theo cách này.</p>
            <div className="row">
              <button type="button" className="btn" onClick={() => setGuess('top')}>
                Đoạn trên
              </button>
              <button type="button" className="btn" onClick={() => setGuess('bottom')}>
                Đoạn dưới
              </button>
              <button type="button" className="btn" onClick={() => setGuess('same')}>
                Bằng nhau
              </button>
            </div>
          </>
        )}
        {guess !== null && (
          <>
            <p className="hero-answer">
              {guess === 'same'
                ? 'Đúng rồi. Dù vậy, đoạn trên vẫn trông dài hơn.'
                : guess === 'top'
                  ? 'Gần như ai cũng thấy đoạn trên dài hơn.'
                  : 'Phần lớn mọi người lại thấy đoạn trên dài hơn.'}
            </p>
            <p>
              Hiện lại nét xiên mà xem: biết đáp án rồi, mắt vẫn bị lừa. Tâm trí có nhiều thói quen như thế, và ở
              Kaipsy bạn tự mình trải qua chúng.
            </p>
            <div className="row reveal" ref={actions}>
              <a className="btn btn-primary" href={href({ view: 'labs' })}>
                Làm thí nghiệm khác <Icon name="arrow" />
              </a>
              <button type="button" className="btn" onClick={() => setFins(!fins)}>
                {fins ? 'Bỏ nét xiên' : 'Hiện lại nét xiên'}
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export function Home() {
  const progress = useProgress();
  const today = useToday();
  const doneCount = concepts.filter((c) => progress.done[c.id]).length;
  const labCount = labs.filter((l) => progress.labs[l.id]).length;
  const streak = activeStreak(progress.streak, today);
  const due = dueIds(progress.cards, today).length;
  const next = concepts.find((c) => !progress.done[c.id]);
  const nextTopic = next && topics.find((t) => t.id === next.topic);
  // Người đã bắt đầu học mở app là để học tiếp hoặc ôn bài: đưa tiến độ và việc kế tiếp lên đầu,
  // ảo ảnh mở màn lùi xuống dưới. Người mới thì gặp ảo ảnh trước.
  const started = doneCount > 0 || labCount > 0 || Object.keys(progress.myths).length > 0;

  return (
    <div className="stack-lg">
      {!started && <Hero lead />}

      <section className="stack" aria-label={started ? undefined : 'Tiến độ của bạn'}>
        {started && <h1 className="section-title">Tiến độ của bạn</h1>}
        <div className="stats">
          <div className="stat">
            <b>
              {doneCount}
              <small>/{concepts.length}</small>
            </b>
            <span>bài đã học</span>
          </div>
          <div className="stat">
            <b>
              {labCount}
              <small>/{labs.length}</small>
            </b>
            <span>thí nghiệm đã làm</span>
          </div>
          <div className="stat">
            <b>{streak}</b>
            <span>ngày học liên tiếp</span>
          </div>
        </div>

        <div className="next-up">
          {next && nextTopic ? (
            <a className={`card next-card tone-${nextTopic.color}`} href={href({ view: 'lesson', id: next.id })}>
              <span className="label">{doneCount === 0 ? 'Bắt đầu từ đây' : 'Bài tiếp theo'}</span>
              <h3>{next.name}</h3>
              <p className="note">{next.tagline}</p>
              <span className="go">
                Học trong 4 phút <Icon name="arrow" />
              </span>
            </a>
          ) : (
            <a className="card next-card tone-green" href={href({ view: 'review' })}>
              <span className="label">Bạn đã học hết {concepts.length} bài</span>
              <h3>Giữ kiến thức bằng cách ôn tập</h3>
              <p className="note">Mỗi lần nhớ lại là một lần ký ức được củng cố.</p>
              <span className="go">
                Mở phần ôn tập <Icon name="arrow" />
              </span>
            </a>
          )}
          <a className="card next-card tone-red" href={href({ view: 'review' })}>
            <span className="label">Ôn tập hôm nay</span>
            <h3>{due > 0 ? `${due} thẻ đến hạn` : 'Chưa có thẻ nào đến hạn'}</h3>
            <p className="note">
              {due > 0
                ? 'Ôn đúng lúc sắp quên là cách nhớ lâu ít tốn công nhất.'
                : 'Mỗi bài học xong thành một thẻ ôn, quay lại đây sau 1, 3, 7, 14 rồi 30 ngày.'}
            </p>
            <span className="go">
              {due > 0 ? 'Ôn ngay' : 'Xem cách hoạt động'} <Icon name="arrow" />
            </span>
          </a>
        </div>
      </section>

      {started && <Hero lead={false} />}

      <section className="stack">
        <h2 className="section-title">Năm chủ đề</h2>
        <div className="topic-grid">
          {topics.map((topic) => {
            const list = conceptsOf(topic.id);
            const done = list.filter((c) => progress.done[c.id]).length;
            return (
              <a key={topic.id} className={`card topic-card tone-${topic.color}`} href={`${href({ view: 'learn' })}`} onClick={() => sessionStorageSet(topic.id)}>
                <TopicGlyph topic={topic.id} />
                <h3>{topic.name}</h3>
                <p>{topic.blurb}</p>
                <div className="topic-foot">
                  <span>
                    {done}/{list.length} bài
                  </span>
                  <div className="meter">
                    <span style={{ width: `${(done / list.length) * 100}%` }} />
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      <section className="stack">
        <h2 className="section-title">Lầm tưởng hay có cơ sở?</h2>
        <div className="card stack">
          <p className="lede">
            "Chúng ta chỉ dùng 10% bộ não." "Cần đúng 21 ngày để có một thói quen." Bạn tin bao nhiêu trong số 16 câu
            nói quen thuộc này?
          </p>
          <div>
            <a className="btn" href={href({ view: 'myths' })}>
              Thử phán đoán <Icon name="arrow" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

/** Ghi nhớ chủ đề vừa bấm để trang Bài học cuộn tới đúng chỗ. */
function sessionStorageSet(topicId: string) {
  try {
    sessionStorage.setItem('kaipsy.scrollTopic', topicId);
  } catch {
    // Không có sessionStorage thì trang Bài học mở từ đầu, không sao.
  }
}
