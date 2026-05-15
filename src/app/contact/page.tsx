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

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <main className="flex-1 max-w-4xl mx-auto px-6 md:px-8 py-20 w-full flex flex-col justify-center">
        {/* 页面标题 */}
        <h1
          className="text-5xl md:text-7xl font-light text-black tracking-tight leading-none"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          Contact
        </h1>
        <p className="mt-4 text-sm text-black/40 mb-16">期待与你交流</p>

        {/* 联系方式 */}
        <div className="space-y-10">
          {contactInfo.map((item) => (
            <div key={item.label}>
              <span className="text-[10px] tracking-[0.2em] uppercase text-black/30 block mb-2">
                {item.label}
              </span>
              <a
                href={item.href}
                className="text-2xl md:text-3xl font-light text-black hover:text-black/60 transition-colors"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {item.value}
              </a>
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
