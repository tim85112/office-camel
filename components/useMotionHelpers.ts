import { useEffect, useState } from 'react';
import type { RefObject } from 'react';

/**
 * 首頁動畫共用的兩個小工具。
 *
 * 12/23 原本用 motion 套件做，打包後首頁多 32KB、手機版 Lighthouse 中位數從 80 掉到 72
 * （最大那張圖晚 0.9 秒才出來）。客人多半在 LINE 裡用手機開，這代價不值得，
 * 所以動畫全部改用瀏覽器內建的 CSS 動畫＋這兩支，網站不再多載任何動畫套件。
 */

/** 元素第一次進到畫面就回 true，之後不再變回 false。
 *  ⚠️ 瀏覽器沒有 IntersectionObserver 時直接回 true —— 不然內容會永遠停在「還沒進場」（不報錯）。 */
export function useInViewOnce(
  ref: RefObject<Element | null>,
  opts: { rootMargin?: string; threshold?: number } = {}
): boolean {
  const { rootMargin, threshold } = opts;
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (inView) return;
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin, threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin, threshold, inView]);
  return inView;
}

const QUERY = '(prefers-reduced-motion: reduce)';

/** 手機／電腦有開「減少動態效果」就回 true；使用者中途切換也會跟著變 */
export function usePrefersReducedMotion(): boolean {
  const [reduce, setReduce] = useState(
    () => typeof window !== 'undefined' && !!window.matchMedia?.(QUERY).matches
  );
  useEffect(() => {
    const mq = window.matchMedia?.(QUERY);
    if (!mq) return;
    const onChange = () => setReduce(mq.matches);
    onChange();
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);
  return reduce;
}
