import { useEffect } from 'react';
import { concepts, conceptsOf, topics } from '../data';
import { href } from '../lib/router';
import { useProgress } from '../lib/store';
import { Icon } from '../components/Icon';
import { TopicGlyph } from '../components/TopicGlyph';

export function Learn() {
  const { done } = useProgress();
  // Bài nên học kế tiếp, cùng một bài với thẻ "Bài tiếp theo" ở Trang chủ.
  const next = concepts.find((c) => !done[c.id]);
  const started = Object.keys(done).length > 0;

  useEffect(() => {
    try {
      const topicId = sessionStorage.getItem('kaipsy.scrollTopic');
      if (!topicId) return;
      sessionStorage.removeItem('kaipsy.scrollTopic');
      document.getElementById(`chu-de-${topicId}`)?.scrollIntoView();
    } catch {
      // Bỏ qua: chỉ là tiện ích cuộn trang.
    }
  }, []);

  return (
    <div>
      <header className="page-head">
        <h1>Bài học</h1>
        <p className="lede">
          Mỗi bài mất khoảng 4 phút: một tình huống quen thuộc, hình minh họa động, lời giải thích, ví dụ trong đời
          sống, nghiên cứu đứng sau, cách áp dụng và một câu hỏi kiểm tra.
        </p>
      </header>
      <div className="stack-lg">
        {topics.map((topic) => (
          <section key={topic.id} id={`chu-de-${topic.id}`} className={`topic-section tone-${topic.color}`}>
            <div className="topic-head">
              <TopicGlyph topic={topic.id} />
              <div>
                <h2>{topic.name}</h2>
                <p>{topic.blurb}</p>
              </div>
            </div>
            <ul className="lesson-list">
              {conceptsOf(topic.id).map((c) => (
                <li key={c.id}>
                  <a className="lesson-row" href={href({ view: 'lesson', id: c.id })}>
                    <span className={done[c.id] ? 'tick done' : 'tick'}>
                      {done[c.id] ? <Icon name="check" /> : null}
                      <span className="sr-only">{done[c.id] ? 'Đã học' : 'Chưa học'}</span>
                    </span>
                    <span className="lesson-row-text">
                      {c.id === next?.id && <span className="pill">{started ? 'Học tiếp từ đây' : 'Bắt đầu từ đây'}</span>}
                      <b>{c.name}</b>
                      <span>{c.tagline}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
