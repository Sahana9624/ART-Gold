import { useCallback, useEffect, useRef, useState } from 'react';

export const MOBILE_QUERY = '(max-width: 767px)';

export function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(MOBILE_QUERY).matches);
  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY);
    const update = () => setIsMobile(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return isMobile;
}

/* Returns [ref, seen]; seen turns true once, when the element has scrolled well into view. */
export function useInView() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current || seen) return undefined;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { rootMargin: '0px 0px -25% 0px' });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [seen]);
  return [ref, seen];
}

export const EXIT_MS = 320; // matches the closing animations in Dialog.module.css and Header.module.css

/* Returns [closing, close]: close() turns `closing` on for the length of the closing animation, then calls onExited.
   Calling close() again while it is already closing does nothing. */
export function useExit(onExited) {
  const [closing, setClosing] = useState(false);
  const busy = useRef(false);
  const exited = useRef(onExited);
  useEffect(() => { exited.current = onExited; });
  useEffect(() => {
    if (!closing) return undefined;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => {
      busy.current = false;
      setClosing(false);
      exited.current();
    }, still ? 0 : EXIT_MS);
    return () => clearTimeout(timer);
  }, [closing]);
  const close = useCallback(() => {
    if (busy.current) return;
    busy.current = true;
    setClosing(true);
  }, []);
  return [closing, close];
}

/* Stops the page scrolling while `active`. */
export function useScrollLock(active) {
  useEffect(() => {
    if (!active) return undefined;
    document.documentElement.style.overflow = 'hidden';
    return () => { document.documentElement.style.overflow = ''; };
  }, [active]);
}
