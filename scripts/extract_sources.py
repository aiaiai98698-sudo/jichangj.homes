#!/usr/bin/env python3
"""
Lossless extraction of JichangJ knowledge sources into normalized JSON datasets.
Read-only on source files; copies evidence images to docs/public/evidence/.
"""
import csv
import hashlib
import json
import os
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC_DIR = Path(os.environ.get("JICHANGJ_SRC_DIR", Path.home() / "Desktop" / "机场品牌信息"))
SPEEDTEST_DIR = Path(os.environ.get("JICHANGJ_SPEEDTEST_DIR", Path.home() / "Desktop" / "机场测速实测资料包_2026-08-11_发布整理版_V2"))
GSY_UNLOCK_DIR = Path(os.environ.get("JICHANGJ_GSY_DIR", Path.home() / "Desktop" / "光速云测试图解锁图"))

DATA_DIR = ROOT / "data"
EVIDENCE_PUBLIC_DIR = ROOT / "docs" / "public" / "evidence"
DATA_DIR.mkdir(parents=True, exist_ok=True)
EVIDENCE_PUBLIC_DIR.mkdir(parents=True, exist_ok=True)


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest().upper()


def parse_price_and_traffic(price_str: str, traffic_str: str, cycle_str: str, traffic_cycle_str: str):
    """Parse CNY numeric price, GB numeric quota, and normalized billing/traffic cycles."""
    p_clean = price_str.replace("¥", "").replace("￥", "").replace(",", "").strip()
    m_price = re.search(r"(\d+(?:\.\d+)?)", p_clean)
    price_val = float(m_price.group(1)) if m_price else None
    if price_val is not None and price_val.is_integer():
        price_val = int(price_val)

    t_clean = traffic_str.strip()
    traffic_gb = None
    if "TB" in t_clean.upper():
        m_tb = re.search(r"(\d+(?:\.\d+)?)\s*TB", t_clean, re.I)
        if m_tb:
            traffic_gb = round(float(m_tb.group(1)) * 1024, 2)
    elif "GB" in t_clean.upper():
        m_gb = re.search(r"(\d+(?:\.\d+)?)\s*GB", t_clean, re.I)
        if m_gb:
            traffic_gb = float(m_gb.group(1))
            if traffic_gb.is_integer():
                traffic_gb = int(traffic_gb)
    elif "MB" in t_clean.upper():
        m_mb = re.search(r"(\d+(?:\.\d+)?)\s*MB", t_clean, re.I)
        if m_mb:
            traffic_gb = round(float(m_mb.group(1)) / 1024, 3)

    c_norm = "unknown"
    if "一次性" in cycle_str or "永久" in cycle_str or "不限时" in cycle_str:
        c_norm = "one_time"
    elif "两年" in cycle_str or "2年" in cycle_str:
        c_norm = "biennial"
    elif "三年" in cycle_str or "3年" in cycle_str:
        c_norm = "triennial"
    elif "半年" in cycle_str:
        c_norm = "semiannual"
    elif "季" in cycle_str:
        c_norm = "quarterly"
    elif "年" in cycle_str:
        c_norm = "yearly"
    elif "月" in cycle_str:
        c_norm = "monthly"
    elif "免费" in cycle_str or price_val == 0:
        c_norm = "free"

    tc_norm = "unknown"
    if "一次性" in traffic_cycle_str or "不限时" in traffic_cycle_str or "永久" in traffic_cycle_str or c_norm == "one_time":
        tc_norm = "one_time"
    elif "每日" in traffic_cycle_str or "每天" in traffic_cycle_str:
        tc_norm = "daily_reset"
    elif "每月" in traffic_cycle_str or "月" in traffic_cycle_str:
        tc_norm = "monthly_reset"
    elif "每年" in traffic_cycle_str or "年" in traffic_cycle_str:
        tc_norm = "yearly_total"

    return {
        "priceCny": price_val,
        "trafficGb": traffic_gb,
        "billingCycle": c_norm,
        "billingCycleLabel": cycle_str.strip(),
        "trafficCycle": tc_norm,
        "trafficCycleLabel": traffic_cycle_str.strip(),
    }


def extract_brands():
    path = SRC_DIR / "推广机场品牌清单_SEO_GEO_AEO全品牌增强版_V2.2.txt"
    txt = path.read_text(encoding="utf-8")

    # Split by ## NN｜...
    pattern = re.compile(r"^## (\d{2})｜(.+?) · (第一主推|重点商业推荐|其他收录)\s*$", re.M)
    matches = list(pattern.finditer(txt))
    brands = []
    raw_price_rows_count = 0
    total_keywords_count = 0
    total_qa_count = 0

    for idx, m in enumerate(matches):
        rank = int(m.group(1))
        name = m.group(2).strip()
        tier_label = m.group(3).strip()
        start = m.start()
        end = matches[idx + 1].start() if idx + 1 < len(matches) else txt.find("## 附录 A｜")
        block = txt[start:end]

        m_id = re.search(r"\*\*实体 ID：\*\*\s*`([^`]+)`", block)
        slug = m_id.group(1).strip() if m_id else f"brand-{rank}"

        m_title = re.search(r"- \*\*Title 候选：\*\*\s*(.+)", block)
        m_h1 = re.search(r"- \*\*H1 候选：\*\*\s*(.+)", block)
        m_desc = re.search(r"- \*\*Meta Description 候选：\*\*\s*(.+)", block)
        m_url = re.search(r"- \*\*规范 URL 建议：\*\*\s*`([^`]+)`", block)
        m_intent = re.search(r"- \*\*核心搜索意图：\*\*\s*(.+)", block)
        m_inc = re.search(r"- \*\*信息增量：\*\*\s*(.+)", block)

        # Answer-First B section
        b_match = re.search(r"### B\. Answer-First 品牌介绍.*?\n(.*?)(?=\n### C\.)", block, re.S)
        answer_first = b_match.group(1).strip() if b_match else ""

        # GEO entity table C
        facts = {}
        c_match = re.search(r"### C\. GEO 实体事实表与语义关系\n(.*?)(?=\n\*\*引用方式|\n### D\.)", block, re.S)
        if c_match:
            for row in c_match.group(1).splitlines():
                if row.startswith("| `"):
                    cols = [c.strip() for c in row.strip("|").split("|")]
                    if len(cols) >= 4:
                        fid = cols[0].strip("`")
                        facts[fid] = {
                            "relation": cols[1],
                            "value": cols[2],
                            "status": cols[3],
                        }

        # Keywords D
        kw_match = re.search(r"### D\. 关键词矩阵与搜索意图（(\d+)组候选）\n(.*?)(?=\n> 关键词是选题储备|\n### E\.)", block, re.S)
        keywords = []
        if kw_match:
            for row in kw_match.group(2).splitlines():
                if row.startswith("|") and not row.startswith("| 搜索意图") and not row.startswith("|---"):
                    cols = [c.strip() for c in row.strip("|").split("|")]
                    if len(cols) >= 3:
                        kws = [k.strip() for k in re.split(r"[、,，]", cols[1]) if k.strip()]
                        for k in kws:
                            keywords.append({"intent": cols[0], "keyword": k, "anchor": cols[2].strip("`")})
        total_keywords_count += len(keywords)

        # Price增量 E
        e_match = re.search(r"### E\. 价格信息增量.*?\n(.*?)(?=\n### F\.)", block, re.S)
        price_notes = e_match.group(1).strip() if e_match else ""

        # Q&A F
        f_match = re.search(r"### F\. AEO 自然语言问题与直接答案\n(.*?)(?=\n### G\.)", block, re.S)
        qas = []
        if f_match:
            qa_blocks = re.findall(r"\*\*Q(\d+)\.\s*(.+?)\*\*\s*\n(.+?)(?=\n\*\*Q\d+\.|\Z)", f_match.group(1), re.S)
            for qnum, qtext, atext in qa_blocks:
                qas.append({"id": f"{slug}-q{qnum}", "question": qtext.strip(), "answer": atext.strip()})
        total_qa_count += len(qas)

        # G section
        g_match = re.search(r"### G\. 深评拓展、内链及转化\n(.*?)(?=\n### H\.)", block, re.S)
        editorial_guide = {}
        if g_match:
            for line in g_match.group(1).splitlines():
                lm = re.match(r"- \*\*(.+?)：\*\*\s*(.+)", line.strip())
                if lm:
                    editorial_guide[lm.group(1)] = lm.group(2)

        # H section: raw registration link, features, plans table, perf table, routes, AI/streaming, intro
        h_match = re.search(r"### H\. 原始资料归档.*?\n(.*)", block, re.S)
        h_text = h_match.group(1) if h_match else ""

        m_reg = re.search(r"\*\*注册链接：\*\*\s*`([^`]+)`", h_text)
        if not m_reg:
            m_reg = re.search(r"`(https?://[^`]+)`", facts.get(f"{slug}-entry", {}).get("value", ""))
        affiliate_url = m_reg.group(1).strip() if m_reg else None

        m_base = re.search(r"\*\*基础数据\*\*[：:]\s*(.+)", h_text)
        base_data_raw = m_base.group(1).strip() if m_base else facts.get(f"{slug}-offer", {}).get("value", "")
        base_data_raw = base_data_raw.replace("**", "")
        for fobj in facts.values():
            fobj["value"] = fobj["value"].replace("**", "")

        # Extract coupon codes if any (check both baseDataRaw, facts[offer], and h_text)
        coupon_text = base_data_raw + "\n" + facts.get(f"{slug}-offer", {}).get("value", "") + "\n" + h_text[:1200]
        coupon_codes = []
        m_cand = re.search(r"优惠码候选[：:]\s*([^\n（(。]+)", coupon_text)
        if m_cand:
            for tk in re.split(r"[、,，/\s]+", m_cand.group(1)):
                tk = tk.strip("`「“」”。;； ")
                if re.match(r"^[A-Za-z0-9_-]{2,24}$", tk) and tk not in coupon_codes:
                    coupon_codes.append(tk)
        for m_cp in re.finditer(r"优惠码\s*[`「“:：]*([A-Za-z0-9_-]{2,24})[`」”]?", coupon_text):
            cand = m_cp.group(1)
            if cand not in ("无", "未知", "暂未提供", "暂无", "候选") and cand not in coupon_codes:
                coupon_codes.append(cand)
        coupon_code = coupon_codes[0] if coupon_codes else None

        # Founded year
        m_yr = re.search(r"(20\d{2})\s*年运营", base_data_raw)
        founded_year = int(m_yr.group(1)) if m_yr else None

        # Features bullets
        feat_match = re.search(r"#### (?:0\d\.?\s*)?(?:品牌特征|核心特色).*?\n(.*?)(?=\n####|\Z)", h_text, re.S)
        features = []
        if feat_match:
            for fl in feat_match.group(1).splitlines():
                fl = fl.strip()
                if fl.startswith("- "):
                    features.append(fl[2:].strip())

        # Plans tables: match ALL #### headings containing 套餐价格 or 历史补充套餐 inside H
        plans = []
        plan_sections = re.finditer(
            r"^#### (?:0\d\.?\s*)?(?:套餐价格[^\n]*|历史补充套餐[^\n]*)\n(.*?)(?=\n#### |\Z)",
            h_text,
            re.M | re.S,
        )
        for psec in plan_sections:
            sec_title = psec.group(0).splitlines()[0]
            is_hist_sec = ("历史" in sec_title) or (slug in ("yuzoucloud", "lingdongcloud", "wavenet", "edgenova"))
            sec_body = psec.group(1)
            for row in sec_body.splitlines():
                if not row.strip().startswith("|"):
                    continue
                if re.match(r"^\|\s*(?:套餐名称|名称|---)", row.strip()):
                    continue
                if ("¥" not in row and "￥" not in row):
                    continue
                cols = [c.strip() for c in row.strip("|").split("|")]
                if len(cols) >= 4:
                    raw_price_rows_count += 1
                    p_name = cols[0]
                    raw_cycle = cols[1]
                    raw_price = cols[2]
                    raw_traffic = cols[3] if len(cols) > 3 else ""
                    raw_tcycle = cols[4] if len(cols) > 4 else ""
                    extra = cols[5] if len(cols) > 5 else None
                    # Handle missing traffic cell in 灵动云/浪网 where col 3 is 月付/每日 etc.
                    if raw_traffic in ("每月", "每日", "一次性", "—", "") and not re.search(r"(GB|TB|MB|\d)", raw_traffic, re.I):
                        if not raw_tcycle:
                            raw_tcycle = raw_traffic
                        raw_traffic = ""
                    parsed = parse_price_and_traffic(raw_price, raw_traffic, raw_cycle, raw_tcycle)
                    plans.append({
                        "planId": f"{slug}-p{len(plans)+1}",
                        "brandSlug": slug,
                        "brandName": name,
                        "name": p_name,
                        "rawCycle": raw_cycle,
                        "rawPrice": raw_price,
                        "rawTraffic": raw_traffic or "未明确",
                        "rawTrafficCycle": raw_tcycle or "未明确",
                        "extraNotes": extra,
                        "isHistorical": is_hist_sec,
                        **parsed,
                        "source": "historical_archive (2026-08-09)" if is_hist_sec else "vendor_reported / user_supplied (V2.2)",
                        "availabilityStatus": "historical" if is_hist_sec else "unverified",
                    })

        # Historical speedtest text table (2026-10-19)
        perf_text_records = []
        perf_match = re.search(r"#### 历史测速资料.*?\n(.*?)(?=\n####|\Z)", h_text, re.S)
        perf_note = ""
        if perf_match:
            pblock = perf_match.group(1)
            for row in pblock.splitlines():
                if row.startswith("|") and not row.startswith("| 地区") and not row.startswith("|---"):
                    cols = [c.strip() for c in row.strip("|").split("|")]
                    if len(cols) >= 3:
                        perf_text_records.append({
                            "region": cols[0],
                            "latency": cols[1],
                            "download": cols[2],
                        })
            nm = re.search(r"测速状态[：:].*", pblock)
            if nm:
                perf_note = nm.group(0).strip()

        # AI & Streaming
        ai_match = re.search(r"#### AI 与流媒体资料.*?\n(.*?)(?=\n####|\Z)", h_text, re.S)
        ai_streaming_notes = []
        if ai_match:
            for al in ai_match.group(1).splitlines():
                al = al.strip()
                if al.startswith("- "):
                    ai_streaming_notes.append(al[2:].strip())

        # Vendor intro
        intro_match = re.search(r"#### 介绍说明.*?\n(.*)", h_text, re.S)
        raw_intro = intro_match.group(1).strip() if intro_match else ""

        is_recommended = rank <= 15
        brands.append({
            "rank": rank,
            "slug": slug,
            "name": name,
            "tierLabel": tier_label,
            "isRecommended": is_recommended,
            "isFlagship": slug == "guangsuyun",
            "foundedYear": founded_year,
            "affiliateUrl": affiliate_url,
            "couponCode": coupon_code,
            "couponCodes": coupon_codes,
            "baseDataRaw": base_data_raw,
            "seoTitleCandidate": m_title.group(1).replace("{{SITE_NAME}}", "机场节 JichangJ") if m_title else "",
            "h1Candidate": m_h1.group(1) if m_h1 else "",
            "metaDescriptionCandidate": m_desc.group(1) if m_desc else "",
            "canonicalUrl": f"/brands/{slug}/",
            "searchIntent": m_intent.group(1) if m_intent else "",
            "infoDelta": m_inc.group(1) if m_inc else "",
            "answerFirst": answer_first,
            "facts": facts,
            "features": features,
            "plans": plans,
            "historicalTextPerf": {
                "observedDate": "2026-10-19" if perf_text_records else None,
                "condition": "非晚高峰文字记录（无原始截图与完整环境）" if perf_text_records else None,
                "records": perf_text_records,
                "note": perf_note,
            },
            "aiStreamingNotes": ai_streaming_notes,
            "keywords": keywords,
            "priceNotes": price_notes,
            "qas": qas,
            "editorialGuide": editorial_guide,
            "rawIntro": raw_intro,
            "sourceFile": path.name,
        })

    return brands, raw_price_rows_count, total_keywords_count, total_qa_count


def extract_clients():
    path = SRC_DIR / "通用机场代理客户端大全与SEO_GEO_AEO知识库_V2.0.txt"
    txt = path.read_text(encoding="utf-8")
    # Blocks starting with ================================================================\n04.NN｜Name
    pattern = re.compile(r"={40,}\n04\.(\d{2})｜(.+?)\n={40,}\n(.*?)(?=\n={40,}|\n05｜)", re.S)
    clients = []
    kw_count = 0
    qa_count = 0
    for m in pattern.finditer(txt):
        num = int(m.group(1))
        title_name = m.group(2).strip()
        body = m.group(3)

        def get_field(prefix):
            fm = re.search(rf"^{re.escape(prefix)}[：:]\s*(.+)$", body, re.M)
            return fm.group(1).strip() if fm else ""

        cid = get_field("客户端ID")
        platforms_raw = get_field("平台范围")
        platforms = [p.strip() for p in re.split(r"[、,，/]", platforms_raw) if p.strip()]
        official_url = get_field("官方项目/产品入口")
        checked_info = get_field("资料检查")
        facts = get_field("功能事实与更新")
        focus = get_field("独立研究方向")
        answer_first = get_field("Answer-First介绍")
        seo_title = get_field("SEO Title")
        h1 = get_field("H1")
        meta_desc = get_field("Meta Description")
        kw_raw = get_field("搜索关键词（12组候选）")
        kws = [k.strip() for k in kw_raw.split("；") if k.strip()]
        kw_count += len(kws)

        qas = []
        for q_idx, cn_num in enumerate(["一", "二", "三"], 1):
            qm = re.search(rf"AEO问答{cn_num}[：:]\s*(.+?)\n答[：:]\s*(.+?)(?=\nAEO问答|\n原创教程|\Z)", body, re.S)
            if qm:
                qas.append({"id": f"{cid}-q{q_idx}", "question": qm.group(1).strip(), "answer": qm.group(2).strip()})
        qa_count += len(qas)

        clients.append({
            "index": num,
            "clientId": cid,
            "name": get_field("名称/别名") or title_name,
            "platforms": platforms,
            "platformsRaw": platforms_raw,
            "officialUrl": official_url,
            "checkedInfo": checked_info,
            "facts": facts,
            "focus": focus,
            "answerFirst": answer_first,
            "seoTitle": seo_title,
            "h1": h1,
            "metaDescription": meta_desc,
            "keywords": kws,
            "qas": qas,
            "checkedAt": "2026-12-09",
            "sourceFile": path.name,
        })
    return clients, kw_count, qa_count


def extract_ai_tools():
    path = SRC_DIR / "通用AI工具大全与SEO_GEO_AEO知识库_V1.0.txt"
    txt = path.read_text(encoding="utf-8")
    pattern = re.compile(r"===== (AI-\d{3})｜(.+?) =====\n(.*?)(?=\n===== AI-|\n03｜|\Z)", re.S)
    tools = []
    kw_count = 0
    qa_count = 0
    for m in pattern.finditer(txt):
        code = m.group(1).strip()
        name = m.group(2).strip()
        body = m.group(3)

        def gf(prefix):
            fm = re.search(rf"^{re.escape(prefix)}[：:]\s*(.+)$", body, re.M)
            return fm.group(1).strip() if fm else ""

        kws = [k.strip() for k in re.split(r"[、,，]", gf("关键词候选（12组）")) if k.strip()]
        kw_count += len(kws)
        qas = []
        d_match = re.search(r"D｜AEO问答.*?\n(.*?)(?=\nE｜|\Z)", body, re.S)
        if d_match:
            for qm in re.finditer(r"Q(\d+)[：:]\s*(.+?)\nA[：:]\s*(.+?)(?=\nQ\d+[：:]|\Z)", d_match.group(1), re.S):
                qas.append({"id": f"{code.lower()}-q{qm.group(1)}", "question": qm.group(2).strip(), "answer": qm.group(3).strip()})
        qa_count += len(qas)

        tools.append({
            "code": code,
            "entityId": gf("实体ID"),
            "name": name,
            "category": gf("分类"),
            "provider": gf("提供方"),
            "officialUrl": gf("入口"),
            "status": gf("状态"),
            "sources": [s.strip() for s in gf("来源").split(";") if s.strip()],
            "seoTitle": gf("Title"),
            "h1": gf("H1"),
            "metaDescription": gf("Description"),
            "answerFirst": gf("B｜Answer-First原创介绍\n" if False else name).strip() or "",
            "intro": re.search(r"B｜Answer-First原创介绍\n(.+?)(?=\nC｜)", body, re.S).group(1).strip() if re.search(r"B｜Answer-First原创介绍\n(.+?)(?=\nC｜)", body, re.S) else "",
            "mainTask": gf("主要研究任务"),
            "limitations": gf("实际限制"),
            "factStatus": gf("事实状态"),
            "keywords": kws,
            "qas": qas,
            "checkedAt": "2026-12-09",
            "sourceFile": path.name,
        })
    return tools, kw_count, qa_count


def extract_free_resources():
    path = SRC_DIR / "通用免费资源分享大全与SEO_GEO_AEO知识库_V1.0.txt"
    txt = path.read_text(encoding="utf-8")
    pattern = re.compile(r"### (FR-\d{3})｜(.+?)\n(.*?)(?=\n### FR-|\n## [^#]|\n# 04|\Z)", re.S)
    resources = []
    kw_count = 0
    qa_count = 0
    for m in pattern.finditer(txt):
        code = m.group(1).strip()
        name = m.group(2).strip()
        body = m.group(3)

        meta_line = body.splitlines()[0] if body.splitlines() else ""
        m_rid = re.search(r"资源ID[：:]\s*([^；\s]+)", meta_line)
        m_prov = re.search(r"提供方[：:]\s*([^；\n]+)", meta_line)
        m_cat = re.search(r"所属分类[：:]\s*([^；\n]+)", meta_line)
        m_plat = re.search(r"访问平台[：:]\s*([^\n。]+)", meta_line)

        def gf(prefix):
            fm = re.search(rf"^{re.escape(prefix)}[：:]\s*(.+)$", body, re.M)
            return fm.group(1).strip() if fm else ""

        kws = [k.strip() for k in gf("SEO候选词（不代表实际搜索量）").split("；") if k.strip()]
        kw_count += len(kws)
        qas = []
        for q_num in ["1", "2", "3"]:
            qm = re.search(rf"AEO Q{q_num}[：:]\s*(.+?)\nA{q_num}[：:]\s*(.+?)(?=\nAEO Q|\n内链建议|\Z)", body, re.S)
            if qm:
                qas.append({"id": f"{code.lower()}-q{q_num}", "question": qm.group(1).strip(), "answer": qm.group(2).strip()})
        qa_count += len(qas)

        resources.append({
            "code": code,
            "resourceId": m_rid.group(1).strip() if m_rid else code.lower(),
            "name": name,
            "provider": m_prov.group(1).strip() if m_prov else "",
            "category": m_cat.group(1).strip() if m_cat else "",
            "platforms": m_plat.group(1).strip("。 ") if m_plat else "",
            "officialUrl": gf("官方入口"),
            "verificationStatus": gf("资料核验状态"),
            "freeType": gf("免费类型").rstrip("。"),
            "answerFirst": gf("Answer-First介绍"),
            "limitations": gf("使用条件与限制"),
            "seoTitle": gf("SEO Title候选"),
            "h1": gf("H1候选"),
            "metaDescription": gf("Meta Description候选"),
            "keywords": kws,
            "qas": qas,
            "checkedAt": "2026-12-09",
            "sourceFile": path.name,
        })
    return resources, kw_count, qa_count


def process_evidence(brands):
    # Clean old copied files first
    for f in EVIDENCE_PUBLIC_DIR.glob("*"):
        if f.is_file():
            f.unlink()
    brand_name_to_slug = {b["name"].replace(" ", ""): b["slug"] for b in brands}
    brand_name_to_slug["微风"] = "breezenet"
    brand_name_to_slug["无忧链接"] = "worryfree"

    manifest_path = SPEEDTEST_DIR / "speedtest-manifest.json"
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))

    evidence_items = []
    # 1. 16 PNGs from speedtest-manifest.json
    for asset in manifest["assets"]:
        src = SPEEDTEST_DIR / asset["file"]
        bname = asset["brand"]
        slug = brand_name_to_slug.get(bname.replace(" ", ""), "unknown")
        dest_name = f"{slug}-speedtest-2026-08-11.png"
        dest = EVIDENCE_PUBLIC_DIR / dest_name
        shutil.copy2(src, dest)
        evidence_items.append({
            "evidenceId": f"ev-{slug}-20260811",
            "brandSlug": slug,
            "brandName": bname,
            "kind": "speedtest_screenshot",
            "dataStatus": "measured",
            "reviewStatus": "review-required",
            "testedAt": asset["testedAt"],
            "displayDate": "2026-08-11",
            "protocolDisplayed": asset["protocolDisplayed"],
            "toolFamily": asset["toolFamily"],
            "dateConfidence": asset["dateConfidence"],
            "reviewNote": asset.get("reviewNote", ""),
            "originalFile": asset["file"],
            "publicPath": f"/evidence/{dest_name}",
            "width": 1122,
            "height": 1402,
            "sha256": sha256_file(dest),
            "limitations": manifest["commonLimitations"],
        })

    # 2. Extra 2 JPGs in speedtest dir (无忧链接)
    extra_wf = [
        ("无忧链接.jpg", "ev-worryfree-20260718-speed", "speedtest_screenshot", "2026-07-18T21:40:48+08:00", "2026-07-18", "VLess", "主端 4.3.3 (696) / 喵速 4.7.0 [A11-32] 珠海联通 9Gbps 32线程", "50/50 节点订阅速度实测（含 0/KB 级异常样本）"),
        ("无忧链接2.jpg", "ev-worryfree-20260718-unlock", "unlock_screenshot", "2026-07-18T21:47:23+08:00", "2026-07-18", "VLess", "主端 4.3.3 (696) / 喵速 4.7.0 [A11-32] 珠海联通 9Gbps 32线程", "50/50 节点御三家流媒体（YouTube/Netflix/Disney+）实验性解锁测试"),
    ]
    for idx, (fname, eid, kind, tat, ddate, proto, tool, note) in enumerate(extra_wf, 1):
        src = SPEEDTEST_DIR / fname
        dest_name = f"worryfree-{'speedtest' if idx==1 else 'unlock'}-2026-07-18.jpg"
        dest = EVIDENCE_PUBLIC_DIR / dest_name
        shutil.copy2(src, dest)
        evidence_items.append({
            "evidenceId": eid,
            "brandSlug": "worryfree",
            "brandName": "无忧链接",
            "kind": kind,
            "dataStatus": "measured",
            "reviewStatus": "review-required",
            "testedAt": tat,
            "displayDate": ddate,
            "protocolDisplayed": proto,
            "toolFamily": tool,
            "dateConfidence": "visible-in-image",
            "reviewNote": f"未列入 speedtest-manifest.json 的补充实测原图：{note}",
            "originalFile": fname,
            "publicPath": f"/evidence/{dest_name}",
            "width": None,
            "height": None,
            "sha256": sha256_file(dest),
            "limitations": [
                "single-day snapshot (2026-07-18)",
                "not listed in 2026-08-11 manifest",
                "does not prove long-term stability",
            ],
        })

    # 3. 5 JPGs in 光速云测试图解锁图
    gsy_files = [
        ("photo_2026-08-19_12-13-01.jpg", "ev-guangsuyun-20260819-ct", "speedtest_and_unlock", "Shadowsocks", "主端 4.3.3 (697) 喵速 SC-2.3.1 (长沙电信@2Gbps 6线程) · 62/62节点", "三网普通测速与流媒体/AI解锁（Disney+/Netflix/YouTube/OpenAI/Gemini），图内未见测试时间戳"),
        ("photo_2026-08-19_12-13-50.jpg", "ev-guangsuyun-20260819-cmcc", "speedtest_and_unlock", "Shadowsocks", "主端 4.3.3 (697) 喵速 SC-2.3.1 (广西移动@2Gbps 6线程) · 62/62节点", "三网普通测速与流媒体/AI解锁（Disney+/Netflix/YouTube/OpenAI/Gemini），图内未见测试时间戳"),
        ("photo_2026-08-19_12-13-58.jpg", "ev-guangsuyun-20260819-cu", "speedtest_and_unlock", "Shadowsocks", "主端 4.3.3 (697) 喵速 SC-2.3.1 (河北联通@2Gbps 6线程) · 62/62节点", "三网普通测速与流媒体/AI解锁（Disney+/Netflix/YouTube/OpenAI/Gemini），图内未见测试时间戳"),
        ("photo_2026-08-19_12-18-40.jpg", "ev-guangsuyun-20260819-streaming", "unlock_screenshot", "VLess / AnyTLS", "主端 4.3.3 (696) 喵速 4.7.0 [A14-1] (珠海联通 9Gbps单线程) · 70/70节点", "基础流媒体与平台解锁（YouTube/Netflix/Disney+/Bilibili/TikTok/DAZN/Abema/Bahamut/OpenAI/Steam），图内未见测试时间戳"),
        ("photo_2026-08-19_12-20-10.jpg", "ev-guangsuyun-20260819-speed", "speedtest_screenshot", "VLess", "主端 4.3.3 (696) 喵速 4.7.0 [A14-1] (珠海联通 9Gbps单线程) · 70/70节点", "订阅速度测试（香港/台湾/日本/新加坡/美国 70节点单线程），图内未见测试时间戳"),
    ]
    for idx, (fname, eid, kind, proto, tool, note) in enumerate(gsy_files, 1):
        src = GSY_UNLOCK_DIR / fname
        dest_name = f"guangsuyun-pack-2026-08-19-{idx}.jpg"
        dest = EVIDENCE_PUBLIC_DIR / dest_name
        shutil.copy2(src, dest)
        evidence_items.append({
            "evidenceId": eid,
            "brandSlug": "guangsuyun",
            "brandName": "光速云",
            "kind": kind,
            "dataStatus": "user_supplied",
            "reviewStatus": "review-required",
            "testedAt": "2026-08-19 (file mtime; not printed in image)",
            "displayDate": "2026-08-19",
            "protocolDisplayed": proto,
            "toolFamily": tool,
            "dateConfidence": "file-mtime-only-not-visible-in-image",
            "reviewNote": note,
            "originalFile": fname,
            "publicPath": f"/evidence/{dest_name}",
            "width": None,
            "height": None,
            "sha256": sha256_file(dest),
            "limitations": [
                "no visible test timestamp inside image",
                "contains lilyMiaoKoBot watermark",
                "node counts/protocols differ across batches (62 SS vs 70 VLess+AnyTLS)",
                "does not prove permanent unlock or current availability",
            ],
        })

    return evidence_items


def build_coupons(brands):
    coupons = []
    # Explicit discount notes from V26.0 & brand data
    special_rules = {
        "guangsuyun": {
            "discountSummary": "新人优惠码 AMM（具体折扣与适用套餐待核验）；极速版/定制套餐资料记载：半年9折、年付8折、两年75折、三年7折；轻量版99元/年及147元一次性套餐资料注明不打折",
            "status": "vendor_reported_pending_verification",
            "eligibleScope": "极速版、定制套餐等周期档按资料有长周期阶梯折；99元轻量版与147元永久版不打折；AMM 适用条件需实测/官方确认",
            "limitations": "数学推算示例（极速版25元/月：半年135元、年付240元、两年450元、三年630元）仅作折扣规则验算，非已核实结账实付价",
        },
        "invisible": {
            "discountSummary": "资料记载优惠码候选：yxr888、moon80（后者资料称8折，适用范围与有效期未标注）",
            "status": "vendor_reported_pending_verification",
            "eligibleScope": "两个优惠码均为资料候选，适用套餐、折扣幅度及有效期均需核验",
            "limitations": "存在双优惠码候选差异，未在官方页面实测结账，不可标注为实测有效",
        },
    }
    for b in brands:
        codes = b.get("couponCodes") or ([b["couponCode"]] if b["couponCode"] else [])
        for code in codes:
            sp = special_rules.get(b["slug"], {})
            coupons.append({
                "couponId": f"cp-{b['slug']}-{code.lower()}",
                "brandSlug": b["slug"],
                "brandName": b["name"],
                "rank": b["rank"],
                "isRecommended": b["isRecommended"],
                "couponCode": code,
                "discountSummary": sp.get("discountSummary", f"品牌资料记载优惠码 {code}，具体折扣比例、适用套餐与有效期未完整提供"),
                "eligibleScope": sp.get("eligibleScope", "适用套餐与新老用户条件待核实"),
                "status": sp.get("status", "vendor_reported_pending_verification"),
                "statusLabel": "品牌资料记载（有效性待核实）",
                "observedAt": "2026-12-09",
                "verifiedAt": None,
                "affiliateUrl": b["affiliateUrl"],
                "limitations": sp.get("limitations", "缺少官方有效期与叠加规则，不可宣称为“实测有效”或“今日限时”"),
            })
    return coupons


def main():
    brands, raw_price_rows, b_kws, b_qas = extract_brands()
    clients, c_kws, c_qas = extract_clients()
    ai_tools, a_kws, a_qas = extract_ai_tools()
    resources, r_kws, r_qas = extract_free_resources()
    evidence = process_evidence(brands)
    coupons = build_coupons(brands)

    # Write JSON files
    (DATA_DIR / "brands.json").write_text(json.dumps(brands, ensure_ascii=False, indent=2), encoding="utf-8")
    (DATA_DIR / "clients.json").write_text(json.dumps(clients, ensure_ascii=False, indent=2), encoding="utf-8")
    (DATA_DIR / "ai-tools.json").write_text(json.dumps(ai_tools, ensure_ascii=False, indent=2), encoding="utf-8")
    (DATA_DIR / "free-resources.json").write_text(json.dumps(resources, ensure_ascii=False, indent=2), encoding="utf-8")
    (DATA_DIR / "evidence.json").write_text(json.dumps(evidence, ensure_ascii=False, indent=2), encoding="utf-8")
    (DATA_DIR / "coupons.json").write_text(json.dumps(coupons, ensure_ascii=False, indent=2), encoding="utf-8")

    # Flatten plans
    all_plans = []
    for b in brands:
        all_plans.extend(b["plans"])
    (DATA_DIR / "plans.json").write_text(json.dumps(all_plans, ensure_ascii=False, indent=2), encoding="utf-8")

    summary = {
        "brandsCount": len(brands),
        "recommendedCount": sum(1 for b in brands if b["isRecommended"]),
        "otherBrandsCount": sum(1 for b in brands if not b["isRecommended"]),
        "rawPriceRowsCount": raw_price_rows,
        "parsedPlansCount": len(all_plans),
        "couponsCount": len(coupons),
        "clientsCount": len(clients),
        "aiToolsCount": len(ai_tools),
        "freeResourcesCount": len(resources),
        "evidenceImagesCount": len(evidence),
        "keywordCounts": {
            "brands": b_kws,
            "clients": c_kws,
            "aiTools": a_kws,
            "freeResources": r_kws,
            "total": b_kws + c_kws + a_kws + r_kws,
        },
        "qaCounts": {
            "brands": b_qas,
            "clients": c_qas,
            "aiTools": a_qas,
            "freeResources": r_qas,
            "total": b_qas + c_qas + a_qas + r_qas,
        },
    }
    (DATA_DIR / "audit-summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(summary, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
