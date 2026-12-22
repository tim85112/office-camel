import React from 'react';
import { COMPARISON_DATA } from '../constants';
import Reveal from './Reveal';

/**
 * 「為什麼選擇商辦駝獸」
 *
 * 版型照他 12/14 指定的參考（「客製化 vs Wix vs Squarespace」那種）：
 * 每一方一張卡、頂端實色標題列、每列「粗體項目名＋一行數值」、細線分隔、底部一顆總結標籤。
 * 底部那條整句結論 12/14 他說刪掉。不要 emoji、不要裝飾圖示、字一律用看得清楚的深色。
 * - 試過紅色漸層大卡、白底不等大方格，都被否決
 * - 「不用揪團、不用找零錢、一個人也能點」首頁開頭已經講過，這裡不要再放
 * 文字讀 constants.ts 的 COMPARISON_DATA，改文案只改那裡。
 */
const clean = (s: string) => s.replace(/[！!]$/, '');

const Comparison: React.FC = () => {
  return (
    <section id="problem" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 text-center md:mb-12">
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">為什麼選擇商辦駝獸？</h2>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="rounded-3xl bg-gray-50 p-3 ring-1 ring-gray-200 sm:p-8">
            <div className="grid grid-cols-2 gap-3 sm:gap-6">
              <Column
                title="商辦駝獸"
                tone="brand"
                values={COMPARISON_DATA.map((d) => ({ label: d.feature, value: clean(d.beast) }))}
                tag="店內價直送大樓"
              />
              <Column
                title="外送平台"
                tone="muted"
                values={COMPARISON_DATA.map((d) => ({ label: d.feature, value: d.traditional }))}
                tag="多付運費與平台費"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

interface ColumnProps {
  title: string;
  tone: 'brand' | 'muted';
  values: { label: string; value: string }[];
  tag: string;
}

/**
 * 駝獸那張卡外框有一道光慢慢繞（Motion Primitives「BorderTrail」／Libraries dot dev「Border beam」的效果），
 * 外送平台那張不動 —— 眼睛自然被帶到自己這邊。
 *
 * 做法：外層 2px 紅底＝原本的紅框，後面墊一塊 1000px 的錐形漸層繞中心轉，
 * 被內層白卡蓋住、只剩外框那 2px 露出來，看起來就是一道光沿著框跑。
 * - 用固定 1000px 不用百分比：手機版卡片又窄又高（約 150×430），用 300% 轉到斜角時會蓋不滿、光跑到一半斷掉
 * - 只轉 transform，交給顯示卡算，不吃手機主執行緒
 * - 關掉動態效果偏好的人只看到原本的紅框
 */
const BeamFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="relative h-full overflow-hidden rounded-2xl bg-brand-red-mid p-[2px] shadow-[0_16px_40px_-18px_rgba(201,70,37,0.45)]">
    <span
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 h-[1000px] w-[1000px] animate-beam-spin motion-reduce:hidden"
      style={{
        background:
          'conic-gradient(from 0deg, transparent 0deg 280deg, rgba(253, 201, 57, 0.9) 335deg, #fff6d5 352deg, transparent 360deg)',
      }}
    />
    <div className="relative flex h-full flex-col overflow-hidden rounded-[14px] bg-white">{children}</div>
  </div>
);

const Column: React.FC<ColumnProps> = ({ title, tone, values, tag }) => {
  const brand = tone === 'brand';
  const body = (
    <>
      <div className={`py-3.5 text-center text-base font-bold text-white sm:py-4 sm:text-xl ${brand ? 'bg-brand-red-mid' : 'bg-slate-500'}`}>
        {title}
      </div>

      <dl className="flex-1 divide-y divide-gray-200 px-3 sm:px-8">
        {values.map((row) => (
          <div key={row.label} className="py-3.5 text-center sm:py-4">
            <dt className="text-sm font-bold text-gray-900 sm:text-base">{row.label}</dt>
            <dd className={`mt-1 text-sm leading-snug sm:text-base ${brand ? 'font-bold text-brand-red' : 'text-gray-600'}`}>{row.value}</dd>
          </div>
        ))}
      </dl>

      <div className="px-3 pb-4 sm:px-8 sm:pb-5">
        <p
          className={`rounded-full py-1.5 text-center text-xs font-bold sm:text-sm ${
            brand ? 'bg-brand-red/10 text-brand-red' : 'bg-slate-100 text-slate-600'
          }`}
        >
          {tag}
        </p>
      </div>
    </>
  );

  if (brand) return <BeamFrame>{body}</BeamFrame>;
  return <div className="flex flex-col overflow-hidden rounded-2xl border-2 border-slate-400 bg-white">{body}</div>;
};

export default Comparison;
