import { describe, expect, it } from 'vitest';
import { activeStreak, emptyProgress, parseProgress, touchStreak } from './store';

describe('chuỗi ngày học', () => {
  it('bắt đầu từ 1, tăng khi học ngày kế tiếp, giữ nguyên trong cùng ngày', () => {
    let s = touchStreak({ last: 0, count: 0 }, 100);
    expect(s).toEqual({ last: 100, count: 1 });
    s = touchStreak(s, 100);
    expect(s.count).toBe(1);
    s = touchStreak(s, 101);
    expect(s.count).toBe(2);
  });

  it('bỏ một ngày thì đếm lại từ 1', () => {
    expect(touchStreak({ last: 100, count: 7 }, 102)).toEqual({ last: 102, count: 1 });
  });

  it('chuỗi vẫn hiện nếu hôm qua có học, về 0 nếu đã bỏ quá một ngày', () => {
    expect(activeStreak({ last: 100, count: 4 }, 100)).toBe(4);
    expect(activeStreak({ last: 100, count: 4 }, 101)).toBe(4);
    expect(activeStreak({ last: 100, count: 4 }, 102)).toBe(0);
  });
});

describe('đọc dữ liệu đã lưu', () => {
  it('trả về mặc định khi không có gì, khi JSON hỏng, khi sai phiên bản', () => {
    expect(parseProgress(null)).toEqual(emptyProgress());
    expect(parseProgress('{oops')).toEqual(emptyProgress());
    expect(parseProgress('{"v":2,"done":{"a":1}}')).toEqual(emptyProgress());
    expect(parseProgress('[]')).toEqual(emptyProgress());
  });

  it('giữ phần hợp lệ và bù mặc định cho phần thiếu', () => {
    const p = parseProgress('{"v":1,"done":{"mo-neo":10},"theme":"dark","streak":{"last":10}}');
    expect(p.done).toEqual({ 'mo-neo': 10 });
    expect(p.theme).toBe('dark');
    expect(p.streak).toEqual({ last: 10, count: 0 });
    expect(p.cards).toEqual({});
  });
});
