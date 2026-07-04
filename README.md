# 手册模板 · Book Template

基于 [shouce-next.vercel.app](https://shouce-next.vercel.app/) 的 UI/UX 复刻的 Next.js 在线书籍模板。

## 技术栈

- **Next.js 15** (App Router) — 框架
- **Tailwind CSS v4** — 样式
- **TypeScript** — 类型安全

## 快速开始

```bash
npm install
npm run dev
```

访问 `http://localhost:3456`。

## 部署到 Vercel

1. 把项目推送到 GitHub
2. 在 [vercel.com](https://vercel.com) 导入仓库
3. 保持默认配置，Vercel 自动识别 Next.js
4. 部署完成后自动获得 `*.vercel.app` 域名

也可 CLI 一键部署：
```bash
npx vercel --prod
```

## 自定义内容

### 修改书籍内容

编辑 `src/lib/content.ts`：

- `chapters` — 所有章节内容和元数据
- `tickerItems` — 首页滚动的标签
- `usageRoutes` — 三种阅读路线指引
- `rules` — 附录速查的规则

### 修改样式

编辑 `src/app/globals.css` 中的 CSS 变量：

```css
:root {
  --color-bg: #faf9f7;
  --color-ink: #1a1a1a;
  /* ... */
}
.dark {
  --color-bg: #141414;
  --color-ink: #e8e8e8;
  /* ... */
}
```

### 修改站点名称/描述

编辑 `src/app/layout.tsx` 中的 `metadata`。

### 替换字体

编辑 `src/app/layout.tsx` 中的 font imports，以及 `src/app/globals.css` 中的 `--font-serif` / `--font-sans`。

## 功能

- ✅ 响应式设计 (移动端/桌面)
- ✅ 明暗主题切换 (带 localStorage 持久化)
- ✅ ⌘K 全局搜索
- ✅ 多章节书籍导航
- ✅ 附录/准则速查页
- ✅ 阅读路线指引
- ✅ SSG 静态生成 (SEO 友好)
- ✅ 滚动标签栏
- ✅ 上一章/下一章导航
