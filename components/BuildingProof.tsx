import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BUILDINGS } from '../constants';
import type { Page } from '../types';
import Reveal from './Reveal';

interface BuildingProofProps {
  onNavigate: (page: Page) => void;
}

/** 直接從 /buildings 用的同一份資料算出來。
 *  在 BUILDINGS 新增一棟，這條名條會自己跟上 —— 不會出現「首頁寫 3 棟、內頁列 4 棟」這種說謊畫面。 */
const ALL = Object.values(BUILDINGS).flat();
const OPENED = ALL.filter((b) => b.status === 'opened');
const DEVELOPING_COUNT = ALL.length - OPENED.length;

const BuildingProof: React.FC<BuildingProofProps> = ({ onNavigate }) => {
  return (
    <section id="live-buildings" className="border-y border-gray-100 bg-white py-10 md:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-brand-red">已進駐大樓</p>
            <p className="mt-2 text-2xl font-bold text-gray-900 md:text-[1.75rem]">
              {OPENED.length} 棟商辦
              <span className="ml-2 text-base font-semibold text-gray-600">每天在送</span>
            </p>
          </div>

          {/* 12/14 原本是奶油色膠囊名條，他說沒質感 → 改成跟比較區同一套：白卡＋頂端色條＋粗體名稱 */}
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:justify-center">
            {OPENED.map((building, i) => (
              <li
                key={building.name}
                className={`flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white sm:w-[calc((100%-2.25rem)/4)] ${
                  i === OPENED.length - 1 && OPENED.length % 2 === 1 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <span aria-hidden="true" className="h-1 bg-brand-red-mid"></span>
                <div className="flex flex-1 items-center px-3.5 py-3">
                  <p className="text-[15px] font-bold leading-snug text-gray-900 sm:whitespace-nowrap sm:px-1.5">{building.name}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-2 border-t border-gray-100 pt-5 text-sm sm:flex-row sm:items-center sm:justify-between">
            <p className="text-gray-600">另有 {DEVELOPING_COUNT} 棟洽談與連署中</p>
            <button
              type="button"
              onClick={() => onNavigate('buildingSelection')}
              className="group inline-flex items-center gap-1.5 font-bold text-brand-red transition-colors hover:text-red-700"
            >
              看看有沒有你的大樓
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default BuildingProof;
