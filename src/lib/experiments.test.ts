import { describe, expect, it } from 'vitest';
import { STROOP_COLORS, WORD_POOL, byThirds, makeDigits, makeStroopTrials, pickWords, summarizeStroop } from './experiments';
import { seeded } from './random';
import { normalize, recalled } from './text';

describe('Stroop', () => {
  it('chia đều lượt khớp màu và lệch màu, lượt lệch màu luôn thật sự lệch', () => {
    for (let seed = 1; seed <= 20; seed++) {
      const trials = makeStroopTrials(seeded(seed));
      expect(trials).toHaveLength(16);
      expect(trials.filter((t) => t.congruent)).toHaveLength(8);
      for (const t of trials) {
        expect(t.ink).toBeLessThan(STROOP_COLORS.length);
        expect(t.word).toBeLessThan(STROOP_COLORS.length);
        expect(t.word === t.ink).toBe(t.congruent);
      }
    }
  });

  it('chỉ tính thời gian của lượt trả lời đúng', () => {
    const s = summarizeStroop([
      { congruent: true, correct: true, ms: 500 },
      { congruent: true, correct: true, ms: 700 },
      { congruent: false, correct: true, ms: 900 },
      { congruent: false, correct: false, ms: 5000 },
    ]);
    expect(s.congruentMs).toBe(600);
    expect(s.incongruentMs).toBe(900);
    expect(s.effectMs).toBe(300);
    expect(s.correct).toBe(3);
    expect(s.total).toBe(4);
  });

  it('không có lượt đúng thì không báo chênh lệch', () => {
    const s = summarizeStroop([{ congruent: false, correct: false, ms: 400 }]);
    expect(s.effectMs).toBeNull();
  });
});

describe('dãy số', () => {
  it('đúng độ dài, toàn chữ số, không có hai số liền nhau trùng', () => {
    const rng = seeded(7);
    for (let len = 3; len <= 12; len++) {
      const digits = makeDigits(len, rng);
      expect(digits).toHaveLength(len);
      digits.forEach((d, i) => {
        expect(Number.isInteger(d) && d >= 0 && d <= 9).toBe(true);
        if (i > 0) expect(d).not.toBe(digits[i - 1]);
      });
    }
  });
});

describe('danh sách từ', () => {
  it('các từ trong kho không trùng nhau sau khi bỏ dấu', () => {
    const plain = WORD_POOL.map(normalize);
    expect(new Set(plain).size).toBe(WORD_POOL.length);
    plain.forEach((w) => expect(w).toMatch(/^[a-z]+$/));
  });

  it('chọn 15 từ khác nhau', () => {
    const words = pickWords(seeded(3));
    expect(new Set(words).size).toBe(15);
  });

  it('nhận ra từ gõ không dấu, viết hoa, cách nhau bằng dấu phẩy hay dấu cách', () => {
    const words = ['mèo', 'ghế', 'sông', 'lá'];
    expect(recalled('Meo, GHẾ\nsong', words)).toEqual([true, true, true, false]);
    expect(recalled('', words)).toEqual([false, false, false, false]);
  });

  it('không nhận nhầm khi từ chỉ là một phần của chữ khác', () => {
    expect(recalled('lan', ['lá'])).toEqual([false]);
    expect(recalled('cam on', ['cam', 'cá'])).toEqual([true, false]);
  });

  it('đếm theo ba phần đầu, giữa, cuối', () => {
    const hits = [true, true, true, false, false, false, false, true, false, false, false, false, true, true, true];
    expect(byThirds(hits)).toEqual([3, 1, 3]);
  });
});
