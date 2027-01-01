import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { dayNumber } from './days';
import { navigate } from './router';
import { getProgress, subscribe, type Progress } from './store';

/** Giờ nhắc mặc định khi người học bật nhắc ôn mà chưa chọn giờ. */
export const DEFAULT_HOUR = 20;

/** Nhắc vào ngày đến hạn, rồi nhắc lại hai lần cách xa dần nếu người học chưa mở app. Sau đó thì thôi, để khỏi làm phiền. */
const FOLLOW_UPS = [0, 3, 10];

export interface Reminder {
  id: number;
  at: Date;
  /** Số thẻ đến hạn vào lúc nhắc. */
  count: number;
}

/** Các lời nhắc cần đặt, tính từ tiến độ hiện tại. Mọi lời nhắc đều nằm ở tương lai. */
export function planReminders(progress: Pick<Progress, 'cards' | 'reminder'>, now: Date): Reminder[] {
  const hour = progress.reminder;
  const dues = Object.values(progress.cards).map((c) => c.due);
  if (hour === null || dues.length === 0) return [];
  const today = dayNumber(now);
  const atHour = (day: number) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + (day - today), hour);
  let first = Math.max(Math.min(...dues), today);
  if (atHour(first) <= now) first += 1;
  return FOLLOW_UPS.map((gap, i) => ({
    id: i + 1,
    at: atHour(first + gap),
    count: dues.filter((due) => due <= first + gap).length,
  }));
}

/** Nhắc ôn cần thông báo hẹn giờ của hệ điều hành nên chỉ có trong ứng dụng, không có trên bản web. */
export const canRemind = Capacitor.isNativePlatform();

/** Android có đang cho phép Kaipsy gửi thông báo không. */
export async function remindersAllowed(): Promise<boolean> {
  return (await LocalNotifications.checkPermissions()).display === 'granted';
}

/** Hỏi quyền gửi thông báo nếu chưa có. Trả về false khi người dùng hoặc hệ thống từ chối. */
export async function askToRemind(): Promise<boolean> {
  if (await remindersAllowed()) return true;
  return (await LocalNotifications.requestPermissions()).display === 'granted';
}

async function sync() {
  await LocalNotifications.cancel({ notifications: FOLLOW_UPS.map((_, i) => ({ id: i + 1 })) });
  const plan = planReminders(getProgress(), new Date());
  // schedule() tự bật hộp thoại xin quyền khi chưa có quyền, mà việc đó chỉ nên xảy ra lúc người học bấm nút bật nhắc.
  if (plan.length === 0 || !(await remindersAllowed())) return;
  await LocalNotifications.schedule({
    notifications: plan.map(({ id, at, count }) => ({
      id,
      title: 'Đến lúc ôn lại rồi',
      body: `${count} tình huống đang chờ bạn. Ôn đúng lúc sắp quên thì nhớ lâu nhất.`,
      // Lệch vài phút cũng không sao, nên không cần quyền báo thức chính xác.
      isExactNotification: false,
      schedule: { at, allowWhileIdle: true },
    })),
  });
}

let queue: Promise<void> = Promise.resolve();

/** Đặt lại toàn bộ lời nhắc theo tiến độ mới nhất. Các lần gọi chạy nối tiếp nhau để không chồng lên nhau. */
export function syncReminders(): Promise<void> {
  queue = queue.then(sync).catch((e) => console.warn('Không đặt được lời nhắc ôn', e));
  return queue;
}

/** Gọi một lần khi mở app. */
export function startReminders() {
  if (!canRemind) return;
  let { cards, reminder } = getProgress();
  subscribe(() => {
    const next = getProgress();
    if (next.cards === cards && next.reminder === reminder) return;
    ({ cards, reminder } = next);
    void syncReminders();
  });
  void syncReminders();
  // Mở app rồi thì lời nhắc còn nằm trên thanh thông báo đã xong việc.
  const clear = () => void LocalNotifications.removeAllDeliveredNotifications().catch(() => undefined);
  clear();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return;
    clear();
    // Người học có thể vừa đổi quyền thông báo trong phần cài đặt của Android, hoặc app đã nằm nền qua ngày.
    void syncReminders();
  });
  void LocalNotifications.addListener('localNotificationActionPerformed', () => navigate({ view: 'review' }));
}
