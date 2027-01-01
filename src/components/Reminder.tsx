import { useEffect, useState } from 'react';
import { actions, useProgress } from '../lib/store';
import { askToRemind, canRemind, DEFAULT_HOUR, remindersAllowed } from '../lib/reminder';
import { announce } from './Announcer';

const choices: { value: number | null; label: string }[] = [
  { value: null, label: 'Tắt' },
  { value: 8, label: '8:00' },
  { value: 12, label: '12:00' },
  { value: 20, label: '20:00' },
];

const BLOCKED =
  'Android đang chặn thông báo của Kaipsy. Hãy mở Cài đặt của máy, vào Ứng dụng, chọn Kaipsy, bật Thông báo, rồi quay lại đây.';

/** Bật nhắc ôn vào giờ đã chọn, hỏi quyền nếu cần. Trả về false khi không có quyền. */
async function turnOn(hour: number): Promise<boolean> {
  const allowed = await askToRemind().catch(() => false);
  if (allowed) actions.setReminder(hour);
  announce(allowed ? `Đã bật nhắc ôn lúc ${hour}:00.` : BLOCKED);
  return allowed;
}

/** Phần cài đặt giờ nhắc trong trang Về Kaipsy. */
export function ReminderSetting() {
  const { reminder } = useProgress();
  const [blocked, setBlocked] = useState(false);

  // Quyền thông báo có thể bị tắt hoặc bật lại ở ngoài app, nên kiểm tra mỗi lần quay lại.
  useEffect(() => {
    if (!canRemind) return;
    const check = () => {
      if (document.hidden) return;
      remindersAllowed().then(
        (ok) => setBlocked((was) => !ok && (was || reminder !== null)),
        () => undefined,
      );
    };
    check();
    document.addEventListener('visibilitychange', check);
    return () => document.removeEventListener('visibilitychange', check);
  }, [reminder]);

  if (!canRemind) return null;

  const choose = async (hour: number | null) => {
    if (hour === null) {
      actions.setReminder(null);
      setBlocked(false);
    } else setBlocked(!(await turnOn(hour)));
  };

  return (
    <>
      <h2>Nhắc ôn tập</h2>
      <p>Kaipsy gửi thông báo vào ngày có bài đến hạn ôn. Hôm nào không có gì để ôn thì không nhắc.</p>
      <div>
        <div className="seg" role="group" aria-label="Chọn giờ nhắc ôn">
          {choices.map((c) => (
            <button key={c.label} type="button" aria-pressed={reminder === c.value} onClick={() => choose(c.value)}>
              {c.label}
            </button>
          ))}
        </div>
      </div>
      {blocked && (
        <div className="callout tone-red">
          <p>{BLOCKED}</p>
        </div>
      )}
    </>
  );
}

/** Lời mời bật nhắc ôn, chỉ hiện khi đang tắt. */
export function ReminderOffer() {
  const { reminder } = useProgress();
  const [state, setState] = useState<'ask' | 'on' | 'blocked'>('ask');

  if (!canRemind || (reminder !== null && state !== 'on')) return null;

  return (
    <div className="callout">
      <span className="label">{state === 'on' ? 'Đã bật nhắc ôn' : 'Để khỏi quên ôn'}</span>
      <p>
        {state === 'on'
          ? `Kaipsy sẽ báo cho bạn lúc ${reminder ?? DEFAULT_HOUR}:00 vào ngày có bài đến hạn. Bạn đổi giờ hoặc tắt ở trang Về Kaipsy.`
          : state === 'blocked'
            ? BLOCKED
            : `Kaipsy có thể báo cho bạn lúc ${DEFAULT_HOUR}:00 vào ngày có bài đến hạn ôn.`}
      </p>
      {state !== 'on' && (
        <button type="button" className="btn reminder-btn" onClick={async () => setState((await turnOn(DEFAULT_HOUR)) ? 'on' : 'blocked')}>
          {state === 'blocked' ? 'Thử lại' : 'Bật nhắc ôn'}
        </button>
      )}
    </div>
  );
}
