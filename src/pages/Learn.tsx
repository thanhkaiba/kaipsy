import { useEffect } from 'react';
import { conceptsOf, topics } from '../data';
import { href } from '../lib/router';
import { useProgress } from '../lib/store';
import { Icon } from '../components/Icon';
import { TopicGlyph } from '../components/TopicGlyph';

export function Learn() {
  const { done } = useProgress();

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
