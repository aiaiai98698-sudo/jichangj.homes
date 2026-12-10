# KEYWORD-RESEARCH｜SEO/GEO/AEO 关键词研究与规范 URL 映射

> 说明：本台账汇集用户核心词与七份知识资料中提取的 **2,268 组候选关键词**，全部标注为编辑研究候选（`searchVolume: unknown`，未执行付费工具查询或虚构流量）。禁止一词一页机械拆页；同搜索意图统一归并至规范 URL 与正文锚点。

## 1. 一级专题与核心意图映射表

| 优先级 | 搜索主题与代表词群 | 搜索意图 | 规范 URL | 内容定位 / 等级 |
|---|---|---|---|---|
| P0 | 机场推荐、机场排行、机场排行榜、梯子推荐、好用的机场、稳定机场 | 商业综合发现 | `/recommend/`、`/recommend/ranking/` | S 级支柱专题 |
| P0 | 机场优惠码、机场优惠、机场折扣、机场新人优惠、机场年付折扣 | 优惠与交易条件 | `/deals/`、`/deals/guide/`、`/deals/history/` | J-Deals 核心工程 |
| P1 | 机场价格、月付机场、年付机场、不限时机场、大流量套餐、低预算机场 | 价格比较与购买决策 | `/pricing/`、`/pricing/ranking/`、`/pricing/monthly/`、`/pricing/yearly/`、`/pricing/one-time/`、`/pricing/history/` | J-Price 核心数据库 |
| P1 | 机场订阅成本、机场每 GB 价格、机场年度预算 | 消费计算工具 | `/tools/subscription-ledger/` | J-Ledger 交互账本 |
| P1 | 机场品牌大全、机场品牌对比 | 品牌索引与横向对比 | `/brands/`、`/compare/` | 品牌库＋工作台 |
| P2 | 34 家品牌评测（如光速云评测/99 元年付/AMM、Roxi 评测、暮光加速、飞猫云等） | 精准品牌调研 | `/brands/<slug>/` | S/A/B/C 级独立品牌页 |
| P2 | 2026/2027 机场优惠研究、双十一/黑五/开学季/新年订阅预算 | 年度消费专题 | `/calendar/` | J-Calendar 专题 |
| P3 | 机场测速、解锁证据、节点延迟、历史测速报告 | 性能证据查验 | `/evidence/`、`/lab/` | J-Evidence 证据中心 |
| P3 | Clash Verge Rev、v2rayN、Shadowrocket、Stash、FlClash、Hiddify、sing-box 等 28 款客户端 | 客户端安装与兼容 | `/clients/` | 统一客户端数据库 |
| P4 | IEPL、IPLC、BGP、VLESS、Trojan、Hysteria 2、TUN 模式、系统代理、DNS | 网络技术百科 | `/network/`、`/knowledge/` | 原创技术 SVG＋百科 |
| P4 | 新手机场、学生机场、多设备机场、AI/流媒体网络使用条件、购买前核查 | 场景与消费指南 | `/shopping-guide/`、`/scenarios/` | 场景化指南 |
| P5 | 节点超时、订阅失败、连接不稳定、机场跑路预警、退款条件、避坑 | 故障排障与风险 | `/diagnostics/`、`/intel/` | 排障清单与风险情报 |
| P6 | ChatGPT、Claude、Gemini、DeepSeek、Cursor 等 45 款 AI 工具费用与入口 | AI 工具与消费成本 | `/ai/` | 统一 AI 知识库 |
| P6 | 免费网络测速、免费 SEO 工具、开源建站与素材（48 项） | 免费合规资源 | `/resources/` | 统一免费资源库 |

## 2. 候选词汇总统计（与 `data/audit-summary.json` 一致）
- **品牌库候选词**：816 组（34 品牌 × 24 组，均映射至对应 `/brands/<slug>/` 及其 `#pricing`、`#offers`、`#compatibility`、`#network`、`#evidence`、`#scenarios` 锚点）
- **客户端候选词**：336 组（28 款客户端 × 12 组，映射至 `/clients/#<clientId>`）
- **AI 工具候选词**：540 组（45 款工具 × 12 组，映射至 `/ai/#<entityId>`）
- **免费资源候选词**：576 组（48 项资源 × 12 组，映射至 `/resources/#<resourceId>`）
- **自然语言 AEO 问答**：共 567 条（204 品牌 ＋ 84 客户端 ＋ 135 AI ＋ 144 免费资源），归并渲染于对应实体与专题 FAQ 中，确保可见正文与合规 `FAQPage` JSON-LD 同步。
