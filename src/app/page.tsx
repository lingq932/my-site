import NavBar from "@/components/NavBar";
import ScrollReveal from "@/components/ScrollReveal";
import HighlightTag from "@/components/HighlightTag";
import EarlierRole from "@/components/EarlierRole";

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
  {
    company: "熊猫不走烘焙",
    role: "产品运营",
    period: "2020 - 2021",
    description: "从 0 到 1 搭建运营管理系统（B 端 SaaS）及配送小程序，负责盒马、支付宝等新渠道对接落地",
  },
  {
    company: "心有灵犀科技",
    role: "产品运营",
    period: "2017 - 2019",
    description: "参与车险代理人移动端 SaaS 工具从 0 到 1 搭建，覆盖 6 省上万名代理人，月均保费增长 100%",
  },
  {
    company: "小卡科技",
    role: "活动运营",
    period: "2015 - 2017",
    description: "主导平台级大型活动，大促期间日活增长 40%，累计 5 万订单、520 万营收",
  },
];

const works = [
  {
    tag: "工具",
    title: "AI 日报工具",
    description: "自研效率工具，将每日信息整理从 1 小时/天降至实时推送，已在公司范围内推广应用",
    link: "https://lingq932.github.io/ai-daily/",
    ready: true,
  },
  {
    tag: "待定",
    title: "作品二",
    description: "内容筹备中，敬请期待",
    link: null,
    ready: false,
  },
  {
    tag: "待定",
    title: "作品三",
    description: "内容筹备中，敬请期待",
    link: null,
    ready: false,
  },
];

const contactInfo = [
  {
    label: "邮箱",
    value: "lyviva1217@163.com",
    href: "mailto:lyviva1217@163.com",
  },
  {
    label: "电话",
    value: "150 6715 1217",
    href: "tel:15067151217",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <NavBar />

      {/* ===== 首页 Hero ===== */}
      <section id="hero" className="min-h-screen pt-14 bg-[#F5F0EB] overflow-hidden">
        <div className="flex flex-col md:flex-row min-h-[calc(100vh-3.5rem)]">
          {/* 左侧：照片 */}
          <div className="md:w-[45%] relative overflow-hidden group">
            <img
              src="/avatar-v9.png"
              alt="柳怡"
              className="w-full h-full object-cover transition-all duration-[1.2s] ease-out group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#F5F0EB]/20 to-transparent" />
          </div>

          {/* 右侧：文字内容 */}
          <div className="md:w-[55%] flex flex-col justify-center px-8 md:px-16 lg:px-24 py-16">
            <ScrollReveal delay={100}>
              <p
                className="text-3xl md:text-4xl italic text-black/80 mb-4"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                我是
              </p>
            </ScrollReveal>

            <ScrollReveal delay={250}>
              <h1
                className="text-5xl md:text-7xl lg:text-8xl font-bold text-black tracking-[0.08em] leading-[0.95]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                柳怡
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <p
                className="mt-8 text-sm md:text-[15px] text-black/50 leading-[1.8] max-w-md"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                10 年产品实战经验，专注 AI 产品从 0 到 1 落地。擅长多 Agent 架构设计与数据指标体系搭建，具备产品与运营复合背景。
              </p>
            </ScrollReveal>

            <ScrollReveal delay={550}>
              <div className="flex gap-10 mt-10">
                <div className="group/stat">
                  <span className="text-3xl md:text-4xl font-light text-black tracking-tight transition-colors duration-300 group-hover/stat:text-black/70">5+</span>
                  <p className="text-[11px] text-black/40 mt-1 tracking-wide">AI 产品从 0 到 1</p>
                </div>
                <div className="group/stat">
                  <span className="text-3xl md:text-4xl font-light text-black tracking-tight transition-colors duration-300 group-hover/stat:text-black/70">10</span>
                  <p className="text-[11px] text-black/40 mt-1 tracking-wide">年产品经验</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={700}>
              <div className="flex flex-wrap gap-2 mt-10 max-w-md">
                {highlights.map((item) => (
                  <HighlightTag
                    key={item.label}
                    label={item.label}
                    description={item.description}
                  />
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== 经历 ===== */}
      <section id="experience" className="scroll-mt-14 border-t border-black/10">
        <div className="max-w-4xl mx-auto px-6 md:px-8 py-20">
          <ScrollReveal>
            <h2
              className="text-5xl md:text-7xl font-light text-black tracking-tight leading-none mb-16"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Experience
            </h2>
          </ScrollReveal>

          <div className="space-y-16">
            {experiences.map((exp, idx) => (
              <ScrollReveal key={exp.company} delay={idx * 150}>
                <div className="relative pl-8 border-l-2 border-black/10 hover:border-black/25 transition-colors duration-500">
                  <div className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-black" />
                  <div className="mb-3">
                    <h3 className="text-lg font-semibold text-black">{exp.company}</h3>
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
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={300}>
            <div className="mt-16 pt-10 border-t border-black/10">
              <h3 className="text-xs tracking-[0.2em] uppercase text-black/40 mb-6">更早经历</h3>
              <div className="grid grid-cols-3 gap-x-10 gap-y-3">
                {earlierRoles.map((item) => (
                  <EarlierRole
                    key={item.company}
                    company={item.company}
                    role={item.role}
                    period={item.period}
                    description={item.description}
                  />
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== 作品 ===== */}
      <section id="works" className="scroll-mt-14 border-t border-black/10 bg-[#FAFAF8]">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20">
          <ScrollReveal>
            <h2
              className="text-5xl md:text-7xl font-light text-black tracking-tight leading-none"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Works
            </h2>
            <p className="mt-4 text-sm text-black/40 mb-16">个人作品与项目实践</p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {works.map((work, idx) => (
              <ScrollReveal key={work.title} delay={idx * 120}>
                <div
                  className={`group relative flex flex-col justify-between p-8 min-h-[280px] border transition-all duration-500 ${
                    work.ready
                      ? "border-black/10 hover:border-black/30 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:-translate-y-1 bg-white"
                      : "border-dashed border-black/8 bg-white/50"
                  }`}
                >
                  <div>
                    <span
                      className={`inline-block text-[10px] tracking-[0.15em] uppercase px-2.5 py-1 mb-6 transition-all duration-300 ${
                        work.ready
                          ? "bg-black text-white group-hover:bg-black/85"
                          : "bg-black/5 text-black/30"
                      }`}
                    >
                      {work.tag}
                    </span>
                    <h3 className={`text-xl font-semibold mb-3 ${work.ready ? "text-black" : "text-black/25"}`}>
                      {work.title}
                    </h3>
                    <p className={`text-sm leading-relaxed ${work.ready ? "text-black/55" : "text-black/20"}`}>
                      {work.description}
                    </p>
                  </div>
                  <div className="mt-8">
                    {work.ready && work.link ? (
                      <a
                        href={work.link}
                        className="inline-flex items-center gap-1.5 text-xs tracking-[0.1em] uppercase text-black/50 hover:text-black transition-colors duration-300 border-b border-black/20 hover:border-black/50 pb-0.5 group/link"
                      >
                        查看详情
                        <span className="inline-block transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">↗</span>
                      </a>
                    ) : (
                      <span className="text-xs text-black/15 tracking-wide">即将上线</span>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 联系 ===== */}
      <section id="contact" className="scroll-mt-14 border-t border-black/10">
        <div className="max-w-4xl mx-auto px-6 md:px-8 py-20">
          <ScrollReveal>
            <h2
              className="text-5xl md:text-7xl font-light text-black tracking-tight leading-none"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Contact
            </h2>
            <p className="mt-4 text-sm text-black/40 mb-16">期待与你交流</p>
          </ScrollReveal>

          <div className="space-y-10">
            {contactInfo.map((item, idx) => (
              <ScrollReveal key={item.label} delay={idx * 150}>
                <div className="group/contact">
                  <span className="text-[10px] tracking-[0.2em] uppercase text-black/30 block mb-2">
                    {item.label}
                  </span>
                  <a
                    href={item.href}
                    className="text-2xl md:text-3xl font-light text-black hover:text-black/60 transition-colors duration-300 relative inline-block"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {item.value}
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-black/30 transition-all duration-500 group-hover/contact:w-full" />
                  </a>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={400}>
            <div className="mt-16 pt-10 border-t border-black/10">
              <p className="text-sm text-black/35 leading-relaxed max-w-lg">
                目前开放新机会，对 AI 产品方向尤其感兴趣。如果你正在寻找有 AI 落地经验的产品经理，欢迎随时联系。
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="border-t border-black/5 bg-[#FAFAF8]">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-black/25 tracking-wide">
            © 2026 柳怡 · AI 产品经理
          </p>
          <div className="flex items-center gap-6">
            <a href="#hero" className="text-xs text-black/25 hover:text-black/50 transition-colors duration-300 tracking-wide">
              回到顶部 ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
