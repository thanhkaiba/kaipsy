import type { LabId } from './types';

export interface LabMeta {
  id: LabId;
  name: string;
  /** Câu hỏi thí nghiệm trả lời, viết như một lời thách. */
  question: string;
  minutes: number;
  /** Khái niệm liên quan để học tiếp sau khi làm xong, nếu có. */
  concept?: string;
}

export const labs: LabMeta[] = [
  {
    id: 'stroop',
    name: 'Chữ một đằng, màu một nẻo',
    question: 'Bạn có thể ngừng đọc một chữ khi nó hiện ra trước mắt không?',
    minutes: 2,
    concept: 'chu-y-chon-loc',
  },
  {
    id: 'muller-lyer',
    name: 'Hai đoạn thẳng',
    question: 'Mắt bạn đo độ dài chính xác đến đâu?',
    minutes: 1,
  },
  {
    id: 'day-so',
    name: 'Dãy số biến mất',
    question: 'Bạn giữ được bao nhiêu con số trong đầu cùng một lúc?',
    minutes: 3,
    concept: 'tri-nho-lam-viec',
  },
  {
    id: 'danh-sach-tu',
    name: 'Mười lăm từ',
    question: 'Trong một danh sách dài, bạn nhớ phần nào rõ nhất?',
    minutes: 3,
    concept: 'vi-tri-chuoi',
  },
  {
    id: 'wason',
    name: 'Bốn lá bài',
    question: 'Một câu đố logic mà phần lớn mọi người trả lời sai. Còn bạn?',
    minutes: 2,
    concept: 'thien-kien-xac-nhan',
  },
  {
    id: 'khung-trinh-bay',
    name: 'Một lựa chọn, hai cách hỏi',
    question: 'Đổi cách diễn đạt có làm bạn đổi quyết định không?',
    minutes: 2,
    concept: 'so-mat-mat',
  },
  {
    id: 'bao-nhieu-cham',
    name: 'Bao nhiêu chấm?',
    question: 'Thấy người khác đoán khác mình, bạn có giữ con số của mình không?',
    minutes: 2,
    concept: 'tuan-thu',
  },
  {
    id: 'hai-cach-nghi',
    name: 'Cùng một chuyện, hai cách nghĩ',
    question: 'Đổi cách hiểu một chuyện bực mình có làm bạn bớt bực không?',
    minutes: 3,
    concept: 'danh-gia-lai',
  },
  {
    id: 'hai-chiec-may',
    name: 'Hai chiếc máy nhả xu',
    question: 'Khi máy không nhả xu nữa, bạn bỏ máy nào sớm hơn?',
    minutes: 2,
    concept: 'phan-thuong-bat-dinh',
  },
];

export function getLab(id: string): LabMeta | undefined {
  return labs.find((l) => l.id === id);
}
