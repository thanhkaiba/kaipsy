export type TopicId = 'tu-duy' | 'tri-nho' | 'cam-xuc' | 'xa-hoi' | 'dong-luc';

export type LabId =
  | 'stroop'
  | 'day-so'
  | 'muller-lyer'
  | 'wason'
  | 'khung-trinh-bay'
  | 'danh-sach-tu'
  | 'bao-nhieu-cham'
  | 'hai-cach-nghi'
  | 'hai-chiec-may';

export interface Topic {
  id: TopicId;
  name: string;
  /** Một câu mô tả chủ đề, viết cho người chưa biết gì về tâm lý học. */
  blurb: string;
  /** Tên token màu trong CSS (--c-red, --c-blue...). */
  color: 'blue' | 'green' | 'red' | 'yellow' | 'violet';
}

export interface Quiz {
  q: string;
  /** Đúng 4 lựa chọn. */
  options: string[];
  /** Chỉ số (0-3) của đáp án đúng. */
  answer: number;
  /** Giải thích vì sao đáp án đó đúng, hiện sau khi người học chọn. */
  why: string;
}

export interface Concept {
  /** Slug ASCII, chỉ gồm chữ thường, số và gạch nối. Dùng trong URL và dữ liệu đã lưu: không đổi sau khi phát hành. */
  id: string;
  topic: TopicId;
  /** Tên tiếng Việt. */
  name: string;
  /** Tên tiếng Anh để người học tra cứu thêm. */
  en: string;
  /** Một câu tóm tắt ý chính, tối đa khoảng 90 ký tự. */
  tagline: string;
  /** Tình huống đời thường mở đầu bài, kết thúc bằng một câu hỏi gợi tò mò. */
  hook: string;
  /** 2 đoạn ngắn giải thích bằng lời lẽ thường ngày. */
  explain: string[];
  /** Một phép so sánh dễ hình dung ("Giống như..."). */
  analogy: string;
  /** Chú thích một câu cho hình minh họa động của bài: nói rõ người xem đang thấy gì. */
  illus: string;
  /** Đúng 3 ví dụ ngắn, cụ thể về những nơi người học gặp hiện tượng này trong đời sống. */
  examples: string[];
  study: {
    /** Tên nhà nghiên cứu và năm, ví dụ "Tversky & Kahneman, 1974". */
    title: string;
    /** Nghiên cứu làm gì, thấy gì. */
    text: string;
    /** Giới hạn của bằng chứng, nếu có (khó lặp lại, bị hiểu sai, tranh cãi...). */
    caveat?: string;
  };
  /** 2-3 việc cụ thể người học có thể làm ngay. */
  apply: string[];
  /**
   * Ít nhất 3 tình huống ngắn minh họa khái niệm mà KHÔNG nhắc tên nó.
   * Dùng ở phần Ôn tập: người học đọc tình huống rồi chọn khái niệm tương ứng. Mỗi lần ôn hỏi một tình huống
   * khác, để người học phải hiểu khái niệm chứ không chỉ nhớ mặt câu hỏi.
   */
  scenarios: string[];
  quiz: Quiz;
  /** Thí nghiệm tương tác liên quan, nếu có. */
  lab?: LabId;
}

export interface Myth {
  id: string;
  /** Phát biểu để người học phán đoán. */
  claim: string;
  /** true = phát biểu đúng với bằng chứng hiện có, false = lầm tưởng. */
  truth: boolean;
  /** Giải thích 2-3 câu. */
  explain: string;
  /** Nguồn chính, ví dụ "Pashler và cộng sự, 2008". */
  source: string;
}
