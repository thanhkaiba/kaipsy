/** Bỏ dấu tiếng Việt, viết thường, đổi dấu câu thành khoảng trắng: dùng để so khớp chữ người dùng gõ. */
export function normalize(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** Tách chuỗi thành các tiếng viết thường, giữ nguyên dấu. */
function syllables(input: string): string[] {
  return input
    .normalize('NFC')
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
}

/**
 * Với mỗi từ trong danh sách, cho biết người dùng có gõ lại nó hay không.
 * Chấp nhận viết hoa, ngăn cách bằng dấu phẩy, xuống dòng hay chỉ khoảng trắng.
 * Tiếng gõ có dấu phải đúng cả dấu ("có" không được tính là "cỏ"); tiếng gõ
 * hoàn toàn không dấu thì so theo dạng không dấu, cho người quen gõ không dấu.
 */
export function recalled(input: string, words: readonly string[]): boolean[] {
  const typed = syllables(input);
  const accented = new Set(typed.filter((t) => normalize(t) !== t));
  const plain = new Set(typed.filter((t) => normalize(t) === t));
  return words.map((w) => {
    const word = w.normalize('NFC').toLowerCase();
    return accented.has(word) || plain.has(normalize(word));
  });
}
