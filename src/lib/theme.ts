import { useSyncExternalStore } from 'react';
import type { ThemeChoice } from './store';

const darkQuery = typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: dark)') : null;

function subscribe(fn: () => void) {
  darkQuery?.addEventListener('change', fn);
  return () => darkQuery?.removeEventListener('change', fn);
}

/** Giao diện thực tế đang dùng: lựa chọn của người dùng, hoặc theo máy nếu họ để "tự động". */
export function resolveTheme(choice: ThemeChoice, systemDark: boolean): 'light' | 'dark' {
  if (choice === 'auto') return systemDark ? 'dark' : 'light';
  return choice;
}

/**
 * Giao diện đang dùng, cập nhật khi người dùng đổi lựa chọn hoặc khi máy chuyển sáng tối.
 * Kết quả được ghi vào thuộc tính data-theme của <html>; CSS chỉ dựa vào thuộc tính đó,
 * nên bảng màu tối chỉ phải khai báo một lần.
 */
export function useResolvedTheme(choice: ThemeChoice): 'light' | 'dark' {
  const systemDark = useSyncExternalStore(subscribe, () => darkQuery?.matches ?? false);
  return resolveTheme(choice, systemDark);
}
