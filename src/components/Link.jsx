import { navigate } from '../lib/router.js';

/** Interner Link ohne Seitenneuladen (Fallback: normaler Anker). */
export default function Link({ href, onClick, children, ...rest }) {
  const handle = (e) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    const plain = e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
    if (plain && href.startsWith('/')) {
      e.preventDefault();
      navigate(href);
    }
  };
  return (
    <a href={href} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
