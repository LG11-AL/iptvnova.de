import { useEffect, useState } from 'react';

/** Minimaler History-Router – bewusst ohne zusätzliche Abhängigkeit. */

export function navigate(href) {
  window.history.pushState({}, '', href);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export function useLocation(initialPath = '/') {
  const read = () => typeof window === 'undefined' ? { path: initialPath, hash: '', search: '' } : ({
    path: window.location.pathname.replace(/\/+$/, '') || '/',
    hash: window.location.hash,
    search: window.location.search,
  });
  const [loc, setLoc] = useState(read);

  useEffect(() => {
    const onChange = () => setLoc(read());
    window.addEventListener('popstate', onChange);
    window.addEventListener('hashchange', onChange);
    return () => {
      window.removeEventListener('popstate', onChange);
      window.removeEventListener('hashchange', onChange);
    };
  }, []);

  return loc;
}

/** Scrollt nach Routenwechsel zum Anker oder an den Seitenanfang. */
export function useScrollOnNavigate({ path, hash }) {
  useEffect(() => {
    const id = hash.replace('#', '');
    const frame = requestAnimationFrame(() => {
      const el = id ? document.getElementById(id) : null;
      if (el) el.scrollIntoView();
      else window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(frame);
  }, [path, hash]);
}
