import { shuffle, type Rng } from './random';

// --- Stroop ----------------------------------------------------------------

export const STROOP_COLORS = [
  { word: 'ĐỎ', label: 'Đỏ', css: 'var(--s-red)' },
  { word: 'XANH', label: 'Xanh', css: 'var(--s-blue)' },
  { word: 'VÀNG', label: 'Vàng', css: 'var(--s-yellow)' },
  { word: 'TÍM', label: 'Tím', css: 'var(--s-violet)' },
] as const;

export interface StroopTrial {
  /** Chỉ số của chữ được viết ra. */
  word: number;
  /** Chỉ số của màu mực, cũng là đáp án đúng. */
  ink: number;
  congruent: boolean;
}

/** Một nửa số lượt chữ khớp màu, một nửa lệch màu, thứ tự xáo trộn. */
export function makeStroopTrials(rng: Rng = Math.random, perCondition = 8): StroopTrial[] {
  const n = STROOP_COLORS.length;
  const trials: StroopTrial[] = [];
  for (let i = 0; i < perCondition; i++) {
    const ink = i % n;
    trials.push({ word: ink, ink, congruent: true });
    const offset = 1 + Math.floor(rng() * (n - 1));
    trials.push({ word: (ink + offset) % n, ink, congruent: false });
  }
  return shuffle(trials, rng);
}

export interface StroopAnswer {
  congruent: boolean;
  correct: boolean;
  ms: number;
}

export interface StroopSummary {
  /** Thời gian trung bình (ms) của các lượt trả lời đúng, null nếu không có lượt đúng nào. */
  congruentMs: number | null;
  incongruentMs: number | null;
  /** Chênh lệch lệch màu trừ khớp màu, null nếu thiếu dữ liệu. */
  effectMs: number | null;
  correct: number;
  total: number;
}

function mean(values: number[]): number | null {
  return values.length ? values.reduce((a, b) => a + b, 0) / values.length : null;
}

/** Lượt trả lời lâu hơn mức này bị coi là bị ngắt quãng và không tính vào thời gian trung bình. */
export const STROOP_MAX_MS = 4000;
/** Nhanh hơn mức này thì không thể là đã nhìn rồi mới bấm: coi như bấm đoán trước. */
export const STROOP_MIN_MS = 150;

export function summarizeStroop(answers: readonly StroopAnswer[]): StroopSummary {
  const right = answers.filter((a) => a.correct);
  const timed = right.filter((a) => a.ms >= STROOP_MIN_MS && a.ms <= STROOP_MAX_MS);
  const congruentMs = mean(timed.filter((a) => a.congruent).map((a) => a.ms));
  const incongruentMs = mean(timed.filter((a) => !a.congruent).map((a) => a.ms));
  return {
    congruentMs,
    incongruentMs,
    effectMs: congruentMs !== null && incongruentMs !== null ? incongruentMs - congruentMs : null,
    correct: right.length,
    total: answers.length,
  };
}

// --- Dãy số ----------------------------------------------------------------

/** Dãy chữ số ngẫu nhiên, hai số liền nhau không trùng để tránh cụm quá dễ nhớ. */
export function makeDigits(length: number, rng: Rng = Math.random): number[] {
  const out: number[] = [];
  while (out.length < length) {
    const d = Math.floor(rng() * 10);
    if (d !== out[out.length - 1]) out.push(d);
  }
  return out;
}

// --- Danh sách từ ------------------------------------------------------------

/** Các từ một tiếng, cụ thể, quen thuộc; không từ nào trùng nhau sau khi bỏ dấu. */
export const WORD_POOL = [
  'mèo', 'ghế', 'cam', 'núi', 'sông', 'bút', 'lá', 'cá', 'mưa', 'kẹo',
  'áo', 'gạo', 'trăng', 'đèn', 'sách', 'cầu', 'chó', 'nhẫn', 'muối', 'thuyền',
  'gương', 'chuông', 'cửa', 'tủ', 'dao', 'nón', 'giày', 'trống', 'hoa', 'mây',
  'cỏ', 'gió', 'lửa', 'vịt', 'táo', 'chanh', 'thìa', 'chổi', 'khăn', 'gối',
] as const;

export function pickWords(rng: Rng = Math.random, count = 15): string[] {
  return shuffle(WORD_POOL, rng).slice(0, count);
}

/** Số từ nhớ được ở ba phần đầu, giữa, cuối của danh sách (chia đều làm ba). */
export function byThirds(hits: readonly boolean[]): [number, number, number] {
  const size = Math.floor(hits.length / 3);
  const count = (from: number, to: number) => hits.slice(from, to).filter(Boolean).length;
  return [count(0, size), count(size, hits.length - size), count(hits.length - size, hits.length)];
}

// --- Bao nhiêu chấm ----------------------------------------------------------

export interface Dot {
  x: number;
  y: number;
}

/** Rải các chấm trong khung w × h sao cho không chấm nào chồng lên nhau. */
export function scatterDots(count: number, w: number, h: number, gap: number, rng: Rng = Math.random): Dot[] {
  const dots: Dot[] = [];
  for (let tries = 0; dots.length < count && tries < count * 400; tries++) {
    const d = { x: gap + rng() * (w - 2 * gap), y: gap + rng() * (h - 2 * gap) };
    if (dots.every((o) => Math.hypot(o.x - d.x, o.y - d.y) >= gap)) dots.push(d);
  }
  return dots;
}

/**
 * Năm con số gọi là "người khác đoán", thật ra do máy bịa ra quanh một mức lệch hẳn so với lần đoán đầu của người học:
 * cao hơn khoảng một nửa hoặc thấp hơn khoảng một phần ba.
 */
export function crowdGuesses(first: number, direction: 'up' | 'down', rng: Rng = Math.random): number[] {
  // Đoán quá nhỏ thì không còn chỗ để kéo xuống.
  const up = direction === 'up' || first < 20;
  const target = up ? Math.max(first * 1.5, first + 10) : first * 0.65;
  return shuffle([-0.08, -0.04, 0, 0.04, 0.08], rng).map((j) => Math.round(target * (1 + j + (rng() - 0.5) * 0.02)));
}

export function average(values: readonly number[]): number {
  return values.reduce((a, b) => a + b, 0) / values.length;
}

/** Phần quãng đường đã dịch về phía nhóm: 0 là giữ nguyên ý mình, 1 là theo hẳn nhóm. */
export function pullToCrowd(first: number, crowd: readonly number[], final: number): number {
  const distance = average(crowd) - first;
  return distance === 0 ? 0 : Math.min(1, Math.max(0, (final - first) / distance));
}

// --- Hai cách nghĩ -------------------------------------------------------------

export interface FeelingAnswer {
  /** true = đổi cách nghĩ, false = chỉ đọc lại. */
  rethink: boolean;
  before: number;
  after: number;
}

export interface FeelingSummary {
  before: number;
  after: number;
  /** Mức bực giảm đi trung bình. Số âm là bực thêm. */
  drop: number;
}

export function summarizeFeelings(answers: readonly FeelingAnswer[], rethink: boolean): FeelingSummary {
  const rows = answers.filter((a) => a.rethink === rethink);
  const before = average(rows.map((a) => a.before));
  const after = average(rows.map((a) => a.after));
  return { before, after, drop: before - after };
}

// --- Hai chiếc máy ---------------------------------------------------------------

/** Mỗi máy nhả đúng chừng này xu rồi hết hẳn, để hai máy chỉ khác nhau ở nhịp trả. */
export const MACHINE_COINS = 6;

/** Những lần bấm có xu (đếm từ 1) của máy trả đều đặn: lần nào cũng có. */
export function steadyPayouts(): number[] {
  return Array.from({ length: MACHINE_COINS }, (_, i) => i + 1);
}

/** Những lần bấm có xu của máy trả thất thường: trung bình 3 lần bấm được một xu, cách nhau 1 đến 5 lần. */
export function erraticPayouts(rng: Rng = Math.random): number[] {
  let press = 0;
  return shuffle([1, 2, 2, 3, 5, 5], rng).map((gap) => (press += gap));
}
