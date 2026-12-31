import { describe, expect, it } from 'vitest';
import { concepts, getConcept, labs, myths, topics } from './index';
import { scenarioQuestion } from '../lib/quiz';
import { seeded } from '../lib/random';
import { illustrations } from '../illustrations/registry';

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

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
    for (const text of [c.name, c.en, c.tagline, c.hook, c.analogy, c.study.title, c.study.text, c.scenario, c.quiz.q, c.quiz.why]) {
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
    expect(c.scenario.toLowerCase()).not.toContain(c.name.toLowerCase());
    if (c.lab) expect(labs.some((l) => l.id === c.lab)).toBe(true);
  });

  it('đáp án đúng không dồn vào một vị trí', () => {
    const counts = [0, 0, 0, 0];
    concepts.forEach((c) => counts[c.quiz.answer]++);
    counts.forEach((n) => expect(n).toBeGreaterThanOrEqual(4));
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
      const q = scenarioQuestion(target, concepts, rng);
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.options).toContain(target.id);
      const sameTopic = q.options.filter((id) => id !== target.id && getConcept(id)!.topic === target.topic);
      expect(sameTopic.length).toBeGreaterThanOrEqual(1);
    }
  });
});
