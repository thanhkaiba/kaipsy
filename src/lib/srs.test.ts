import { describe, expect, it } from 'vitest';
import { INTERVALS, MAX_BOX, daysUntilNext, dueIds, isDue, newCard, review } from './srs';

describe('hộp Leitner', () => {
  it('thẻ mới vào hộp 1 và đến hạn vào ngày hôm sau', () => {
    const card = newCard(100);
    expect(card).toEqual({ box: 1, due: 101 });
    expect(isDue(card, 100)).toBe(false);
    expect(isDue(card, 101)).toBe(true);
  });

  it('trả lời đúng thì lên hộp và giãn khoảng cách', () => {
    let card = newCard(0);
    const dues: number[] = [];
    for (let i = 0; i < 4; i++) {
      card = review(card, true, card.due);
      dues.push(card.due);
    }
    expect(card.box).toBe(5);
    // 1 ngày, rồi +3, +7, +14, +30
    expect(dues).toEqual([4, 11, 25, 55]);
  });

  it('không vượt quá hộp cao nhất', () => {
    const card = review({ box: MAX_BOX, due: 10 }, true, 10);
    expect(card).toEqual({ box: MAX_BOX, due: 10 + INTERVALS[MAX_BOX], turn: 1 });
  });

  it('trả lời sai thì về hộp 1 dù đang ở hộp nào', () => {
    expect(review({ box: 4, due: 50, turn: 6 }, false, 50)).toEqual({ box: 1, due: 51, turn: 7 });
  });

  it('liệt kê thẻ đến hạn, quá hạn lâu nhất đứng trước', () => {
    const cards = { a: { box: 1, due: 9 }, b: { box: 2, due: 5 }, c: { box: 1, due: 11 } };
    expect(dueIds(cards, 10)).toEqual(['b', 'a']);
    expect(daysUntilNext({ c: cards.c }, 10)).toBe(1);
    expect(daysUntilNext(cards, 10)).toBe(0);
    expect(daysUntilNext({}, 10)).toBeNull();
  });
});
