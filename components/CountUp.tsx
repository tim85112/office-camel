import React, { useEffect, useRef, useState } from 'react';
import { tween } from './tween';
import { useInViewOnce, usePrefersReducedMotion } from './useMotionHelpers';

interface CountUpProps {
  /** 畫面上要顯示的數字字串，例如 "3,000"、"70"。跳完一定停在這個字串，不會停在算出來的別的數 */
  value: string;
  durationMs?: number;
  delayMs?: number;
  className?: string;
}

const format = (n: number, withComma: boolean) => (withComma ? n.toLocaleString('en-US') : String(n));

/**
 * 捲到畫面內才從 0 跳到目標數字（React Bits「CountUp」的做法）。
 *
 * ⚠️ 這種東西壞掉不會報錯、只會一直停在 0：
 * - 關掉動態效果偏好、瀏覽器沒有 IntersectionObserver → 直接顯示最終數字
 * - 跑完 onComplete 再寫一次原字串，避免四捨五入停在 2,999 之類
 * 寬度用 ::before 偷放一份最終數字撐住（內容不進 textContent，Google 讀到的只有一份數字），
 * 跳動時旁邊的字和箭頭才不會左右抖。
 */
const CountUp: React.FC<CountUpProps> = ({ value, durationMs = 1600, delayMs = 0, className = '' }) => {
  const target = Number(value.replace(/[^0-9]/g, ''));
  const withComma = value.includes(',');
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInViewOnce(ref, { rootMargin: '0px 0px -10% 0px' });
  const reduce = usePrefersReducedMotion();
  const canAnimate =
    !reduce && Number.isFinite(target) && typeof window !== 'undefined' && 'IntersectionObserver' in window;

  const [display, setDisplay] = useState(() => (canAnimate ? format(0, withComma) : value));

  useEffect(() => {
    if (!canAnimate) {
      setDisplay(value);
      return;
    }
    if (!inView) return;
    return tween({
      from: 0,
      to: target,
      durationMs,
      delayMs,
      onUpdate: (v) => setDisplay(format(Math.round(v), withComma)),
      onComplete: () => setDisplay(value),
    });
  }, [canAnimate, inView, target, value, withComma, durationMs, delayMs]);

  return (
    <span
      ref={ref}
      data-final={value}
      className={`inline-grid tabular-nums before:invisible before:col-start-1 before:row-start-1 before:content-[attr(data-final)] ${className}`}
    >
      <span className="col-start-1 row-start-1 justify-self-end">{display}</span>
    </span>
  );
};

export default CountUp;
