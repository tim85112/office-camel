import React from 'react';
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

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section id="hero" className="relative pt-24 pb-14 md:pt-28 md:pb-20 overflow-hidden bg-brand-beige/30">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-yellow/20 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-brand-red/10 rounded-full blur-3xl opacity-50"></div>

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

            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              不需揪團、不用找零錢。一人就能點，
              <br className="hidden sm:block" />
              免運費、全程保溫箱直送大樓一樓。
            </p>

            <button
              onClick={() => onNavigate('buildingSelection')}
              className="group inline-flex items-center justify-center bg-brand-red text-white px-9 py-4 rounded-xl text-lg font-bold shadow-lg hover:bg-red-700 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
            >
              立即點餐
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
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
