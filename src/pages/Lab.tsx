import { useCallback, useRef, useState, type ComponentType } from 'react';
import { getConcept, getLab } from '../data';
import type { LabId } from '../data/types';
import { href, upLink } from '../lib/router';
import { actions } from '../lib/store';
import { Icon } from '../components/Icon';
import { announce } from '../components/Announcer';
import { Stroop } from '../experiments/Stroop';
import { DigitSpan } from '../experiments/DigitSpan';
import { MullerLyer } from '../experiments/MullerLyer';
import { Wason } from '../experiments/Wason';
import { Framing } from '../experiments/Framing';
import { WordList } from '../experiments/WordList';
import { DotCrowd } from '../experiments/DotCrowd';
import { Rethink } from '../experiments/Rethink';
import { TwoMachines } from '../experiments/TwoMachines';

export interface ExperimentProps {
  /** Gọi một lần khi người học làm xong và kết quả đã hiện ra. */
  onDone: () => void;
}

const experiments: Record<LabId, ComponentType<ExperimentProps>> = {
  stroop: Stroop,
  'day-so': DigitSpan,
  'muller-lyer': MullerLyer,
  wason: Wason,
  'khung-trinh-bay': Framing,
  'danh-sach-tu': WordList,
  'bao-nhieu-cham': DotCrowd,
  'hai-cach-nghi': Rethink,
  'hai-chiec-may': TwoMachines,
};

export function Lab({ id }: { id: string }) {
  const lab = getLab(id);
  const [done, setDone] = useState(false);
  const [run, setRun] = useState(0);

  const stage = useRef<HTMLDivElement>(null);

  const onDone = useCallback(() => {
    if (lab) actions.completeLab(lab.id);
    setDone(true);
    // Kết quả thay vào đúng chỗ của thí nghiệm: đưa trang về đầu để người học đọc từ dòng đầu tiên.
    window.scrollTo(0, 0);
    // Màn hình kết quả thay cho nút vừa bấm: báo cho trình đọc màn hình và đưa tiêu điểm tới đó.
    announce('Thí nghiệm đã xong. Kết quả ở ngay bên dưới.');
    requestAnimationFrame(() => stage.current?.focus({ preventScroll: true }));
  }, [lab]);

  if (!lab) {
    return (
      <div className="stack">
        <h1>Không tìm thấy thí nghiệm này</h1>
        <div>
          <a className="btn btn-primary" href={href({ view: 'labs' })}>
            Xem tất cả thí nghiệm
          </a>
        </div>
      </div>
    );
  }

  const Experiment = experiments[lab.id];
  const concept = lab.concept ? getConcept(lab.concept) : undefined;

  return (
    <div className="stack">
      <div className="lesson-top">
        <a className="icon-btn" {...upLink({ view: 'labs' })} aria-label="Về danh sách thí nghiệm">
          <Icon name="back" />
        </a>
        <div>
          <span className="label">Thí nghiệm</span>
          <h1 style={{ fontSize: 'var(--t-xl)' }}>{lab.name}</h1>
        </div>
      </div>

      <div ref={stage} tabIndex={-1} role="group" aria-label={`Thí nghiệm ${lab.name}`}>
        <Experiment key={run} onDone={onDone} />
      </div>

      {done && (
        <div className="step-actions">
          {concept && (
            <a className="btn btn-primary" href={href({ view: 'lesson', id: concept.id })}>
              Học bài liên quan <Icon name="arrow" />
            </a>
          )}
          {/* Thí nghiệm không gắn với bài học nào thì lối đi tiếp chính là sang thí nghiệm khác. */}
          {!concept && (
            <a className="btn btn-primary" {...upLink({ view: 'labs' })}>
              Thí nghiệm khác <Icon name="arrow" />
            </a>
          )}
          <button
            type="button"
            className="btn"
            onClick={() => {
              setDone(false);
              setRun((n) => n + 1);
              window.scrollTo(0, 0);
            }}
          >
            Làm lại
          </button>
          {concept && (
            <a className="btn btn-quiet" {...upLink({ view: 'labs' })}>
              Thí nghiệm khác
            </a>
          )}
        </div>
      )}
    </div>
  );
}
