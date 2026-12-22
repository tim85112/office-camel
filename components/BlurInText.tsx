import React from 'react';

/**
 * 標題逐字浮現（Motion Primitives「TextEffect」blur 款的效果，改用純 CSS 做）。
 *
 * 每個字一個 inline-block，套 animate-blur-in，用 animation-delay 接力。
 * 純 CSS 的好處：不用等程式跑完，字一畫出來就開始動；關掉動態效果的人
 * （motion-reduce:animate-none）直接看到完整標題。
 *
 * 用法：同一行標題拆成幾段時，後一段的 start 要接前一段 —— 用 charCount() 算，別手寫數字，
 * 文案一改字數就會錯（錯了不報錯，只會兩段同時跳出來）。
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

/** 這段字拆成幾格（給下一段當 start 用） */
export const charCount = (text: string) => splitCjk(text).length;

const BASE_DELAY_MS = 100;
const STEP_MS = 35;

export const BlurInChars: React.FC<{ text: string; start?: number }> = ({ text, start = 0 }) => (
  <>
    {splitCjk(text).map((u, i) => (
      <span
        key={i}
        className="inline-block animate-blur-in motion-reduce:animate-none"
        style={{ animationDelay: `${BASE_DELAY_MS + (start + i) * STEP_MS}ms` }}
      >
        {u}
      </span>
    ))}
  </>
);
