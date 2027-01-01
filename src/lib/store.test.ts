import { describe, expect, it } from 'vitest';
import { activeStreak, emptyProgress, parseProgress, pruneCards, touchStreak } from './store';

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

  it('bỏ những thẻ và mốc ngày sai kiểu thay vì để app hỏng', () => {
    const p = parseProgress(
      JSON.stringify({
        v: 1,
        cards: { a: null, b: { box: 2, due: 30 }, c: { box: 9, due: 30 }, d: { box: 1, due: 'mai' }, e: 5 },
        done: { a: 10, b: 'x', c: null },
        labs: { stroop: 12, wason: {} },
        myths: { m1: true, m2: 'đúng' },
      }),
    );
    expect(p.cards).toEqual({ b: { box: 2, due: 30 } });
    expect(p.done).toEqual({ a: 10 });
    expect(p.labs).toEqual({ stroop: 12 });
    expect(p.myths).toEqual({ m1: true });
  });

  it('bỏ thẻ ôn của bài không còn trong app', () => {
    const p = { ...emptyProgress(), cards: { 'mo-neo': { box: 1, due: 5 }, 'bai-cu': { box: 1, due: 5 } } };
    expect(pruneCards(p, (id) => id === 'mo-neo').cards).toEqual({ 'mo-neo': { box: 1, due: 5 } });
    expect(pruneCards(p, () => true)).toBe(p);
  });
});

describe('chuỗi ngày học khi ngày trên máy lùi lại', () => {
  it('giữ nguyên chuỗi thay vì tính lại từ đầu', () => {
    const streak = { last: 100, count: 7 };
    expect(touchStreak(streak, 99)).toBe(streak);
  });

  it('bắt đầu lại nếu ngày lùi nhiều hơn một ngày, vì đồng hồ từng chạy sai', () => {
    expect(touchStreak({ last: 140, count: 7 }, 100)).toEqual({ last: 100, count: 1 });
  });
});

describe('giao diện sáng tối', () => {
  it('theo lựa chọn của người dùng, hoặc theo máy khi để tự động', async () => {
    const { resolveTheme } = await import('./theme');
    expect(resolveTheme('auto', true)).toBe('dark');
    expect(resolveTheme('auto', false)).toBe('light');
    expect(resolveTheme('light', true)).toBe('light');
    expect(resolveTheme('dark', false)).toBe('dark');
  });
});

describe('lời nhắc ôn và lượt ôn trong dữ liệu đã lưu', () => {
  const read = (extra: object) => parseProgress(JSON.stringify({ v: 1, ...extra }));

  it('dữ liệu từ bản cũ, chưa có hai mục này, vẫn đọc được', () => {
    const p = read({ cards: { a: { box: 2, due: 9 } } });
    expect(p.reminder).toBeNull();
    expect(p.cards.a).toEqual({ box: 2, due: 9 });
  });

  it('giữ giá trị hợp lệ, bỏ giá trị hỏng', () => {
    expect(read({ reminder: 20 }).reminder).toBe(20);
    for (const bad of [24, -1, 7.5, '8', true]) expect(read({ reminder: bad }).reminder).toBeNull();
    const cards = read({ cards: { a: { box: 1, due: 9, turn: 4 }, b: { box: 1, due: 9, turn: -1 } } }).cards;
    expect(Object.keys(cards)).toEqual(['a']);
  });
});
