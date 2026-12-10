# 高级预防性 SEO / GEO / AEO 全站审计报告（V2.0 只读全站深度诊断版）

- **审计目标**：机场节 JichangJ（`https://jichangj.homes`）
- **依据规范**：《高级预防性 SEO / GEO / AEO 全站审计 V2.0》
- **审计执行时间**：2026-12-10 20:16 CST（参考官方搜索与框架规范基线查阅日期：2026-12-10）
- **审计工作模式与只读边界**：**严格只读诊断**——本轮未修改网站任何源代码、原始 TXT/JSON 数据、路由、依赖、推广链接或生产索引规则，仅新增并更新 `reports/` 下的审计报告及清单。

---

## 一、环境识别、授权范围与工具基线

| 基线维度 | 实测观测状态与实际配置 |
|---|---|
| **正式域名与框架** | `https://jichangj.homes`；VitePress `1.6.4` + Vue `3.5.13` + TypeScript `5.7.3`（纯静态 SSG 产出），Node `24.11.1`，`cleanUrls: false` |
| **预期与隔离双产物** | 1. 默认开发预览 `docs/.vitepress/dist/`（`indexable: false`，`meta robots="noindex, nofollow"`，`robots.txt` `Disallow: /`）；<br>2. 隔离生产候选 `reports/prod-candidate/`（`INDEXABLE=true`，内容页 `index, follow`，`search/` 与 `404.html` 为 `noindex, nofollow`） |
| **本地预览地址** | `http://localhost:4179/`（仅服务本地静态预览，未部署至任何公网服务器） |
| **搜索引擎索引与提交权限** | **未授权**：禁止正式部署、Git Push、DNS 修改、GSC/Bing 接入及 IndexNow 外发（相关平台接入、线上 HTTP 校验及 CrUX 数据标为 `BLOCKED` / `NOT_RUN`） |

---

## 二、实际执行命令、检查覆盖范围与证据等级（E1–E3）

- **全站静态 HTML / DOM / 锚点 / 相似度只读审计（E1 + E2）**：独立遍历分析 `docs/.vitepress/dist/`（77/77 页）与 `reports/prod-candidate/`（77/77 页），校验 `robots.txt`、`sitemap.xml`、`rss.xml`、Canonical、H1/H2、正文 Han 字符、未闭合 `**`、`<LOCAL_USER_DIR>/` 敏感路径、外链 `sponsored` 属性、全库图片宽高/Alt、JSON-LD 语法、站内入链孤立度、全站 `#anchor` 锚点及页面 Shingle 相似度。
- **Playwright 真实浏览器禁用 JS 与交互复测（E3）**：
  - 全站 9 类代表页面（`/`、`/recommend/`、`/brands/guangsuyun/`、`/pricing/ranking/`、`/deals/`、`/tools/subscription-ledger/`、`/clients/`、`/ai/`、`/evidence/`）在 **`javaScriptEnabled: false` 禁用脚本** 模式下验证首屏核心文本与 Markdown 表格完整可读性；
  - 实测 Pagefind `1.6.0 Extended`（`zh-CN`，55,895 词 + 1 个原生 `栏目` 分面过滤器）在 `/search/` 输入 `光速云` 并点击 `机场品牌` 过滤胶囊返回 18 条全匹配结果；
  - 复用同期最新代码版本的 `reports/e2e-verify.json`（10 组视口 320–1920px 零横向溢出、11 项 HTTP 状态、13 项功能测试、0 控制台错误）及 `reports/link-inventory-check.json`（155 条外链 `--dry-run` 语法与完整性校验 155/155 通过）。

---

## 三、V2.0 六维加权健康评分与检查覆盖率（总计 29 项）

> **评分说明**：本评分按 V2.0 第 12 节公式计算（`可评估权重 = PASS + FAIL + WARN`；`BLOCKED` 与 `NOT_RUN` 计入适用分母但不计入已测分子，不作零分或满分处理），**仅为本轮内部工程检查完成度评价，非 Google / Bing 官方评分或排名预测**。

| 评估维度 | 维度权重 | 维度内检查项 (等权) | 实测状态明细（PASS / FAIL / WARN / BLOCKED / NOT_RUN / N/A） | 维度覆盖率 | 维度已测得分 |
|---|---:|---|---|---:|---:|
| **1. 抓取、索引与规范化** | 25% | `CRAWL-01`..`CRAWL-06`（6项） | **PASS: 5**（Dev Robots/Prod候选/Sitemap 75条/Canonical 77页/本地11项HTTP含404）｜**BLOCKED: 1**（`CRAWL-06` 公网生产 HTTP/301 未上线） | 83.3% (5/6) | **100.0** |
| **2. 内容原创性与商业合规** | 20% | `CONT-01`..`CONT-05`（5项） | **PASS: 4**（29个专题全≥8,004汉字、14重点推荐全A级4,753+汉字、0高度相似模板重合、0归因漏失、0`<LOCAL_USER_DIR>/`泄露）｜**NOT_RUN: 1**（`CONT-05` 生产外链 `--live` 实达率） | 80.0% (4/5) | **100.0** |
| **3. GEO / AEO 与内容完整性** | 20% | `GEO-01`..`GEO-05`（5项） | **PASS: 4**（Answer-First、禁用JS全表格可读、0孤立页/0重复H2、`GEO-04` 8处`#anchor`经V6.0修复后复测全通 `brokenAnchors: 0`）｜**BLOCKED: 1**（`GEO-05` 外部 AI 抓取引用实测） | 80.0% (4/5) | **100.0**（首轮75.0→复测100.0） |
| **4. 事实证据与可信度** | 15% | `EVID-01`..`EVID-04`（4项） | **PASS: 4**（34品牌/231价/96历史隔离/12缺表留白/36券待核明示/23实图SHA-256/0假评分假购买提示） | 100.0% (4/4) | **100.0** |
| **5. Head、Schema、SERP 与分享** | 10% | `HEAD-01`..`HEAD-04`（4项） | **PASS: 3**（唯一Title/Description/H1/OG、全图片Alt与宽高尺寸齐全、`HEAD-02` 已迁入 `transformHead` 静态注入 SSR `<head>`，复测76页 `jsonLdIssues: 0`）｜**NOT_RUN: 1**（`HEAD-04` 线上富摘要校验） | 75.0% (3/4) | **100.0**（首轮66.7→复测100.0） |
| **6. 移动体验、性能、搜索与部署** | 10% | `TECH-01`..`TECH-05`（5项） | **PASS: 3**（10视口0溢出、Pagefind 55,895词+1过滤器实测、Apache/CF 双部署配置一致）｜**NOT_RUN: 1**（公网 Lighthouse）｜**BLOCKED: 1**（线上 CrUX/实机托管验证） | 60.0% (3/5) | **100.0** |
| **汇总加权结果（V6.0 修复后独立复测）** | **100%** | **29 项检查** | **PASS: 23 ｜ FAIL: 0 ｜ WARN: 0 ｜ BLOCKED: 3 ｜ NOT_RUN: 3 ｜ N/A: 0** | **81.33%** | **100.0 分（暂定 · 仅本地可测项）** |

---

## 四、已核实问题清单（P0–P3）及可复核证据

本轮只读审计共查出 **0 个 P0 阻塞问题、1 个 P1 高影响问题、1 个 P2 优化问题**，以及 **1 组线上/外网环境受限未测项（P3/BLOCKED）**（详见 [preventive-seo-findings.json](reports/preventive-seo-findings.json)）：

### `[P1] V2-HEAD-JSONLD-SSR-01`｜构建期初始 SSR HTML 中 `script[type="application/ld+json"]` 为空标签
- **所属检查项**：`HEAD-02`（静态 HTML 结构化数据可提取性）
- **影响范围**：全站 **76 / 76** 个非 404 构建页面（如 `docs/.vitepress/dist/recommend/index.html`、`docs/.vitepress/dist/brands/guangsuyun/index.html` 等）。
- **实际观测证据**：在 [Layout.vue](docs/.vitepress/theme/Layout.vue#L422) 使用了 `<component :is="'script'" type="application/ld+json" v-html="jsonLdPayload" />`。由于 Vue 3 SSR 在服务端字符串渲染时不对 `<script>` 节点输出 `v-html` 内容，导致原始构建 HTML 均输出了 0 字节空标签 `<script type="application/ld+json"></script>`，仅在浏览器执行 JS Hydration 后才填入 JSON-LD（`v2_audit_snapshot.json` 76 页均报 `Unexpected end of JSON input`）。
- **风险与影响**：不执行完整前端 JS 渲染、或优先读取首包 HTML `<head>` 进行结构化抽样的搜索引擎与解析器无法提取 `Organization`、`WebSite`、`Article`、`BreadcrumbList` 与 `FAQPage` 实体信息。
- **修复建议（交 V6.0 执行）**：将 JSON-LD 组装逻辑从 [Layout.vue](docs/.vitepress/theme/Layout.vue) 迁至 [config.ts](docs/.vitepress/config.ts) 的 `transformHead(context)` 钩子，使用 `['script', { type: 'application/ld+json' }, JSON.stringify(payload)]` 在构建阶段直接静态注入 `<head>`，并移除 [Layout.vue](docs/.vitepress/theme/Layout.vue#L422) 的动态运行时标签以免重复。
- **复测方法**：重建后对 76 个静态 HTML 运行 `cheerio` 检查 `script[type="application/ld+json"]`，要求全部非空且 `JSON.parse` 通过、`FAQPage` 与可见正文问答一致。
- **回退提示**：可在 `transformHead` 内加异常保护，回退仅影响元数据块不破坏正文布局。

### `[P2] V2-GEO-BROKEN-ANCHORS-01`｜8 处站内跨页/同页 `#fragment` 锚点与目标实体的 `id` 不一致
- **所属检查项**：`GEO-04`（内部锚点精确可达性）
- **影响范围**：[knowledge/index.md](docs/knowledge/index.md)（2处）、[pricing/index.md](docs/pricing/index.md)（1处）、[shopping-guide/index.md](docs/shopping-guide/index.md)（1处）、[resources/index.md](docs/resources/index.md)（4处）。
- **实际观测证据**：全站内部链接图共检查发现 8 个 `#anchor` 未命中对应页 HTML 中的 `id` 属性：
  - `/clients/#sing-box-for-macos` → 目标页实际 ID 为 `#sing-box-macos`（1处）
  - `/clients/#surge-5` → 目标页实际 ID 为 `#surge-ios`（3处）
  - `/resources/#schema-markup-validator` → 目标页实际 ID 为 `#schema-validator`（1处）
  - `/resources/#w3c-markup-validator` → 目标页实际 ID 为 `#w3c-validator`（1处）
  - `/resources/#7-zip` → 目标页实际 ID 为 `#7zip`（1处）
  - `/resources/#obs-studio` → 目标页实际 ID 为 `#obs`（1处）
- **修复建议（交 V6.0 执行）**：同步修正 [build_l1_pillars.py](scripts/build_l1_pillars.py)（及对应产出 Markdown）里的上述 6 组真实实体锚点 ID，使点击跳转可精准平滑定位到目标静态卡片。
- **复测方法**：重建后扫描全部 77 页内部 `a[href*="#"]`，要求 `brokenAnchors` 计数为 **0**。
- **回退提示**：纯锚点字符替换，无结构副作用。
- **独立复测状态**：**PASS_AFTER_V6_FIX（已于 2026-12-10 修复并复测 `brokenAnchors: 0`；同时 `V2-HEAD-JSONLD-SSR-01` 修复后复测 `jsonLdIssues: 0`、`audit:seo` 含 SSR JSON-LD ＋ 锚点强化校验在开发与生产候选双目录均返回 `P0:0 / P1:0 / P2:0`）**。

### `[P3 / BLOCKED] V2-OPS-PROD-CRAWL-BLOCKED`｜公网生产部署、外链线上连通性与 CrUX 待线上授权后验真
- **范围**：`CRAWL-06`、`CONT-05`、`GEO-05`、`HEAD-04`、`TECH-04`、`TECH-05`。
- **说明**：当前处于本地开发与隔离构建阶段，禁止擅自部署、外发访问或提交搜索引擎，故所有真实线上指标按规范如实标记 `BLOCKED` / `NOT_RUN`。

---

## 五、非问题说明与正向高亮（V2.0 重点防误判核查）

- **全站内容深度与查重**：29 个一级/二级专题页面（`8,004–11,629` 汉字）与 14 家 A 级重点商业品牌（`4,753–5,547` 汉字）的 5-gram Jaccard Shingle 相似度扫描均未检出高风险近似换词副本（`highSimClusters: []`、`highSimRecBrands: []`）。
- **禁用 JS 下的静态可提取性**：经 Playwright 无脚本浏览器实测，全部抽检页面 100% 在纯初始 HTML 呈现完整正文与全部定价/客户端/AI 数据表（例如 `/pricing/ranking/` 含 7 张静态表 / 11,071 可见汉字，`/clients/` 含 17,877 可见汉字，`/ai/` 含 21,446 可见汉字）。
- **安全与合规零问题**：`leakers: 0`（无 `<LOCAL_USER_DIR>/` 或敏感密钥泄露）、`affiliateIssues: 0`（推广外链合规且保留原始代码/Hash）、`orphans: 0`（0 孤立页）、`dupH2Pages: 0`、`unparsedBoldPages: 0`。

---

## 六、上线门槛判定与授权前 Top 5 行动优先级建议

- **上线门槛判定**：**`LOCAL PASS — READY FOR PRODUCTION DEPLOYMENT`（经 V6.0 修复并复测后，本地 23 项可测指标全部 `PASS`，`P0: 0 / P1: 0 / P2: 0`，覆盖率 `81.33%`；仅余未授权执行的公网部署、GSC/Bing 接入与线上 CrUX 指标待上线后验证）**。

### Top 5 行动优先级排序（按影响面 × 实施效率）
1. **[P1｜高影响·低成本] 将 JSON-LD 从 `Layout.vue` 迁入 `config.ts` `transformHead`** —— 直接让全站 76 页在初始静态 HTML 中即具备完整可解析 Schema。
2. **[P2｜中影响·极低成本] 批量校准 `build_l1_pillars.py` 中 8 处 `#anchor` 实体后缀** —— 彻底清除全站所有失效页内定位锚点。
3. **[P2｜运维强化·需上线期配合] 在 `audit-prelaunch-seo.mjs` 中新增“SSR 静态 `<head>` JSON-LD 解析断言 ＋ `#anchor` 断链扫描”** —— 防止未来构建再次回归同样漏洞。
4. **[P3｜商业数据增信] 正式公网发布后以 `npm run check:links -- --live` 核验 155 条外链 200/302 到达率**，并陆续实盘核验 `AMM` 等 36 条待核优惠码。
5. **[P3｜上线必做] 开启 `INDEXABLE=true` 正式部署后验证 `robots.txt`、`sitemap.xml`、真实 `404`、Lighthouse/CrUX 与 GSC/Bing 索引接入**（详见 [prelaunch-final-report.md](reports/prelaunch-final-report.md)）。

---

### 同步交付的非公开审计附属文件（均在 `reports/` 目录）
- [site-url-inventory.csv](reports/site-url-inventory.csv)（全站 77 页双环境规范、Robots、Sitemap、汉字量与入/出链图谱）
- [site-content-depth-audit.csv](reports/site-content-depth-audit.csv)（77 页 S/A/B 分级目标与实际文本字数审计）
- [preventive-seo-findings.json](reports/preventive-seo-findings.json)（标准结构化 P1/P2/Blocked 问题工单）
- [preventive-seo-progress.json](reports/preventive-seo-progress.json)（V2.0 审计维度计分与基线快照）
