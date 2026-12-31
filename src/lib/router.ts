import { useSyncExternalStore } from 'react';

/**
 * Điều hướng bằng hash dạng "#ten" hoặc "#ten-id" (chỉ chữ, số, gạch nối),
 * để app chạy được ở mọi nơi lưu trữ tĩnh mà không cần cấu hình máy chủ.
 */
export type Route =
  | { view: 'home' }
  | { view: 'learn' }
  | { view: 'lesson'; id: string }
  | { view: 'labs' }
  | { view: 'lab'; id: string }
  | { view: 'myths' }
  | { view: 'review' }
  | { view: 'about' };

export function parseRoute(hash: string): Route {
  const name = hash.replace(/^#/, '');
  if (name === 'hoc') return { view: 'learn' };
  if (name === 'thi-nghiem') return { view: 'labs' };
  if (name === 'lam-tuong') return { view: 'myths' };
  if (name === 'on-tap') return { view: 'review' };
  if (name === 've-kaipsy') return { view: 'about' };
  if (name.startsWith('bai-')) return { view: 'lesson', id: name.slice(4) };
  if (name.startsWith('thi-nghiem-')) return { view: 'lab', id: name.slice(11) };
  return { view: 'home' };
}

export function href(route: Route): string {
  switch (route.view) {
    case 'home':
      return '#trang-chu';
    case 'learn':
      return '#hoc';
    case 'lesson':
      return `#bai-${route.id}`;
    case 'labs':
      return '#thi-nghiem';
    case 'lab':
      return `#thi-nghiem-${route.id}`;
    case 'myths':
      return '#lam-tuong';
    case 'review':
      return '#on-tap';
    case 'about':
      return '#ve-kaipsy';
  }
}

export function navigate(route: Route) {
  window.location.hash = href(route);
}

function subscribe(fn: () => void) {
  window.addEventListener('hashchange', fn);
  return () => window.removeEventListener('hashchange', fn);
}

export function useHash(): string {
  return useSyncExternalStore(subscribe, () => window.location.hash);
}
