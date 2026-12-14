import React from 'react';
import { Check } from 'lucide-react';
import { COMPARISON_DATA } from '../constants';
import Reveal from './Reveal';

/**
 * 「為什麼選擇商辦駝獸」
 *
 * 原本是左右兩欄對照表：兩邊字一樣大、一樣是框框，看起來像規格表，沒有主角。
 * 改成一張紅色漸層大卡：駝獸的好處放大當主角，外送平台的缺點縮成一行劃掉的小字。
 * 一眼看到的是「我們給你什麼」，往下才看到「別人收你什麼」。
 * 手機和桌機同一套：手機一格一列、桌機四格並排。
 */
const Comparison: React.FC = () => {
  return (
    <section id="problem" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 text-center md:mb-14">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-brand-red">WHY OFFICE CAMEL</p>
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">為什麼選擇商辦駝獸？</h2>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-red-mid via-brand-red to-brand-red-deep p-3 shadow-[0_30px_60px_-20px_rgba(166,53,25,0.55)] sm:p-4">
            {/* 光暈與掃光 */}
            <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-yellow/30 blur-3xl"></div>
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-black/20 blur-3xl"></div>
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 group-[.is-shown]:animate-sheen motion-reduce:hidden"></span>

            <div className="relative grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
              {COMPARISON_DATA.map((item, idx) => (
                <div
                  key={item.feature}
                  className="flex flex-col rounded-3xl bg-white/[0.09] p-5 ring-1 ring-white/15 backdrop-blur-sm transition-colors duration-300 hover:bg-white/[0.14] md:p-7"
                >
                  {/* 手機：圖示和項目名同一行，省高度；桌機：圖示在上、右上角大編號 */}
                  <div className="mb-3 flex items-center gap-3 md:mb-5 md:justify-between">
                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-white text-brand-red shadow-lg md:h-11 md:w-11 md:rounded-2xl">
                      <item.icon className="h-4 w-4 md:h-5 md:w-5" />
                    </span>
                    <p className="text-sm font-bold tracking-wider text-brand-yellow md:hidden">{item.feature}</p>
                    <span className="hidden text-3xl font-black leading-none text-white/15 md:block">{String(idx + 1).padStart(2, '0')}</span>
                  </div>

                  <p className="mb-2 hidden text-sm font-bold tracking-wider text-brand-yellow md:block">{item.feature}</p>
                  <p className="flex-1 text-xl font-extrabold leading-snug text-white md:text-2xl">{item.beast}</p>

                  <div className="mt-4 flex items-center gap-2 border-t border-white/15 pt-3 text-sm md:mt-6 md:pt-4">
                    <span className="flex-shrink-0 rounded-md bg-black/20 px-2 py-0.5 text-xs font-bold text-white/60">外送平台</span>
                    <span className="text-white/55 line-through decoration-white/40">{item.traditional}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 pb-2 pt-5 text-sm font-bold text-white/85 sm:pt-6">
              {['不用揪團', '不用找零錢', '一個人也能點'].map((text) => (
                <span key={text} className="flex items-center gap-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-yellow text-brand-ink">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {text}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Comparison;
