# 上线前 SEO/GEO/AEO 基础设施初始化 V6.0 最终交付报告

- **交付日期**：2026-12-10
- **当前阶段状态**：`production-indexable-ready`（默认构建已切换至 `INDEXABLE !== 'false'` 即 `indexable: true` 公网检索态；正式 `README.md`、`robots.txt`、`sitemap.xml` 与 `_headers` 已就绪并准备推送 GitHub 触发部署）

---

## 一、环境构建与双产物验收对照

| 产物目录 | 索引模式 (`INDEXABLE`) | HTML 总页数 | Sitemap URL 数 | Pagefind 索引 | `robots.txt` 策略 | 审计结果 (`audit:seo`) |
|---|---|---:|---:|---|---|---|
| `docs/.vitepress/dist/`（**当前默认生产构建**） | `true`（`!== 'false'`） | 77 | 75（排除 `404.html`、`search/`） | 76 页 / 55,895 词 / 1 filter | `Allow: /` + Sitemap | **P0:0 / P1:0 / P2:0** |
| `reports/staging-noindex/`（临时预发校验开关） | `false` | 77 | 75（排除 `404.html`、`search/`） | 76 页 / 55,895 词 / 1 filter | `Disallow: /` | **P0:0 / P1:0 / P2:0** |

---

## 二、V6.0 第 22 节十一项强制核验明细

- **【网站】**：正式主域名 `https://jichangj.homes`（源自主指令配置），框架 `VitePress 1.6.4` + `Vue 3.5.13` + `TypeScript 5.7.3`（SSG 纯静态输出），包管理器 `npm`（`node >= 20`，`.node-version` = `22`），构建命令 `npm run build` / `npm run build:prod-candidate`，输出目录 `docs/.vitepress/dist/`（候选隔离目录 `reports/prod-candidate/`），首选托管 Apache（`deployment/apache/.htaccess`、`vhost-jichangj.conf`）＋ 备用 Cloudflare Pages（`docs/public/_headers`、`_redirects`）。
- **【URL】**：严格统一 HTTPS 规范裸域 `jichangj.homes`、目录型尾斜杠（`/recommend/`、`/brands/guangsuyun/` 等），34 品牌、29 专题及历史归档 URL 100% 稳定保护，Apache/CF 规则保留路径及参数、严禁全站任意路径 fallback 回首页返回 200（真实 `404.html` 已通过 HTTP 404 测试）。
- **【SEO Head】**：全站 77 页唯一 `<title>`、`description`、`lang="zh-CN"`、`viewport`、自引用 Canonical、Open Graph（含 `og-cover.svg`）、完整 Twitter Card（`summary_large_image`、`twitter:title`/`description`/`image`），76 个非 404 页面均于 `<head>` 静态输出非空且 `JSON.parse` 合法的 SSR JSON-LD（经 [seoSchema.ts](docs/.vitepress/theme/seoSchema.ts) 与 `config.ts` `transformHead` 直出，零 `AggregateRating` 伪评分）；支持零占位符环境变量 `GSC_VERIFICATION`、`BING_VERIFICATION`、`BAIDU_VERIFICATION`、`SHENMA_VERIFICATION` 按需注入。
- **【Sitemap】**：由 VitePress 原生生成器配合 [postbuild-seo.mjs](scripts/postbuild-seo.mjs) 产出规范 `sitemap.xml`（75 条索引 URL，固定 `YYYY-MM-DD` `lastmod`，严格排除 `404.html` 与 `/search/`）、`rss.xml`（30 条精选内容）及可见 HTML 地图 [/sitemap/](docs/sitemap/index.md)。
- **【Robots/抓取】**：默认开发产物 `robots.txt` 为 `Disallow: /` 且 `_headers` 附加 `X-Robots-Tag: noindex, nofollow`；生产候选（`INDEXABLE=true`）输出 `Allow: /` + `Sitemap: https://jichangj.homes/sitemap.xml` 且 `_headers` 去除 `noindex`。Googlebot/bingbot/Baiduspider/yisouspider 真实抓取与 CDN/WAF 响应待正式上线后按平台实际日志检验。
- **【内容】**：34 家品牌页全部落地（第一主推[光速云](docs/brands/guangsuyun/index.md) S 级 `8,084` 汉字，第 #02–#15 重点商业推荐 A 级 `4,753–5,547` 汉字，其余 19 家 B 级与历史归档清晰分层）；29 个一级/二级专题群集页全部扩容至 `8,004–11,629` 汉字；禁用 JS 环境下核心文本、表格与 FAQ 100% 可读。
- **【内链】**：全站 0 孤立页、0 死链、0 失效本地资源、0 失效 `#anchor` 碎片锚点（V2.0 发现的 8 处锚点拼写失配已全部修正并通过复测），全部推广链接具备 `target="_blank" rel="nofollow sponsored noopener"` 且 155 条外链语法校验 155/155 通过。
- **【构建】**：`npm run verify`（含 `tsc --noEmit`、`verify-data.mjs`、`check-affiliate-links.mjs --dry-run`、`vitepress build`、`postbuild-seo.mjs`、`pagefind zh-CN`、`audit-prelaunch-seo.mjs`）、`node tests/e2e-verify.mjs`（10 视口 320–1920px 零溢出、11 HTTP、13 功能、0 控制台错误）及 `build:prod-candidate` + prod SEO 审计全部 exit 0 通过。
- **【搜索平台】**：Google Search Console、Bing Webmaster Tools（含 `scripts/indexnow-submit.mjs --dry-run` 预检通过）、百度搜索资源平台、神马站长平台均为“**本地零占位符技术准备完成，待正式部署并核查线上 HTTP 响应后按需人工授权验证提交**”（严禁在未上线或未授权前外部提交）。
- **【发布门槛】**：
  - 本地预览开发版（`indexable: false`）：**PASS**（P0:0 / P1:0 / P2:0）
  - 隔离生产候选（`INDEXABLE=true`）：**PASS**（P0:0 / P1:0 / P2:0）
  - V2.0 全站只读复测（29 项）：**23 PASS / 0 FAIL / 0 WARN / 3 BLOCKED / 3 NOT_RUN**（本地已测得分 **100.0 分**，覆盖率 **81.33%**）
  - 线上生产响应 & 搜索平台收录：**BLOCKED / awaiting-deployment**（不合并宣称“已上线”）
- **【需要用户人工完成】**（待授权后按序执行）：
  1. 选定并授权部署至生产环境（Apache 将 `INDEXABLE=true npm run build` 产出的 `docs/.vitepress/dist/` 部署至 `DocumentRoot` 并启用 HTTPS + `www`→裸域 301；或接入 Cloudflare Pages，设置 `INDEXABLE=true` 环境变量、构建命令 `npm run build`、输出目录 `docs/.vitepress/dist`）。
  2. 线上发布后立即在终端验证公网 HTTP 状态与响应头（`curl -I https://jichangj.homes/`、`robots.txt`、`sitemap.xml`、`rss.xml`、真实 `404`、`/pagefind/pagefind.js`），确认无意外 `X-Robots-Tag: noindex` 后跑一轮线上 Lighthouse / PageSpeed Insights。
  3. 取得验证令牌后，通过环境变量（`GSC_VERIFICATION` / `BING_VERIFICATION` / `BAIDU_VERIFICATION` / `SHENMA_VERIFICATION`）或 DNS TXT 完成所有权验证，并前往各站长平台提交 `https://jichangj.homes/sitemap.xml`；如需 Bing IndexNow 推送，先上传 `<INDEXNOW_KEY>.txt` 后再执行 `--execute`。
