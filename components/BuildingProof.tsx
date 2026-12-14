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

          {/* 12/14 膠囊名條、白卡＋色條都被說沒質感 → 改成編號清單：只靠字級、編號、細線撐版面 */}
          <ol className="mt-6 grid border-t border-gray-200 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3">
            {OPENED.map((building, i) => (
              <li key={building.name} className="flex items-baseline gap-4 border-b border-gray-200 py-3.5">
                <span className="w-6 flex-shrink-0 text-sm font-bold tabular-nums text-brand-red">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-base font-bold text-gray-900 md:text-lg">{building.name}</span>
              </li>
            ))}
          </ol>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => onNavigate('buildingSelection')}
              className="group inline-flex items-center gap-1.5 text-sm font-bold text-brand-red transition-colors hover:text-red-700"
            >
              看看有沒有你的大樓
              {/* 箭頭一直往右輕彈，提示「點這裡」 */}
              <ArrowRight className="h-4 w-4 animate-nudge motion-reduce:animate-none" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default BuildingProof;
