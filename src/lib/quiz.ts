import type { Concept } from '../data/types';
import { shuffle, type Rng } from './random';

export interface ScenarioQuestion {
  conceptId: string;
  scenario: string;
  /** Id các khái niệm được đưa ra làm lựa chọn, đã xáo trộn. */
  options: string[];
}

/**
 * Tạo câu hỏi "tình huống này là hiện tượng gì?" cho một khái niệm.
 * Ưu tiên lấy phương án nhiễu cùng chủ đề vì chúng dễ nhầm hơn, tức là luyện được nhiều hơn.
 * `turn` là số lần khái niệm này đã được ôn: các tình huống lần lượt xoay vòng theo nó. Bỏ trống thì chọn ngẫu nhiên.
 */
export function scenarioQuestion(
  target: Concept,
  all: readonly Concept[],
  turn?: number,
  rng: Rng = Math.random,
  choices = 4,
): ScenarioQuestion {
  const others = all.filter((c) => c.id !== target.id);
  const sameTopic = shuffle(others.filter((c) => c.topic === target.topic), rng);
  const otherTopics = shuffle(others.filter((c) => c.topic !== target.topic), rng);
  const distractors = [...sameTopic.slice(0, 2), ...otherTopics, ...sameTopic.slice(2)].slice(
    0,
    choices - 1,
  );
  const pool = target.scenarios;
  return {
    conceptId: target.id,
    scenario: pool[(turn ?? Math.floor(rng() * pool.length)) % pool.length],
    options: shuffle([target.id, ...distractors.map((c) => c.id)], rng),
  };
}
