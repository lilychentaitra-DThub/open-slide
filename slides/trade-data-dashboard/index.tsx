import { useEffect, useState, type ReactNode } from 'react';
import type { DesignSystem, Page, SlideMeta, SlideTransition } from '@open-slide/core';
import { Step, Steps, useSlidePageNumber } from '@open-slide/core';
import qrcode from './assets/qrcode.png';

export const design: DesignSystem = {
  palette: { bg: '#fbfaf7', text: '#14233c', accent: '#1a56db' },
  fonts: {
    display: '"Noto Sans TC", "PingFang TC", "Microsoft JhengHei", system-ui, sans-serif',
    body: '"Noto Sans TC", "PingFang TC", "Microsoft JhengHei", system-ui, sans-serif',
  },
  typeScale: { hero: 132, body: 38 },
  radius: 20,
};

const muted = '#5f6b7d';
const line = '#e6e3da';
const accentSoft = '#e9effc';
const white = '#ffffff';

const EASE_OUT = 'cubic-bezier(0, 0, 0.2, 1)';
const EASE_IN = 'cubic-bezier(0.4, 0, 1, 1)';

// RISE — house transition for the whole deck.
export const transition: SlideTransition = {
  duration: 200,
  exit: {
    duration: 140,
    easing: EASE_IN,
    keyframes: [
      { opacity: 1, transform: 'translateY(0)' },
      { opacity: 0, transform: 'translateY(-4px)' },
    ],
  },
  enter: {
    duration: 200,
    delay: 80,
    easing: EASE_OUT,
    keyframes: [
      { opacity: 0, transform: 'translateY(6px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ],
  },
};

const ANIM_CSS = `
@keyframes tddUp { from { opacity: 0; transform: translateY(26px); } to { opacity: 1; transform: translateY(0); } }
@keyframes tddPop { from { opacity: 0; transform: scale(0.94); } to { opacity: 1; transform: scale(1); } }
@keyframes tddDraw { from { stroke-dashoffset: 2400; } to { stroke-dashoffset: 0; } }
@keyframes tddFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
@keyframes tddPulse { 0%, 100% { box-shadow: 0 0 0 0 rgba(26, 86, 219, 0.30); } 50% { box-shadow: 0 0 0 20px rgba(26, 86, 219, 0); } }
.tdd-up { animation: tddUp 0.6s cubic-bezier(0, 0, 0.2, 1) both; }
.tdd-pop { animation: tddPop 0.5s cubic-bezier(0, 0, 0.2, 1) both; }
.tdd-draw { stroke-dasharray: 2400; animation: tddDraw 1.6s cubic-bezier(0, 0, 0.2, 1) 0.3s both; }
.tdd-float { animation: tddFloat 4s ease-in-out infinite; }
.tdd-pulse { animation: tddPulse 2.4s ease-out infinite; }
@media (prefers-reduced-motion: reduce) {
  .tdd-up, .tdd-pop, .tdd-draw, .tdd-float, .tdd-pulse { animation: none; }
  .tdd-draw { stroke-dasharray: none; }
}
`;

const fill = {
  width: '100%',
  height: '100%',
  fontFamily: 'var(--osd-font-body)',
  background: 'var(--osd-bg)',
  color: 'var(--osd-text)',
  position: 'relative',
  overflow: 'hidden',
} as const;

const Footer = () => {
  const { current, total } = useSlidePageNumber();
  return (
    <div
      style={{
        position: 'absolute',
        left: 120,
        right: 120,
        bottom: 44,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: 22,
        color: muted,
        letterSpacing: '0.06em',
      }}
    >
      <span>企業進出口數據看板 · TAITRA 外貿協會</span>
      <span>
        {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>
    </div>
  );
};

const Eyebrow = ({ children, delay = 0 }: { children: string; delay?: number }) => (
  <div
    className="tdd-up"
    style={{
      fontSize: 26,
      fontWeight: 700,
      color: 'var(--osd-accent)',
      letterSpacing: '0.22em',
      animationDelay: `${delay}ms`,
    }}
  >
    {children}
  </div>
);

const Heading = ({ children, delay = 80 }: { children: string; delay?: number }) => (
  <h2
    className="tdd-up"
    style={{
      fontFamily: 'var(--osd-font-display)',
      fontSize: 72,
      fontWeight: 900,
      margin: '20px 0 0',
      lineHeight: 1.2,
      animationDelay: `${delay}ms`,
    }}
  >
    {children}
  </h2>
);

/* ───────────────────────── 1 · Cover ───────────────────────── */

const Cover: Page = () => (
  <div style={{ ...fill, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 160px' }}>
    <style>{ANIM_CSS}</style>
    <svg
      viewBox="0 0 1920 1080"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
    >
      <path
        className="tdd-draw"
        d="M -20 920 C 300 900, 480 820, 700 800 S 1100 720, 1320 600 S 1700 420, 1960 330"
        fill="none"
        stroke="var(--osd-accent)"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.35"
      />
      <circle cx="700" cy="800" r="11" fill="var(--osd-accent)" opacity="0.45" className="tdd-float" />
      <circle cx="1320" cy="600" r="11" fill="var(--osd-accent)" opacity="0.45" className="tdd-float" style={{ animationDelay: '1s' }} />
      <circle cx="1700" cy="430" r="11" fill="var(--osd-accent)" opacity="0.45" className="tdd-float" style={{ animationDelay: '2s' }} />
    </svg>
    <Eyebrow>TAITRA 外貿協會 · 貿易數據營養套餐</Eyebrow>
    <h1
      className="tdd-up"
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 'var(--osd-size-hero)',
        fontWeight: 900,
        margin: '36px 0',
        lineHeight: 1.1,
        animationDelay: '120ms',
      }}
    >
      企業進出口數據看板
    </h1>
    <p
      className="tdd-up"
      style={{ fontSize: 44, color: muted, margin: 0, animationDelay: '240ms' }}
    >
      用數據洞察全球，讓企業決策領先一步
    </p>
    <div className="tdd-up" style={{ display: 'flex', gap: 24, marginTop: 64, animationDelay: '380ms' }}>
      <CoverChip label="NT$999 / 一年" />
      <CoverChip label="政府補助方案" />
      <CoverChip label="限量 300 家" />
    </div>
  </div>
);

const CoverChip = ({ label }: { label: string }) => (
  <span
    style={{
      fontSize: 28,
      fontWeight: 700,
      color: 'var(--osd-accent)',
      background: accentSoft,
      border: `2px solid var(--osd-accent)`,
      borderRadius: 999,
      padding: '14px 36px',
    }}
  >
    {label}
  </span>
);

// SETTLE — cover-grade entrance.
Cover.transition = {
  duration: 280,
  exit: {
    duration: 160,
    easing: EASE_IN,
    keyframes: [
      { opacity: 1, transform: 'translateY(0)' },
      { opacity: 0, transform: 'translateY(-6px)' },
    ],
  },
  enter: {
    duration: 280,
    delay: 100,
    easing: EASE_OUT,
    keyframes: [
      { opacity: 0, transform: 'translateY(12px)', filter: 'blur(4px)' },
      { opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' },
    ],
  },
};

/* ───────────────────────── 2 · 痛點 ───────────────────────── */

const PainCard = ({ num, title, desc, delay }: { num: string; title: string; desc: string; delay: number }) => (
  <div
    className="tdd-up"
    style={{
      flex: 1,
      background: white,
      border: `1px solid ${line}`,
      borderRadius: 'var(--osd-radius)',
      padding: '48px 44px',
      boxShadow: '0 6px 24px rgba(20, 35, 60, 0.06)',
      animationDelay: `${delay}ms`,
    }}
  >
    <div style={{ fontSize: 30, fontWeight: 800, color: 'var(--osd-accent)', letterSpacing: '0.1em' }}>{num}</div>
    <div style={{ fontSize: 40, fontWeight: 800, marginTop: 20, lineHeight: 1.3 }}>{title}</div>
    <p style={{ fontSize: 30, color: muted, lineHeight: 1.6, marginTop: 20, marginBottom: 0 }}>{desc}</p>
  </div>
);

const Pain: Page = () => (
  <div style={{ ...fill, padding: '120px 120px 0' }}>
    <style>{ANIM_CSS}</style>
    <Eyebrow>中小企業的共同難題</Eyebrow>
    <Heading>拓銷海外，您是否也遇到這些困境？</Heading>
    <div style={{ display: 'flex', gap: 40, marginTop: 80 }}>
      <PainCard
        num="01"
        title="靠經驗猜市場"
        desc="該進哪個國家、何時進場，多半仰賴直覺與口耳相傳"
        delay={200}
      />
      <PainCard
        num="02"
        title="情報昂貴又過時"
        desc="市場研究報告動輒數萬元，拿到手往往已是去年的數字"
        delay={340}
      />
      <PainCard
        num="03"
        title="數據分散難解讀"
        desc="海關統計查得到卻看不懂，缺乏時間與人力整理分析"
        delay={480}
      />
    </div>
    <Footer />
  </div>
);

/* ───────────────────────── 3 · 解方（章節頁） ───────────────────────── */

const Solution: Page = () => (
  <div style={{ ...fill, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '0 200px' }}>
    <style>{ANIM_CSS}</style>
    <Eyebrow>我們的解決方案</Eyebrow>
    <h2
      className="tdd-up"
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 96,
        fontWeight: 900,
        lineHeight: 1.25,
        margin: '40px 0 0',
        animationDelay: '140ms',
      }}
    >
      一座專屬於您企業的
      <br />
      <span style={{ color: 'var(--osd-accent)' }}>進出口數據看板</span>
    </h2>
    <p className="tdd-up" style={{ fontSize: 38, color: muted, marginTop: 48, lineHeight: 1.6, animationDelay: '300ms' }}>
      依您的產品與 HS Code 客製，把官方貿易統計變成一眼能懂的市場情報
    </p>
    <Footer />
  </div>
);

// BREATH — single section break of the deck.
Solution.transition = {
  duration: 460,
  exit: {
    duration: 180,
    easing: EASE_IN,
    keyframes: [{ opacity: 1 }, { opacity: 0 }],
  },
  enter: {
    duration: 240,
    delay: 300,
    easing: EASE_OUT,
    keyframes: [
      { opacity: 0, transform: 'translateY(8px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ],
  },
};

/* ───────────────────────── 4 · 三大服務特色 ───────────────────────── */

const FeatureCard = ({ icon, title, desc, delay }: { icon: string; title: string; desc: string; delay: number }) => (
  <div
    className="tdd-up"
    style={{
      flex: 1,
      background: white,
      border: `1px solid ${line}`,
      borderTop: `6px solid var(--osd-accent)`,
      borderRadius: 'var(--osd-radius)',
      padding: '48px 44px',
      boxShadow: '0 6px 24px rgba(20, 35, 60, 0.06)',
      animationDelay: `${delay}ms`,
    }}
  >
    <div style={{ fontSize: 64, lineHeight: 1 }}>{icon}</div>
    <div style={{ fontSize: 40, fontWeight: 800, marginTop: 28, lineHeight: 1.3 }}>{title}</div>
    <p style={{ fontSize: 30, color: muted, lineHeight: 1.6, marginTop: 18, marginBottom: 0 }}>{desc}</p>
  </div>
);

const Features: Page = () => (
  <div style={{ ...fill, padding: '120px 120px 0' }}>
    <style>{ANIM_CSS}</style>
    <Eyebrow>服務特色</Eyebrow>
    <Heading>三大特色，把數據變成決策力</Heading>
    <div style={{ display: 'flex', gap: 40, marginTop: 80 }}>
      <FeatureCard
        icon="📊"
        title="視覺化互動看板"
        desc="圖表、趨勢線與多維度比對，市場資訊一眼就懂"
        delay={200}
      />
      <FeatureCard
        icon="🎯"
        title="企業客製化"
        desc="依您的 HS Code 與產品建置，精準貼合自身業務"
        delay={340}
      />
      <FeatureCard
        icon="🔄"
        title="一年期隨時查閱"
        desc="線上互動瀏覽，每月自動更新最新數據"
        delay={480}
      />
    </div>
    <Footer />
  </div>
);

/* ───────────────────────── 5 · 看板能告訴您什麼 ───────────────────────── */

const InsightRow = ({ children }: { children: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
    <span
      style={{
        width: 16,
        height: 16,
        borderRadius: '50%',
        background: 'var(--osd-accent)',
        flexShrink: 0,
      }}
    />
    <span style={{ fontSize: 40, lineHeight: 1.5 }}>{children}</span>
  </div>
);

const Insights: Page = () => (
  <div style={{ ...fill, padding: '120px 120px 0', display: 'flex', gap: 100 }}>
    <style>{ANIM_CSS}</style>
    <div style={{ flex: 1.2 }}>
      <Eyebrow>看板能告訴您什麼</Eyebrow>
      <Heading>打開看板，市場答案就在眼前</Heading>
      <div style={{ marginTop: 72 }}>
        <Steps>
          <Step>
            <div style={{ marginBottom: 44 }}>
              <InsightRow>哪些國家正在增加進口需求</InsightRow>
            </div>
          </Step>
          <Step>
            <div style={{ marginBottom: 44 }}>
              <InsightRow>台灣出口到各國的價格趨勢</InsightRow>
            </div>
          </Step>
          <Step>
            <div style={{ marginBottom: 44 }}>
              <InsightRow>主要市場的供需變化</InsightRow>
            </div>
          </Step>
          <Step>
            <InsightRow>哪些市場值得優先開發</InsightRow>
          </Step>
        </Steps>
      </div>
    </div>
    <div style={{ flex: 0.8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 560 480" style={{ width: 560 }} className="tdd-pop">
        <rect x="40" y="280" width="80" height="160" rx="10" fill={accentSoft} />
        <rect x="160" y="220" width="80" height="220" rx="10" fill={accentSoft} />
        <rect x="280" y="150" width="80" height="290" rx="10" fill="var(--osd-accent)" opacity="0.55" />
        <rect x="400" y="60" width="80" height="380" rx="10" fill="var(--osd-accent)" />
        <path
          className="tdd-draw"
          d="M 80 260 L 200 200 L 320 120 L 440 30"
          fill="none"
          stroke="#14233c"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle cx="440" cy="30" r="12" fill="#14233c" />
      </svg>
    </div>
    <Footer />
  </div>
);

/* ───────────────────────── 6 · 官方數據公信力 ───────────────────────── */

const StatTile = ({ value, label, delay }: { value: string; label: string; delay: number }) => (
  <div
    className="tdd-pop"
    style={{
      flex: 1,
      background: white,
      border: `1px solid ${line}`,
      borderRadius: 'var(--osd-radius)',
      padding: '64px 40px',
      textAlign: 'center',
      boxShadow: '0 6px 24px rgba(20, 35, 60, 0.06)',
      animationDelay: `${delay}ms`,
    }}
  >
    <div style={{ fontSize: 84, fontWeight: 900, color: 'var(--osd-accent)', lineHeight: 1.1 }}>{value}</div>
    <div style={{ fontSize: 32, color: muted, marginTop: 24, lineHeight: 1.5 }}>{label}</div>
  </div>
);

const Credibility: Page = () => (
  <div style={{ ...fill, padding: '120px 120px 0' }}>
    <style>{ANIM_CSS}</style>
    <Eyebrow>數據來源</Eyebrow>
    <Heading>官方公信數據，每一個數字都可驗證</Heading>
    <div style={{ display: 'flex', gap: 40, marginTop: 80 }}>
      <StatTile value="關務署" label={'財政部進出口報關統計，\n官方權威來源'} delay={200} />
      <StatTile value="每月" label={'資料定期更新，\n掌握最新市場脈動'} delay={340} />
      <StatTile value="5 年" label={'完整歷史資料，\n看清長期趨勢與季節性'} delay={480} />
    </div>
    <Footer />
  </div>
);

/* ───────────────────────── 7 · 與一般 AI 工具的差異 ───────────────────────── */

const CompareRow = ({ text, good }: { text: string; good: boolean }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
    <span style={{ fontSize: 36, flexShrink: 0 }}>{good ? '✅' : '⚠️'}</span>
    <span style={{ fontSize: 33, lineHeight: 1.5, color: good ? 'var(--osd-text)' : muted }}>{text}</span>
  </div>
);

const CompareCol = ({
  title,
  highlight,
  children,
  delay,
}: {
  title: string;
  highlight: boolean;
  children: ReactNode;
  delay: number;
}) => (
  <div
    className="tdd-up"
    style={{
      flex: 1,
      background: highlight ? accentSoft : white,
      border: highlight ? `3px solid var(--osd-accent)` : `1px solid ${line}`,
      borderRadius: 'var(--osd-radius)',
      padding: '52px 56px',
      animationDelay: `${delay}ms`,
    }}
  >
    <div style={{ fontSize: 42, fontWeight: 800, color: highlight ? 'var(--osd-accent)' : muted }}>{title}</div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32, marginTop: 44 }}>{children}</div>
  </div>
);

const VsAI: Page = () => (
  <div style={{ ...fill, padding: '120px 120px 0' }}>
    <style>{ANIM_CSS}</style>
    <Eyebrow>為什麼不用 AI 生成報告就好？</Eyebrow>
    <Heading>商業決策，需要可驗證的數據</Heading>
    <div style={{ display: 'flex', gap: 40, marginTop: 72 }}>
      <CompareCol title="一般 AI 工具" highlight={false} delay={200}>
        <CompareRow good={false} text="可能產生「幻覺」數字，看似合理卻不存在" />
        <CompareRow good={false} text="來源無法查證，難以對外引用" />
        <CompareRow good={false} text="用於報價或投資判斷風險高" />
      </CompareCol>
      <CompareCol title="企業進出口數據看板" highlight delay={380}>
        <CompareRow good text="財政部關務署官方統計，數字可驗證" />
        <CompareRow good text="可作為報價與議價的實證依據" />
        <CompareRow good text="適用市場分析、內部提案與客戶溝通" />
      </CompareCol>
    </div>
    <Footer />
  </div>
);

/* ───────────────────────── 8 · 適合對象 ───────────────────────── */

const AudienceCard = ({ icon, title, delay }: { icon: string; title: string; delay: number }) => (
  <div
    className="tdd-up"
    style={{
      background: white,
      border: `1px solid ${line}`,
      borderRadius: 'var(--osd-radius)',
      padding: '44px 48px',
      display: 'flex',
      alignItems: 'center',
      gap: 36,
      boxShadow: '0 6px 24px rgba(20, 35, 60, 0.06)',
      animationDelay: `${delay}ms`,
    }}
  >
    <span style={{ fontSize: 56, lineHeight: 1 }}>{icon}</span>
    <span style={{ fontSize: 36, fontWeight: 700, lineHeight: 1.4 }}>{title}</span>
  </div>
);

const Audience: Page = () => (
  <div style={{ ...fill, padding: '120px 120px 0' }}>
    <style>{ANIM_CSS}</style>
    <Eyebrow>適合對象</Eyebrow>
    <Heading>想主動拓展海外市場的您</Heading>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36, marginTop: 72 }}>
      <AudienceCard icon="🏷️" title="擁有自有產品或品牌的企業" delay={200} />
      <AudienceCard icon="🔍" title="尋找新市場、新買主的製造商與貿易商" delay={320} />
      <AudienceCard icon="💼" title="需要制定海外報價策略的業者" delay={440} />
      <AudienceCard icon="🌏" title="想評估各國需求與價格變化的企業" delay={560} />
    </div>
    <Footer />
  </div>
);

/* ───────────────────────── 9 · 價格 ───────────────────────── */

const useCountUp = (target: number, duration = 1400) => {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let raf: number;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - t0) / duration, 1);
      setVal(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return val;
};

const PriceLine = ({ children, delay }: { children: string; delay: number }) => (
  <div className="tdd-up" style={{ display: 'flex', alignItems: 'center', gap: 24, animationDelay: `${delay}ms` }}>
    <span style={{ fontSize: 34, color: 'var(--osd-accent)', flexShrink: 0 }}>✓</span>
    <span style={{ fontSize: 34, lineHeight: 1.5 }}>{children}</span>
  </div>
);

const Price: Page = () => {
  const n = useCountUp(999);
  return (
    <div style={{ ...fill, padding: '120px 160px 0', display: 'flex', alignItems: 'center', gap: 120 }}>
      <style>{ANIM_CSS}</style>
      <div style={{ flex: 1 }}>
        <Eyebrow>政府補助 · 超值方案</Eyebrow>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 20, marginTop: 36 }}>
          <span style={{ fontSize: 56, fontWeight: 800, color: muted }}>NT$</span>
          <span
            style={{
              fontFamily: 'var(--osd-font-display)',
              fontSize: 240,
              fontWeight: 900,
              color: 'var(--osd-accent)',
              lineHeight: 1,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {n}
          </span>
          <span style={{ fontSize: 56, fontWeight: 800, color: muted }}>/ 年</span>
        </div>
        <p className="tdd-up" style={{ fontSize: 40, fontWeight: 700, marginTop: 44, animationDelay: '500ms' }}>
          <span style={{ fontSize: '36px' }}>一天不到 3 元，聘一位 24 小時在線的數據助手</span>
        </p>
      </div>
      <div style={{ flex: 0.9, display: 'flex', flexDirection: 'column', gap: 36 }}>
        <PriceLine delay={300}>企業專屬客製看板</PriceLine>
        <PriceLine delay={420}>全年線上無限次查閱</PriceLine>
        <PriceLine delay={540}>每月資料自動更新</PriceLine>
        <PriceLine delay={660}>貿協數據服務優先試用</PriceLine>
        <PriceLine delay={780}>無其他隱藏費用</PriceLine>
      </div>
      <Footer />
    </div>
  );
};

/* ───────────────────────── 10 · 服務流程 ───────────────────────── */

const FlowStep = ({ num, title, delay }: { num: number; title: string; delay: number }) => (
  <div className="tdd-pop" style={{ flex: 1, textAlign: 'center', animationDelay: `${delay}ms` }}>
    <div
      style={{
        width: 96,
        height: 96,
        borderRadius: '50%',
        background: num === 6 ? 'var(--osd-accent)' : accentSoft,
        color: num === 6 ? white : 'var(--osd-accent)',
        fontSize: 44,
        fontWeight: 900,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto',
      }}
    >
      {num}
    </div>
    <div style={{ fontSize: 32, fontWeight: 700, marginTop: 28, lineHeight: 1.4 }}>{title}</div>
  </div>
);

const FlowArrow = ({ delay }: { delay: number }) => (
  <div
    className="tdd-pop"
    style={{
      fontSize: 40,
      color: muted,
      alignSelf: 'flex-start',
      marginTop: 26,
      animationDelay: `${delay}ms`,
    }}
  >
    →
  </div>
);

const Flow: Page = () => (
  <div style={{ ...fill, padding: '120px 120px 0' }}>
    <style>{ANIM_CSS}</style>
    <Eyebrow>服務流程</Eyebrow>
    <Heading>六個步驟，看板輕鬆到手</Heading>
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginTop: 96 }}>
      <FlowStep num={1} title="線上報名" delay={200} />
      <FlowArrow delay={260} />
      <FlowStep num={2} title="資格審核" delay={320} />
      <FlowArrow delay={380} />
      <FlowStep num={3} title="通知結果" delay={440} />
      <FlowArrow delay={500} />
      <FlowStep num={4} title="完成繳費" delay={560} />
      <FlowArrow delay={620} />
      <FlowStep num={5} title="需求問卷" delay={680} />
      <FlowArrow delay={740} />
      <FlowStep num={6} title="交付看板" delay={800} />
    </div>
    <p
      className="tdd-up"
      style={{ fontSize: 32, color: muted, textAlign: 'center', marginTop: 96, animationDelay: '950ms' }}
    >
      收到需求問卷後約 20 個工作天交付初版，並享一次免費調整機會
    </p>
    <Footer />
  </div>
);

/* ───────────────────────── 11 · 申請資格 ───────────────────────── */

const CheckRow = ({ children, delay }: { children: string; delay: number }) => (
  <div
    className="tdd-up"
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 28,
      background: white,
      border: `1px solid ${line}`,
      borderRadius: 16,
      padding: '26px 40px',
      animationDelay: `${delay}ms`,
    }}
  >
    <span
      style={{
        width: 44,
        height: 44,
        borderRadius: '50%',
        background: accentSoft,
        color: 'var(--osd-accent)',
        fontSize: 28,
        fontWeight: 900,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      ✓
    </span>
    <span style={{ fontSize: 34, lineHeight: 1.45 }}>{children}</span>
  </div>
);

const Eligibility: Page = () => (
  <div style={{ ...fill, padding: '110px 160px 0' }}>
    <style>{ANIM_CSS}</style>
    <Eyebrow>申請資格</Eyebrow>
    <Heading>五個條件，快速確認您是否符合</Heading>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22, marginTop: 56 }}>
      <CheckRow delay={200}>已辦妥出進口廠商登記</CheckRow>
      <CheckRow delay={300}>申請日前 3 年內具出進口實績</CheckRow>
      <CheckRow delay={400}>受輔導之出口產品為臺灣產製</CheckRow>
      <CheckRow delay={500}>符合中小企業認定標準（資本額 1 億以下或員工未滿 200 人）</CheckRow>
      <CheckRow delay={600}>資本組成不含陸資，且符合智慧財產權相關規定</CheckRow>
    </div>
    <Footer />
  </div>
);

/* ───────────────────────── 12 · 限量倒數 ───────────────────────── */

const UrgencyTile = ({ value, label, delay }: { value: string; label: string; delay: number }) => (
  <div className="tdd-pop" style={{ flex: 1, textAlign: 'center', animationDelay: `${delay}ms` }}>
    <div
      style={{ fontFamily: 'var(--osd-font-display)', fontSize: '120px', fontWeight: 900, color: 'var(--osd-accent)', lineHeight: 1.1 }}
    >
      {value}
    </div>
    <div style={{ fontSize: 40, fontWeight: 700, marginTop: 28 }}>{label}</div>
  </div>
);

const Urgency: Page = () => (
  <div style={{ ...fill, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 160px', textAlign: 'center' }}>
    <style>{ANIM_CSS}</style>
    <div>
      <Eyebrow>名額有限</Eyebrow>
      <Heading delay={100}>本年度方案，額滿即止</Heading>
    </div>
    <div style={{ display: 'flex', gap: 80, marginTop: 100, alignItems: 'center' }}>
      <UrgencyTile value="300 家" label="年度限量名額" delay={260} />
      <div className="tdd-pop" style={{ width: 2, height: 220, background: line, animationDelay: '320ms' }} />
      <UrgencyTile value="115 / 9 / 30" label="受理截止（或經費用罄為止）" delay={400} />
    </div>
    <Footer />
  </div>
);

/* ───────────────────────── 13 · CTA ───────────────────────── */

const ContactLine = ({ label, value }: { label: string; value: string }) => (
  <div style={{ display: 'flex', gap: 28, fontSize: 32, lineHeight: 1.6 }}>
    <span style={{ color: muted, flexShrink: 0, fontWeight: 700 }}>{label}</span>
    <span style={{ color: 'var(--osd-text)' }}>{value}</span>
  </div>
);

const Closing: Page = () => (
  <div style={{ ...fill, padding: '140px 160px 0', display: 'flex', alignItems: 'center', gap: 120 }}>
    <style>{ANIM_CSS}</style>
    <div style={{ flex: 1.3 }}>
      <Eyebrow>立即行動</Eyebrow>
      <h2
        className="tdd-up"
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 88,
          fontWeight: 900,
          lineHeight: 1.25,
          margin: '28px 0 0',
          animationDelay: '120ms',
        }}
      >
        從數據看見市場，
        <br />
        讓市場<span style={{ color: 'var(--osd-accent)' }}>看見你</span>
      </h2>
      <div
        className="tdd-up tdd-pulse"
        style={{
          display: 'inline-block',
          background: 'var(--osd-accent)',
          color: white,
          fontSize: 40,
          fontWeight: 800,
          borderRadius: 999,
          padding: '26px 72px',
          marginTop: 64,
          animationDelay: '300ms',
        }}
      >
        立即報名 →
      </div>
      <div className="tdd-up" style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 64, animationDelay: '440ms' }}>
        <ContactLine label="專案網頁" value="itrend.taitra.org.tw/industry-insight" />
        <ContactLine label="諮詢信箱" value="tradedashboard@taitra.org.tw" />
      </div>
    </div>
    <div className="tdd-pop" style={{ flex: 0.7, textAlign: 'center', animationDelay: '380ms' }}>
      <img
        src={qrcode}
        style={{
          width: 380,
          height: 380,
          objectFit: 'contain',
          background: white,
          border: `1px solid ${line}`,
          borderRadius: 'var(--osd-radius)',
          padding: 24,
        }}
      />
      <p style={{ fontSize: 28, color: muted, marginTop: 24 }}>掃描 QR Code 前往報名頁</p>
    </div>
    <Footer />
  </div>
);

export const meta: SlideMeta = {
  title: '企業進出口數據看板 — 推廣簡報',
  createdAt: '2026-06-12T05:53:13.198Z',
};

export default [
  Cover,
  Pain,
  Solution,
  Features,
  Insights,
  Credibility,
  VsAI,
  Audience,
  Price,
  Flow,
  Eligibility,
  Urgency,
  Closing,
] satisfies Page[];
