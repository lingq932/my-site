# 项目概览

柳怡的个人作品集网站，用于求职投简历时展示给 HR。

## 技术栈
- Next.js 16 (App Router) + TypeScript + Tailwind CSS
- 部署在 Vercel: https://my-site-sigma-eosin.vercel.app
- 本地开发端口: 3001

## 页面结构
- 单页滚动网站，所有内容在 `src/app/page.tsx`
- 四个区块：首页 Hero / 经历 / 作品 / 联系
- 导航栏固定在顶部，锚点平滑滚动
- 独立子页面（/experience, /works, /contact）仍保留

## 当前首页布局
- 左右分栏：左 45% 灰度照片，右 55% 文字
- 文字层次：斜体"我是" → 粗体大字"柳怡" → 简介 → 数据亮点 → 技能标签
- 背景色: #F5F0EB（暖米色）

## 字体
- Playfair Display (--font-serif): 标题装饰
- Inter (--font-inter): 正文
- Geist Mono (--font-geist-mono): 标签

## 照片
- 当前使用: public/avatar-v8.png（已生成图像1）
- 历史版本: avatar-v3 ~ v7 在 public/ 中

## 版本备份
- src/_versions/v1.0/ - 白底 + Hello 大字 + 右侧照片
- src/_versions/v2.0/ - 暖米底 + 衬线标题 + 顶部导航
- src/_versions/v3.0/ - Luxury/Editorial 金色点缀风格

## 部署
```bash
cd /Users/liuyi/Desktop/harness/my-site
npx vercel --yes --prod
```
