import { labs } from '../data';
import { href } from '../lib/router';
import { useProgress } from '../lib/store';
import { Icon } from '../components/Icon';

export function Labs() {
  const progress = useProgress();
  return (
    <div>
      <header className="page-head">
        <h1>Thí nghiệm</h1>
        <p className="lede">
          Chín thí nghiệm ngắn, phần lớn phỏng theo các nghiên cứu kinh điển, và bạn là người tham gia. Làm trước, đọc lời giải thích sau.
        </p>
      </header>
      <div className="lab-grid">
        {labs.map((lab) => (
          <a key={lab.id} className="lab-card" href={href({ view: 'lab', id: lab.id })}>
            <h3>{lab.name}</h3>
            <p>{lab.question}</p>
            <footer>
              <span>Khoảng {lab.minutes} phút</span>
              {progress.labs[lab.id] ? (
                <span className="done-mark">
                  <Icon name="check" /> Đã làm
                </span>
              ) : null}
            </footer>
          </a>
        ))}
      </div>
    </div>
  );
}
