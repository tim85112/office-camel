import animate from 'tailwindcss-animate';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './index.tsx',
    './App.tsx',
    './constants.ts',
    './siteContent.ts',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#c94625',
          yellow: '#fdc939',
          beige: '#fde8c8',
          dark: '#2d2d2d',
          // /apply（公司合作方案）用的延伸色。版型學初茶，顏色一律走自己的紅黃咖啡。
          'red-mid': '#d4542f', // 漸層亮端
          'red-deep': '#a63519', // 漸層暗端、錯誤字
          'red-light': '#f08561', // 深咖啡底上的價格與勾勾（品牌紅在深底對比不夠）
          cream: '#fffaf3', // 表單卡
          sand: '#f8f3ec', // 方案區底
          line: '#e7ddd1', // 卡片與輸入框細框
          ink: '#2a1c15', // 深咖啡：標題字、精選卡、諮詢區底
          'ink-soft': '#5b3b2b',
          'ink-deep': '#1b110c',
        },
      },
      fontFamily: {
        // 拉丁字在前、中文在後：英數走 Inter，中文自動 fallback 到 Noto Sans TC
        sans: ['Inter', '"Noto Sans TC"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        // 斜光掃過：前 1/3 個週期在走，後面留白等下一輪。
        // 不是每秒閃一次的跑馬燈，是每隔三秒才亮一次的那種。
        sheen: {
          '0%': { transform: 'translateX(-160%) skewX(-20deg)', opacity: '0' },
          '6%': { opacity: '1' },
          '30%': { transform: 'translateX(300%) skewX(-20deg)', opacity: '0' },
          '100%': { transform: 'translateX(300%) skewX(-20deg)', opacity: '0' },
        },
        // 框邊的呼吸光暈。
        // ⚠️ Tailwind 的 ring 也是用 box-shadow 實作的，這裡一旦直接寫
        // box-shadow 就會把 ring-2 整個蓋掉、紅框會在動畫期間消失（而且不報錯）。
        // 所以每一格都要自己把紅框和陰影一起畫出來。
        glow: {
          '0%, 100%': {
            boxShadow:
              '0 0 0 2px rgba(201, 70, 37, 0.35), 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 0 0 2px rgba(201, 70, 37, 0)',
          },
          '50%': {
            boxShadow:
              '0 0 0 2px rgba(201, 70, 37, 0.6), 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 0 0 8px rgba(201, 70, 37, 0.14)',
          },
        },
        // 跑馬燈：內容複製成兩份，跑到 -50% 剛好接回原點、看不出接縫。
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        // 攀升箭頭：前段停住讓人看清楚，後段加速往上衝、下一顆接上。
        // 推 -50% 剛好換成直排的第二顆（跟跑馬燈同一招），所以看不出循環接縫。
        // 箭頭往右輕彈：彈兩下、停一下
        nudge: {
          '0%, 40%, 100%': { transform: 'translateX(0)' },
          '10%, 30%': { transform: 'translateX(5px)' },
          '20%': { transform: 'translateX(1px)' },
        },
        climb: {
          '0%, 22%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-50%)' },
        },
        // 首屏標題逐字浮現：從模糊、偏下 12px 浮上來
        'blur-in': {
          '0%': { opacity: '0', transform: 'translateY(12px)', filter: 'blur(8px)' },
          '100%': { opacity: '1', transform: 'none', filter: 'blur(0)' },
        },
        // 三步驟選餐示意：按下去的那顆鈕彈一下
        pop: {
          '0%, 100%': { transform: 'scale(1)' },
          '45%': { transform: 'scale(1.3)' },
        },
        // 首屏「店內價」黃色螢光筆從左畫到右。
        // 用 clip-path 不用 scaleX：底線本身有 -rotate-2，動 transform 會把旋轉蓋掉（不報錯、只會變水平）。
        'highlight-draw': {
          '0%': { clipPath: 'inset(0 100% 0 0)' },
          '100%': { clipPath: 'inset(0 0 0 0)' },
        },
        // 比較區駝獸卡外框的流光：一大片錐形漸層繞中心轉，卡片外框那 2px 露出來的部分就是光。
        // translate 要寫在關鍵影格裡，因為動畫會整個蓋掉元素原本的 transform。
        'beam-spin': {
          '0%': { transform: 'translate(-50%, -50%) rotate(0deg)' },
          '100%': { transform: 'translate(-50%, -50%) rotate(360deg)' },
        },
      },
      animation: {
        /* 秒數在元件用 inline style 覆寫，讓每一排的 px/秒 一致 */
        marquee: 'marquee 40s linear infinite',
        sheen: 'sheen 3.2s ease-out infinite',
        glow: 'glow 2.6s ease-in-out infinite',
        nudge: 'nudge 1.8s ease-in-out infinite',
        climb: 'climb 2.2s cubic-bezier(0.65, 0, 0.35, 1) infinite',
        // 等標題「店內價」三個字浮出來之後才開始畫
        'highlight-draw': 'highlight-draw 0.7s cubic-bezier(0.65, 0, 0.35, 1) 0.45s both',
        'beam-spin': 'beam-spin 6s linear infinite',
        'blur-in': 'blur-in 0.55s cubic-bezier(0.22, 1, 0.36, 1) both',
        pop: 'pop 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [animate],
};
