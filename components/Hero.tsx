import React, { useEffect, useRef } from 'react';
import { ArrowRight, Building2, Store, Truck } from 'lucide-react';
import { LINKS } from '../constants';
import type { Page } from '../types';
import RisingArrow from './RisingArrow';
import CountUp from './CountUp';
import { BlurInChars, charCount } from './BlurInText';

/* 標題四段，後一段的逐字延遲接著前一段 */
const H1 = ['用', '「店內價」', '吃午餐，', '剩下的錢拿來買咖啡。'] as const;
const H1_START = H1.map((_, i) => H1.slice(0, i).reduce((n, t) => n + charCount(t), 0));

interface HeroProps {
  onNavigate: (page: Page) => void;
}

/** rising：數字後面接攀升箭頭（取代原本的「+」），螢幕報讀改念「以上」 */
const STATS: { value: string; label: string; rising?: boolean }[] = [
  { value: '3,000', label: '位商辦會員在用', rising: true },
  { value: '$0', label: '運費・低消・平台費' },
  { value: '70', label: '合作餐廳，天天換菜單', rising: true },
];

const chipClass =
  'inline-flex items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-red/40 hover:text-brand-red hover:shadow-md sm:gap-2 sm:px-4';

/** 首屏捲出畫面就在 section 掛 data-paused，讓極光和按鈕停下來（CSS 在 index.css） */
function usePauseWhenOffscreen(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([entry]) => {
      el.toggleAttribute('data-paused', !entry.isIntersecting);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const sectionRef = useRef<HTMLElement>(null);
  usePauseWhenOffscreen(sectionRef);

  return (
    <section ref={sectionRef} id="hero" className="relative pt-24 pb-14 md:pt-28 md:pb-20 overflow-hidden bg-brand-beige/30">
      {/* 右上角極光（12/23 他挑的 E），取代原本兩團模糊色塊 */}
      <div className="hero-aurora" aria-hidden="true"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left: the promise */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white text-brand-red font-medium text-sm mb-6 border border-brand-red/30 shadow-sm">
              <span className="flex h-2 w-2 relative mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-red"></span>
              </span>
              台中商辦午餐救星
            </div>

            {/* 逐字浮現＋「店內價」底下的黃色螢光筆從左畫過去（12/23 第一輪動畫） */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
              <BlurInChars text={H1[0]} start={H1_START[0]} />
              <span className="text-brand-red relative whitespace-nowrap">
                <span className="relative z-10"><BlurInChars text={H1[1]} start={H1_START[1]} /></span>
                <span className="absolute bottom-2 left-0 w-full h-3 bg-brand-yellow/60 -z-10 transform -rotate-2 animate-highlight-draw motion-reduce:animate-none"></span>
              </span>
              <BlurInChars text={H1[2]} start={H1_START[2]} />
              <br />
              <BlurInChars text={H1[3]} start={H1_START[3]} />
            </h1>

            <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              不需揪團、不用找零錢。一人就能點，
              <br className="hidden sm:block" />
              免運費、全程保溫箱直送大樓一樓。
            </p>

            {/* 流動漸層按鈕（12/23 他挑的 G）：外框會閃到黃，字底下只在紅↔橘流動，白字才一直看得清楚 */}
            <button
              onClick={() => onNavigate('buildingSelection')}
              className="hero-flow group inline-flex rounded-2xl p-[3px] shadow-[0_12px_30px_-10px_rgba(228,106,47,0.7)] hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-10px_rgba(228,106,47,0.85)] transition-[transform,box-shadow] duration-200"
            >
              <span className="hero-flow-inner inline-flex items-center justify-center rounded-[13px] px-[34px] py-[14px] text-lg font-bold text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.25)]">
                立即點餐
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>

            <div className="mt-7 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-3 sm:justify-center lg:justify-start">
              <button onClick={() => onNavigate('buildingIntake')} className={chipClass}>
                <Building2 className="h-4 w-4" />
                公司合作
              </button>
              <a href={LINKS.restaurantLine} target="_blank" rel="noopener noreferrer" className={chipClass}>
                <Store className="h-4 w-4" />
                餐廳合作
              </a>
              <a href={LINKS.logisticsLine} target="_blank" rel="noopener noreferrer" className={chipClass}>
                <Truck className="h-4 w-4" />
                配送夥伴
              </a>
            </div>
          </div>

          {/* Right: what it actually looks like */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/5">
              <img
                src="/showcase/hero-pickup.webp"
                width="1080"
                height="900"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                alt="配送員在商辦大樓一樓取餐處，桌上放著標有取餐碼的保溫袋，同仁前來領餐"
                className="w-full h-[320px] sm:h-[420px] lg:h-[480px] object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Proof strip */}
        <dl className="mt-12 grid grid-cols-1 sm:grid-cols-3 rounded-2xl bg-white shadow-lg ring-1 ring-black/5 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
          {STATS.map((stat, idx) => (
            <div key={stat.label} className="px-6 py-5 sm:py-6 text-center">
              <dt className="flex items-center justify-center text-3xl font-extrabold text-brand-red">
                {stat.rising ? <CountUp value={stat.value} delayMs={idx * 150} /> : stat.value}
                {stat.rising && (
                  <>
                    <span className="sr-only">以上</span>
                    <RisingArrow delayMs={idx * 350} />
                  </>
                )}
              </dt>
              <dd className="mt-1 text-sm text-gray-600">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Hero;
