import type { TopicId } from '../data/types';

/** Mỗi chủ đề có một hình vẽ nhỏ gợi lại một hình ảnh quen thuộc trong sách tâm lý học. */
export function TopicGlyph({ topic }: { topic: TopicId }) {
  return (
    <svg
      className="topic-glyph"
      viewBox="0 0 44 44"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {topic === 'tu-duy' && (
        // Tam giác bất khả: thứ trông hợp lý cho tới khi bạn nhìn kỹ.
        <>
          <path d="M22 5 39 35H5z" />
          <path d="M22 15 30.5 30h-17z" />
          <path d="M22 5v10M39 35l-8.5-5M5 35l8.5-5" />
        </>
      )}
      {topic === 'tri-nho' && (
        // Đường cong quên lãng.
        <>
          <path d="M6 6v32h32" />
          <path d="M9 10c3 14 11 21 27 23" />
          <circle cx="20" cy="26.5" r="2.2" fill="currentColor" stroke="none" />
        </>
      )}
      {topic === 'cam-xuc' && (
        // Sóng cảm xúc lên rồi xuống.
        <>
          <path d="M4 26c5-14 9-14 13 0s8 12 12-2 6-10 11-2" />
          <path d="M4 36h36" opacity="0.4" />
        </>
      )}
      {topic === 'xa-hoi' && (
        // Ba vòng tròn giao nhau.
        <>
          <circle cx="15" cy="17" r="9" />
          <circle cx="29" cy="17" r="9" />
          <circle cx="22" cy="28" r="9" />
        </>
      )}
      {topic === 'dong-luc' && (
        // Vòng lặp thói quen.
        <>
          <path d="M36 22a14 14 0 1 1-5-10.7" />
          <path d="M31 4v8h-8" />
          <circle cx="22" cy="22" r="3" fill="currentColor" stroke="none" />
        </>
      )}
    </svg>
  );
}
