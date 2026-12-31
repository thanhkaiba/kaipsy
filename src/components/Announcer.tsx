import { useSyncExternalStore } from 'react';

let message = '';
let timer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

function set(text: string) {
  message = text;
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/**
 * Đọc một câu cho người dùng trình đọc màn hình (kết quả vừa trả lời, phản hồi của thí nghiệm).
 * Vùng thông báo được xóa trước rồi mới điền lại, để hai câu giống hệt nhau liên tiếp vẫn được đọc.
 */
export function announce(text: string) {
  clearTimeout(timer);
  set('');
  timer = setTimeout(() => {
    set(text);
    // Đọc xong thì dọn đi, kẻo người dùng lướt tới cuối trang lại gặp câu phản hồi cũ.
    timer = setTimeout(() => set(''), 10000);
  }, 60);
}

if (typeof window !== 'undefined') {
  window.addEventListener('hashchange', () => {
    clearTimeout(timer);
    set('');
  });
}

/**
 * Vùng thông báo duy nhất của app. Nó luôn có mặt trên trang và chỉ đổi nội dung:
 * trình đọc màn hình thường bỏ qua vùng aria-live được thêm vào cùng lúc với nội dung của nó.
 */
export function Announcer() {
  const text = useSyncExternalStore(subscribe, () => message);
  return (
    <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
      {text}
    </div>
  );
}
