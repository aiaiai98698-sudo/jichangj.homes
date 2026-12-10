# 搜索引擎站长平台接入与提交准备清单

> **当前状态**：站点尚处于本地预览阶段（未正式上线部署）。切勿在网站公开部署并验证线上 HTTP 响应正常前提交任何索引或运行外部 IndexNow 推送。

## 1. 上线前必须先确认的线上 HTTP 检查（授权部署后执行）
```bash
curl -I https://jichangj.homes/
curl -s https://jichangj.homes/robots.txt
curl -sI https://jichangj.homes/sitemap.xml
curl -sI https://jichangj.homes/rss.xml
curl -sI https://jichangj.homes/non-existent-check-404/
curl -sI https://jichangj.homes/pagefind/pagefind.js
```
确认要求：首页返回 `200` 且响应头无 `X-Robots-Tag: noindex`；`robots.txt` 包含 `Allow: /` 与 `Sitemap: https://jichangj.homes/sitemap.xml`；`sitemap.xml` 返回 `200` 及 `application/xml`；不存在路径返回真实 `404`。

## 2. 各搜索平台验证与提交步骤（人工操作）
- **Google Search Console**：
  1. 登录 `https://search.google.com/search-console`，添加资源（建议选择“网域”DNS TXT 验证或“网址前缀”HTML Meta/文件验证）；
  2. 完成所有权验证后，在“站点地图”菜单提交 `https://jichangj.homes/sitemap.xml`；
  3. 使用“网址检查”抽查 `/`、`/brands/guangsuyun/`、`/deals/` 与 `/pricing/` 的抓取呈现结果。
- **Bing Webmaster Tools**：
  1. 登录 `https://www.bing.com/webmasters`，添加 `https://jichangj.homes`（可通过 DNS/Meta/XML 文件验证，或同步 GSC 授权）；
  2. 提交 `https://jichangj.homes/sitemap.xml`；
  3. 若需使用 IndexNow，先将官方生成的高熵 key 文本文件置于 `docs/public/<INDEXNOW_KEY>.txt` 并随生产包上线，再执行：
     ```bash
     # 1. 先预览载荷（不发网络请求）
     node scripts/indexnow-submit.mjs --dry-run
     # 2. 确认无误并已上线后，再通过环境变量授权推送核心变更 URL
     INDEXNOW_KEY=<YOUR_KEY> node scripts/indexnow-submit.mjs --execute --urls "https://jichangj.homes/,https://jichangj.homes/brands/guangsuyun/"
     ```
- **百度搜索资源平台 / 神马站长平台**：
  - 本站已在 [config.ts](docs/.vitepress/config.ts) 预置零占位符环境变量验证钩子（`GSC_VERIFICATION`、`BING_VERIFICATION`、`BAIDU_VERIFICATION`、`SHENMA_VERIFICATION`）：构建生产包时按平台分配的真实令牌注入对应环境变量即可自动输出合规 Meta 标签（未注入时不生成任何假占位符）。
