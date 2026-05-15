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
    <div className="min-h-screen bg-white flex flex-col">
      {/* 主内容 */}
      <main className="flex-1 relative overflow-hidden">
        {/* 左侧竖排文字 */}
        <div className="hidden md:flex absolute left-8 top-1/2 -translate-y-1/2 z-10">
          <span
            className="text-[11px] tracking-[0.25em] uppercase text-black/30"
            style={{ writingMode: "vertical-lr" }}
          >
            AI 产品经理
          </span>
        </div>

        {/* 照片 - 右侧大图 */}
        <div className="absolute right-[8%] top-1/2 -translate-y-1/2 w-[45%] md:w-[35%] flex items-center justify-center">
          <div className="shadow-2xl">
            <img
              src="/avatar-v4.png"
              alt="柳怡"
              className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>

        {/* 左侧文字内容 */}
        <div className="relative z-10 min-h-screen flex flex-col justify-center max-w-7xl mx-auto px-6 md:px-20 py-16">
          {/* 数据亮点 */}
          <div className="flex gap-10 mb-10">
            <div>
              <span className="text-3xl md:text-4xl font-light text-black tracking-tight">5+</span>
              <p className="text-[11px] text-black/40 mt-1 tracking-wide">AI 产品从 0 到 1</p>
            </div>
            <div>
              <span className="text-3xl md:text-4xl font-light text-black tracking-tight">10</span>
              <p className="text-[11px] text-black/40 mt-1 tracking-wide">年产品经验</p>
            </div>
          </div>

          {/* 大字名字 */}
          <h1
            className="text-8xl md:text-[12rem] font-light text-black tracking-tight leading-[0.85]"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Hello
          </h1>
          <p className="mt-4 text-sm md:text-base text-black/50">
            — 我是柳怡，一名 AI 产品经理
          </p>

          {/* 亮点标签 */}
          <div className="flex flex-wrap gap-2 mt-10 max-w-md">
            {highlights.map((item) => (
              <HighlightTag
                key={item.label}
                label={item.label}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </main>

      {/* 底部导航 - 保持不动 */}
      <footer className="relative z-10 w-full border-t border-black/10 bg-white">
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
