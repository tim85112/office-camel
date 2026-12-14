import React from 'react';
import { ArrowRight, Check, ChevronRight, MapPin, Plus, ShoppingBag } from 'lucide-react';
import Reveal from './Reveal';

interface HowItWorksProps {
  onNavigate: (page: 'home' | 'buildingSelection') => void;
}

/**
 * 這一區固定只講消費者。
 *
 * 原本這裡有一顆「我是員工／我是餐廳」切換鈕，但底下的「你是哪一種身分？」
 * 已經在做身分分流了 —— 同一頁問兩次「你是誰」，而且兩邊分類還不一樣
 * （這裡兩種、角色卡三種）。餐廳那半邊的內容也跟角色卡重複。
 * 切換鈕拿掉後，餐廳的說法全部集中在角色卡一個地方。
 *
 * 版型：深咖啡底 + 每一步一個「手機上真的會看到的畫面」小示意。
 * 上下兩區都是白底，這一區刻意壓深，讓滑到這裡的人停一下。
 * ⚠️ 示意裡不放價格、時間、份數 —— 各棟截止時間不同、價格會變，寫死就會在正式站說謊。
 */
const HowItWorks: React.FC<HowItWorksProps> = ({ onNavigate }) => {
  return (
    <section id="how-it-works" className="relative overflow-hidden bg-brand-ink py-20 md:py-28">
      {/* 背景光暈：紅在左上、黃在右下，讓深底不死板 */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-brand-red/30 blur-3xl"></div>
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 -right-40 h-[30rem] w-[30rem] rounded-full bg-brand-yellow/15 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto mb-14 max-w-2xl text-center md:mb-16">
            <p className="mb-3 text-sm font-bold tracking-[0.2em] text-brand-yellow">HOW IT WORKS</p>
            <h2 className="text-3xl font-bold text-white md:text-5xl">簡單三步驟，輕鬆搞定</h2>
            <p className="mt-4 text-lg text-white/60">不需揪團、不用找零錢，一個人也能點。</p>
          </div>
        </Reveal>

        <div className="relative grid gap-6 md:grid-cols-3 md:gap-8">
          <Reveal delay={0} className="h-full">
            <StepCard number="01" title="加入大樓官方 LINE" description="加入你那棟大樓的專屬帳號，每天收到當日菜單。">
              <LineMock />
            </StepCard>
          </Reveal>
          <Reveal delay={120} className="h-full">
            <StepCard number="02" title="網站選餐、線上付款" description="瀏覽合作餐廳，一鍵下單，支援多元支付。">
              <MenuMock />
            </StepCard>
          </Reveal>
          <Reveal delay={240} className="h-full">
            <StepCard number="03" title="1F 憑碼取餐" description="中午到大樓指定取餐處，報取餐碼直接拿走。" last>
              <TicketMock />
            </StepCard>
          </Reveal>
        </div>

        <div className="mt-14 text-center">
          <button
            onClick={() => onNavigate('buildingSelection')}
            className="group relative inline-flex items-center overflow-hidden rounded-xl bg-brand-yellow px-9 py-4 text-lg font-bold text-brand-ink shadow-[0_10px_30px_-8px_rgba(253,201,57,0.6)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_36px_-8px_rgba(253,201,57,0.75)]"
          >
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/60 to-transparent animate-sheen motion-reduce:hidden"></span>
            <span className="relative">找我的大樓，開始點餐</span>
            <ArrowRight className="relative ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
};

interface StepCardProps {
  number: string;
  title: string;
  description: string;
  last?: boolean;
  children: React.ReactNode;
}

const StepCard: React.FC<StepCardProps> = ({ number, title, description, last, children }) => (
  <div className="group relative flex h-full flex-col rounded-3xl bg-white/[0.06] p-3 ring-1 ring-white/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/[0.09] hover:ring-brand-yellow/40">
    {/* 示意畫面 */}
    <div className="relative flex h-64 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-brand-cream to-brand-beige/70 px-6">
      {children}
    </div>

    <div className="flex flex-1 items-start gap-4 px-4 pb-5 pt-6">
      <span className="bg-gradient-to-b from-brand-yellow to-brand-red-light bg-clip-text text-4xl font-black leading-none text-transparent">
        {number}
      </span>
      <div>
        <h3 className="mb-2 text-xl font-bold text-white">{title}</h3>
        <p className="leading-relaxed text-white/65">{description}</p>
      </div>
    </div>

    {/* 桌機版卡片之間的箭頭 */}
    {!last && (
      <div aria-hidden="true" className="absolute -right-[1.35rem] top-28 z-10 hidden h-9 w-9 items-center justify-center rounded-full bg-brand-red text-white shadow-lg ring-4 ring-brand-ink md:flex">
        <ChevronRight className="h-5 w-5" />
      </div>
    )}
  </div>
);

/* ---------- 三張示意 ---------- */

/** 01：LINE 聊天室收到今日菜單 */
const LineMock: React.FC = () => (
  <div aria-hidden="true" className="w-full max-w-[15rem] -rotate-2 overflow-hidden rounded-2xl bg-white shadow-xl transition-transform duration-500 group-hover:rotate-0">
    <div className="flex items-center gap-2 bg-[#06C755] px-3 py-2">
      <img src="/icon-192.png" alt="" className="h-6 w-6 rounded-full bg-white" />
      <span className="text-xs font-bold text-white">商辦駝獸・大樓專屬</span>
    </div>
    <div className="space-y-2 bg-[#eef3f7] p-3">
      <div className="w-[85%] rounded-2xl rounded-tl-sm bg-white px-3 py-2 text-xs text-gray-700 shadow-sm">今天的菜單來了！</div>
      <div className="w-[85%] overflow-hidden rounded-2xl rounded-tl-sm bg-white shadow-sm">
        <div className="flex gap-1 p-2">
          <img src="/logos/p54.webp" alt="" className="h-9 w-9 rounded-lg object-cover" />
          <img src="/logos/p56.webp" alt="" className="h-9 w-9 rounded-lg object-cover" />
          <img src="/logos/p58.webp" alt="" className="h-9 w-9 rounded-lg object-contain ring-1 ring-gray-100" />
        </div>
        <div className="border-t border-gray-100 py-1.5 text-center text-[11px] font-bold text-[#06C755]">看今日菜單</div>
      </div>
    </div>
  </div>
);

/** 02：點餐頁選餐 */
const MenuMock: React.FC = () => (
  <div aria-hidden="true" className="w-full max-w-[15rem] rotate-2 overflow-hidden rounded-2xl bg-white shadow-xl transition-transform duration-500 group-hover:rotate-0">
    <div className="space-y-2 p-3">
      {[
        { logo: '/logos/p54.webp', name: '上野烤肉飯', added: true },
        { logo: '/logos/p56.webp', name: '青食光輕食沙拉', added: false },
        { logo: '/logos/p61.webp', name: '泰麥莉泰式便當', added: false },
      ].map((item) => (
        <div key={item.name} className="flex items-center gap-2.5">
          <img src={item.logo} alt="" className="h-10 w-10 rounded-xl object-cover ring-1 ring-gray-100" />
          <div className="flex-1">
            <div className="text-xs font-bold text-gray-800">{item.name}</div>
            <div className="mt-1 inline-block rounded bg-brand-yellow/30 px-1.5 text-[10px] font-bold text-brand-red-deep">店內價</div>
          </div>
          <span className={`flex h-6 w-6 items-center justify-center rounded-full ${item.added ? 'bg-brand-red text-white' : 'bg-gray-100 text-gray-500'}`}>
            {item.added ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          </span>
        </div>
      ))}
    </div>
    <div className="flex items-center justify-between bg-brand-red px-3 py-2 text-white">
      <span className="flex items-center gap-1.5 text-xs font-bold"><ShoppingBag className="h-3.5 w-3.5" />已選 1 份</span>
      <span className="rounded-md bg-white/20 px-2 py-0.5 text-[11px] font-bold">去結帳</span>
    </div>
  </div>
);

/** 03：取餐碼票券 */
const TicketMock: React.FC = () => (
  <div aria-hidden="true" className="relative w-full max-w-[14rem] -rotate-2 transition-transform duration-500 group-hover:rotate-0">
    <div className="rounded-2xl bg-white shadow-xl">
      <div className="px-4 pb-3 pt-4 text-center">
        <div className="text-[11px] font-bold tracking-widest text-gray-400">取餐碼</div>
        <div className="mt-1 text-5xl font-black tracking-wider text-brand-ink">A27</div>
      </div>
      {/* 撕線 */}
      <div className="relative border-t-2 border-dashed border-gray-200">
        <span className="absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full bg-brand-cream"></span>
        <span className="absolute -right-2.5 -top-2.5 h-5 w-5 rounded-full bg-brand-beige"></span>
      </div>
      <div className="flex items-center justify-center gap-1.5 px-4 py-3 text-xs font-bold text-brand-red">
        <MapPin className="h-3.5 w-3.5" />1F 取餐處
      </div>
    </div>
    <span className="absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#06C755] text-white shadow-lg ring-4 ring-white">
      <Check className="h-5 w-5" strokeWidth={3} />
    </span>
  </div>
);

export default HowItWorks;
