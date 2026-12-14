import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Building2, ChevronRight, Search, X } from 'lucide-react';
import { BUILDINGS, DISTRICTS, type Building, type District } from '../constants';
import type { Page } from '../types';
import BuildingWishModal from './BuildingWishModal';

interface BuildingSelectionProps {
    onBack: () => void;
    onNavigate: (page: Page) => void;
}

type Row = Building & { district: District };

/* 舊版要先選「區」才看得到大樓 —— 但客人只知道自己大樓叫什麼，不知道我們怎麼分區。
 * 改成：已開通的直接攤開（點了就開 LINE），沒開通的照區列出來給人連署，上面一個搜尋框兩邊一起篩。 */
const ALL: Row[] = DISTRICTS.flatMap((d) =>
    BUILDINGS[d.id].map((b) => ({ ...b, district: d.id })),
);

const norm = (s: string) => s.toLowerCase().replace(/[\s()（）【】・－\-]/g, '');

const BuildingSelection: React.FC<BuildingSelectionProps> = ({ onBack, onNavigate }) => {
    const [query, setQuery] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [wishBuilding, setWishBuilding] = useState<Building | null>(null);

    const q = norm(query);
    const hits = useMemo(() => (q ? ALL.filter((b) => norm(b.name).includes(q)) : ALL), [q]);
    const opened = hits.filter((b) => b.status === 'opened' && b.lineUrl);
    const developing = hits.filter((b) => !(b.status === 'opened' && b.lineUrl));
    const openedTotal = ALL.filter((b) => b.status === 'opened' && b.lineUrl).length;

    const wish = (b: Building) => (b.slug ? setWishBuilding(b) : setShowModal(true));

    return (
        <div className="min-h-screen bg-brand-cream pb-20 pt-24">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <button
                    onClick={onBack}
                    className="mb-8 inline-flex items-center text-sm font-medium text-gray-600 transition-colors hover:text-brand-red"
                >
                    <ArrowLeft className="mr-1.5 h-4 w-4" />
                    返回首頁
                </button>

                <div className="text-center">
                    <h1 className="text-3xl font-extrabold text-gray-900 md:text-5xl">你在哪一棟商辦？</h1>
                    <p className="mt-3 text-base text-gray-700 md:text-lg">
                        已開通的大樓，點一下就能加入 LINE 開始點餐
                    </p>
                </div>

                {/* 搜尋 */}
                <div className="relative mx-auto mt-8 max-w-xl">
                    <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                    <input
                        type="search"
                        inputMode="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="輸入大樓名稱，例如：凱基"
                        aria-label="搜尋大樓"
                        className="h-14 w-full rounded-2xl border-0 bg-white pl-14 pr-12 text-base text-gray-900 shadow-sm ring-1 ring-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-red [&::-webkit-search-cancel-button]:hidden"
                    />
                    {query && (
                        <button
                            onClick={() => setQuery('')}
                            aria-label="清除搜尋"
                            className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    )}
                </div>

                {/* 已開通 */}
                {opened.length > 0 && (
                    <section className="mt-12">
                        <div className="flex items-baseline justify-between border-b border-gray-200 pb-3">
                            <h2 className="text-lg font-extrabold text-gray-900 md:text-xl">已開通</h2>
                            <span className="text-sm font-bold text-brand-red">
                                {q ? `${opened.length} 棟符合` : `${openedTotal} 棟每天在送`}
                            </span>
                        </div>

                        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                            {opened.map((b) => (
                                <li key={b.name}>
                                    <a
                                        href={b.lineUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-sm ring-1 ring-gray-200 transition-all hover:-translate-y-0.5 hover:shadow-md hover:ring-brand-red/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red md:p-5"
                                    >
                                        <p className="min-w-0 truncate text-base font-bold text-gray-900 md:text-lg">{b.name}</p>
                                        <span className="inline-flex flex-shrink-0 items-center gap-1 rounded-full bg-[#06C755] px-3.5 py-2 text-sm font-bold text-white transition-colors group-hover:bg-[#05b34c]">
                                            加 LINE 點餐
                                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                                        </span>
                                    </a>
                                </li>
                            ))}
                        </ul>

                        <ol className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-gray-600">
                            {['加入大樓官方 LINE', '網站選餐、線上付款', '中午 1F 憑碼取餐'].map((t, i) => (
                                <li key={t} className="whitespace-nowrap">
                                    <span className="mr-1 font-bold text-brand-red">{i + 1}</span>
                                    {t}
                                </li>
                            ))}
                        </ol>
                    </section>
                )}

                {/* 還沒開通 */}
                {developing.length > 0 && (
                    <section className="mt-14">
                        <div className="border-b border-gray-200 pb-3">
                            <h2 className="text-lg font-extrabold text-gray-900 md:text-xl">還沒開通？幫你的大樓連署</h2>
                            <p className="mt-1 text-sm text-gray-600">同一棟連署的人越多，越快開通</p>
                        </div>

                        <div className="mt-2 grid gap-x-10 md:grid-cols-2">
                            {DISTRICTS.map((d) => {
                                const rows = developing.filter((b) => b.district === d.id);
                                if (!rows.length) return null;
                                return (
                                    <div key={d.id} className="mt-6">
                                        <p className="text-xs font-bold tracking-wider text-brand-red">
                                            {d.name.replace(/[【】]/g, '')}
                                            <span className="ml-2 font-medium text-gray-500">{d.desc}</span>
                                        </p>
                                        <ul className="mt-2 divide-y divide-gray-200 border-y border-gray-200">
                                            {rows.map((b) => (
                                                <li key={b.name}>
                                                    <button
                                                        onClick={() => wish(b)}
                                                        className="group flex w-full items-center justify-between gap-3 py-3.5 text-left"
                                                    >
                                                        <span className="truncate text-base font-bold text-gray-800 group-hover:text-gray-900">
                                                            {b.name}
                                                        </span>
                                                        <span className="inline-flex flex-shrink-0 items-center text-sm font-bold text-brand-red">
                                                            我要連署
                                                            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                                                        </span>
                                                    </button>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                )}

                {q && hits.length === 0 && (
                    <p className="mt-12 text-center text-base text-gray-700">
                        名單上還沒有「{query.trim()}」
                    </p>
                )}

                {/* 找不到 */}
                <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-3xl bg-brand-ink px-6 py-8 text-center sm:flex-row sm:px-10 sm:text-left">
                    <div>
                        <p className="text-xl font-extrabold text-white">名單上沒有你的大樓？</p>
                        <p className="mt-1.5 text-sm text-white/70">留下大樓名稱，我們評估後主動聯絡你</p>
                    </div>
                    <button
                        onClick={() => onNavigate('buildingIntake')}
                        className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-full bg-brand-yellow px-6 py-3 text-base font-bold text-gray-900 shadow-lg transition-transform hover:scale-105"
                    >
                        申請大樓開通
                        <ArrowRight className="h-4 w-4 animate-nudge motion-reduce:animate-none" />
                    </button>
                </div>
            </div>

            {showModal && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 p-4 backdrop-blur-sm animate-in fade-in duration-200"
                    onClick={() => setShowModal(false)}
                >
                    <div
                        className="w-full max-w-sm rounded-3xl bg-white p-8 text-center shadow-2xl animate-in zoom-in-95 duration-200"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-brand-yellow/20">
                            <Building2 className="h-8 w-8 text-brand-dark" />
                        </div>
                        <h3 className="mb-4 text-2xl font-bold text-gray-900">這棟大樓還差你一票！</h3>
                        <p className="mb-8 leading-relaxed text-gray-600">
                            如有 200+ 位同事參與連署<br />即立刻為您的大樓開通配送服務！
                        </p>
                        <button
                            onClick={() => setShowModal(false)}
                            className="w-full rounded-xl bg-brand-red px-6 py-3 font-bold text-white shadow-lg transition-colors hover:bg-red-700"
                        >
                            我知道了
                        </button>
                    </div>
                </div>
            )}
            {wishBuilding?.slug && (
                <BuildingWishModal
                    buildingName={wishBuilding.name}
                    buildingSlug={wishBuilding.slug}
                    onClose={() => setWishBuilding(null)}
                />
            )}
        </div>
    );
};

export default BuildingSelection;
