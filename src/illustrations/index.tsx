import { useState } from 'react';
import './illus.css';
import { illustrations } from './registry';
import { Icon } from '../components/Icon';

/** Hình minh họa động của một khái niệm, kèm chú thích và nút xem lại. */
export function Illustration({ id, caption }: { id: string; caption: string }) {
  const [run, setRun] = useState(0);
  const Drawing = illustrations[id];
  if (!Drawing) return null;
  return (
    <figure className="stage illus-frame" style={{ margin: 0 }}>
      <Drawing key={run} />
      <figcaption className="illus-caption">
        <span>{caption}</span>
        <button type="button" className="illus-replay" onClick={() => setRun((n) => n + 1)}>
          <Icon name="repeat" /> Xem lại
        </button>
      </figcaption>
    </figure>
  );
}
