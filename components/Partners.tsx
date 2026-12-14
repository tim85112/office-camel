import React from 'react';
import { PARTNER_CATEGORIES } from '../constants';
import type { Partner } from '../constants';
import Reveal from './Reveal';

/**
 * 品牌牆
 *
 * 原本是分類＋格子：每家 logo 風格、底色、比例都不一樣，排成方陣就顯得雜，
 * 還有幾格沒有 logo 只放字。改成三排反向滾動的跑馬燈：
 * - 會動的東西眼睛先看到，「很多家」的感覺比格子強
 * - 每格同尺寸大白卡、logo 只吃中間，風格差異被吃掉
 * - 沒 logo 的店不進跑馬燈（只放字的格子最破壞質感）
 * 新增店家照舊只要改 constants.ts 的 PARTNER_CATEGORIES，這裡自動分三排。
 */

const ROW_SECONDS = [70, 82, 76];

const Partners: React.FC = () => {
  const withLogo = PARTNER_CATEGORIES.flatMap((c) => c.partners).filter((p) => p.logo);
  // 輪流發牌分三排，讓每排都混到不同分類
  const rows: Partner[][] = [[], [], []];
  withLogo.forEach((p, i) => rows[i % 3].push(p));

  return (
    <section id="partners" className="relative overflow-hidden bg-gradient-to-b from-brand-cream to-brand-beige/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12 text-center md:mb-16">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-brand-red">BRAND WALL</p>
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">精選合作夥伴</h2>
            <div className="mt-6 flex items-end justify-center gap-3">
              <span className="bg-gradient-to-b from-brand-red-mid to-brand-red-deep bg-clip-text text-7xl font-black leading-none text-transparent md:text-8xl">70</span>
              <span className="pb-2 text-left text-lg font-bold leading-tight text-gray-700 md:text-xl">
                家以上
                <br />
                合作餐廳
              </span>
            </div>
            <p className="mt-4 text-lg text-gray-600">從巷弄小店到連鎖品牌，每天換菜單。</p>

            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {PARTNER_CATEGORIES.map((c) => (
                <span key={c.label} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-sm font-bold text-gray-700 shadow-sm ring-1 ring-black/5">
                  <c.icon className="h-4 w-4 text-brand-red" />
                  {c.label}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* 跑馬燈：滿版寬，左右淡出 */}
      <Reveal delay={80}>
        <div className="[mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] motion-reduce:[mask-image:none]">
          {rows.map((row, i) => (
            <div key={i} className="group/row overflow-hidden py-2.5 motion-reduce:overflow-x-auto md:py-3">
              <ul
                style={{ animationDuration: `${ROW_SECONDS[i]}s`, animationDirection: i % 2 ? 'reverse' : 'normal' }}
                className="flex w-max gap-4 pb-4 animate-marquee group-hover/row:[animation-play-state:paused] motion-reduce:animate-none md:gap-5"
              >
                {[...row, ...row].map((p, j) => (
                  <li key={p.name + j} aria-hidden={j >= row.length ? true : undefined}>
                    <LogoTile partner={p} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal delay={120}>
          <div className="relative mt-16 flex flex-col items-center justify-between overflow-hidden rounded-3xl bg-brand-ink p-8 text-center shadow-[0_30px_60px_-25px_rgba(42,28,21,0.6)] md:flex-row md:p-12 md:text-left">
            <div aria-hidden="true" className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-brand-red/40 blur-3xl"></div>
            <div aria-hidden="true" className="absolute -bottom-24 left-10 h-56 w-56 rounded-full bg-brand-yellow/15 blur-3xl"></div>
            <div className="relative z-10 mb-8 md:mb-0">
              <h3 className="mb-2 text-2xl font-bold text-white md:text-3xl">您也是餐廳老闆嗎？</h3>
              <p className="text-white/60">加入商辦駝獸，立即解決外送人力與抽成問題。</p>
            </div>
            <div className="relative z-10">
              <a
                href="https://lin.ee/W9liNZZ"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-xl bg-brand-yellow px-8 py-4 text-lg font-bold text-brand-ink shadow-[0_10px_30px_-8px_rgba(253,201,57,0.6)] transition-all hover:-translate-y-0.5"
              >
                免費申請合作
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

/** 同尺寸白卡；自帶底色的 logo 填滿、乾淨標誌置中留白 */
const LogoTile: React.FC<{ partner: Partner }> = ({ partner }) => (
  <div
    title={partner.name}
    className="h-24 w-24 overflow-hidden rounded-3xl bg-white shadow-[0_8px_24px_-10px_rgba(42,28,21,0.25)] ring-1 ring-black/5 transition-transform duration-300 hover:-translate-y-1 hover:scale-105 md:h-32 md:w-32"
  >
    <img
      src={partner.logo}
      alt={partner.name}
      loading="lazy"
      decoding="async"
      className={partner.fit === 'cover' ? 'h-full w-full object-cover' : 'h-full w-full object-contain p-3 md:p-4'}
    />
  </div>
);

export default Partners;
