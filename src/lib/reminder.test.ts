import { describe, expect, it } from 'vitest';
import { dayNumber } from './days';
import { planReminders } from './reminder';

const now = new Date(2026, 4, 10, 15, 30);
const today = dayNumber(now);
const card = (due: number) => ({ box: 1, due });

describe('lịch nhắc ôn', () => {
  it('không nhắc khi đang tắt hoặc chưa có thẻ nào', () => {
    expect(planReminders({ reminder: null, cards: { a: card(today) } }, now)).toEqual([]);
    expect(planReminders({ reminder: 20, cards: {} }, now)).toEqual([]);
  });

  it('nhắc đúng giờ vào ngày thẻ gần nhất đến hạn, đếm số thẻ tính tới ngày đó', () => {
    const plan = planReminders({ reminder: 20, cards: { a: card(today + 2), b: card(today + 2), c: card(today + 5), d: card(today + 30) } }, now);
    expect(plan.map((r) => r.at)).toEqual([new Date(2026, 4, 12, 20), new Date(2026, 4, 15, 20), new Date(2026, 4, 22, 20)]);
    expect(plan.map((r) => r.count)).toEqual([2, 3, 3]);
    expect(plan.map((r) => r.id)).toEqual([1, 2, 3]);
  });

  it('thẻ quá hạn: nhắc hôm nay nếu chưa tới giờ, qua giờ rồi thì nhắc ngày mai', () => {
    const cards = { a: card(today - 4) };
    expect(planReminders({ reminder: 20, cards }, now)[0].at).toEqual(new Date(2026, 4, 10, 20));
    expect(planReminders({ reminder: 8, cards }, now)[0].at).toEqual(new Date(2026, 4, 11, 8));
    expect(planReminders({ reminder: 15, cards }, now).every((r) => r.at > now)).toBe(true);
  });

  it('tính đúng khi qua tháng mới', () => {
    const end = new Date(2026, 11, 31, 21);
    expect(planReminders({ reminder: 20, cards: { a: card(dayNumber(end)) } }, end)[0].at).toEqual(new Date(2027, 0, 1, 20));
  });
});
