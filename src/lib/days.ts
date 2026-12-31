/** Số ngày tính từ 1970-01-01 theo giờ địa phương của người dùng. */
export function dayNumber(date: Date = new Date()): number {
  const local = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.floor(local / 86_400_000);
}
