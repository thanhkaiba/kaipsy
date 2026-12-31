import { useSyncExternalStore } from 'react';
import { dayNumber } from './days';

function subscribe(fn: () => void) {
  document.addEventListener('visibilitychange', fn);
  window.addEventListener('focus', fn);
  return () => {
    document.removeEventListener('visibilitychange', fn);
    window.removeEventListener('focus', fn);
  };
}

/**
 * Số ngày hôm nay, tính lại mỗi khi app được mở lại từ nền. Nhờ vậy app để qua đêm
 * vẫn hiện đúng số thẻ đến hạn và chuỗi ngày học của ngày mới.
 */
export function useToday(): number {
  return useSyncExternalStore(subscribe, dayNumber);
}
