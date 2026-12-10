<script setup lang="ts">
import { computed } from 'vue'
import {
  brands,
  coupons,
  evidenceList,
  flagshipHomeFixedTiers,
  auditSummary,
} from '../utils/catalog'
import CouponCopyChip from './CouponCopyChip.vue'

const flagship = computed(() => brands[0])
const recommendedBrands = computed(() => brands.filter((b) => b.isRecommended))
const previewCoupons = computed(() => coupons.slice(0, 6))
</script>

<template>
  <div class="jj-home" data-content-body data-pagefind-body>
    <span data-pagefind-filter="栏目" hidden>站内专题</span>
    <!-- 1. Asymmetric Editorial Hero (63% / 37%) -->
    <section class="jj-hero-grid" aria-label="机场节封面主视区">
      <div class="jj-hero-main">
        <div class="jj-hero-kicker">
          <span class="jj-badge jj-badge-accent">Jubilee Editorial · 2026 研究卷</span>
          <span class="jj-badge">Jubilee · Journal · Journey</span>
        </div>
        <div class="jj-slogan">精选好网络，订阅更有数</div>
        <h1 class="jj-hero-h1">
          机场推荐与套餐优惠指南：机场排行榜、品牌评测及网络订阅价格研究
        </h1>
        <p class="jj-hero-desc">
          机场节（JichangJ）汇集 {{ auditSummary.brandsCount }} 家机场品牌、{{ auditSummary.parsedPlansCount }} 条套餐价格记录、{{ auditSummary.couponsCount }} 条优惠码档案、{{ auditSummary.evidenceImagesCount }} 份实测与解锁图证据，以及 {{ auditSummary.clientsCount }} 款客户端、{{ auditSummary.aiToolsCount }} 款 AI 工具与 {{ auditSummary.freeResourcesCount }} 项免费资源，通过原创评测、订阅成本计算与可复核事实口径，帮您算清实际付款、流量周期与消费风险。
        </p>

        <div class="jj-hero-actions">
          <a href="/recommend/" class="jj-btn-primary">浏览机场综合推荐</a>
          <a href="/pricing/" class="jj-btn-secondary">查询 231 条套餐价格库</a>
          <a href="/tools/subscription-ledger/" class="jj-btn-secondary">打开 J-Ledger 成本账本</a>
        </div>

        <div class="jj-hero-metrics">
          <div>
            <strong class="tabular-nums">{{ auditSummary.brandsCount }}</strong>
            <span>收录机场品牌</span>
          </div>
          <div>
            <strong class="tabular-nums">{{ auditSummary.parsedPlansCount }}</strong>
            <span>原始价格记录</span>
          </div>
          <div>
            <strong class="tabular-nums">{{ auditSummary.evidenceImagesCount }}</strong>
            <span>实测与解锁原图</span>
          </div>
          <div>
            <strong class="tabular-nums">{{ auditSummary.qaCounts.total }}</strong>
            <span>AEO 问答档案</span>
          </div>
        </div>
      </div>

      <!-- Right 37%: Flagship 光速云 Dark Card -->
      <aside class="jj-flagship-card" aria-label="第一主推品牌光速云">
        <div class="jj-flagship-top">
          <span class="jj-badge jj-badge-dark">第一主推品牌 · 商业推荐第 01 位</span>
          <span style="font-size: 12px; color: #B3C0D1">资料记载 2020 年运营</span>
        </div>

        <h2 style="margin: 10px 0 6px; font-size: 1.55rem; color: #FAF9F6">光速云</h2>
        <p style="margin: 0 0 14px; font-size: 13.5px; color: #DED9D1; line-height: 1.65">
          资料列有 IEPL / 企业级内网专线及部分套餐 IPLC，提供自研客户端与 Clash / Shadowrocket 订阅支持，含 99 元/年轻量版、25 元/月极速版与 147 元/次 247GB 一次性档。
        </p>

        <div class="jj-flagship-stats">
          <div class="jj-flagship-stat">
            <span>年付入门实付</span>
            <strong class="tabular-nums">¥99 / 年</strong>
            <small>69GB/月 · 折合 ¥8.25/月</small>
          </div>
          <div class="jj-flagship-stat">
            <span>月付入门实付</span>
            <strong class="tabular-nums">¥25 / 月</strong>
            <small>168GB/月 · 全节点×1</small>
          </div>
        </div>

        <div class="jj-flagship-coupon">
          <span style="font-size: 12px; color: var(--jj-champagne); display: block; margin-bottom: 6px">
            资料记载新人优惠码（适用范围与折扣待核验）：
          </span>
          <CouponCopyChip code="AMM" status-label="轻量/147档不打折" />
        </div>

        <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 16px">
          <a href="/brands/guangsuyun/" class="jj-flagship-link-sub">阅读万字旗舰深评</a>
          <a
            :href="flagship.affiliateUrl || '/brands/guangsuyun/'"
            target="_blank"
            rel="nofollow sponsored noopener"
            class="jj-flagship-link-cta"
          >
            前往光速云注册 ↗
          </a>
        </div>
        <p style="margin: 10px 0 0; font-size: 11.5px; color: #B3C0D1">
          含推广链接，通过链接注册可能为本站带来佣金。商业推荐顺序不代表实测性能或稳定性排名。
        </p>
      </aside>
    </section>

    <!-- 2. Fixed 4 Tiers of 光速云 (Strictly Static Order: Monthly -> Yearly -> One-Time) -->
    <section class="jj-section" aria-label="光速云固定四档套餐">
      <div class="jj-section-head">
        <div>
          <span class="jj-section-kicker">固定展示档位 · 月付 → 年付 → 一次性</span>
          <h2>光速云代表套餐固定四档（非智能排序）</h2>
        </div>
        <a href="/brands/guangsuyun/#pricing" class="jj-more-link">查看完整七档与折扣验算 →</a>
      </div>

      <div class="jj-tier-grid">
        <article v-for="tier in flagshipHomeFixedTiers" :key="tier.planId" class="jj-ticket">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px">
            <span class="jj-badge">{{ tier.cycleLabel }}</span>
            <span style="font-size: 12px; color: var(--jj-muted)">光速云资料记载</span>
          </div>
          <h3 style="margin: 0 0 6px; font-size: 1.15rem; color: var(--jj-ink)">{{ tier.name }}</h3>
          <div class="tabular-nums" style="font-size: 1.5rem; font-weight: 800; color: var(--jj-accent); margin-bottom: 4px">
            {{ tier.priceText }}
          </div>
          <div style="font-weight: 600; font-size: 14px; color: var(--jj-ink); margin-bottom: 10px">
            流量规格：{{ tier.trafficText }}
          </div>
          <p style="margin: 0; font-size: 12.5px; color: var(--jj-muted); line-height: 1.6">
            {{ tier.note }}
          </p>
        </article>
      </div>
    </section>

    <!-- 3. J-Select: 15 Commercial Recommended Brands -->
    <section class="jj-section" aria-label="重点商业推荐品牌">
      <div class="jj-section-head">
        <div>
          <span class="jj-section-kicker">J-Select 机场精选 · 固定商业顺序</span>
          <h2>15 家重点商业推荐与 34 家完整档案入口</h2>
        </div>
        <a href="/brands/" class="jj-more-link">浏览全部 34 家品牌档案 →</a>
      </div>

      <div class="jj-brand-grid">
        <article v-for="b in recommendedBrands" :key="b.slug" class="jj-ticket jj-brand-card">
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 6px; margin-bottom: 8px">
            <span class="jj-badge" :class="b.isFlagship ? 'jj-badge-accent' : ''">
              {{ b.isFlagship ? '01 · 第一主推' : `${String(b.rank).padStart(2, '0')} · 商业推荐` }}
            </span>
            <span style="font-size: 12px; color: var(--jj-muted)">
              {{ b.foundedYear ? `${b.foundedYear}年资料` : '年份待核' }}
            </span>
          </div>
          <h3 style="margin: 0 0 6px; font-size: 1.1rem">
            <a :href="b.canonicalUrl" style="color: var(--jj-ink)">{{ b.name }}</a>
          </h3>
          <p style="margin: 0 0 10px; font-size: 13px; color: var(--jj-muted); line-height: 1.55">
            {{ b.infoDelta || b.searchIntent }}
          </p>
          <div style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center; justify-content: space-between; margin-top: auto; padding-top: 8px; border-top: 1px solid var(--jj-border)">
            <span style="font-size: 12px; color: var(--jj-ink)">
              {{ b.plans.length > 0 ? `已录 ${b.plans.length} 档套餐` : '仅有入门提示' }}
            </span>
            <a :href="b.canonicalUrl" style="font-size: 13px; font-weight: 600">查看评测 →</a>
          </div>
        </article>
      </div>
    </section>

    <!-- 4. J-Deals & J-Price Band -->
    <section class="jj-section jj-warm-band" aria-label="优惠情报与价格研究">
      <div class="jj-split-2">
        <div>
          <span class="jj-section-kicker">J-Deals 优惠情报中心</span>
          <h2 style="margin-top: 4px">真实优惠码记录与核验分层</h2>
          <p style="font-size: 14px; color: #4A4945">
            全库共整理 {{ coupons.length }} 条品牌资料优惠码记录。未通过官方结账验证前，统一标为「品牌资料记载（有效性待核实）」，绝不标注「今日限时」或虚构原价划线。
          </p>
          <div style="display: grid; gap: 10px; margin: 16px 0">
            <div v-for="cp in previewCoupons" :key="cp.couponId" class="jj-coupon-row">
              <div>
                <a :href="`/brands/${cp.brandSlug}/`" style="font-weight: 700; color: var(--jj-ink)">{{ cp.brandName }}</a>
                <div style="font-size: 12px; color: var(--jj-muted)">{{ cp.eligibleScope }}</div>
              </div>
              <CouponCopyChip :code="cp.couponCode" />
            </div>
          </div>
          <a href="/deals/" class="jj-more-link">查看全部 {{ coupons.length }} 条优惠情报与折扣验算 →</a>
        </div>

        <div>
          <span class="jj-section-kicker">J-Price & J-Ledger 价格与成本</span>
          <h2 style="margin-top: 4px">按实际付款周期拆解订阅成本</h2>
          <p style="font-size: 14px; color: #4A4945">
            拒绝将「年付折合月价」伪装为月付价格，亦不把「一次性总流量」与「每月重置流量」混排。请进入分周期专题或使用成本账本自行核对预算。
          </p>
          <div class="jj-price-entry-grid">
            <a href="/pricing/monthly/" class="jj-ticket jj-mini-entry">
              <strong>月付机场专题</strong>
              <span>低试错周期实付对比</span>
            </a>
            <a href="/pricing/yearly/" class="jj-ticket jj-mini-entry">
              <strong>年付机场专题</strong>
              <span>年付总价与折合月价分析</span>
            </a>
            <a href="/pricing/one-time/" class="jj-ticket jj-mini-entry">
              <strong>不限时一次性</strong>
              <span>按预期月用量估算可用月数</span>
            </a>
            <a href="/tools/subscription-ledger/" class="jj-ticket jj-mini-entry" style="background: var(--jj-dark); color: #FAF9F6">
              <strong style="color: var(--jj-champagne)">打开 J-Ledger 账本</strong>
              <span style="color: #DED9D1">自定义折扣、本地收藏与 CSV 导出</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. Eight Core Engineering Pillars & Knowledge Matrix -->
    <section class="jj-section" aria-label="八大工程与知识生态">
      <div class="jj-section-head">
        <div>
          <span class="jj-section-kicker">J-Evidence · J-Calendar · J-Guide</span>
          <h2>事实证据、年度消费、网络百科与全生态工具库</h2>
        </div>
        <a href="/sitemap/" class="jj-more-link">查看全站内容地图 →</a>
      </div>

      <div class="jj-pillar-grid">
        <a href="/evidence/" class="jj-ticket jj-pillar-card">
          <span class="jj-badge jj-badge-warn">review-required 实证</span>
          <h3>J-Evidence 事实证据中心</h3>
          <p>收录 2026-08-11 16 家测速原图、2026-07-18 无忧链接补图及 2026-08-19 光速云 5 张三网/解锁原图（共 23 份），完整保留水印、时间戳与测试局限。</p>
        </a>
        <a href="/calendar/" class="jj-ticket jj-pillar-card">
          <span class="jj-badge">年度消费研究</span>
          <h3>J-Calendar 年度消费专题</h3>
          <p>梳理新年、开学季、年中、双十一与黑五订阅规律，以及 2027 年预算前瞻研究，严禁虚构尚未确认的商家促销活动。</p>
        </a>
        <a href="/clients/" class="jj-ticket jj-pillar-card">
          <span class="jj-badge">28 款软件档案</span>
          <h3>代理客户端知识库</h3>
          <p>覆盖 Clash Verge Rev、v2rayN、Shadowrocket、Stash、FlClash、Hiddify、OpenClash 等六大平台官方入口与订阅兼容边界。</p>
        </a>
        <a href="/network/" class="jj-ticket jj-pillar-card">
          <span class="jj-badge">原创技术图解</span>
          <h3>网络技术与线路协议百科</h3>
          <p>厘清 IEPL、IPLC、BGP、VLESS、Trojan、Hysteria 2、系统代理与 TUN 模式概念，附原理 SVG 图解与误区排查。</p>
        </a>
        <a href="/ai/" class="jj-ticket jj-pillar-card">
          <span class="jj-badge">45 款工具档案</span>
          <h3>AI 工具与消费成本中心</h3>
          <p>解析 ChatGPT、Claude、Gemini、Cursor、DeepSeek 等 8 类工具的订阅与 API 计费边界，不承诺购买机场即全区可用。</p>
        </a>
        <a href="/resources/" class="jj-ticket jj-pillar-card">
          <span class="jj-badge">48 项合法资源</span>
          <h3>免费资源分享中心</h3>
          <p>严选 Cloudflare Speed Test、Google Search Console、VitePress、Pagefind 等合法开源与免费公共服务，拒绝盗版与破解。</p>
        </a>
      </div>
    </section>

    <!-- 6. Pre-purchase Checklist & Diagnostics -->
    <section class="jj-section jj-checklist-band" aria-label="购买前核查清单">
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; align-items: start">
        <div>
          <span class="jj-section-kicker">购买前消费核查</span>
          <h2 style="margin-top: 4px">订阅机场前必须确认的五项事实</h2>
          <ol style="padding-left: 20px; margin: 12px 0 0; font-size: 14px; color: #34373B; line-height: 1.8">
            <li>核对<strong>实际结账金额</strong>与<strong>付款周期</strong>，不要把年付折算价误认为月付门槛。</li>
            <li>区分<strong>每月重置流量</strong>、<strong>年度总流量</strong>与<strong>一次性总流量</strong>，留意流量倍率规则。</li>
            <li>核查目标品牌是否支持第三方通用订阅（Clash / Shadowrocket）抑或仅限专属客户端。</li>
            <li>单日测速截图仅证明当次链路与并发条件，不能直接推导长期晚高峰表现或永久解锁。</li>
            <li>确认优惠码的适用套餐与新老用户条件；年付虽单价较低，但需承担更长周期的服务中断风险。</li>
          </ol>
        </div>
        <div class="jj-ticket" style="background: var(--jj-surface)">
          <h3 style="margin-top: 0">快速直达故障排障与消费工具</h3>
          <div style="display: grid; gap: 10px">
            <a href="/diagnostics/" class="jj-diag-link">🛠️ 节点超时、订阅导入失败与 TUN 排查指南 →</a>
            <a href="/intel/" class="jj-diag-link">🛡️ 长期订阅风险、虚假测速识别与跑路预警常识 →</a>
            <a href="/compare/" class="jj-diag-link">⚖️ 2–4 家机场套餐与协议横向对照工作台 →</a>
            <a href="/shopping-guide/" class="jj-diag-link">🧭 新手 / 学生 / 多设备 / AI 办公选购指南 →</a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.jj-home {
  display: grid;
  gap: 44px;
  min-width: 0;
  max-width: 100%;
}

.jj-home > section,
.jj-hero-grid > * {
  min-width: 0;
  max-width: 100%;
}

.jj-hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 63%) minmax(0, 37%);
  gap: 24px;
  align-items: stretch;
  min-width: 0;
}

.jj-hero-main {
  background: var(--jj-surface);
  border: 1px solid var(--jj-border);
  border-radius: var(--jj-radius-lg);
  padding: 32px 34px;
  box-shadow: var(--jj-shadow-sm);
  display: flex;
  flex-direction: column;
}

.jj-hero-kicker {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.jj-slogan {
  font-size: 15px;
  font-weight: 700;
  color: var(--jj-accent);
  margin-bottom: 6px;
}

.jj-hero-h1 {
  margin: 0 0 14px;
  font-size: clamp(1.75rem, 2.7vw, 2.38rem);
  line-height: 1.26;
  font-weight: 800;
  color: var(--jj-ink);
}

.jj-hero-desc {
  margin: 0 0 22px;
  font-size: 15px;
  color: #4A4945;
  line-height: 1.75;
}

.jj-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 24px;
}

.jj-btn-primary {
  padding: 11px 18px;
  border-radius: 10px;
  background: var(--jj-accent);
  color: #FFFFFF;
  font-weight: 700;
  font-size: 14.5px;
}

.jj-btn-primary:hover {
  background: var(--jj-accent-hover);
  color: #FFFFFF;
}

.jj-btn-secondary {
  padding: 11px 16px;
  border-radius: 10px;
  background: var(--jj-warm);
  border: 1px solid var(--jj-border);
  color: var(--jj-ink);
  font-weight: 600;
  font-size: 14px;
}

.jj-btn-secondary:hover {
  border-color: var(--jj-accent);
  color: var(--jj-accent);
}

.jj-hero-metrics {
  margin-top: auto;
  padding-top: 18px;
  border-top: 1px solid var(--jj-border);
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.jj-hero-metrics strong {
  display: block;
  font-size: 1.35rem;
  color: var(--jj-ink);
}

.jj-hero-metrics span {
  font-size: 12px;
  color: var(--jj-muted);
}

.jj-flagship-card {
  background: var(--jj-dark);
  color: #FAF9F6;
  border-radius: var(--jj-radius-lg);
  padding: 26px 26px;
  display: flex;
  flex-direction: column;
  border: 1px solid rgba(240, 193, 160, 0.25);
  box-shadow: var(--jj-shadow-md);
}

.jj-flagship-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.jj-flagship-stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 14px;
}

.jj-flagship-stat {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 10px;
  padding: 10px 12px;
}

.jj-flagship-stat span {
  font-size: 11.5px;
  color: #DED9D1;
  display: block;
}

.jj-flagship-stat strong {
  font-size: 1.2rem;
  color: var(--jj-champagne);
  display: block;
  margin: 2px 0;
}

.jj-flagship-stat small {
  font-size: 11px;
  color: #B3C0D1;
}

.jj-flagship-coupon {
  background: rgba(250, 249, 246, 0.96);
  color: var(--jj-ink);
  border-radius: 10px;
  padding: 10px 12px;
}

.jj-flagship-coupon span {
  color: var(--jj-muted) !important;
}

.jj-flagship-link-sub {
  flex: 1;
  text-align: center;
  padding: 10px 12px;
  border-radius: 9px;
  border: 1px solid rgba(255, 255, 255, 0.28);
  color: #FAF9F6;
  font-weight: 600;
  font-size: 13.5px;
}

.jj-flagship-link-cta {
  flex: 1;
  text-align: center;
  padding: 10px 12px;
  border-radius: 9px;
  background: var(--jj-accent);
  color: #FFFFFF;
  font-weight: 700;
  font-size: 13.5px;
}

.jj-flagship-link-cta:hover {
  background: var(--jj-accent-hover);
  color: #FFFFFF;
}

.jj-section-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 12px;
  margin-bottom: 18px;
}

.jj-section-kicker {
  font-size: 12px;
  font-weight: 700;
  color: var(--jj-accent);
  letter-spacing: 0.03em;
  text-transform: uppercase;
}

.jj-section-head h2 {
  margin: 4px 0 0;
  font-size: 1.5rem;
  color: var(--jj-ink);
}

.jj-more-link {
  font-size: 14px;
  font-weight: 600;
}

.jj-tier-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.jj-brand-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.jj-brand-card {
  display: flex;
  flex-direction: column;
}

.jj-warm-band {
  background: var(--jj-warm);
  border: 1px solid var(--jj-border);
  border-radius: var(--jj-radius-lg);
  padding: 28px;
}

.jj-split-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 28px;
}

.jj-coupon-row {
  background: var(--jj-surface);
  border: 1px solid var(--jj-border);
  border-radius: 10px;
  padding: 10px 14px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.jj-price-entry-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-top: 16px;
}

.jj-mini-entry {
  display: flex;
  flex-direction: column;
  gap: 4px;
  color: var(--jj-ink);
}

.jj-mini-entry span {
  font-size: 12.5px;
  color: var(--jj-muted);
}

.jj-pillar-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.jj-pillar-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  color: var(--jj-ink);
}

.jj-pillar-card h3 {
  margin: 4px 0 0;
  font-size: 1.1rem;
}

.jj-pillar-card p {
  margin: 0;
  font-size: 13.5px;
  color: var(--jj-muted);
  line-height: 1.6;
}

.jj-checklist-band {
  background: var(--jj-surface);
  border: 1px solid var(--jj-border);
  border-radius: var(--jj-radius-lg);
  padding: 28px;
}

.jj-diag-link {
  display: block;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--jj-warm);
  color: var(--jj-ink);
  font-size: 13.5px;
  font-weight: 600;
}

.jj-diag-link:hover {
  color: var(--jj-accent);
}

@media (max-width: 1080px) {
  .jj-hero-grid {
    grid-template-columns: 1fr;
  }
  .jj-tier-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .jj-brand-grid,
  .jj-pillar-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .jj-split-2 {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .jj-hero-main,
  .jj-flagship-card,
  .jj-warm-band,
  .jj-checklist-band {
    padding: 20px 16px;
  }
  .jj-hero-metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .jj-tier-grid,
  .jj-brand-grid,
  .jj-pillar-grid,
  .jj-price-entry-grid {
    grid-template-columns: 1fr;
  }
}
</style>
