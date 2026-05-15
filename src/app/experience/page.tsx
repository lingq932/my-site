const experiences = [
  {
    company: "浙江百应科技有限公司",
    role: "AI 产品经理",
    period: "2025.03 - 2026.03",
    highlights: [
      "负责 AI 外呼产品与智保平台全流程产品工作，推动话术引擎从正则匹配升级为 Prompt 工程方案",
      "主导保险续保场景落地，设计多 Agent 架构，交付成本降低 30%",
      "制定 Prompt 编写规范与标准化 SOP，推动交付模式从经验驱动转向标准化流程",
      "主导重启停滞项目，1 个月内由亏转盈，连续 2 个月毛利增长 10%+，项目 ROI 从 0.88 提升至 1.21",
    ],
  },
  {
    company: "阿里巴巴 · 汽车 BU",
    role: "产品经理",
    period: "2021.07 - 2025.01",
    highlights: [
      "主导 2 条新业务线（到家业务、商城业务）产品规划与落地，单类目订单量增长 10 倍，推动平台 GMV 增长 1.3%",
      "交付门店智能问答（RAG 知识库，覆盖 1000+ 门店，客服咨询率从 37.7% 降至 23.1%）和养车助手 2 个 AI 场景",
      "养车助手面向 C 端用户，日活提升 3.7%，GMV 提升 3.2%",
      "设计 3 层数据指标体系，推动产品落地与指标提升",
    ],
  },
];

const earlierRoles = [
  { company: "熊猫不走烘焙", role: "产品运营", period: "2020 - 2021" },
  { company: "心有灵犀科技", role: "产品运营", period: "2017 - 2019" },
  { company: "小卡科技", role: "活动运营", period: "2015 - 2017" },
];

export default function ExperiencePage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <main className="flex-1 max-w-4xl mx-auto px-6 md:px-8 py-20">
        {/* 页面标题 */}
        <h1
          className="text-5xl md:text-7xl font-light text-black tracking-tight leading-none mb-16"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          Experience
        </h1>

        {/* 主要经历 */}
        <div className="space-y-16">
          {experiences.map((exp) => (
            <div key={exp.company} className="relative pl-8 border-l-2 border-black/10">
              {/* 时间线圆点 */}
              <div className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-black" />

              <div className="mb-3">
                <h2 className="text-lg font-semibold text-black">{exp.company}</h2>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-sm text-black/60">{exp.role}</span>
                  <span className="text-xs text-black/30">|</span>
                  <span className="text-sm text-black/40">{exp.period}</span>
                </div>
              </div>

              <ul className="space-y-2.5">
                {exp.highlights.map((item, i) => (
                  <li key={i} className="text-sm text-black/60 leading-relaxed pl-4 relative before:content-['·'] before:absolute before:left-0 before:text-black/30">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 更早经历 */}
        <div className="mt-16 pt-10 border-t border-black/10">
          <h3 className="text-xs tracking-[0.2em] uppercase text-black/40 mb-6">更早经历</h3>
          <div className="flex flex-wrap gap-x-10 gap-y-3">
            {earlierRoles.map((item) => (
              <div key={item.company} className="flex items-center gap-3">
                <span className="text-sm text-black/70">{item.company}</span>
                <span className="text-xs text-black/30">{item.role}</span>
                <span className="text-xs text-black/25">{item.period}</span>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* 底部导航 */}
      <footer className="w-full border-t border-black/10 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-6 flex items-center justify-center gap-8">
          <a href="/" className="text-xs tracking-[0.15em] uppercase text-black/50 hover:text-black transition-colors">
            首页
          </a>
          <span className="text-black/20">/</span>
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
