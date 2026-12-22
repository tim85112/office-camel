import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { ArrowRight, Check, MapPin, Plus, ShoppingBag } from 'lucide-react';
import Reveal from './Reveal';
import { easeInOutCubic, tween } from './tween';
import { useInViewOnce, usePrefersReducedMotion } from './useMotionHelpers';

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
 *
 * 12/23 第一輪動畫：卡片之間的紅色箭頭改成一條會畫出來的線（Aceternity「Timeline」的效果），
 * 線走到哪一步、那一步才亮起來、示意畫面才開始動：
 * - 電腦（三張橫排）：線在卡片上方，捲到這區就從左畫到右，約 1.8 秒走完
 * - 手機（直排）：線在卡片左邊，跟著手指往下滑一路畫下去；只往前不倒退，免得往回滑時動畫重播
 * 動畫全用 CSS transition，不載動畫套件（原因見 useMotionHelpers.ts）。
 */
const HowItWorks: React.FC<HowItWorksProps> = ({ onNavigate }) => {
  const { gridRef, itemRefs, fillRef, geo, initialFill, active } = useStepRail(3);

  return (
    <section id="how-it-works" className="relative overflow-hidden bg-brand-ink py-20 md:py-28">
      {/* 背景光暈：紅在左上、黃在右下，讓深底不死板 */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-brand-red/30 blur-3xl"></div>
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 -right-40 h-[30rem] w-[30rem] rounded-full bg-brand-yellow/15 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto mb-14 max-w-2xl text-center md:mb-12">
            <p className="mb-3 text-sm font-bold tracking-[0.2em] text-brand-yellow">HOW IT WORKS</p>
            <h2 className="text-3xl font-bold text-white md:text-5xl">簡單三步驟，輕鬆搞定</h2>
          </div>
        </Reveal>

        {/* pl-8 / md:pt-12 是留給那條線的位置：手機在左邊、電腦在上面 */}
        <div ref={gridRef} className="relative grid gap-6 pl-8 md:grid-cols-3 md:gap-8 md:pl-0 md:pt-12">
          <StepRail geo={geo} fillRef={fillRef} initialFill={initialFill} active={active} />

          <div ref={(el) => { itemRefs.current[0] = el; }} className="h-full">
            <Reveal delay={0} className="h-full">
              <StepCard number="01" title="加入大樓官方 LINE" description="加入你那棟大樓的專屬帳號，每天收到當日菜單。" active={active >= 1}>
                {(on) => <LineMock active={on} />}
              </StepCard>
            </Reveal>
          </div>
          <div ref={(el) => { itemRefs.current[1] = el; }} className="h-full">
            <Reveal delay={120} className="h-full">
              <StepCard number="02" title="網站選餐、線上付款" description="瀏覽合作餐廳，一鍵下單，支援多元支付。" active={active >= 2}>
                {(on) => <MenuMock active={on} />}
              </StepCard>
            </Reveal>
          </div>
          <div ref={(el) => { itemRefs.current[2] = el; }} className="h-full">
            <Reveal delay={240} className="h-full">
              <StepCard number="03" title="1F 憑碼取餐" description="中午到大樓指定取餐處，報取餐碼直接拿走。" active={active >= 3}>
                {(on) => <TicketMock active={on} />}
              </StepCard>
            </Reveal>
          </div>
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

/* ---------- 那條線：量位置、算進度 ---------- */

interface RailGeo {
  orient: 'h' | 'v';
  /** 每一步圓點的中心，座標相對於格線容器 */
  dots: { x: number; y: number }[];
  /** 每一步圓點落在線上的哪個比例（第一個 0、最後一個 1） */
  stops: number[];
}

/** 手機直排時，線的「筆尖」對齊螢幕高度的這個比例：圓點滑過這條看不見的線，那一步就亮 */
const TIP_LINE = 0.62;
/** 圓點離卡片頂端多遠（手機直排） */
const DOT_OFFSET_Y = 40;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function useStepRail(count: number) {
  const gridRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const fillRef = useRef<HTMLDivElement>(null);
  const [geo, setGeo] = useState<RailGeo | null>(null);
  const geoRef = useRef<RailGeo | null>(null);
  // 從 -0.1 開始：0 是第一顆圓點，要真的開始走了才亮第一步
  const progress = useRef(-0.1);
  const [active, setActive] = useState(0);
  const reduce = usePrefersReducedMotion();
  const inView = useInViewOnce(gridRef, { threshold: 0.35 });

  /* 進度 → 線的長度（直接改 DOM，不經過 React 重畫，捲動時才不卡）＋亮到第幾步 */
  const paint = useCallback(() => {
    const g = geoRef.current;
    const el = fillRef.current;
    const v = clamp01(progress.current);
    if (g && el) el.style.transform = g.orient === 'h' ? `scaleX(${v})` : `scaleY(${v})`;
    const stops = g?.stops ?? [0, 0.5, 1];
    const n = stops.filter((s) => progress.current >= s - 0.001).length;
    setActive((prev) => (n > prev ? n : prev));
  }, []);

  /* 進度只往前走：往回滑不會倒退、示意畫面不會重播 */
  const advance = useCallback(
    (v: number) => {
      const c = Math.min(1, Math.max(-0.1, v));
      if (c > progress.current) {
        progress.current = c;
        paint();
      }
    },
    [paint]
  );

  /* 量位置。用 offsetLeft/offsetTop 不用 getBoundingClientRect：
     卡片外面包著 Reveal，進場時會往上浮 20px，用畫面座標量會量到浮動中的位置、線就歪掉 */
  const measure = useCallback(() => {
    const items = itemRefs.current;
    if (items.length < count || items.some((el) => !el)) return;
    const r = items.map((el) => ({ left: el!.offsetLeft, top: el!.offsetTop, w: el!.offsetWidth, h: el!.offsetHeight }));
    const horizontal = Math.abs(r[0].top - r[count - 1].top) < 2;
    const dots = horizontal
      ? r.map((b) => ({ x: b.left + b.w / 2, y: r[0].top / 2 }))
      : r.map((b) => ({ x: r[0].left / 2, y: b.top + DOT_OFFSET_Y }));
    const axis = (d: { x: number; y: number }) => (horizontal ? d.x : d.y);
    const span = axis(dots[count - 1]) - axis(dots[0]) || 1;
    const next: RailGeo = {
      orient: horizontal ? 'h' : 'v',
      dots,
      stops: dots.map((d) => (axis(d) - axis(dots[0])) / span),
    };
    geoRef.current = next;
    setGeo(next);
  }, [count]);

  useLayoutEffect(() => {
    measure();
    const grid = gridRef.current;
    if (!grid || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(grid);
    return () => ro.disconnect();
  }, [measure]);

  /* 換了方向（電腦⇄手機寬度）要照新方向重畫一次 */
  useEffect(() => {
    paint();
  }, [geo, paint]);

  /* 關掉動態效果、或量不到位置：直接全部走完，三步一次亮。
     ⚠️ 量不到位置時如果什麼都不做，三張示意會永遠是空的（不報錯），所以這裡兜底。 */
  useEffect(() => {
    if (reduce) {
      advance(1);
      return;
    }
    const t = window.setTimeout(() => {
      if (!geoRef.current) advance(1);
    }, 1500);
    return () => window.clearTimeout(t);
  }, [reduce, advance]);

  /* 電腦：捲到這區就從左畫到右 */
  useEffect(() => {
    if (reduce || !inView || geo?.orient !== 'h') return;
    return tween({ from: progress.current, to: 1, durationMs: 1800, ease: easeInOutCubic, onUpdate: advance });
  }, [reduce, inView, geo?.orient, advance]);

  /* 手機：跟著捲動，筆尖停在螢幕 62% 高的位置 */
  useEffect(() => {
    if (reduce || geo?.orient !== 'v') return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const g = geoRef.current;
      const grid = gridRef.current;
      if (!g || !grid) return;
      const tip = window.innerHeight * TIP_LINE - grid.getBoundingClientRect().top;
      const y0 = g.dots[0].y;
      const y1 = g.dots[g.dots.length - 1].y;
      advance((tip - y0) / (y1 - y0 || 1));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduce, geo?.orient, advance]);

  return { gridRef, itemRefs, fillRef, geo, initialFill: clamp01(progress.current), active };
}

const StepRail: React.FC<{
  geo: RailGeo | null;
  fillRef: RefObject<HTMLDivElement | null>;
  initialFill: number;
  active: number;
}> = ({ geo, fillRef, initialFill, active }) => {
  if (!geo) return null;
  const first = geo.dots[0];
  const last = geo.dots[geo.dots.length - 1];
  const horizontal = geo.orient === 'h';

  const track: React.CSSProperties = horizontal
    ? { left: first.x, top: first.y - 1, width: last.x - first.x, height: 2 }
    : { left: first.x - 1, top: first.y, width: 2, height: last.y - first.y };

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
      <div className="absolute rounded-full bg-white/10" style={track}>
        <div
          ref={fillRef}
          className={`absolute inset-0 rounded-full shadow-[0_0_12px_rgba(253,201,57,0.55)] ${
            horizontal ? 'bg-gradient-to-r' : 'bg-gradient-to-b'
          } from-brand-yellow to-brand-red-light`}
          style={{
            transformOrigin: horizontal ? 'left center' : 'center top',
            transform: horizontal ? `scaleX(${initialFill})` : `scaleY(${initialFill})`,
          }}
        />
      </div>
      {geo.dots.map((d, i) => {
        const lit = i < active;
        return (
          <span
            key={i}
            className={`absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-brand-ink transition-all duration-500 ${
              lit ? 'scale-110 bg-brand-yellow shadow-[0_0_0_6px_rgba(253,201,57,0.2),0_0_18px_rgba(253,201,57,0.6)]' : 'bg-white/25'
            }`}
            style={{ left: d.x, top: d.y }}
          />
        );
      })}
    </div>
  );
};

/* ---------- 卡片 ---------- */

interface StepCardProps {
  number: string;
  title: string;
  description: string;
  active: boolean;
  children: (active: boolean) => React.ReactNode;
}

/** 卡片自己在畫面裡待滿這麼久還沒被線點亮，就自己亮（線因為任何原因沒走到，示意也不會永遠是空的） */
const SELF_ACTIVATE_MS = 2500;

const StepCard: React.FC<StepCardProps> = ({ number, title, description, active, children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInViewOnce(ref, { threshold: 0.5 });
  const [selfOn, setSelfOn] = useState(false);
  useEffect(() => {
    if (!seen || active) return;
    const t = window.setTimeout(() => setSelfOn(true), SELF_ACTIVATE_MS);
    return () => window.clearTimeout(t);
  }, [seen, active]);
  const on = active || selfOn;

  /* 滑鼠移過去時，卡片上有一圈柔光跟著游標（Aceternity「Card Spotlight」的效果），只在有滑鼠的裝置 */
  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      className={`group relative flex h-full flex-col rounded-3xl p-3 ring-1 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:bg-white/[0.09] hover:ring-brand-yellow/40 ${
        on ? 'bg-white/[0.07] ring-brand-yellow/25' : 'bg-white/[0.04] ring-white/10'
      }`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 [@media(hover:hover)]:group-hover:opacity-100"
        style={{ background: 'radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), rgba(253, 201, 57, 0.13), transparent 70%)' }}
      />

      {/* 示意畫面 */}
      <div className="relative flex h-64 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-brand-cream to-brand-beige/70 px-6">
        {children(on)}
      </div>

      <div className="relative flex flex-1 items-start gap-4 px-4 pb-5 pt-6">
        <span
          className={`bg-gradient-to-b from-brand-yellow to-brand-red-light bg-clip-text text-4xl font-black leading-none text-transparent transition-opacity duration-500 ${
            on ? 'opacity-100' : 'opacity-50'
          }`}
        >
          {number}
        </span>
        <div>
          <h3 className="mb-2 text-xl font-bold text-white">{title}</h3>
          <p className="leading-relaxed text-white/65">{description}</p>
        </div>
      </div>
    </div>
  );
};

/* ---------- 三張示意 ----------
   每張的外框（LINE 視窗、點餐卡）一開始就在，亮起來之後裡面的東西才動，
   所以還沒輪到的卡片不會是一片空白。
   全部是 CSS transition：亮起來時換 class，延遲寫在 transitionDelay；關掉動態效果的人
   （motion-reduce:transition-none）直接跳到完成畫面。 */

const EASE_OUT = 'ease-[cubic-bezier(0.22,1,0.36,1)]';
/** 尾端會超過一點再彈回來，用在 logo、綠勾這種「冒出來」的東西 */
const EASE_POP = 'ease-[cubic-bezier(0.34,1.56,0.64,1)]';
const delay = (on: boolean, ms: number): React.CSSProperties => ({ transitionDelay: on ? `${ms}ms` : '0ms' });

/** 01：LINE 聊天室收到今日菜單 —— 訊息一則一則跳出來、三家 logo 依序冒出 */
const LineMock: React.FC<{ active: boolean }> = ({ active }) => {
  const bubble = `origin-bottom-left transition-[opacity,transform] duration-[450ms] ${EASE_OUT} motion-reduce:transition-none ${
    active ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-2.5 scale-95 opacity-0'
  }`;
  return (
    <div aria-hidden="true" className="w-full max-w-[15rem] -rotate-2 overflow-hidden rounded-2xl bg-white shadow-xl transition-transform duration-500 group-hover:rotate-0">
      <div className="flex items-center gap-2 bg-[#06C755] px-3 py-2">
        <img src="/icon-192.png" alt="" className="h-6 w-6 rounded-full bg-white" />
        <span className="text-xs font-bold text-white">商辦駝獸・大樓專屬</span>
      </div>
      <div className="min-h-[8.5rem] space-y-2 bg-[#eef3f7] p-3">
        <div className={`w-[85%] rounded-2xl rounded-tl-sm bg-white px-3 py-2 text-xs text-gray-700 shadow-sm ${bubble}`}>今天的菜單來了！</div>
        <div className={`w-[85%] overflow-hidden rounded-2xl rounded-tl-sm bg-white shadow-sm ${bubble}`} style={delay(active, 450)}>
          <div className="flex gap-1 p-2">
            {[
              { src: '/logos/p54.webp', fit: 'object-cover' },
              { src: '/logos/p56.webp', fit: 'object-cover' },
              { src: '/logos/p58.webp', fit: 'object-contain ring-1 ring-gray-100' },
            ].map((logo, i) => (
              <img
                key={logo.src}
                src={logo.src}
                alt=""
                style={delay(active, 750 + i * 120)}
                className={`h-9 w-9 rounded-lg transition-[opacity,transform] duration-500 ${EASE_POP} motion-reduce:transition-none ${logo.fit} ${
                  active ? 'scale-100 opacity-100' : 'scale-[0.6] opacity-0'
                }`}
              />
            ))}
          </div>
          <div className="border-t border-gray-100 py-1.5 text-center text-[11px] font-bold text-[#06C755]">看今日菜單</div>
        </div>
      </div>
    </div>
  );
};

/** 02：點餐頁選餐 —— 第一家的「＋」被按下去變成紅色打勾，底下的結帳列滑出來 */
const MenuMock: React.FC<{ active: boolean }> = ({ active }) => {
  const [picked, setPicked] = useState(false);
  useEffect(() => {
    if (!active) return;
    const t = window.setTimeout(() => setPicked(true), 650);
    return () => window.clearTimeout(t);
  }, [active]);

  const icon = `absolute h-3.5 w-3.5 transition-[opacity,transform] duration-200 motion-reduce:transition-none`;

  return (
    <div aria-hidden="true" className="w-full max-w-[15rem] rotate-2 overflow-hidden rounded-2xl bg-white shadow-xl transition-transform duration-500 group-hover:rotate-0">
      <div className="space-y-2 p-3">
        {[
          { logo: '/logos/p54.webp', name: '上野烤肉飯', pick: true },
          { logo: '/logos/p56.webp', name: '青食光輕食沙拉', pick: false },
          { logo: '/logos/p61.webp', name: '泰麥莉泰式便當', pick: false },
        ].map((item) => {
          const added = item.pick && picked;
          return (
            <div key={item.name} className="flex items-center gap-2.5">
              <img src={item.logo} alt="" className="h-10 w-10 rounded-xl object-cover ring-1 ring-gray-100" />
              <div className="flex-1">
                <div className="text-xs font-bold text-gray-800">{item.name}</div>
                <div className="mt-1 inline-block rounded bg-brand-yellow/30 px-1.5 text-[10px] font-bold text-brand-red-deep">店內價</div>
              </div>
              <span
                className={`relative flex h-6 w-6 items-center justify-center rounded-full transition-colors duration-200 ${
                  added ? 'animate-pop bg-brand-red text-white motion-reduce:animate-none' : 'bg-gray-100 text-gray-500'
                }`}
              >
                <Plus className={`${icon} ${added ? 'rotate-45 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'}`} />
                {item.pick && (
                  <Check className={`${icon} delay-100 ${added ? 'rotate-0 scale-100 opacity-100' : '-rotate-45 scale-0 opacity-0'}`} />
                )}
              </span>
            </div>
          );
        })}
      </div>
      {/* 高度從 0 長出來：grid 的 0fr→1fr 可以做 transition，height: auto 不行 */}
      <div
        className={`grid transition-[grid-template-rows] duration-[400ms] ${EASE_OUT} motion-reduce:transition-none ${
          picked ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
        style={delay(picked, 250)}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="flex items-center justify-between bg-brand-red px-3 py-2 text-white">
            <span className="flex items-center gap-1.5 text-xs font-bold"><ShoppingBag className="h-3.5 w-3.5" />已選 1 份</span>
            <span className="rounded-md bg-white/20 px-2 py-0.5 text-[11px] font-bold">去結帳</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/** 03：取餐碼票券 —— 像出單機一樣由上往下印出來，印完綠色打勾彈出 */
const TicketMock: React.FC<{ active: boolean }> = ({ active }) => {
  /* 印完要把 clip-path 拿掉：撕線兩端的半圓有一半在票券外面，一直裁著左邊那顆會整個不見 */
  const [printed, setPrinted] = useState(false);
  useEffect(() => {
    if (!active) return;
    const t = window.setTimeout(() => setPrinted(true), 900);
    return () => window.clearTimeout(t);
  }, [active]);
  const clip = printed ? '' : active ? '[clip-path:inset(0_0_0_0)]' : '[clip-path:inset(0_0_100%_0)]';

  return (
  <div aria-hidden="true" className="relative w-full max-w-[14rem] -rotate-2 transition-transform duration-500 group-hover:rotate-0">
    {/* 陰影放外層：內層在「印」的時候用 clip-path 裁切，陰影放內層會被一起裁掉 */}
    <div
      className={`rounded-2xl transition-shadow duration-300 motion-reduce:transition-none ${active ? 'shadow-xl' : 'shadow-none'}`}
      style={delay(active, 650)}
    >
      <div
        className={`rounded-2xl bg-white transition-[opacity,transform,clip-path] duration-[800ms] ${EASE_OUT} motion-reduce:transition-none ${
          active ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
        } ${clip}`}
      >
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
    </div>
    <span
      style={delay(active, 850)}
      className={`absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#06C755] text-white shadow-lg ring-4 ring-white transition-transform duration-500 ${EASE_POP} motion-reduce:transition-none ${
        active ? 'rotate-0 scale-100' : '-rotate-[30deg] scale-0'
      }`}
    >
      <Check className="h-5 w-5" strokeWidth={3} />
    </span>
  </div>
  );
};

export default HowItWorks;
