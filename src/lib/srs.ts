/**
 * Ôn tập ngắt quãng kiểu hộp Leitner.
 * Trả lời đúng thì thẻ lên hộp kế tiếp và lần ôn sau cách xa hơn.
 * Trả lời sai thì thẻ quay về hộp 1 và quay lại vào ngày mai.
 */

export interface Card {
  /** Hộp hiện tại, 1 đến MAX_BOX. */
  box: number;
  /** Ngày (dayNumber) thẻ đến hạn ôn. */
  due: number;
  /** Số lần đã ôn, để lần sau hỏi một tình huống khác. Thẻ lưu từ bản cũ chưa có số này, coi như 0. */
  turn?: number;
}

export const MAX_BOX = 5;

/** Khoảng cách (ngày) trước lần ôn kế tiếp, theo hộp. */
export const INTERVALS: Record<number, number> = { 1: 1, 2: 3, 3: 7, 4: 14, 5: 30 };

export function newCard(today: number): Card {
  return { box: 1, due: today + INTERVALS[1] };
}

export function review(card: Card, correct: boolean, today: number): Card {
  const box = correct ? Math.min(card.box + 1, MAX_BOX) : 1;
  return { box, due: today + INTERVALS[box], turn: (card.turn ?? 0) + 1 };
}

export function isDue(card: Card, today: number): boolean {
  return card.due <= today;
}

/** Id các thẻ đến hạn, thẻ quá hạn lâu nhất đứng trước. */
export function dueIds(cards: Record<string, Card>, today: number): string[] {
  return Object.keys(cards)
    .filter((id) => isDue(cards[id], today))
    .sort((a, b) => cards[a].due - cards[b].due || a.localeCompare(b));
}

/** Số ngày còn lại tới lần ôn gần nhất, hoặc null nếu chưa có thẻ nào. */
export function daysUntilNext(cards: Record<string, Card>, today: number): number | null {
  const dues = Object.values(cards).map((c) => c.due);
  if (dues.length === 0) return null;
  return Math.max(0, Math.min(...dues) - today);
}
