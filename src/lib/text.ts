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

/**
 * Với mỗi từ trong danh sách, cho biết người dùng có gõ lại nó hay không.
 * Chấp nhận gõ không dấu, viết hoa, ngăn cách bằng dấu phẩy, xuống dòng hay chỉ khoảng trắng.
 */
export function recalled(input: string, words: readonly string[]): boolean[] {
  const haystack = ` ${normalize(input)} `;
  return words.map((w) => haystack.includes(` ${normalize(w)} `));
}
