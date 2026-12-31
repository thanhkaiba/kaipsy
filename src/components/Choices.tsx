interface Props {
  options: string[];
  /** Chỉ số đáp án đúng. */
  answer: number;
  /** Chỉ số người học đã chọn, hoặc null nếu chưa chọn. */
  picked: number | null;
  onPick: (index: number) => void;
}

const KEYS = ['A', 'B', 'C', 'D'];

export function Choices({ options, answer, picked, onPick }: Props) {
  return (
    <div className="choices">
      {options.map((text, i) => {
        let state = '';
        if (picked !== null) {
          if (i === answer) state = ' right';
          else if (i === picked) state = ' wrong';
          else state = ' dim';
        }
        return (
          <button
            key={i}
            type="button"
            className={`choice${state}`}
            disabled={picked !== null}
            onClick={() => onPick(i)}
          >
            <span className="choice-key" aria-hidden={state === ' right' || state === ' wrong' ? true : undefined}>
              {state === ' right' ? '✓' : state === ' wrong' ? '✕' : KEYS[i]}
            </span>
            <span>
              {text}
              {picked !== null && i === answer && <span className="sr-only"> (đáp án đúng)</span>}
              {picked !== null && i === picked && i !== answer && <span className="sr-only"> (bạn đã chọn)</span>}
            </span>
          </button>
        );
      })}
    </div>
  );
}
