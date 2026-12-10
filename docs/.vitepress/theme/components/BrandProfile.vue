<script setup lang="ts">
import { computed } from 'vue'
import {
  getBrandBySlug,
  getEvidenceByBrand,
  getCouponsByBrand,
  calcMonthlyEquivalent,
  calcNominalCostPerGb,
} from '../utils/catalog'
import CouponCopyChip from './CouponCopyChip.vue'
import ObservatoryChart, { type PerfMetricRow } from './ObservatoryChart.vue'

const props = defineProps<{
  slug: string
}>()

const brand = computed(() => getBrandBySlug(props.slug))
const evidenceItems = computed(() => getEvidenceByBrand(props.slug))
const brandCoupons = computed(() => getCouponsByBrand(props.slug))

const representativePlans = computed(() => {
  if (!brand.value) return []
  const order = { monthly: 1, quarterly: 2, semiannual: 3, yearly: 4, one_time: 5, free: 6, unknown: 7 } as Record<string, number>
  const active = brand.value.plans.filter((p) => !p.isHistorical)
  const sorted = [...active].sort((a, b) => (order[a.billingCycle] || 9) - (order[b.billingCycle] || 9))
  return brand.value.isFlagship ? sorted : sorted.slice(0, 3)
})

const perfRows = computed<PerfMetricRow[]>(() => {
  const recs = brand.value?.historicalTextPerf?.records || []
  return recs.map((r) => {
    const lm = r.latency.match(/(\d+(?:\.\d+)?)/)
    const dm = r.download.match(/(\d+(?:\.\d+)?)/)
    return {
      label: r.region,
      latencyMs: lm ? Number(lm[1]) : null,
      downloadMbps: dm ? Number(dm[1]) : null,
      note: '2026-10-19 非晚高峰历史文字记录（无原图）',
    }
  })
})
</script>

<template>
  <div v-if="brand" class="jj-brand-profile">
    <!-- Top Structured Meta Card -->
    <div class="jj-meta-box">
      <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px">
        <span class="jj-badge" :class="brand.isFlagship ? 'jj-badge-accent' : brand.isRecommended ? 'jj-badge-dark' : ''">
          {{ brand.isFlagship ? '第一主推 · 商业推荐第 01 位' : brand.isRecommended ? `重点商业推荐 · 第 ${brand.rank} 位` : `其他收录品牌 · 第 ${brand.rank} 位` }}
        </span>
        <span class="jj-badge">实体 ID：{{ brand.slug }}</span>
        <span class="jj-badge">
          运营时间：{{ brand.foundedYear ? `${brand.foundedYear}年（资料记载）` : '未知' }}
        </span>
        <span v-if="evidenceItems.length > 0" class="jj-badge jj-badge-warn">
          含 {{ evidenceItems.length }} 份实测/解锁原图（review-required）
        </span>
      </div>

      <p style="margin: 8px 0 12px; font-size: 14px; color: #34373B">
        <strong>原始基础资料：</strong>{{ brand.baseDataRaw || '见正文事实表' }}
      </p>

      <div v-if="brandCoupons.length > 0" style="margin: 10px 0; display: flex; flex-wrap: wrap; gap: 12px; align-items: center">
        <strong style="font-size: 13.5px">资料记载优惠码：</strong>
        <CouponCopyChip
          v-for="cp in brandCoupons"
          :key="cp.couponId"
          :code="cp.couponCode"
          :status-label="cp.statusLabel"
        />
      </div>

      <div v-if="brand.affiliateUrl" style="margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--jj-border); display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between">
        <div style="font-size: 12.5px; color: var(--jj-muted)">
          原始入口：<code>{{ brand.affiliateUrl }}</code>（含推广链接，通过链接注册可能为本站带来佣金；在售与归属待独立核验）
        </div>
        <a
          :href="brand.affiliateUrl"
          target="_blank"
          rel="nofollow sponsored noopener"
          class="jj-cta-pill"
        >
          前往 {{ brand.name }} 注册入口 ↗
        </a>
      </div>
    </div>

    <!-- Representative or Full Static Plan Table -->
    <h2 id="pricing">套餐价格、付款周期与流量明细</h2>
    <div v-if="brand.plans.length > 0">
      <p style="font-size: 13.5px; color: var(--jj-muted)">
        {{ brand.isFlagship ? '以下完整保留光速云七档套餐原始记录（固定顺序：月付 → 年付 → 一次性）：' : `以下展示 ${brand.name} 资料收录的 ${brand.plans.length} 条套餐价格记录（${representativePlans.length > 0 ? '非历史主档按月付→年付→一次性排序' : '含历史归档记录'}）：` }}
      </p>
      <table>
        <thead>
          <tr>
            <th>套餐名称</th>
            <th>付款周期</th>
            <th>实付价格</th>
            <th>名义流量</th>
            <th>流量周期</th>
            <th>折合月价 / 每 GB</th>
            <th>状态</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="pl in brand.plans" :key="pl.planId">
            <td><strong>{{ pl.name }}</strong></td>
            <td>{{ pl.rawCycle }}</td>
            <td class="tabular-nums">{{ pl.rawPrice }}</td>
            <td class="tabular-nums">{{ pl.rawTraffic }}</td>
            <td>{{ pl.rawTrafficCycle }}</td>
            <td class="tabular-nums">
              <span v-if="calcMonthlyEquivalent(pl) !== null">≈¥{{ calcMonthlyEquivalent(pl) }}/月</span>
              <span v-else>—</span>
              <span v-if="calcNominalCostPerGb(pl) !== null"> · ¥{{ calcNominalCostPerGb(pl) }}/GB</span>
            </td>
            <td>
              <span class="jj-badge" :class="pl.isHistorical ? 'jj-badge-warn' : ''">
                {{ pl.isHistorical ? '历史记录' : '资料记载·待核实' }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-else class="jj-warn-box">
      <strong>未提供完整套餐表：</strong>{{ brand.name }} 在原始 V2.2 资料中仅记录了入门规格提示（{{ brand.baseDataRaw }}），缺少完整分档售价与周期细节，本站不据此推算或补造未提供的套餐。
    </div>

    <!-- Historical Text Performance Chart -->
    <ObservatoryChart
      v-if="perfRows.length > 0"
      title="2026-10-19 非晚高峰历史文字性能记录"
      :brand-name="brand.name"
      data-attribute="user_supplied · 非本站独立实测"
      observed-at="2026-10-19"
      source-label="V2.2 品牌清单历史文字表"
      limitations="缺少原始测速截图与完整环境说明，不可代表晚高峰或长期稳定性"
      :rows="perfRows"
    />

    <!-- Raw Screenshot Evidence Gallery for this brand -->
    <div v-if="evidenceItems.length > 0" id="evidence" style="margin: 24px 0">
      <h3>实测与解锁截图原始证据（共 {{ evidenceItems.length }} 张）</h3>
      <p style="font-size: 13.5px; color: var(--jj-muted)">
        下列截图保留原始文件与水印，<code>reviewStatus</code> 为 <code>review-required</code>，仅代表对应测试时间、测试环境与当次节点快照，不代表长期表现或永久解锁。
      </p>
      <div class="jj-ev-grid">
        <figure v-for="ev in evidenceItems" :key="ev.evidenceId" class="jj-ticket" style="margin: 0">
          <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px">
            <span class="jj-badge jj-badge-warn">{{ ev.dataStatus }} · {{ ev.reviewStatus }}</span>
            <span class="jj-badge">{{ ev.protocolDisplayed }}</span>
            <span class="jj-badge">{{ ev.displayDate }}</span>
          </div>
          <a :href="ev.publicPath" target="_blank" rel="noopener noreferrer">
            <img
              :src="ev.publicPath"
              :alt="`${brand.name} ${ev.displayDate} 节点测速与平台可用性截图，含协议 ${ev.protocolDisplayed}`"
              :width="ev.width || 1122"
              :height="ev.height || 1402"
              loading="lazy"
              style="width: 100%; height: auto; border-radius: 8px; border: 1px solid var(--jj-border)"
            />
          </a>
          <figcaption style="font-size: 12.5px; color: var(--jj-muted); margin-top: 8px; line-height: 1.55">
            <div><strong>测试时间：</strong>{{ ev.testedAt }}</div>
            <div><strong>工具与环境：</strong>{{ ev.toolFamily }}</div>
            <div v-if="ev.reviewNote"><strong>备注：</strong>{{ ev.reviewNote }}</div>
          </figcaption>
        </figure>
      </div>
    </div>
  </div>
</template>

<style scoped>
.jj-brand-profile {
  min-width: 0;
  max-width: 100%;
}

.jj-meta-box {
  background: var(--jj-warm);
  border: 1px solid var(--jj-border);
  border-radius: var(--jj-radius-md);
  padding: 18px 20px;
  margin-bottom: 24px;
  overflow-wrap: anywhere;
}

.jj-warn-box {
  background: #FEF6E6;
  border: 1px solid #ECCB88;
  border-radius: var(--jj-radius-md);
  padding: 14px 18px;
  color: #5C3D05;
  font-size: 14px;
}

.jj-ev-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
}
</style>
