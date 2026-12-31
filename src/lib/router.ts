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

// --- Lịch sử trong app ------------------------------------------------------
//
// Mỗi mục lịch sử được đánh số trong history.state, nhờ đó app biết mục ngay
// phía sau là trang nào. Nút "quay về danh sách" dùng thông tin này để lùi lại
// thay vì chồng thêm một mục mới, nên nút Back của Android không đưa người
// dùng trở lại trang họ vừa rời.

interface Entry {
  i: number;
  step?: number;
}

const trail: string[] = [];
let pos = -1;
let replacing = false;

function readEntry(): Entry | null {
  const s: unknown = window.history.state;
  if (typeof s === 'object' && s !== null && typeof (s as Entry).i === 'number') return s as Entry;
  return null;
}

function sync() {
  const entry = readEntry();
  if (entry) {
    pos = entry.i;
  } else {
    if (!replacing) pos += 1;
    window.history.replaceState({ i: pos } satisfies Entry, '');
    trail.length = pos + 1;
  }
  replacing = false;
  trail[pos] = window.location.hash;
}

if (typeof window !== 'undefined') {
  sync();
  window.addEventListener('popstate', sync);
  window.addEventListener('hashchange', sync);
}

/**
 * Quay về trang cha. Nếu trang cha nằm ngay phía sau trong lịch sử thì lùi lại,
 * nếu không thì thay mục hiện tại bằng trang cha.
 */
export function goUp(route: Route) {
  const target = href(route);
  const here = window.location.hash;
  let k = pos - 1;
  while (k >= 0 && trail[k] === here) k -= 1;
  if (k >= 0 && trail[k] === target) {
    window.history.go(k - pos);
  } else if (k === pos - 1) {
    replacing = true;
    window.location.replace(target);
  } else {
    window.location.hash = target;
  }
}

/** Thuộc tính cho thẻ <a> dẫn về trang cha: vẫn là liên kết thật, nhưng bấm thì lùi lịch sử. */
export function upLink(route: Route) {
  return {
    href: href(route),
    onClick: (e: { preventDefault: () => void }) => {
      e.preventDefault();
      goUp(route);
    },
  };
}

/** Bước đang lưu trong mục lịch sử hiện tại (các bước của một bài học). */
export function currentStep(): number {
  return readEntry()?.step ?? 0;
}

/** Thêm một mục lịch sử cho bước mới trong cùng trang, để nút Back lùi đúng một bước. */
export function pushStep(step: number) {
  sync();
  pos += 1;
  trail.length = pos;
  trail[pos] = window.location.hash;
  window.history.pushState({ i: pos, step } satisfies Entry, '');
}

function subscribe(fn: () => void) {
  window.addEventListener('hashchange', fn);
  return () => window.removeEventListener('hashchange', fn);
}

export function useHash(): string {
  return useSyncExternalStore(subscribe, () => window.location.hash);
}
