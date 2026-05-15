import HighlightTag from "@/components/HighlightTag";

const highlights = [
  {
    label: "AI 产品 0-1 落地",
    description:
      "主导智保平台、养车助手等 AI 产品从场景评估到规模化上线全流程",
  },
  {
    label: "多 Agent 架构设计",
    description:
      "设计保险续费场景多 Agent 协作架构，触达覆盖率从 35% 提升至 92%",
  },
  {
    label: "数据指标体系搭建",
    description:
      "构建从技术指标到业务指标的全链路评估体系，已在多个 AI 场景验证有效",
  },
  {
    label: "产品 + 运营复合背景",
    description:
      "10 年经验横跨产品设计与运营落地，具备从规划到增长的完整能力",
  },
  {
    label: "自研 AI 效率工具",
    description:
      "独立开发 AI 日报工具、数据看板、PRD 编写 skill，并在公司推广应用",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--background)" }}>
      {/* 垂直网格线装饰 */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="max-w-7xl mx-auto h-full px-6 md:px-10 flex">
          <div className="flex-1 border-l border-[#1A1A1A]/[0.04]" />
          <div className="flex-1 border-l border-[#1A1A1A]/[0.04]" />
          <div className="flex-1 border-l border-[#1A1A1A]/[0.04] hidden md:block" />
          <div className="flex-1 border-l border-[#1A1A1A]/[0.04] hidden md:block" />
          <div className="border-r border-[#1A1A1A]/[0.04]" />
        </div>
      </div>

      {/* 主内容 */}
      <main className="flex-1 relative z-10">
        {/* Hero 区域 */}
        <section className="max-w-7xl mx-auto px-6 md:px-10 pt-20 md:pt-32 pb-16 md:pb-24">
          {/* 顶部小标签 */}
          <div className="animate-fade-in-up">
            <span
              className="inline-block text-[10px] tracking-[0.3em] uppercase text-[#1A1A1A]/30 mb-10 md:mb-14"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              AI Product Manager — Portfolio
            </span>
          </div>

          <div className="flex flex-col md:flex-row items-start gap-12 md:gap-20">
            {/* 左侧：标题区 */}
            <div className="flex-1 animate-fade-in-up animate-delay-200">
              <h1
                className="text-5xl md:text-7xl lg:text-[5.5rem] font-medium text-[#1A1A1A] leading-[1.05] tracking-[-0.02em]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                柳怡
              </h1>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-8 h-[1px] bg-[#D4AF37]" />
                <span
                  className="text-xs tracking-[0.15em] uppercase text-[#1A1A1A]/40"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  AI 产品经理
                </span>
              </div>
              <p
                className="mt-8 text-sm text-[#1A1A1A]/45 leading-[1.8] max-w-sm"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                10 年产品实战经验。专注 AI 产品从 0 到 1 落地，擅长多 Agent 架构设计与数据指标体系搭建。
              </p>
            </div>

            {/* 右侧：照片 */}
            <div className="shrink-0 animate-fade-in-up animate-delay-400">
              <div className="w-56 h-72 md:w-64 md:h-80 overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.08)]">
                <img
                  src="/avatar-v6.png"
                  alt="柳怡"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 分隔线 - 金色 */}
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="border-t border-[#D4AF37]/20" />
        </div>

        {/* 数据 + 亮点 */}
        <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
          <div className="flex flex-col md:flex-row gap-16 md:gap-24">
            {/* 左侧：数据亮点 */}
            <div className="flex gap-16 animate-fade-in-up animate-delay-600">
              <div>
                <span
                  className="text-5xl md:text-6xl font-medium text-[#1A1A1A] tracking-[-0.02em]"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  5+
                </span>
                <p
                  className="text-[10px] text-[#1A1A1A]/35 mt-3 tracking-[0.15em] uppercase"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  AI 产品从 0 到 1
                </p>
              </div>
              <div>
                <span
                  className="text-5xl md:text-6xl font-medium text-[#1A1A1A] tracking-[-0.02em]"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  10
                </span>
                <p
                  className="text-[10px] text-[#1A1A1A]/35 mt-3 tracking-[0.15em] uppercase"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  年产品经验
                </p>
              </div>
            </div>

            {/* 右侧：亮点标签 */}
            <div className="flex-1 flex flex-col gap-0 max-w-md animate-fade-in-up animate-delay-800">
              <span
                className="text-[10px] tracking-[0.3em] uppercase text-[#1A1A1A]/25 mb-6"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                Core Strengths
              </span>
              {highlights.map((item) => (
                <HighlightTag
                  key={item.label}
                  label={item.label}
                  description={item.description}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 底部导航 */}
      <footer className="w-full border-t border-[#1A1A1A]/[0.06] relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-6 flex items-center justify-center gap-8">
          <a
            href="/experience"
            className="text-[11px] tracking-[0.2em] uppercase text-[#1A1A1A]/35 hover:text-[#D4AF37] transition-colors duration-500"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            经历
          </a>
          <span className="text-[#D4AF37]/30">·</span>
          <a
            href="/works"
            className="text-[11px] tracking-[0.2em] uppercase text-[#1A1A1A]/35 hover:text-[#D4AF37] transition-colors duration-500"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            作品
          </a>
          <span className="text-[#D4AF37]/30">·</span>
          <a
            href="/contact"
            className="text-[11px] tracking-[0.2em] uppercase text-[#1A1A1A]/35 hover:text-[#D4AF37] transition-colors duration-500"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            联系
          </a>
        </div>
      </footer>
    </div>
  );
}
