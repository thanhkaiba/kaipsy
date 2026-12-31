import { useSyncExternalStore } from 'react';
import { dayNumber } from './days';
import { newCard, review, type Card } from './srs';

export type ThemeChoice = 'auto' | 'light' | 'dark';

export interface Progress {
  v: 1;
  /** Bài đã học xong: id khái niệm -> ngày hoàn thành (dayNumber). */
  done: Record<string, number>;
  /** Thẻ ôn tập của từng khái niệm đã học. */
  cards: Record<string, Card>;
  /** Thí nghiệm đã làm: id -> ngày làm gần nhất. */
  labs: Record<string, number>;
  /** Câu "lầm tưởng hay sự thật" đã trả lời: id -> lần gần nhất có đúng không. */
  myths: Record<string, boolean>;
  streak: { last: number; count: number };
  theme: ThemeChoice;
}

const KEY = 'kaipsy.progress.v1';

export function emptyProgress(): Progress {
  return { v: 1, done: {}, cards: {}, labs: {}, myths: {}, streak: { last: 0, count: 0 }, theme: 'auto' };
}

function isRecord(x: unknown): x is Record<string, unknown> {
  return typeof x === 'object' && x !== null && !Array.isArray(x);
}

/** Đọc dữ liệu đã lưu một cách thận trọng: thiếu hay hỏng phần nào thì dùng mặc định phần đó. */
export function parseProgress(raw: string | null): Progress {
  const base = emptyProgress();
  if (!raw) return base;
  try {
    const data: unknown = JSON.parse(raw);
    if (!isRecord(data) || data.v !== 1) return base;
    const streak = isRecord(data.streak) ? data.streak : {};
    return {
      v: 1,
      done: isRecord(data.done) ? (data.done as Record<string, number>) : {},
      cards: isRecord(data.cards) ? (data.cards as Record<string, Card>) : {},
      labs: isRecord(data.labs) ? (data.labs as Record<string, number>) : {},
      myths: isRecord(data.myths) ? (data.myths as Record<string, boolean>) : {},
      streak: {
        last: typeof streak.last === 'number' ? streak.last : 0,
        count: typeof streak.count === 'number' ? streak.count : 0,
      },
      theme: data.theme === 'light' || data.theme === 'dark' ? data.theme : 'auto',
    };
  } catch {
    return base;
  }
}

/** Cập nhật chuỗi ngày học liên tiếp khi có hoạt động trong ngày `today`. */
export function touchStreak(streak: Progress['streak'], today: number): Progress['streak'] {
  if (streak.last === today) return streak;
  if (streak.last === today - 1) return { last: today, count: streak.count + 1 };
  return { last: today, count: 1 };
}

/** Chuỗi ngày còn hiệu lực hôm nay (đã học hôm nay hoặc hôm qua), nếu không thì là 0. */
export function activeStreak(streak: Progress['streak'], today: number): number {
  return streak.last >= today - 1 ? streak.count : 0;
}

// --- Trạng thái dùng chung -------------------------------------------------

function load(): Progress {
  try {
    return parseProgress(localStorage.getItem(KEY));
  } catch {
    return emptyProgress();
  }
}

let state: Progress = load();
const listeners = new Set<() => void>();

function commit(next: Progress) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Không lưu được (chế độ riêng tư, hết dung lượng...): vẫn chạy bình thường trong phiên này.
  }
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, () => state);
}

export function getProgress(): Progress {
  return state;
}

export const actions = {
  completeConcept(id: string) {
    const today = dayNumber();
    commit({
      ...state,
      done: state.done[id] ? state.done : { ...state.done, [id]: today },
      cards: state.cards[id] ? state.cards : { ...state.cards, [id]: newCard(today) },
      streak: touchStreak(state.streak, today),
    });
  },
  reviewCard(id: string, correct: boolean) {
    const today = dayNumber();
    const card = state.cards[id] ?? newCard(today);
    commit({
      ...state,
      cards: { ...state.cards, [id]: review(card, correct, today) },
      streak: touchStreak(state.streak, today),
    });
  },
  completeLab(id: string) {
    const today = dayNumber();
    commit({
      ...state,
      labs: { ...state.labs, [id]: today },
      streak: touchStreak(state.streak, today),
    });
  },
  answerMyth(id: string, correct: boolean) {
    const today = dayNumber();
    commit({
      ...state,
      myths: { ...state.myths, [id]: correct },
      streak: touchStreak(state.streak, today),
    });
  },
  setTheme(theme: ThemeChoice) {
    commit({ ...state, theme });
  },
  reset() {
    commit({ ...emptyProgress(), theme: state.theme });
  },
};
