/**
 * Bảng xem nhanh hình minh họa, chỉ dùng khi phát triển (npm run dev rồi mở /gallery.html).
 *   ?t=tu-duy        chỉ nạp một chủ đề
 *   ?only=mo-neo     chỉ hiện một hình
 *   ?at=2.5          dừng mọi hoạt cảnh ở giây thứ 2,5 (để chụp khung giữa chừng)
 *   ?w=360           bề rộng mỗi ô, tính bằng px
 */
import { createRoot } from 'react-dom/client';
import type { ComponentType } from 'react';
import '@fontsource-variable/bricolage-grotesque/wght.css';
import '@fontsource/be-vietnam-pro/vietnamese-400.css';
import '@fontsource/be-vietnam-pro/latin-400.css';
import './styles/app.css';
import './illustrations/illus.css';

const params = new URLSearchParams(location.search);
const topic = params.get('t');
const only = params.get('only');
const freeze = params.get('at');
const width = Number(params.get('w') ?? 360);

const modules = import.meta.glob<Record<string, Record<string, ComponentType>>>([
  './illustrations/*.tsx',
  '!./illustrations/index.tsx',
  '!./illustrations/parts.tsx',
]);

async function main() {
  const entries: [string, ComponentType][] = [];
  for (const [path, load] of Object.entries(modules)) {
    if (topic && !path.endsWith(`/${topic}.tsx`)) continue;
    const mod = await load();
    for (const record of Object.values(mod)) {
      for (const [id, Drawing] of Object.entries(record)) {
        if (!only || only === id) entries.push([id, Drawing]);
      }
    }
  }
  createRoot(document.getElementById('root')!).render(
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, padding: 16 }}>
      {entries.map(([id, Drawing]) => (
        <figure key={id} className="stage illus-frame" style={{ margin: 0, width }}>
          <Drawing />
          <figcaption className="illus-caption">{id}</figcaption>
        </figure>
      ))}
    </div>,
  );
  if (freeze !== null) {
    // Chờ hình vẽ xong rồi tua mọi hoạt cảnh tới đúng thời điểm và dừng lại.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        for (const animation of document.getAnimations()) {
          animation.pause();
          animation.currentTime = Number(freeze) * 1000;
        }
        document.body.dataset.frozen = 'true';
      }),
    );
  }
}

void main();
