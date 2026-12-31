import type { Concept, TopicId } from './types';
import { tuDuy } from './concepts/tu-duy';
import { triNho } from './concepts/tri-nho';
import { camXuc } from './concepts/cam-xuc';
import { xaHoi } from './concepts/xa-hoi';
import { dongLuc } from './concepts/dong-luc';

export { topics } from './topics';
export { myths } from './myths';
export { labs, getLab } from './labs';
export type * from './types';

/** Tất cả khái niệm theo đúng thứ tự học được gợi ý. */
export const concepts: Concept[] = [...tuDuy, ...triNho, ...camXuc, ...xaHoi, ...dongLuc];

const byId = new Map(concepts.map((c) => [c.id, c]));

export function getConcept(id: string): Concept | undefined {
  return byId.get(id);
}

export function conceptsOf(topic: TopicId): Concept[] {
  return concepts.filter((c) => c.topic === topic);
}
