import { describe, expect, it } from 'vitest';
import { concepts, getConcept, labs, myths, topics } from './index';
import { scenarioQuestion } from '../lib/quiz';
import { seeded } from '../lib/random';
import { illustrations } from '../illustrations/registry';

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const MAX_WORDS = 27;

/** Các câu dài hơn mức cho phép. Dấu hai chấm và chấm phẩy cũng tính là chỗ nghỉ. */
function longSentences(texts: string[]): string[] {
  return texts
    .flatMap((t) => t.split(/(?<=[.?!:;]["”)]?)\s+/))
    .filter((s) => s.split(/\s+/).length > MAX_WORDS);
}

describe('nội dung bài học', () => {
  it('có 30 khái niệm, mỗi chủ đề 6 bài, id không trùng và đúng dạng slug', () => {
    expect(concepts).toHaveLength(30);
    expect(new Set(concepts.map((c) => c.id)).size).toBe(30);
    for (const topic of topics) {
      expect(concepts.filter((c) => c.topic === topic.id)).toHaveLength(6);
    }
    concepts.forEach((c) => expect(c.id).toMatch(SLUG));
  });

  it.each(concepts.map((c) => [c.id, c] as const))('%s đủ các phần và câu hỏi hợp lệ', (_id, c) => {
    for (const text of [c.name, c.en, c.tagline, c.hook, c.analogy, c.study.title, c.study.text, ...c.scenarios, c.quiz.q, c.quiz.why]) {
      expect(text.trim().length).toBeGreaterThan(0);
    }
    expect(c.explain.length).toBeGreaterThanOrEqual(2);
    expect(c.illus.trim().length).toBeGreaterThan(0);
    expect(c.examples).toHaveLength(3);
    expect(new Set(c.examples).size).toBe(3);
    expect(illustrations[c.id], 'thiếu hình minh họa').toBeTypeOf('function');
    expect(c.apply.length).toBeGreaterThanOrEqual(2);
    expect(c.quiz.options).toHaveLength(4);
    expect(new Set(c.quiz.options).size).toBe(4);
    expect(c.quiz.answer).toBeGreaterThanOrEqual(0);
    expect(c.quiz.answer).toBeLessThan(4);
    // Tình huống ôn tập không được để lộ tên khái niệm.
    expect(c.scenarios.length).toBeGreaterThanOrEqual(3);
    expect(new Set(c.scenarios).size).toBe(c.scenarios.length);
    for (const s of c.scenarios) {
      expect(s.toLowerCase()).not.toContain(c.name.toLowerCase());
      expect(s.length, 'tình huống quá dài').toBeLessThanOrEqual(240);
    }
    if (c.lab) expect(labs.some((l) => l.id === c.lab)).toBe(true);
  });

  it('không có câu quá dài', () => {
    const texts = concepts.flatMap((c) => [
      c.hook, ...c.explain, c.analogy, c.illus, ...c.examples, c.study.text, c.study.caveat ?? '',
      ...c.apply, ...c.scenarios, c.quiz.q, c.quiz.why,
    ]);
    expect(longSentences([...texts, ...myths.map((m) => m.explain)])).toEqual([]);
  });

  it('đáp án đúng không dồn vào một vị trí', () => {
    const counts = [0, 0, 0, 0];
    concepts.forEach((c) => counts[c.quiz.answer]++);
    counts.forEach((n) => expect(n).toBeGreaterThanOrEqual(4));
  });

  it('không đoán được đáp án đúng nhờ độ dài', () => {
    const lengths = (c: (typeof concepts)[number]) => c.quiz.options.map((o) => o.length);
    const longest = concepts.filter((c) => lengths(c)[c.quiz.answer] === Math.max(...lengths(c)));
    const shortest = concepts.filter((c) => lengths(c)[c.quiz.answer] === Math.min(...lengths(c)));
    // Đoán mò đúng khoảng 1/4 số câu, nên chọn theo độ dài cũng không được ăn hơn mức đó nhiều.
    expect(longest.length).toBeLessThanOrEqual(10);
    expect(shortest.length).toBeLessThanOrEqual(10);
  });

  it('tên khái niệm không trùng nhau (vì chúng là lựa chọn trong phần ôn tập)', () => {
    expect(new Set(concepts.map((c) => c.name)).size).toBe(concepts.length);
  });
});

describe('thí nghiệm và lầm tưởng', () => {
  it('mỗi thí nghiệm trỏ tới một khái niệm có thật', () => {
    for (const lab of labs) {
      expect(lab.id).toMatch(SLUG);
      if (lab.concept) expect(getConcept(lab.concept)).toBeDefined();
    }
  });

  it('các câu lầm tưởng có id riêng và có cả hai loại đáp án', () => {
    expect(new Set(myths.map((m) => m.id)).size).toBe(myths.length);
    myths.forEach((m) => expect(m.id).toMatch(SLUG));
    expect(myths.some((m) => m.truth)).toBe(true);
    expect(myths.some((m) => !m.truth)).toBe(true);
  });
});

describe('câu hỏi ôn tập', () => {
  it('luôn có 4 lựa chọn khác nhau, gồm đáp án đúng và ít nhất một bài cùng chủ đề', () => {
    const rng = seeded(42);
    for (const target of concepts) {
      const q = scenarioQuestion(target, concepts, undefined, rng);
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.options).toContain(target.id);
      const sameTopic = q.options.filter((id) => id !== target.id && getConcept(id)!.topic === target.topic);
      expect(sameTopic.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('mỗi lần ôn hỏi một tình huống khác, hết lượt thì quay lại từ đầu', () => {
    for (const target of concepts) {
      const asked = target.scenarios.map((_, turn) => scenarioQuestion(target, concepts, turn).scenario);
      expect(asked).toEqual(target.scenarios);
      expect(scenarioQuestion(target, concepts, target.scenarios.length).scenario).toBe(target.scenarios[0]);
    }
  });
});
