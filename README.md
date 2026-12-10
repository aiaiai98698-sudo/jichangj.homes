<div align="center">
  <img src="docs/public/horizontal-logo.svg" alt="机场节 JichangJ" width="320" height="64" />
  <br />
  <h3>精选好网络，订阅更有数 · Jubilee · Journal · Journey</h3>
  <p>面向简体中文用户的原创机场推荐、品牌深度评测、套餐价格数据库与网络订阅消费研究门户</p>

  <p>
    <img src="https://img.shields.io/badge/Domain-jichangj.homes-CE5638?style=flat-square" alt="Domain" />
    <img src="https://img.shields.io/badge/Indexable-true-16A34A?style=flat-square" alt="Indexable True" />
    <img src="https://img.shields.io/badge/VitePress-1.6.4-303438?style=flat-square" alt="VitePress" />
    <img src="https://img.shields.io/badge/Vue-3.5-42B883?style=flat-square" alt="Vue 3" />
    <img src="https://img.shields.io/badge/Pagefind-zh--CN-2563EB?style=flat-square" alt="Pagefind Extended" />
    <img src="https://img.shields.io/badge/Deploy-Cloudflare%20Pages%20%7C%20Apache-F38020?style=flat-square" alt="Deploy Ready" />
  </p>
</div>

---

## 核心定位与设计哲学

**机场节 JichangJ**（`https://jichangj.homes`）拒绝把机场推荐做成单一模板换词站或制造倒计时焦虑的返利落地页，而是基于原创 **Jubilee Editorial**（暖瓷白消费杂志美学 `#FAF9F6` / `#CE5638`）与 **Dark Network Observatory**（`#101827` 观测数据终端视觉）打造独立网络订阅研究门户。

- **Jubilee（消费主题节）**：拆解真实优惠码限制、阶梯周期折扣算术与年度消费日历，拒绝虚假原价划线。
- **Journal（专业研究志）**：严格分离商业排序与客观实测事实，完整公开缺表品牌与历史快照边界。
- **Journey（完整决策旅途）**：覆盖从“认知线路协议 → 核查品牌证据 → 计算真实每 GB 净支出 → 配置合法客户端”的全周期决策闭环。

---

## 全站实测内容与数据底座规模

| 核心工程模块 | 线上规范路由 | 已入库核验数据与正文规模 |
|---|---|---|
| **J-Select 机场精选** | `/recommend/` · `/recommend/ranking/` | 15 家商业推荐（第一主推：[光速云](/recommend/)）＋ 19 家其他收录，固定推荐序与多维客观排榜严格分离 |
| **J-Review 品牌深评** | `/brands/` · `/reviews/` | **34 家**独立品牌页（#01 光速云 S 级 `8,084` 汉字，#02–#15 A 级 `4,753–5,547` 汉字，#16–#34 B 级/历史档案分层撰写） |
| **J-Price 价格数据库** | `/pricing/` · `/pricing/ranking/` | **231 条**价格记录，严分月付（78条）、季付（3条）、年付（24条）、一次性不限时（30条）及 `2026-08-09` 历史隔离快照（96条） |
| **J-Deals 优惠情报** | `/deals/` · `/deals/guide/` | **36 条**优惠码档案与适用排除条款，保留原大小写一键复制并支持失效/待核实标签隔离 |
| **J-Ledger 订阅成本账本** | `/tools/subscription-ledger/` | 纯前端本地 `localStorage` 计算器：实时算折合月价、按用户自填实际用量核算有效每 GB、一次性可用月数、客户端附加费与 UTF-8 CSV 导出 |
| **J-Calendar 年度消费** | `/calendar/` | 覆盖新年、开学季、618、双十一、黑五的 12 个月复检日历与分人群年度总账预算范本（严禁虚构未发生促销） |
| **J-Evidence 事实证据** | `/evidence/` · `/lab/` | **23 份**实测/解锁原图（SHA-256 校验、标明 `2G/5G/9G` 底座与时间局限）＋ 12 类 Dark Observatory 图表规约 |
| **J-Guide 网络生态百科** | `/clients/` · `/ai/` · `/resources/` · `/network/` | **28 款**代理客户端 ＋ **45 款** AI 工具 ＋ **48 项**免费开源资源 ＋ 15 大故障排雷 ＋ 5 大风险情报指南 |
| **专题矩阵与全文搜索** | `/search/` · `/sitemap/` | **29 个**一级/二级专题页（均 **8,004–11,629 汉字**）、**77** 个静态 HTML、**75** 条 Sitemap URL、Pagefind 中文分词索引 **55,895 词 ＋ 栏目分面过滤** |

---

## 仓库目录结构

```text
jichangj.homes/
├── docs/
│   ├── .vitepress/
│   │   ├── config.ts            # VitePress 配置、默认 INDEXABLE=true、SSR JSON-LD 与多平台验证钩子
│   │   └── theme/               # Jubilee Editorial 自定义主题、Mega Menu、Quick Jump 与 14 个 Vue 交互组件
│   ├── public/                  # 原创 SVG 品牌矩阵、23 份实测原图、robots.txt、_headers、_redirects
│   ├── brands/                  # 34 家机场品牌独立评测目录
│   ├── recommend/ · deals/ · pricing/ · shopping-guide/ · calendar/
│   ├── knowledge/ · network/ · clients/ · ai/ · resources/ · diagnostics/ · intel/
│   └── ...                      # 对比工作台、成本账本、可信度中心（关于/方法论/披露/纠错/隐私/条款/Sitemap）
├── data/                        # 脱敏结构化 JSON 数据底座（brands/plans/coupons/evidence/clients/ai/free-resources）
├── scripts/                     # 内容生成与自动化验收脚本（audit-data / audit-seo / check-links / postbuild-seo / indexnow）
├── tests/e2e-verify.mjs         # Playwright 全站 E2E 端到端测试（10 视口 320–1920px、11 HTTP、13 功能）
├── deployment/                  # Apache（.htaccess / VirtualHost）与 Cloudflare Pages 部署配置
├── reports/                     # SEO/GEO/AEO 预防性审计、URL 台账及发布验收报告
├── .node-version                # 锁定 Node 22，适配 Cloudflare Pages 零配置构建
└── package.json                 # engines: >= 20 与标准 npm 工程脚本
```

---

## 本地开发、构建与自动化验收

环境要求：`Node.js >= 20`（推荐 `.node-version` 指定的 `22`）及 `Python 3`。

```bash
# 1. 安装依赖
npm install

# 2. 启动本地实时热更新预览
npm run dev

# 3. 执行全套生产构建（默认开启公网索引 indexable: true）与全量校验
npm run verify
# 等价串联执行：
#   tsc --noEmit                        （TypeScript 类型校验）
#   node scripts/verify-data.mjs        （34 品牌 / 231 套餐 / 121 生态库一致性校验）
#   node scripts/check-affiliate-links.mjs （155 条外链语法与参数校验 --dry-run）
#   vitepress build docs + postbuild-seo + pagefind zh-CN
#   node scripts/audit-prelaunch-seo.mjs （77 页 SSR JSON-LD、Canonical、#anchor、Sitemap/Robots 审计）

# 4. 运行 Playwright 十组视口（320px–1920px）与功能端到端验证
node tests/e2e-verify.mjs

# 5. 如需构建临时非收录预发包（staging / preview）
npm run build:staging-noindex
```

---

## 部署指南（Cloudflare Pages & Apache）

### 方式 A｜Cloudflare Pages 零配置上线（推荐）
仓库根目录已预设 `.node-version`（`22`）、`package.json` `engines`、[_headers](docs/public/_headers) 与 [_redirects](docs/public/_redirects)：
1. 在 Cloudflare Dashboard 连接本 GitHub 仓库（分支 `main`）；
2. 构建命令填写：`npm run build`；
3. 输出目录填写：`docs/.vitepress/dist`；
4. 直接发布即默认输出 `robots.txt`（`Allow: /` + `Sitemap`）、`<meta name="robots" content="index, follow">` 与合规安全缓存头。

### 方式 B｜Apache 静态虚拟主机部署
将 `npm run build` 产出的 `docs/.vitepress/dist/` 全量部署至服务器 `DocumentRoot`，并启用仓库内预置的 [deployment/apache/.htaccess](deployment/apache/.htaccess) 与 [vhost-jichangj.conf](deployment/apache/vhost-jichangj.conf)（含真实 404、`www` 至裸域 301 重定向、`application/wasm` MIME 与 Gzip 压缩）。

### 站长平台接入与安全推送
- **零占位符验证钩子**：构建时传入环境变量 `GSC_VERIFICATION`、`BING_VERIFICATION`、`BAIDU_VERIFICATION` 或 `SHENMA_VERIFICATION`，自动在 `<head>` 输出官方 Meta 验证标签。
- **Bing / IndexNow 增量通知**（默认安全 `--dry-run`）：
  ```bash
  node scripts/indexnow-submit.mjs --dry-run
  # 正式发布并部署 Key 文件后执行：
  INDEXNOW_KEY=<YOUR_KEY> node scripts/indexnow-submit.mjs --execute
  ```

---

<p align="center">Copyright © 2026 机场节 JichangJ（https://jichangj.homes）</p>
