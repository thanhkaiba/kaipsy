import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.github.thanhkaiba.kaipsy',
  appName: 'Kaipsy',
  webDir: 'dist',
  backgroundColor: '#14162b',
  plugins: {
    // Nền sau thanh trạng thái là màu chàm tối nên biểu tượng hệ thống dùng màu sáng.
    SystemBars: { style: 'DARK' },
    LocalNotifications: { smallIcon: 'ic_stat_kaipsy', iconColor: '#14162b' },
  },
  android: {
    // Toàn bộ nội dung nằm sẵn trong ứng dụng nên không cần cho phép nội dung hỗn hợp hay gỡ lỗi từ xa.
    allowMixedContent: false,
    webContentsDebuggingEnabled: false,
  },
};

export default config;
