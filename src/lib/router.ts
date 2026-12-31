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
// Mỗi mục lịch sử được đánh số trong history.state, và app giữ một bản ghi
// "mục số mấy là trang nào". Nhờ đó các nút rời khỏi một trang (về danh sách,
// sang bài tiếp) lùi lại hoặc thay mục hiện tại thay vì chồng thêm mục mới,
// nên nút Back của Android không đưa người dùng trở lại trang họ vừa rời.

interface Entry {
  i: number;
  step?: number;
}

const TRAIL_KEY = 'kaipsy.trail';
const trail: string[] = [];
let pos = -1;
/** Lần đổi hash sắp tới là thay mục hiện tại, không phải thêm mục mới. */
let replacing = false;
/** Đang chờ một lần lùi lịch sử hoàn tất. `then` là trang sẽ thay vào mục vừa lùi tới. */
let travelling: { then?: string } | null = null;

function readEntry(): Entry | null {
  const s: unknown = window.history.state;
  if (typeof s === 'object' && s !== null && typeof (s as Entry).i === 'number') return s as Entry;
  return null;
}

function saveTrail() {
  try {
    sessionStorage.setItem(TRAIL_KEY, JSON.stringify(trail));
  } catch {
    // Không lưu được thì sau khi tải lại trang, nút "về danh sách" chỉ kém chính xác hơn một chút.
  }
}

/** Sau khi tải lại trang, lịch sử của trình duyệt vẫn còn: lấy lại bản ghi tương ứng. */
function restoreTrail() {
  const entry = readEntry();
  if (!entry) return;
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(TRAIL_KEY) ?? '[]');
    if (Array.isArray(saved) && saved.every((x) => typeof x === 'string') && saved[entry.i] === window.location.hash) {
      trail.push(...(saved as string[]));
    }
  } catch {
    // Bản ghi hỏng: bỏ qua.
  }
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
  saveTrail();
  if (travelling) {
    const next = travelling.then;
    travelling = null;
    if (next !== undefined) {
      replacing = true;
      window.location.replace(next);
    }
  }
}

if (typeof window !== 'undefined') {
  // Trang chủ chỉ có một địa chỉ, để bấm "Trang chủ" lúc vừa mở app không tạo thêm một mục giống hệt.
  if (!window.location.hash) window.history.replaceState(window.history.state, '', href({ view: 'home' }));
  restoreTrail();
  sync();
  window.addEventListener('popstate', sync);
  window.addEventListener('hashchange', sync);
}

/**
 * Rời hẳn trang hiện tại để sang `target`, không để lại mục nào của trang này trong lịch sử
 * (một bài học có thể chiếm nhiều mục, mỗi bước một mục).
 * Nếu `preferBack` và trang đích nằm ngay phía sau thì chỉ cần lùi lại.
 */
function leave(target: string, preferBack: boolean) {
  // Đang lùi dở (ví dụ người dùng chạm hai lần liên tiếp): bỏ qua, kẻo lùi quá tay.
  if (travelling) return;
  const here = window.location.hash;
  // k là mục cuối cùng không thuộc trang này, k + 1 là mục đầu tiên của trang này.
  let k = pos - 1;
  while (k >= 0 && trail[k] === here) k -= 1;
  if (preferBack && k >= 0 && trail[k] === target) {
    travelling = {};
    window.history.go(k - pos);
  } else if (k === pos - 1) {
    replacing = true;
    window.location.replace(target);
    return;
  } else {
    travelling = { then: target };
    window.history.go(k + 1 - pos);
  }
  // Phòng khi trình duyệt không thực hiện lần lùi: đừng để app kẹt ở trạng thái chờ.
  const waiting = travelling;
  setTimeout(() => {
    if (travelling === waiting) travelling = null;
  }, 1500);
}

function leaveLink(route: Route, preferBack: boolean) {
  return {
    href: href(route),
    onClick: (e: { preventDefault: () => void }) => {
      e.preventDefault();
      leave(href(route), preferBack);
    },
  };
}

/** Thuộc tính cho thẻ <a> dẫn về trang cha: vẫn là liên kết thật, nhưng bấm thì lùi lịch sử. */
export function upLink(route: Route) {
  return leaveLink(route, true);
}

/** Thuộc tính cho thẻ <a> đi tiếp sang trang khác sau khi đã xong trang này: trang đích thế chỗ trang hiện tại. */
export function onwardLink(route: Route) {
  return leaveLink(route, false);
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
  saveTrail();
}

function subscribe(fn: () => void) {
  window.addEventListener('hashchange', fn);
  return () => window.removeEventListener('hashchange', fn);
}

export function useHash(): string {
  return useSyncExternalStore(subscribe, () => window.location.hash);
}
