import { useEffect, useRef } from 'react';

/**
 * Trả về ref cho khối phản hồi hiện ra sau khi người học trả lời (nhận xét, lời giải thích, nút đi tiếp).
 * Khi `shown` chuyển thành true, trang cuộn vừa đủ để thấy trọn khối đó. Trên điện thoại khối này
 * thường nằm dưới mép màn hình, người học dễ tưởng app không phản hồi gì.
 * Phần tử cần có class "reveal" để chừa chỗ cho thanh tab cố định (xem app.css).
 */
export function useReveal<T extends HTMLElement>(shown: boolean) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!shown || !el || typeof el.scrollIntoView !== 'function') return;
    const calm = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // "nearest": đã thấy trọn thì đứng yên, khối cao hơn màn hình thì đưa đầu khối lên trên cùng.
    el.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
  }, [shown]);
  return ref;
}
