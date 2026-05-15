const works = [
  {
    tag: "工具",
    title: "AI 日报工具",
    description: "自研效率工具，将每日信息整理从 1 小时/天降至实时推送，已在公司范围内推广应用",
    link: "#",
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
  // 新增作品只需在此追加：
  // {
  //   tag: "PRD",
  //   title: "作品名称",
  //   description: "一句话描述",
  //   link: "https://...",
  //   ready: true,
  // },
];

export default function WorksPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <main className="flex-1 max-w-5xl mx-auto px-6 md:px-8 py-20 w-full">
        {/* 页面标题 */}
        <h1
          className="text-5xl md:text-7xl font-light text-black tracking-tight leading-none"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          Works
        </h1>
        <p className="mt-4 text-sm text-black/40 mb-16">个人作品与项目实践</p>

        {/* 作品卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {works.map((work) => (
            <div
              key={work.title}
              className={`group relative flex flex-col justify-between p-8 min-h-[280px] border transition-all duration-300 ${
                work.ready
                  ? "border-black/10 hover:border-black/30 hover:shadow-lg"
                  : "border-dashed border-black/10"
              }`}
            >
              {/* 标签 */}
              <div>
                <span
                  className={`inline-block text-[10px] tracking-[0.15em] uppercase px-2.5 py-1 mb-6 ${
                    work.ready
                      ? "bg-black text-white"
                      : "bg-black/5 text-black/30"
                  }`}
                >
                  {work.tag}
                </span>

                {/* 名称 */}
                <h2 className={`text-xl font-semibold mb-3 ${work.ready ? "text-black" : "text-black/25"}`}>
                  {work.title}
                </h2>

                {/* 一句话描述 */}
                <p className={`text-sm leading-relaxed ${work.ready ? "text-black/55" : "text-black/20"}`}>
                  {work.description}
                </p>
              </div>

              {/* 链接按钮 */}
              <div className="mt-8">
                {work.ready && work.link ? (
                  <a
                    href={work.link}
                    className="inline-flex items-center gap-1.5 text-xs tracking-[0.1em] uppercase text-black/50 hover:text-black transition-colors border-b border-black/20 hover:border-black/50 pb-0.5"
                  >
                    查看详情 ↗
                  </a>
                ) : (
                  <span className="text-xs text-black/15 tracking-wide">即将上线</span>
                )}
              </div>
            </div>
          ))}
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
