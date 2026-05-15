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
    <div className="min-h-screen bg-[#f5f0eb] flex flex-col">
      {/* 顶部导航 */}
      <header className="w-full border-b border-black/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex items-center justify-between">
          <span className="text-sm font-semibold tracking-wide text-black/80">柳怡</span>
          <nav className="flex items-center gap-6">
            <a href="/experience" className="text-xs tracking-[0.12em] uppercase text-black/45 hover:text-black transition-colors">
              经历
            </a>
            <a href="/works" className="text-xs tracking-[0.12em] uppercase text-black/45 hover:text-black transition-colors">
              作品
            </a>
          </nav>
          <a
            href="/contact"
            className="px-4 py-1.5 border border-black/80 text-xs tracking-[0.1em] uppercase text-black/80 hover:bg-black hover:text-white transition-all"
          >
            联系我
          </a>
        </div>
      </header>

      {/* 主内容 */}
      <main className="flex-1">
        {/* Hero 区域 */}
        <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
          <div className="flex flex-col md:flex-row items-start gap-10 md:gap-16">
            {/* 左侧：大字标题 */}
            <div className="flex-1">
              <h1
                className="text-5xl md:text-7xl lg:text-8xl font-medium text-black leading-[1.05] tracking-tight"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                AI 产品经理，<br />
                10 年产品<br />
                实战经验。
              </h1>
              <p className="mt-8 text-sm text-black/50 leading-relaxed max-w-sm">
                专注 AI 产品从 0 到 1 落地，擅长多 Agent 架构设计与数据指标体系搭建。具备产品 + 运营复合背景。
              </p>
            </div>

            {/* 右侧：照片 */}
            <div className="shrink-0">
              <div className="w-56 h-72 md:w-64 md:h-80 rounded-xl overflow-hidden shadow-lg">
                <img
                  src="/avatar-v4.png"
                  alt="柳怡"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 分隔线 */}
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="border-t border-black/10" />
        </div>

        {/* 数据 + 亮点 */}
        <section className="max-w-7xl mx-auto px-6 md:px-10 py-16">
          <div className="flex flex-col md:flex-row gap-16">
            {/* 左侧：数据亮点 */}
            <div className="flex gap-12">
              <div>
                <span
                  className="text-4xl md:text-5xl font-medium text-black"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  5+
                </span>
                <p className="text-[11px] text-black/40 mt-2 tracking-wide uppercase">AI 产品从 0 到 1</p>
              </div>
              <div>
                <span
                  className="text-4xl md:text-5xl font-medium text-black"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  10
                </span>
                <p className="text-[11px] text-black/40 mt-2 tracking-wide uppercase">年产品经验</p>
              </div>
            </div>

            {/* 右侧：亮点标签 */}
            <div className="flex-1 flex flex-col gap-1 max-w-md">
              <span className="text-[10px] tracking-[0.2em] uppercase text-black/30 mb-3">核心能力</span>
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
      <footer className="w-full border-t border-black/10">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-6 flex items-center justify-center gap-8">
          <a href="/experience" className="text-xs tracking-[0.15em] uppercase text-black/50 hover:text-black transition-colors">
            经历
          </a>
          <span className="text-black/20">/</span>
          <a href="/works" className="text-xs tracking-[0.15em] uppercase text-black/50 hover:text-black transition-colors">
            作品
          </a>
          <span className="text-black/20">/</span>
          <a href="/contact" className="text-xs tracking-[0.15em] uppercase text-black/50 hover:text-black transition-colors">
            联系
          </a>
        </div>
      </footer>
    </div>
  );
}
