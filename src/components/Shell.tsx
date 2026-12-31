import type { ReactNode } from 'react';
import { href, type Route } from '../lib/router';
import { actions, useProgress } from '../lib/store';
import { dueIds } from '../lib/srs';
import { dayNumber } from '../lib/days';
import { Icon, type IconName } from './Icon';

const tabs: { route: Route; label: string; icon: IconName; match: Route['view'][] }[] = [
  { route: { view: 'home' }, label: 'Trang chủ', icon: 'home', match: ['home'] },
  { route: { view: 'learn' }, label: 'Bài học', icon: 'book', match: ['learn', 'lesson'] },
  { route: { view: 'labs' }, label: 'Thí nghiệm', icon: 'flask', match: ['labs', 'lab'] },
  { route: { view: 'myths' }, label: 'Lầm tưởng', icon: 'scale', match: ['myths'] },
  { route: { view: 'review' }, label: 'Ôn tập', icon: 'repeat', match: ['review'] },
];

function Brand() {
  return (
    <a className="brand" href={href({ view: 'home' })}>
      <svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="var(--stage)" />
        <g fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 11h16M5 8l3 3-3 3M27 8l-3 3 3 3" stroke="var(--stage-ink)" />
          <path d="M8 21h16M11 18l-3 3 3 3M21 18l3 3-3 3" stroke="var(--s-yellow)" />
        </g>
      </svg>
      Kaipsy
    </a>
  );
}

function isDark(theme: string): boolean {
  if (theme === 'dark') return true;
  if (theme === 'light') return false;
  return typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches;
}

function Tools() {
  const { theme } = useProgress();
  const dark = isDark(theme);
  return (
    <>
      <button
        type="button"
        className="icon-btn"
        onClick={() => actions.setTheme(dark ? 'light' : 'dark')}
        aria-label={dark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
      >
        <Icon name={dark ? 'sun' : 'moon'} />
      </button>
      <a className="icon-btn" href={href({ view: 'about' })} aria-label="Về Kaipsy">
        <Icon name="info" />
      </a>
    </>
  );
}

export function Shell({ route, wide, children }: { route: Route; wide?: boolean; children: ReactNode }) {
  const { cards } = useProgress();
  const due = dueIds(cards, dayNumber()).length;
  return (
    <div className="shell">
      <header className="topbar">
        <Brand />
        <div className="topbar-actions">
          <Tools />
        </div>
      </header>
      <nav className="nav" aria-label="Điều hướng chính">
        <div className="nav-brand">
          <Brand />
        </div>
        <div className="nav-links">
          {tabs.map((tab) => (
            <a
              key={tab.label}
              className="nav-link"
              href={href(tab.route)}
              aria-current={tab.match.includes(route.view) ? 'page' : undefined}
            >
              <Icon name={tab.icon} />
              <span>{tab.label}</span>
              {tab.icon === 'repeat' && due > 0 && (
                <span className="nav-badge" aria-label={`${due} thẻ đến hạn ôn`}>
                  {due}
                </span>
              )}
            </a>
          ))}
        </div>
        <div className="nav-foot">
          <Tools />
        </div>
      </nav>
      <main className={wide ? 'main wide' : 'main'}>{children}</main>
    </div>
  );
}
