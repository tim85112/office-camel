import React from 'react';
import { m } from 'motion/react';
import type { Variants } from 'motion/react';

/**
 * 標題逐字浮現（Motion Primitives「TextEffect」blur 款的做法）。
 *
 * 用法：外層放一個 <BlurInGroup>，裡面任意位置放 <BlurInChars text="…" />，
 * 所有字依出現順序接力浮出來 —— 中間可以夾一般的 span（例如「店內價」那層紅字＋黃底線），不影響順序。
 *
 * ⚠️ 每個字是 inline-block，瀏覽器的中文標點避頭尾規則就不管用了，
 * 「，」「。」可能被擠到下一行行首。所以收尾標點黏在前一個字、開頭的「黏在後一個字，當成同一格。
 * 字本身沒有 aria-hidden，標題文字在 DOM 裡只有一份，螢幕報讀與 Google 讀到的都是完整一句。
 */

const CLOSING = /^[，。、！？」』）：；]$/;
const OPENING = /^[「『（]$/;

export function splitCjk(text: string): string[] {
  const units: string[] = [];
  let pendingOpen = '';
  for (const ch of Array.from(text)) {
    if (OPENING.test(ch)) {
      pendingOpen += ch;
    } else if (CLOSING.test(ch) && units.length > 0 && !pendingOpen) {
      units[units.length - 1] += ch;
    } else {
      units.push(pendingOpen + ch);
      pendingOpen = '';
    }
  }
  if (pendingOpen) units.push(pendingOpen);
  return units;
}

const group: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.035, delayChildren: 0.1 } },
};

const char: Variants = {
  hidden: { opacity: 0, y: 12, filter: 'blur(8px)' },
  shown: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export const BlurInGroup: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <m.span initial="hidden" animate="shown" variants={group}>
    {children}
  </m.span>
);

export const BlurInChars: React.FC<{ text: string }> = ({ text }) => (
  <>
    {splitCjk(text).map((u, i) => (
      <m.span key={i} variants={char} className="inline-block">
        {u}
      </m.span>
    ))}
  </>
);
