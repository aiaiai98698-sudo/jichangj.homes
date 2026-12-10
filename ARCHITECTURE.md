# ARCHITECTURE｜机场节 JichangJ 全站技术与路由架构

## 1. 技术栈与构建流
- **框架**：VitePress（Vue 3 + TypeScript + Markdown SSG）
- **搜索**：Pagefind Extended（构建完成后对 `docs/.vitepress/dist` 建立中文分词索引，支持开发/预览环境搜索而不受 `noindex` 影响）
- **图表与交互**：原生 SVG 技术原理图 ＋ Dark Network Observatory Vue 数据面板 ＋ J-Ledger 客户端成本计算器（`localStorage` 持久化与 CSV 导出）
- **多环境索引控制**：
  - 默认开发/预览：`INDEXABLE=false`（输出 `<meta name="robots" content="noindex, nofollow">` 与受限 `robots.txt`）
  - 隔离生产候选验证：`INDEXABLE=true` 输出至隔离产物目录验证正式 `https://jichangj.homes` Canonical、Sitemap、Robots 与 RSS（不自动发布）
- **托管部署配置（本地准备，待授权）**：
  - 首选：`deployment/apache/.htaccess` ＋ `deployment/apache/vhost-jichangj.conf` ＋ 部署验收说明
  - 备用：`docs/public/_headers`、`docs/public/_redirects`、`.node-version`（`22`）、`package.json` `engines`

## 2. 一级导航与规范路由树（~56 篇实质性 Markdown 页面）

| 栏目 / 工程 | 规范 URL | 承载定位与核心内容 |
|---|---|---|
| 首页 | `/` | 不对称杂志封面 Hero、光速云固定四档、八大工程概览 |
| 机场精选（J-Select） | `/recommend/`、`/recommend/ranking/` | 综合机场推荐、商业推荐与客观参考分层、细分场景选购 |
| 优惠情报（J-Deals） | `/deals/`、`/deals/guide/`、`/deals/history/` | 36 条品牌优惠码档案、复制交互、折扣条件核算、历史优惠规则 |
| 价格研究（J-Price） | `/pricing/`、`/pricing/ranking/`、`/pricing/monthly/`、`/pricing/yearly/`、`/pricing/one-time/`、`/pricing/history/` | 231 条原始套餐记录分周期研究、名义每 GB 口径、低预算与大流量对比 |
| 品牌评测（J-Review） | `/brands/` ＋ `/brands/<slug>/` × 34 家 | 全部 34 家品牌档案与深度评测（S 级光速云、A 级重点品牌、B/C 级档案与历史品牌） |
| 消费指南 | `/shopping-guide/`、`/scenarios/` | 新手/学生/多设备/办公/AI/流媒体消费路线与购买前核查 |
| 年度专题（J-Calendar） | `/calendar/` | 新年/开学季/年中/双十一/黑五/年末订阅研究与 2027 预算规划（不虚构活动） |
| 消费工具与比较 | `/tools/`、`/tools/subscription-ledger/`、`/compare/` | J-Ledger 订阅成本账本、2-4 品牌/套餐横向比较工作台 |
| 事实证据（J-Evidence） | `/evidence/`、`/lab/` | 23 份实测/解锁截图档案、12 类图表口径说明、Dark Network Observatory |
| 网络知识与故障 | `/knowledge/`、`/network/`、`/diagnostics/`、`/intel/` | 线路协议百科（IEPL/IPLC/BGP/VLESS/Hysteria 2）、节点超时等排障、风险情报 |
| 客户端/AI/免费资源 | `/clients/`、`/ai/`、`/resources/` | 28 客户端＋45 AI 工具＋48 免费资源全量数据驱动档案与筛选锚点 |
| 全站搜索 | `/search/` | Pagefind 中文全文检索、品牌别名、分类筛选、搜索历史 |
| 可信度与法律中心 | `/about/`、`/methodology/`、`/editorial-policy/`、`/disclosure/`、`/privacy/`、`/terms/`、`/disclaimer/`、`/corrections/`、`/contact/`、`/changelog/`、`/sitemap/` | 完整可信度制度、数据核验口径、推广佣金披露、HTML 网站地图 |

## 3. 统一数据底座（`data/`）
- `data/brands.json`：34 家品牌完整元数据、特征、GEO 实体表、204 条 Q&A、816 组候选关键词、2026-10-19 文字测速记录与原始介绍。
- `data/plans.json`：231 条结构化套餐记录（严格区分周期、重置规则、历史快照与未知流量）。
- `data/coupons.json`：36 条优惠码与折扣规则档案。
- `data/evidence.json`：23 份图片证据索引（16 张 2026-08-11 测速 PNG ＋ 2 张无忧链接 2026-07-18 JPG ＋ 5 张光速云 2026-08-19 JPG）。
- `data/clients.json`：28 份跨平台客户端档案。
- `data/ai-tools.json`：45 份 AI 工具档案。
- `data/free-resources.json`：48 份免费资源档案。
- `data/audit-summary.json`：全库机器校验基线。
