import { useLayoutEffect } from 'react';
import { parseRoute, useHash } from './lib/router';
import { useProgress } from './lib/store';
import { useResolvedTheme } from './lib/theme';
import { Shell } from './components/Shell';
import { Home } from './pages/Home';
import { Learn } from './pages/Learn';
import { Lesson } from './pages/Lesson';
import { Labs } from './pages/Labs';
import { Lab } from './pages/Lab';
import { Myths } from './pages/Myths';
import { Review } from './pages/Review';
import { About } from './pages/About';

export function App() {
  const hash = useHash();
  const route = parseRoute(hash);
  const { theme } = useProgress();

  const resolved = useResolvedTheme(theme);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = resolved;
  }, [resolved]);

  // Chạy trước các effect của trang con, để trang con (ví dụ danh sách bài học) còn cuộn tới đúng mục.
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [hash]);

  return (
    <Shell route={route} wide={route.view === 'home' || route.view === 'labs'}>
      {route.view === 'home' && <Home />}
      {route.view === 'learn' && <Learn />}
      {route.view === 'lesson' && <Lesson key={route.id} id={route.id} />}
      {route.view === 'labs' && <Labs />}
      {route.view === 'lab' && <Lab key={route.id} id={route.id} />}
      {route.view === 'myths' && <Myths />}
      {route.view === 'review' && <Review />}
      {route.view === 'about' && <About />}
    </Shell>
  );
}
