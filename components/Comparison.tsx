import React from 'react';
import { Clock, ShieldCheck, Smartphone, X } from 'lucide-react';
import { COMPARISON_DATA } from '../constants';
import Reveal from './Reveal';

/**
 * 「為什麼選擇商辦駝獸」
 *
 * 版型：白底不等大方格（bento）。每格一個大字或一張小圖講重點，外送平台只留一行灰字。
 * - 12/14 試過紅色漸層大卡：太重、像廣告單，他否決了
 * - 「不用揪團、不用找零錢、一個人也能點」首頁開頭已經講過，這裡不要再放
 * - 示意圖不放價格數字：店內價每家不同，畫數字就會說錯
 * 文字仍然讀 constants.ts 的 COMPARISON_DATA，改文案只改那裡。
 */
const [price, delivery, quality, flow] = COMPARISON_DATA;

const Comparison: React.FC = () => {
  return (
    <section id="problem" className="bg-gradient-to-b from-white to-brand-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 text-center md:mb-14">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-brand-red">WHY OFFICE CAMEL</p>
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">為什麼選擇商辦駝獸？</h2>
          </div>
        </Reveal>

        <div className="grid gap-3 md:grid-cols-6 md:gap-5">
          {/* 01 價格：寬格，左字右長條圖 */}
          <Reveal delay={0} className="md:col-span-4">
            <Tile>
              <div className="grid h-full gap-4 sm:gap-6 sm:grid-cols-[1fr_1.1fr] sm:items-center">
                <div>
                  <Label>{price.feature}</Label>
                  <p className="mt-2 text-5xl font-black tracking-tight text-brand-red md:text-6xl">店內價</p>
                  <p className="mt-3 text-lg font-bold text-gray-800">跟走進店裡買一樣，省下的是你的</p>
                </div>
                <div aria-hidden="true" className="space-y-3 rounded-2xl bg-brand-sand p-4 md:space-y-4 md:p-5">
                  <Bar label="外送平台" width="100%" tone="muted" />
                  <Bar label="商辦駝獸" width="62%" tone="brand" />
                </div>
              </div>
              <Versus text={price.traditional} />
            </Tile>
          </Reveal>

          {/* 02 免運：窄格，大數字 */}
          <Reveal delay={80} className="md:col-span-2">
            <Tile>
              <Label>{delivery.feature}</Label>
              <div className="mt-2 flex items-end gap-2">
                <span className="text-6xl font-black leading-none tracking-tight text-brand-ink md:text-7xl">1</span>
                <span className="pb-1.5 text-2xl font-black text-brand-ink">人</span>
              </div>
              <p className="mt-3 text-lg font-bold text-gray-800">
                就能點，<span className="rounded-md bg-brand-yellow/40 px-1.5">免運費</span>
              </p>
              <div className="flex-1" />
              <Versus text={delivery.traditional} />
            </Tile>
          </Reveal>

          {/* 03 配送品質 */}
          <Reveal delay={160} className="md:col-span-3">
            <Tile>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Label>{quality.feature}</Label>
                  <p className="mt-2 text-xl font-black leading-snug text-brand-ink md:text-3xl">{quality.beast}</p>
                </div>
                <IconBadge><ShieldCheck className="h-7 w-7" /></IconBadge>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 md:mt-5">
                <Chip icon={<ShieldCheck className="h-3.5 w-3.5" />}>全程保溫箱</Chip>
                <Chip icon={<Clock className="h-3.5 w-3.5" />}>固定時段送達</Chip>
              </div>
              <div className="flex-1" />
              <Versus text={quality.traditional} />
            </Tile>
          </Reveal>

          {/* 04 訂餐流程 */}
          <Reveal delay={240} className="md:col-span-3">
            <Tile>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Label>{flow.feature}</Label>
                  <p className="mt-2 text-xl font-black leading-snug text-brand-ink md:text-3xl">{flow.beast}</p>
                </div>
                <IconBadge><Smartphone className="h-7 w-7" /></IconBadge>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 md:mt-5">
                <Chip>自己點自己的</Chip>
                <Chip>手機付款</Chip>
              </div>
              <div className="flex-1" />
              <Versus text={flow.traditional} />
            </Tile>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

/* ---------- 小元件 ---------- */

const Tile: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex h-full flex-col rounded-3xl bg-white p-5 shadow-[0_20px_50px_-24px_rgba(42,28,21,0.28)] ring-1 ring-black/[0.04] transition-transform duration-300 hover:-translate-y-1 md:p-8">
    {children}
  </div>
);

const Label: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="text-sm font-bold tracking-wider text-gray-400">{children}</p>
);

const IconBadge: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl md:h-14 md:w-14 bg-brand-red/10 text-brand-red">{children}</span>
);

const Chip: React.FC<{ children: React.ReactNode; icon?: React.ReactNode }> = ({ children, icon }) => (
  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-sand px-3 py-1 text-sm font-bold text-brand-ink-soft">
    {icon}
    {children}
  </span>
);

/** 每格最底下一行：外送平台怎麼做 */
const Versus: React.FC<{ text: string }> = ({ text }) => (
  <p className="mt-5 flex items-center gap-2 border-t border-gray-100 pt-3 md:mt-6 md:pt-4 text-sm text-gray-400">
    <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-gray-100">
      <X className="h-3 w-3" strokeWidth={3} />
    </span>
    外送平台：{text}
  </p>
);

/** 價格長條：只比長短、不標數字 */
const Bar: React.FC<{ label: string; width: string; tone: 'muted' | 'brand' }> = ({ label, width, tone }) => (
  <div>
    <div className={`mb-1.5 text-xs font-bold ${tone === 'brand' ? 'text-brand-red' : 'text-gray-400'}`}>{label}</div>
    <div className="h-4 w-full rounded-full bg-white">
      <div
        style={{ width }}
        className={`h-full rounded-full ${tone === 'brand' ? 'bg-gradient-to-r from-brand-red-mid to-brand-red' : 'bg-gray-300'}`}
      ></div>
    </div>
  </div>
);

export default Comparison;
