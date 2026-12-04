import { useCallback, useEffect, useState } from 'react';

export const ROUTES = {
  HOME: '/',
  CAKE_COMPETITION: '/cakecompetion',
  CAKE_COMPETITION_ALT: '/cakecompetition',
};

function normalizePath(path) {
  if (!path) return '/';
  const cleaned = path.toLowerCase().replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

export function isCakeRoute(pathname) {
  const norm = normalizePath(pathname);
  return norm === ROUTES.CAKE_COMPETITION || norm === ROUTES.CAKE_COMPETITION_ALT;
}

/**
 * Lightweight SPA pathname router with popstate support and automatic scroll-to-top.
 */
export function useAppRoute() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to) => {
    if (typeof window === 'undefined') return;
    if (window.location.pathname !== to) {
      window.history.pushState({}, '', to);
      setPathname(to);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return { pathname, navigate, isCakePage: isCakeRoute(pathname) };
}
