# HANDOFF｜机场节 JichangJ 本地交付与后续上线交接说明

## 一、已完成的核心本地交付物
1. **原始源码与数据资产**：
   - 统一结构化数据：`data/brands.json`、`data/plans.json`、`data/coupons.json`、`data/evidence.json`、`data/clients.json`、`data/ai-tools.json`、`data/free-resources.json`、`data/audit-summary.json`
   - 七份原始知识 TXT 母档案及桌面测速/解锁原图均保持只读未改动；23 份证据图已校验并复制至 `docs/public/evidence/`
2. **原创视觉与网站工程**：
   - Jubilee Editorial 自定义 VitePress 主题（`docs/.vitepress/theme/`）、7 套原创品牌 SVG（`logo.svg`、`mark.svg`、`favicon.svg`、`horizontal-logo.svg`、`horizontal-logo-dark.svg`、`mobile-logo.svg`、`og-cover.svg`）
   - 77 个静态页面（首页 ＋ 34 家机场品牌独立正文 ＋ 八大消费研究工程 ＋ 10 篇可信度中心 ＋ 客户端/AI/免费资源/网络百科/排障/风险/搜索/HTML 网站地图）
3. **双构建与部署配置**：
   - 开发预览产物：`docs/.vitepress/dist/`（`indexable: false`，默认 `noindex, nofollow` + `Disallow: /`）
   - 生产候选验证产物：`reports/prod-candidate/`（`INDEXABLE=true`，`Allow: /` + `Sitemap: https://jichangj.homes/sitemap.xml`）
   - Apache 配置：`deployment/apache/.htaccess`、`deployment/apache/vhost-jichangj.conf`、`deployment/apache/README.md`
   - Cloudflare Pages 配置：`.node-version`、`docs/public/_headers`、`docs/public/_redirects`、`deployment/cloudflare/README.md`

## 二、本地预览启动命令
```bash
npm run preview
```

## 三、未执行 / 待用户明确授权的阻塞事项
1. **正式公网部署与切换 `INDEXABLE=true`**（等待用户授权选择 Apache 或 Cloudflare Pages 后发布）；
2. **Git Commit / GitHub Push**（未授权，未执行）；
3. **34 家品牌实盘结账核验与 23 份 `review-required` 截图人工终审转 `approved`**（特别是可信云 08-11 截图完整日期核对，及光速云 08-19 群图官方核实）；
4. **Google Search Console / Bing Webmaster Tools 所有权验证、Sitemap 提交与 IndexNow `--execute`**（待正式部署完成后按 `reports/search-platform-setup.md` 操作）。
