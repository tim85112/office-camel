/**
 * 很小的補間計時器：在 durationMs 內把數值從 from 走到 to，每一格呼叫 onUpdate。
 *
 * 數字跳動、三步驟畫線只需要這麼多；不用 motion 的 animate()，
 * 那支會把整套動畫引擎拉進來，網站檔案多 30KB 以上（12/23 量過）。
 * 回傳的函式呼叫後立刻停止（元件卸載時要叫，不然會對已經不在的元件 setState）。
 */
export const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);
export const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function tween(opts: {
  from: number;
  to: number;
  durationMs: number;
  delayMs?: number;
  ease?: (t: number) => number;
  onUpdate: (v: number) => void;
  onComplete?: () => void;
}): () => void {
  const { from, to, durationMs, delayMs = 0, ease = easeOutQuart, onUpdate, onComplete } = opts;
  let frame = 0;
  let start = -1;
  const step = (now: number) => {
    if (start < 0) start = now + delayMs;
    const t = Math.min(1, Math.max(0, (now - start) / durationMs));
    onUpdate(from + (to - from) * ease(t));
    if (t < 1) {
      frame = requestAnimationFrame(step);
    } else {
      frame = 0;
      onComplete?.();
    }
  };
  frame = requestAnimationFrame(step);
  return () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  };
}
