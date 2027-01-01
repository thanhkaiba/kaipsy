import { useSyncExternalStore } from 'react';
import { dayNumber } from './days';
import { MAX_BOX, newCard, review, type Card } from './srs';
import { getConcept } from '../data';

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
  /** Giờ nhắc ôn trong ngày (0-23), null là không nhắc. Chỉ có tác dụng trong ứng dụng Android. */
  reminder: number | null;
}

const KEY = 'kaipsy.progress.v1';

export function emptyProgress(): Progress {
  return { v: 1, done: {}, cards: {}, labs: {}, myths: {}, streak: { last: 0, count: 0 }, theme: 'auto', reminder: null };
}

function isRecord(x: unknown): x is Record<string, unknown> {
  return typeof x === 'object' && x !== null && !Array.isArray(x);
}

function isFiniteNumber(x: unknown): x is number {
  return typeof x === 'number' && Number.isFinite(x);
}

function isHour(x: unknown): x is number {
  return Number.isInteger(x) && (x as number) >= 0 && (x as number) <= 23;
}

function isCard(x: unknown): x is Card {
  return isRecord(x) && Number.isInteger(x.box) && (x.box as number) >= 1 && (x.box as number) <= MAX_BOX && isFiniteNumber(x.due) &&
    (x.turn === undefined || (Number.isInteger(x.turn) && (x.turn as number) >= 0));
}

/** Giữ lại những mục có giá trị đúng kiểu, bỏ phần còn lại. */
function keep<T>(source: unknown, ok: (x: unknown) => x is T): Record<string, T> {
  const out: Record<string, T> = {};
  if (!isRecord(source)) return out;
  for (const [key, value] of Object.entries(source)) if (ok(value)) out[key] = value;
  return out;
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
      done: keep(data.done, isFiniteNumber),
      cards: keep(data.cards, isCard),
      labs: keep(data.labs, isFiniteNumber),
      myths: keep(data.myths, (x): x is boolean => typeof x === 'boolean'),
      streak: {
        last: typeof streak.last === 'number' ? streak.last : 0,
        count: typeof streak.count === 'number' ? streak.count : 0,
      },
      theme: data.theme === 'light' || data.theme === 'dark' ? data.theme : 'auto',
      reminder: isHour(data.reminder) ? data.reminder : null,
    };
  } catch {
    return base;
  }
}

/** Cập nhật chuỗi ngày học liên tiếp khi có hoạt động trong ngày `today`. */
export function touchStreak(streak: Progress['streak'], today: number): Progress['streak'] {
  // Ngày trên máy lùi lại một ngày (bay sang múi giờ khác) thì giữ nguyên chuỗi, không tính lại từ đầu.
  // Lùi nhiều hơn nghĩa là đồng hồ từng chạy sai: bắt đầu lại, kẻo chuỗi bị treo cho tới ngày ghi sai đó.
  if (today === streak.last || today === streak.last - 1) return streak;
  if (streak.last === today - 1) return { last: today, count: streak.count + 1 };
  return { last: today, count: 1 };
}

/** Chuỗi ngày còn hiệu lực hôm nay (đã học hôm nay hoặc hôm qua), nếu không thì là 0. */
export function activeStreak(streak: Progress['streak'], today: number): number {
  return streak.last >= today - 1 ? streak.count : 0;
}

// --- Trạng thái dùng chung -------------------------------------------------

/** Bỏ thẻ ôn của những bài không còn trong app, để số thẻ đến hạn luôn khớp với thứ ôn được. */
export function pruneCards(progress: Progress, known: (id: string) => boolean): Progress {
  const ids = Object.keys(progress.cards);
  if (ids.every(known)) return progress;
  return { ...progress, cards: Object.fromEntries(ids.filter(known).map((id) => [id, progress.cards[id]])) };
}

function load(): Progress {
  try {
    return pruneCards(parseProgress(localStorage.getItem(KEY)), (id) => getConcept(id) !== undefined);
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

// Một tab khác của cùng trang vừa lưu tiến độ: đọc lại, để tab này không ghi đè lên bằng dữ liệu cũ.
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key !== null && e.key !== KEY) return;
    state = load();
    listeners.forEach((fn) => fn());
  });
}

export function subscribe(fn: () => void) {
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
  setReminder(reminder: number | null) {
    commit({ ...state, reminder });
  },
  reset() {
    commit({ ...emptyProgress(), theme: state.theme, reminder: state.reminder });
  },
};
