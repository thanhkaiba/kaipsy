import { useEffect, useRef } from 'react';

/**
 * Trả về ref cho vùng nội dung. Mỗi khi `value` đổi (sang câu hỏi hay bước mới), tiêu điểm
 * được đưa tới vùng đó, vì nút vừa bấm đã bị gỡ khỏi trang và tiêu điểm sẽ rơi về <body>.
 * Vùng nội dung cần có tabIndex={-1}.
 */
export function useFocusOnChange<T extends HTMLElement>(value: unknown) {
  const ref = useRef<T>(null);
  const last = useRef(value);
  useEffect(() => {
    if (Object.is(last.current, value)) return;
    last.current = value;
    ref.current?.focus({ preventScroll: true });
  }, [value]);
  return ref;
}
