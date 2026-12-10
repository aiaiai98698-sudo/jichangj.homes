#!/usr/bin/env python3
"""
Generate bespoke Markdown brand pages for all 33 non-flagship brands in data/brands.json.
Preserves docs/brands/guangsuyun/index.md (S-tier flagship) untouched.
"""
import json
import re
from pathlib import Path
from md_sanitize import sanitize_cjk_bold

ROOT = Path(__file__).resolve().parent.parent
brands = json.loads((ROOT / "data" / "brands.json").read_text(encoding="utf-8"))
evidence = json.loads((ROOT / "data" / "evidence.json").read_text(encoding="utf-8"))
coupons = json.loads((ROOT / "data" / "coupons.json").read_text(encoding="utf-8"))
BRAND_BY_SLUG = {b["slug"]: b for b in brands}

NAME_TO_SLUG = {b["name"]: b["slug"] for b in brands}
NAME_TO_SLUG["微风"] = "breezenet"
NAME_TO_SLUG["小明Cloud"] = "xiaoming-cloud"
HISTORICAL_SLUGS = {"yuzoucloud", "lingdongcloud", "wavenet", "edgenova"}

SPECIAL_CONFLICTS = {
    "kuaili": "原始入口已核对并采用修正地址 `https://work.kuailicloud.cc/#/?code=AiqyM8oG`（旧资料中的双 HTTPS 重复前缀仅保留于审计档案追溯）；且明确第三方订阅导入仅限于特定一次性套餐，月付标准周期客户端政策须购买前复核。",
    "breezenet": "当详细价格表（137元/年 100GB/月、27元/月 200GB）与早期摘要出现口径差异时，统一以完整表格记录为准，早期摘要保留为历史参照。",
    "invisible": "详细月付表记录 24元/144GB（优先于旧摘要 100GB）；另有双优惠码候选 `yxr888` 与 `moon80`（后者资料称8折），均需结账前核实适用范围；专属客户端不提供通用第三方订阅链接。",
    "weitu": "资料中收录的节假日 14.9元、79.90元属于限量款记录，不能视为全年长期固定在售套餐。",
    "xiaoming-cloud": "365天 600GB 与 2000GB 属于年度总流量额度，并非每月重置额度，在消费账本核算时按年度总额分摊。",
    "u1s1": "早期记录中的 1000GB 一次性档位在现有详细价格表中无对应记录，不列入当前可比方案。",
    "worryfree": "详细正文记载为专属客户端，而早期汇总表曾出现第三方订阅支持描述；两者并列标明冲突，不自动推断兼容 Clash/Shadowrocket。此外，资料包内包含两张未进入 08-11 manifest 的 `2026-07-18` 测速与御三家解锁原图，已按 `measured / review-required` 完整展示。",
    "firefly": "同时收录常规年付/月付档案与 2026-08-09 历史多周期补充记录（20条），历史记录明确隔离标示，不将“按月购买”误读为 96元/年实付规则。",
    "civetnet": "早期摘要中的 19元入门说法与详细表 25元/月 150GB 存在差异，以详细表优先并保留旧摘要对比说明。",
    "roxi": "品牌列表开头已保留 `https://www.roxi123.us/leon`（邀请码 `leon`）与 2026 运营记载，但原清单末尾亦注明免费日限额、年付原价折扣、客户端清单与退款政策缺失；页面同时展示 VIP/SVIP 权益对照表与缺失待核项目，不自行推算折扣。",
    "lingdongcloud": "属于 2026-08-09 历史多周期档案（含 29 条价格表行），部分原表缺少流量数值的行保持 `未明确/null`，不以“每月”填充数字。",
    "wavenet": "属于 2026-08-09 历史多周期档案（含 29 条价格表行），部分原表缺失流量字段保持空值，不纳入现行在售价格排名。",
    "yuzoucloud": "属于 2026-08-09 历史档案，现有资料不足以列出完整分档价表；另有 2026-08-11 珠海联通 9Gbps VLESS 实测截图，状态为 `review-required`。",
    "edgenova": "属于 2026-08-09 历史档案，包含 18 条多周期与流量包历史记录，当前运营与实时在售状态未知。",
    "kexinyun": "仅录入入门规格提示，缺完整分档价表；2026-08-11 测速截图底部日历日期不够清晰，`dateConfidence` 标为按批次时间推断，发布前须进一步核对原始测速日志。",
}


def build_a_tier_extensions(b, b_evs, b_cps, ev_by_brand):
    """Build A-tier (4,200-6,000+ Han chars) deep analytical sections for commercial recommended brands #02-#15."""
    slug = b["slug"]
    name = b["name"]
    active_plans = [p for p in b.get("plans", []) if not p.get("isHistorical")]
    client_fact = b["facts"].get(f"{slug}-client", {}).get("value", "客户端详情待核实")
    net_fact = b["facts"].get(f"{slug}-network", {}).get("value", "线路细节未完整披露")
    codes_str = ", ".join(c["couponCode"] for c in b_cps)
    coupon_note_active = (
        f"如在结账界面尝试输入资料券码（{codes_str}），务必同时查看收银台有没有另收 3%–5% 聚合网关手续费，以最终扫码弹出实付金额填入 J-Ledger 成本账本才准确。"
        if b_cps
        else "当前库内未单列额外优惠折扣码，按页面标示正价结账并留意支付通道额外费率即可。"
    )
    coupon_note_sparse = (
        f"本品牌资料记录优惠码（{codes_str}）当前待核，可能排除了最便宜的入门特价档"
        if b_cps
        else "核实面板活动通知栏是否另设限时阶梯规则"
    )
    ext = []

    # Section 8: Cycle Cost & Real-Use Math OR Sparse Verification Blueprint
    ext.append("## 八、实付周期成本精算模型与消费敏感度测算\n")
    if active_plans:
        ext.append(
            f"为了防止消费者把年付拆分月价与纯月付混为一谈，下表依据 {name} 已结构化的 **{len(active_plans)} 档现行套餐**，"
            "严格分离计费周期并假设「每月实际只消耗 35GB（轻度办公）/ 120GB（主力开发观影）」两种真实消费水量，拆解您的真实有效单位流量花销：\n"
        )
        ext.append("| 套餐档位名称 | 归属周期 | 一次实付金额 | 标称总流量口径 | 满用名义每GB | 若月只用35GB有效单价 | 若月耗120GB有效单价 |")
        ext.append("|---|---|---:|---:|---:|---:|---:|")
        for p in active_plans:
            pr = p.get("priceCny")
            gb = p.get("trafficGb")
            cyc = p.get("billingCycle")
            raw_cyc = p.get("rawCycle") or cyc
            tc = p.get("rawTrafficCycle") or ""
            if pr is None or gb is None or gb <= 0:
                ext.append(f"| {p['name']} | {raw_cyc} | {p.get('rawPrice','待核')} | {p.get('rawTraffic','未知')} | 待核 | 待核 | 待核 |")
                continue
            if cyc == "monthly":
                nom = f"¥{pr/gb:.3f}/GB"
                u35 = f"¥{pr/min(gb,35):.3f}/GB"
                u120 = f"¥{pr/min(gb,120):.3f}/GB"
                if gb < 120:
                    u120 += "（额度不足需补量）"
            elif cyc == "quarterly":
                total_gb = gb * 3 if "月" in tc else gb
                mo_pr = pr / 3.0
                mo_gb = total_gb / 3.0
                nom = f"¥{pr/max(total_gb,1):.3f}/GB"
                u35 = f"¥{mo_pr/min(mo_gb,35):.3f}/GB"
                u120 = f"¥{mo_pr/min(mo_gb,120):.3f}/GB"
            elif cyc == "yearly":
                total_gb = gb * 12 if ("年" not in tc or "月" in tc) else gb
                mo_pr = pr / 12.0
                mo_gb = total_gb / 12.0
                nom = f"¥{pr/max(total_gb,1):.3f}/GB"
                u35 = f"¥{mo_pr/min(mo_gb,35):.3f}/GB"
                u120 = f"¥{mo_pr/min(mo_gb,120):.3f}/GB"
                if mo_gb < 120:
                    u120 += "（月额不足）"
            elif cyc == "one_time":
                nom = f"¥{pr/gb:.3f}/GB"
                run35 = gb / 35.0
                run120 = gb / 120.0
                u35 = f"同单价（可撑约 {run35:.1f} 月）"
                u120 = f"同单价（仅撑约 {run120:.1f} 月）"
            else:
                nom = "免费/特别档"
                u35 = "参考日限额"
                u120 = "参考日限额"
            ext.append(f"| {p['name']} | {raw_cyc} | ¥{pr:g} | {gb:g}GB（{tc}） | {nom} | {u35} | {u120} |")
        ext.append("")
        ext.append(
            f"### {name} 不同周期配置策略与风险控制线\n"
            f"1. **首单试错上限法则**：无论上述哪一档年付看似折合每月多低，第一次在您当地宽带（电信/联通/移动/校园网）接入 {name} 前，均建议先选可承受的最小短周期（如有月付档则从月付起步，无月付仅短周期起步）实测 7–14 天晚高峰 20:30–22:30 体验，切忌在零亲测前预付整年资金。\n"
            f"2. **流量浪费警报线**：在每月定期重置型套餐里，未用完流量到了账单结算日必定清零归零。如果实测您每月真实消耗低于 40GB，选用小额度轻量档往往比贪图“每 GB 低一分钱”买大流量包一年省下更多真金白银；相反若每月稳定跑视频或拉取大模型容器超过 250GB，请核实节点倍率是否为全 ×1 后再直奔大容量主力档。\n"
            f"3. **结合优惠券核实最终结账净额**：{coupon_note_active}\n"
        )
    else:
        ext.append(
            f"因为当前原始数据库针对 **{name}** 仅存有入门简述提示（`{b['baseDataRaw']}`），未收录官方完整多档价表及所有付款周期的实付金额核对，"
            "依据机场节 V2.0 数据完整性准则，**严禁从单一折算月均提示反推出整年或多年付虚假总额，也不硬算假每 GB 排行榜名次**。"
            f"若您准备考察 {name}，请先登录官方注册面板完成下方**五项实盘核账工单检查**：\n\n"
            "| 官方面板必核项目 | 为什么要亲自核这一条？（常见隐患） | 安全参考落地行动 |\n"
            "|---|---|---|\n"
            "| **1. 实际结账人民币总金额与支付通道加点** | 部分面板标注外币标价或折合月均数，结账界面可能附加 3%–6% 收单网关手续费 | 进入支付宝/微信或合法付款收银确认页，看清最后人民币实付扣款再决定是否扫码 |\n"
            "| **2. 最短可购买周期与重置日口径** | 确认是“允许低门槛单月付起试”，还是最低要求季付/半年/年付且不退不换 | 坚决从最低入门单月付开跑；顺手看清每月重置日是购买顺延 30 天还是每月 1 号 |\n"
            "| **3. 流量真实消耗倍率与节点地区清单** | 核查主力香港/新加坡/日本/美国节点是否全部 ×1 倍率计费，避免热门区扣双倍 | 在控制台商品细节栏查找“倍率说明”或提交售前工单确认后再买 |\n"
            "| **4. 同时在线设备数限制与路由器兼容** | 部分低价入门包对同时连入的不同公网 IP 数限制较严（如限 2–3 台），或影响路由转发 | 核实手机+电脑跨网络并发切换会不会触发风控锁定 |\n"
            f"| **5. 优惠代码适用档位边界** | {coupon_note_sparse} | 购物车输入代码看系统前端返回的实减金额；失效或不适用的码不强求 |\n\n"
        )

    # Section 9: Client Compatibility Deep-Dive
    ext.append("## 九、全平台客户端兼容实操边界与额外软件授权预算分析\n")
    ext.append(
        f"根据档案字段 `{client_fact}` 及线路记录 `{net_fact}`，用户在配置 {name} 到自己日常手头的电脑、手机和家庭路由器时，"
        "务必分清“服务商通道费”和“第三方开源/收费软件授权”这两笔完全不同的账单：\n"
        "- **Windows / macOS / Linux / Android 开源生态（软件授权费 ¥0）**：如果您使用的节点支持通用标准第三方订阅（Clash/Mihomo YAML、sing-box JSON 或 V2Ray Base64 裸链），上述四大系统全部拥有彻底免费开源的活跃客户端（如 `Clash Verge Rev`、`FlClash`、`v2rayN`、`v2rayNG`、`Hiddify`）。请务必只从官方开源项目发布页获取安装包，切勿购买或下载任何站外收费中文打包版。\n"
        "- **iPhone / iPad (iOS) 生态独立开支**：苹果应用商店上架的主流通用代理软件（如 `Shadowrocket`、`Stash`、`Quantumult X` 等）均属独立开发者定价授权，**购买任何机场套餐绝对不会免费赠送苹果端软件兑换码**。在用 [J-Ledger 成本账本](/tools/subscription-ledger/) 核算全年总费用时，记得把这笔独立软件开支一并算进去。\n"
        "- **软路由（OpenWrt）与终端代理专项核查**：只要产品形态明确限用“专属自研客户端”或者常规月付禁止拉取标准第三方订阅（例如隐形人彻底不开放订阅链接、快狸常规月付存在限制、飞猫云第三方兼容状态未证实），就绝对不能盲买后指望直接导入 `OpenClash / PassWall2 / Nikki` 路由插件，也不建议重度依赖命令行 `curl`/`git`/`Docker` 走规则代理的程序员首选，以免日常开发配置受卡。\n"
    )

    # Section 10: Lateral Peer Matrix across real peers
    compare_str = b["editorialGuide"].get("横向研究", b["facts"].get(f"{slug}-compare", ""))
    peer_slugs = ["guangsuyun"] if slug != "guangsuyun" else []
    for bname, pslug in sorted(NAME_TO_SLUG.items(), key=lambda x: -len(x[0])):
        if pslug != slug and pslug not in peer_slugs and bname in compare_str:
            peer_slugs.append(pslug)
    for fallback_slug in ("twilight", "breezenet", "xingdaomeng", "worryfree"):
        if len(peer_slugs) < 4 and fallback_slug != slug and fallback_slug not in peer_slugs:
            peer_slugs.append(fallback_slug)
    peer_slugs = peer_slugs[:3]

    ext.append("## 十、同价位与同生态位竞品品牌横向对照矩阵\n")
    ext.append(
        f"单看一家品牌的宣传表很容易陷入信息茧房。下表严格调用站内真实数据库，将 **{name}** 与另外三家常被消费者并列挑选的代表品牌（均可在 [横向对比工作台](/compare/) 一键同屏对比）拉到同一客观标尺下对照：\n\n"
        "| 品牌名称（站内排位） | 已知现行价格特征 | 客户端订阅开放度 | 独立截图证据留存情况 | 两品牌之间的核心取舍差异分界线 |\n"
        "|---|---|---|---|---|\n"
    )
    all_cmp = [b] + [BRAND_BY_SLUG[s] for s in peer_slugs if s in BRAND_BY_SLUG]
    for idx_c, cb in enumerate(all_cmp):
        cslug = cb["slug"]
        c_plans = [p for p in cb.get("plans", []) if not p.get("isHistorical")]
        if c_plans:
            mo = [p for p in c_plans if p["billingCycle"] == "monthly"]
            yr = [p for p in c_plans if p["billingCycle"] == "yearly"]
            ot = [p for p in c_plans if p["billingCycle"] == "one_time"]
            parts = []
            if mo: parts.append(f"月付¥{min(x['priceCny'] for x in mo):g}起")
            if yr: parts.append(f"年付¥{min(x['priceCny'] for x in yr):g}起")
            if ot: parts.append(f"一次包¥{min(x['priceCny'] for x in ot):g}起")
            pr_desc = " / ".join(parts)
        else:
            pr_desc = f"缺完整多档表（仅记：{cb['baseDataRaw'][:24]}）"
        c_client = cb["facts"].get(f"{cslug}-client", {}).get("value", "待核")
        c_evs = ev_by_brand.get(cslug, [])
        ev_desc = f"留存 {len(c_evs)} 张截图（{','.join(sorted({x['testedAt'] for x in c_evs}))}）" if c_evs else "暂无 08 批次实测图"
        tag = "**当前研究对象**" if idx_c == 0 else "同类对比参照"
        delta = cb["infoDelta"].replace("|", "｜")
        ext.append(f"| [{cb['name']}](/brands/{cslug}/)（#{cb['rank']:02d}｜{tag}） | {pr_desc} | {c_client.replace('|','｜')} | {ev_desc} | {delta} |")
    ext.append("")

    # Section 11: Evidence Reading + 30-day Verification Check
    ext.append("## 十一、实测证据边界审读与“首月 30 天本地验货”四步评分动作\n")
    if b_evs:
        times = "、".join(sorted({f"{x['testedAt']}({x['displayDate']})" for x in b_evs}))
        tools = "、".join(sorted({x["toolFamily"] for x in b_evs}))
        prots = "、".join(sorted({x["protocolDisplayed"] for x in b_evs}))
        ext.append(
            f"本站围绕 **{name}** 真实保存并展示 **{len(b_evs)} 份** 原始图片资产（采集呈现时间：`{times}`｜测试底座环境：`{tools}`｜截图标示协议：`{prots}`）。在参考这些截图时务必牢记三项技术约束：\n"
            "1. **机房大带宽测试端口不等同于家庭宽带上限**：`5Gbps` 或 `9Gbps` 珠海联通底座测出的数据反映的是服务器集群本身吞吐天花板，您自己家里的 300M/500M 宽带最终还会受到本省运营商国际出口路由 QoS 与家用无线路由器转发率的实际约束。\n"
            "2. **午后非高峰与晚高峰抗压参考权重不同**：只有落在 `19:00–23:00` 晚高峰窗口的切片才能较好侧面反映跨海晚间拥堵抗压度；非高峰白昼截图仅能确认当时协议群全数在线通畅、无普遍异常限速。\n"
            "3. **单次截屏绝不构成为期一年的流媒体或 AI 解锁承诺**：版权视频网站与前端 AI 风控服务会隔周清洗机房 IP 段，购后实际是否顺滑依然必须在本地宽带真实运行观察。\n"
        )
    else:
        ext.append(
            f"由于目前资料库里尚未取得 **{name}** 带有时间印记的 `2026-07`/`08` 批次独立测速 PNG 或 JPG 截图，"
            "我们在事实框如实将其标为 `not_tested`。这并不武断代表它不好用，而是意味着消费者在买它之前**缺少独立第三方图形视觉参照，必须更加坚定地遵守“先短周期低成本上车＋亲测本地晚高峰”的铁律**。\n"
        )
    ext.append(
        "建议开号后对照以下四段实操验货表检验是否值得长用：\n"
        "- **第 1–3 天（端口与倍率校对）**：确认您常用的手机与桌面终端均能正常拉取节点或安装官客户端；实际下载一个 500MB 测试文件看面板扣流量是否诚实按 ×1 倍率计算。\n"
        "- **第 4–14 天（晚高峰 20:30–22:30 连续稳定性测试）**：在每天最拥堵的时段连续观看高码率视频流或开启长时间 SSH/AI 对话，观察有没有频繁超时断连或速率雪崩。\n"
        "- **第 15–21 天（跨宽带切换适应度检查）**：在家宽 Wi-Fi 与手机 5G 蜂窝网络交替环境下打开连接，确认切换不卡死且无异常设备并发误封。\n"
        "- **第 22–28 天（月度净用量复盘与续费定调）**：对照官方面板已用流量统计决定下个月是按月维持灵活性、降级转百元轻年付，还是搭配一份 [不限时一次性备用包](/pricing/one-time/) 作副通道。\n"
    )

    return "\n".join(ext)


def build_a_tier_ext_qas(b):
    slug = b["slug"]
    name = b["name"]
    next_q = len(b.get("qas", [])) + 1
    return (
        f"**Q{next_q}. 在商业推荐榜里 {name} 排在第 {b['rank']:02d} 位，这是否意味它一定比排名靠后的品牌速度更快？**  \n"
        f"不是！机场节明确把“15 家固定商业推荐顺序”与“客观价格高低、实测断面速度及运营安全度”彻底剥离。第 {b['rank']:02d} 位仅仅反映站点商业展示序列；具体选哪家必须回到您本人的客户端条件、预算封顶额与实际本地晚高峰测试感受上。\n\n"
        f"**Q{next_q+1}. 在 {name} 的套餐和光速云旗舰方案（¥25 极速版 / ¥99 轻量年付 / ¥147 不限时）之间犹豫时，最直观的筛选分界线在哪里？**  \n"
        f"看两条硬指标：第一比对各自客户端开放自由度（如光速云同时开放自研端与全 Clash/Shadowrocket 订阅、全节点×1倍率且配 6 张跨网测试解码附图）；第二对比您自己的真实月流量与预算区间（例如预算卡死 ¥100 以内或需要 147元/247GB 备用的具体匹配差异）。把两者并排丢进 [横向比较工作台](/compare/) 与 [J-Ledger 成本账本](/tools/subscription-ledger/) 一键算出净差异即可轻松定夺。\n\n"
        f"**Q{next_q+2}. 购买 {name} 之前发现官方面板价格与本页整理数据稍有出入怎么办？**  \n"
        f"本页数据统一标注于 `2026-12-10` 基线整理，若商家官网近期发生价格上调、套餐调整或限时优惠码停用，务必以官网收银台实时展示数字为准。您也可通过页脚的 [内容纠错渠道](/corrections/) 向我们反馈，核实后我们会保留历史变更记录并更新版本。\n\n"
        f"**Q{next_q+3}. 如果在 {name} 购入入门周期后发现不符合自己家里宽带的夜间体验，有没有无痛退场止损建议？**  \n"
        f"由于多数跨境流量包遵循开通消耗后难退现金的行业惯例，只要您坚持只买最小入门短周期起步，最坏情况也仅仅承担当月一二十元试错成本；同时可参考 [消费指南里的三天交接无断连流程](/pricing/monthly/) 提前两三天切入下一家候选订阅，绝不影响正常办公或学习。\n"
    )
def yaml_escape(s: str) -> str:
    return s.replace("\\", "\\\\").replace('"', '\\"').replace("\n", " ").strip()


def sanitize_bare_urls(text: str) -> str:
    # Wrap bare URLs in backticks so markdown-it never auto-links next to CJK punctuation or strips sponsored attrs
    return re.sub(r"(?<![`\"(>])(https?://(?:https?://)?[A-Za-z0-9._~:/?#\[\]@!$&'()*+,;=%-]+)", r"`\1`", text)


def linkify_peers(text: str, self_slug: str) -> str:
    out = text
    for bname, bslug in sorted(NAME_TO_SLUG.items(), key=lambda x: -len(x[0])):
        if bslug == self_slug:
            continue
        if bname in out and f"[{bname}]" not in out:
            out = out.replace(bname, f"[{bname}](/brands/{bslug}/)", 1)
    return out


def main():
    ev_by_brand = {}
    for e in evidence:
        ev_by_brand.setdefault(e["brandSlug"], []).append(e)
    cp_by_brand = {}
    for c in coupons:
        cp_by_brand.setdefault(c["brandSlug"], []).append(c)

    generated = 0
    for b in brands:
        slug = b["slug"]
        if slug == "guangsuyun":
            continue

        b_evs = ev_by_brand.get(slug, [])
        b_cps = cp_by_brand.get(slug, [])
        is_hist = slug in HISTORICAL_SLUGS

        title = b["seoTitleCandidate"] or f"{b['name']}机场评测与套餐价格"
        title = title.replace("｜机场节 JichangJ", "").strip()
        h1 = b["h1Candidate"] or f"{b['name']}机场品牌评测与购买指南"
        desc = b["metaDescriptionCandidate"] or b["answerFirst"][:145]
        bc_title = f"{b['name']}评测"

        lines = [
            "---",
            f'title: "{yaml_escape(title)}"',
            f'seoTitle: "{yaml_escape(title)}"',
            f'description: "{yaml_escape(desc)}"',
            "pageType: brand",
            f'breadcrumbTitle: "{yaml_escape(bc_title)}"',
            "publishedAt: 2026-12-10",
            "updatedAt: 2026-12-10",
            f'sourceSummary: "推广机场品牌清单 V2.2（档案 #{b["rank"]:02d}）{" ＋ 实测截图证据" if b_evs else ""}"',
        ]
        if b["qas"]:
            lines.append("faqs:")
            for q in b["qas"]:
                lines.append(f'  - question: "{yaml_escape(q["question"])}"')
                lines.append(f'    answer: "{yaml_escape(q["answer"])}"')
        lines.append("---\n")

        lines.append(f"# {h1}\n")
        lines.append(f'<BrandProfile slug="{slug}" />\n')

        # Section 1: Answer-First
        lines.append("## 一、Answer-First 核心研判与品牌定位\n")
        if is_hist:
            lines.append(f"> **历史档案提示**：{b['name']} 在本站资料库中属于 **2026-08-09 历史归档品牌**，当前真实运营状态、官方域名可访问性及最新在售价格均未独立核验，页面内容不纳入现行在售套餐排行。\n")
        elif b["isRecommended"]:
            lines.append(f"{b['name']} 位于机场节商业推荐序列第 **{b['rank']:02d}** 位（重点商业推荐）。需要明确的是，商业排序仅用于编辑展位组织，不代表速度、稳定性或安全性的客观排名。\n")
        else:
            lines.append(f"{b['name']} 属于机场节完整收录档案（第 **{b['rank']:02d}** 位），页面汇总了品牌原始资料、套餐结构、使用条件与核验缺口，方便用户在统一消费口径下进行横向比较。\n")

        lines.append(f"{b['answerFirst']}\n")

        # Section 2: Facts & Features
        lines.append("## 二、基础档案、品牌特征与技术条件\n")
        if b["features"]:
            lines.append("根据原始资料登记，该品牌呈现以下产品与线路描述（标为 `vendor_reported / user_supplied`，未全部执行端到端验证）：\n")
            for feat in b["features"]:
                lines.append(f"- {feat}")
            lines.append("")

        if b["facts"]:
            lines.append("### GEO 实体事实核验矩阵\n")
            lines.append("| 事实维度 | 资料记载内容 | 核验状态 |")
            lines.append("|---|---|---|")
            for fid, fobj in b["facts"].items():
                val = fobj["value"].replace("|", "｜").replace("\n", " ")
                lines.append(f"| {fobj['relation']} | {val} | {fobj['status']} |")
            lines.append("")

        # Section 3: Pricing & Cost Research
        lines.append("## 三、套餐结构、价格口径与消费成本分析\n")
        if b["plans"]:
            lines.append(f"上表已静态列出 {b['name']} 收录的 **{len(b['plans'])} 条** 原始套餐记录。选购时请务必将**月付、年付与一次性总流量**分开核算：\n")
            if b["priceNotes"]:
                lines.append(f"{b['priceNotes']}\n")
            lines.append("- **周期与结算区分**：年付折合月价仅代表按 12 个月摊销的数学参考值，实际结账需一次性支付全年款项，并承受对应周期的服务连续性风险。")
            lines.append("- **流量重置边界**：每月重置额度不可跨月结转；而一次性流量包虽无固定到期日（以品牌持续运营为前提），通常单 GB 名义成本高于周期套餐，适合作为低频备用通道。可通过 [J-Ledger 订阅成本账本](/tools/subscription-ledger/) 按个人月用量试算。\n")
        else:
            lines.append(f"目前原始资料对 {b['name']} **未提供完整多档套餐价格表**，仅在基础数据中提及入门规格参考（`{b['baseDataRaw']}`）。依据本站数据治理规范，缺少明确付款总额与计费周期时，不反推年付总价或强行计算每 GB 成本，建议购买前先访问原始入口页面核对最新结算清单。\n")

        # Section 4: Coupons & Conflicts
        if b_cps or slug in SPECIAL_CONFLICTS:
            lines.append("## 四、优惠条件与多来源冲突说明\n")
            if b_cps:
                for c in b_cps:
                    lines.append(f"- **优惠码 `{c['couponCode']}`**：{c['discountSummary']}；当前状态为 `{c['statusLabel']}`。{c['limitations']}")
            if slug in SPECIAL_CONFLICTS:
                lines.append(f"- **资料冲突与版本校准**：{SPECIAL_CONFLICTS[slug]}")
            lines.append("")

        # Section 5: Client Compatibility & AI/Streaming & Evidence
        lines.append("## 五、客户端支持、AI/流媒体条件与证据边界\n")
        client_fact = b["facts"].get(f"{slug}-client", {}).get("value", "客户端支持详情待核实")
        net_fact = b["facts"].get(f"{slug}-network", {}).get("value", "线路与地区细节未完整披露")
        lines.append(f"- **线路与节点**：{net_fact}。如欲了解 IEPL、IPLC、BGP 与各类协议原理，请参阅 [网络技术与线路协议百科](/network/)。")
        lines.append(f"- **客户端条件**：{client_fact}。通用第三方客户端（如 [Clash Verge Rev](/clients/#clash-verge-rev)、[v2rayN](/clients/#v2rayn)、[Shadowrocket](/clients/#shadowrocket)）软件授权与机场订阅相互独立，不因购买套餐自动获得收费软件授权。")
        if b["aiStreamingNotes"]:
            lines.append("- **AI 与流媒体资料（仅品牌资料记载，非本站独立全区实测）**：")
            for note in b["aiStreamingNotes"]:
                lines.append(f"  - {note}")
        if b_evs:
            lines.append(f"- **原始实测/解锁截图说明**：本站保存了 {b['name']} 的 {len(b_evs)} 份原始截图（标记为 `measured / review-required`），页首画廊已完整呈现。单日截图只能证明当次测试节点与工具环境下的表现，不能推导出长期晚高峰稳定或全部节点永久解锁。")
        elif b["historicalTextPerf"]["records"]:
            lines.append("- **历史文字测速说明**：上文面板展示了 2026-10-19 非晚高峰历史文字记录，缺少原始截图与设备环境，仅作历史参照。")
        else:
            lines.append("- **实测证据状态**：当前尚未获得该品牌的独立实测截图，相关性能字段保持 `not_tested / 未知`，不以文字宣传替代测量。")
        lines.append("")

        # Section 6: Scenarios, Lateral Comparison & Pre-purchase Check
        lines.append("## 六、适用人群、横向比较对象与购买前核查\n")
        ed = b["editorialGuide"]
        rec_readers = ed.get("推荐读者", b["facts"].get(f"{slug}-scenario", {}).get("value", "需对照自身预算与客户端条件的用户"))
        avoid_readers = ed.get("不宜直接推荐的情况", b["facts"].get(f"{slug}-limits", {}).get("value", "缺少完整价格或条款核验前的直接大额长周期下单"))
        compare_peers = ed.get("横向研究", b["facts"].get(f"{slug}-compare", {}).get("value", "光速云、暮光加速"))
        compare_peers_linked = linkify_peers(compare_peers, slug)

        lines.append(f"- **适合关注的人群**：{rec_readers}")
        lines.append(f"- **不宜直接下单或须谨慎核对的情形**：{avoid_readers}")
        lines.append(f"- **建议横向比较品牌**：{compare_peers_linked}（您也可以在 [品牌横向对比工作台](/compare/) 自选最多 4 家品牌同屏对比）。")
        lines.append(f"- **购买前检查**：核对真实结账价格、流量倍率、同时在线设备数及退款条款；通过推广入口注册前请知悉该链接可能为本站带来佣金（详见 [商业推广说明](/disclosure/)）。\n")

        # Section 7: Raw Vendor Intro (contextualized), A-tier extension (for recommended brands), & FAQ
        if b["rawIntro"]:
            lines.append("### 原始资料综述摘编（供溯源参照）\n")
            lines.append(f"{sanitize_bare_urls(b['rawIntro'])}\n")

        if b.get("isRecommended"):
            lines.append(build_a_tier_extensions(b, b_evs, b_cps, ev_by_brand))
            lines.append("## 十二、常见问题（AEO）\n")
        else:
            lines.append("## 七、常见问题（AEO）\n")

        if b["qas"]:
            for idx, q in enumerate(b["qas"], 1):
                lines.append(f"**Q{idx}. {q['question']}**  ")
                lines.append(f"{q['answer']}\n")

        if b.get("isRecommended"):
            lines.append(build_a_tier_ext_qas(b))

        lines.append("---\n")
        lines.append("**相关频道**：[返回 34 家机场品牌库](/brands/) ｜ [查看 J-Price 价格排行](/pricing/ranking/) ｜ [使用 J-Ledger 订阅成本账本](/tools/subscription-ledger/) ｜ [查看实测证据中心](/evidence/)\n")

        out_dir = ROOT / "docs" / "brands" / slug
        out_dir.mkdir(parents=True, exist_ok=True)
        (out_dir / "index.md").write_text(sanitize_cjk_bold("\n".join(lines)), encoding="utf-8")
        generated += 1

    print(f"Generated {generated} brand review pages cleanly.")


if __name__ == "__main__":
    main()
