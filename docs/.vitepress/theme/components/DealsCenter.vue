<script setup lang="ts">
import { computed, ref } from 'vue'
import { coupons } from '../utils/catalog'
import CouponCopyChip from './CouponCopyChip.vue'

const filterTier = ref<'all' | 'recommended' | 'other'>('all')
const query = ref('')

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return coupons.filter((c) => {
    if (filterTier.value === 'recommended' && !c.isRecommended) return false
    if (filterTier.value === 'other' && c.isRecommended) return false
    if (!q) return true
    return (
      c.brandName.toLowerCase().includes(q) ||
      c.couponCode.toLowerCase().includes(q) ||
      c.discountSummary.toLowerCase().includes(q)
    )
  })
})
</script>

<template>
  <div>
    <!-- Verification Boundary Banner -->
    <div class="jj-warn-panel">
      <strong>J-Deals 核验声明：</strong>本页收录 {{ coupons.length }} 条来源于品牌清单 V2.2 的原始优惠码与折扣规则记录。由于本站未对商家结算页执行自动化下单测试，当前全部条目严格标注为<code>品牌资料记载（有效性待核实）</code>，不使用“实测有效”“今日限时”或虚假原价划线误导消费。
    </div>

    <!-- Guangsuyun Math Verification Box -->
    <div class="jj-ticket" style="margin: 18px 0; background: var(--jj-warm)">
      <h3 style="margin-top: 0">光速云优惠码 <code>AMM</code> 与长周期阶梯折扣核对表</h3>
      <p style="font-size: 13.5px; margin-bottom: 10px">
        原资料注明：<strong>轻量版（¥99/年）与 致敬斯诺克147永久套餐（¥147/次）不打折</strong>；极速版（¥25/月）与定制套餐记载半年 9 折 / 年付 8 折 / 两年 75 折 / 三年 7 折。下表为基于 ¥25/月基准的纯数学验算，非已核实结账实付价：
      </p>
      <table>
        <thead>
          <tr>
            <th>计费周期</th>
            <th>未折扣基准</th>
            <th>资料记载折扣</th>
            <th>数学验算金额</th>
            <th>核验状态</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>半年付（6个月）</td><td class="tabular-nums">¥150</td><td>9 折</td><td class="tabular-nums">¥135</td><td>数学验算 · 结账价待核</td></tr>
          <tr><td>年付（12个月）</td><td class="tabular-nums">¥300</td><td>8 折</td><td class="tabular-nums">¥240</td><td>数学验算 · 结账价待核</td></tr>
          <tr><td>两年付（24个月）</td><td class="tabular-nums">¥600</td><td>75 折</td><td class="tabular-nums">¥450</td><td>数学验算 · 结账价待核</td></tr>
          <tr><td>三年付（36个月）</td><td class="tabular-nums">¥900</td><td>7 折</td><td class="tabular-nums">¥630</td><td>数学验算 · 结账价待核</td></tr>
        </tbody>
      </table>
    </div>

    <!-- Filter Controls -->
    <div class="jj-deals-controls" data-pagefind-ignore>
      <input
        v-model="query"
        type="search"
        placeholder="搜索品牌名称、优惠码（如 AMM / muguang5555）…"
        aria-label="筛选优惠码"
        class="jj-input"
      />
      <select v-model="filterTier" aria-label="按推荐分组筛选" class="jj-select">
        <option value="all">全部 {{ coupons.length }} 条优惠码</option>
        <option value="recommended">15 家商业推荐品牌</option>
        <option value="other">其他收录品牌</option>
      </select>
    </div>

    <div class="jj-deals-grid">
      <article v-for="cp in filtered" :key="cp.couponId" class="jj-ticket jj-deal-card">
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 6px; margin-bottom: 8px">
          <span class="jj-badge" :class="cp.brandSlug === 'guangsuyun' ? 'jj-badge-accent' : ''">
            {{ cp.brandSlug === 'guangsuyun' ? '第 01 主推' : `#${String(cp.rank).padStart(2, '0')} ${cp.isRecommended ? '商业推荐' : '其他收录'}` }}
          </span>
          <span class="jj-badge jj-badge-warn">{{ cp.statusLabel }}</span>
        </div>

        <h3 style="margin: 4px 0 8px; font-size: 1.12rem">
          <a :href="`/brands/${cp.brandSlug}/`" style="color: var(--jj-ink)">{{ cp.brandName }}</a>
        </h3>

        <div style="margin-bottom: 10px">
          <CouponCopyChip :code="cp.couponCode" />
        </div>

        <p style="font-size: 13px; color: #34373B; margin: 0 0 8px; line-height: 1.6">
          <strong>条件说明：</strong>{{ cp.discountSummary }}
        </p>
        <p style="font-size: 12px; color: var(--jj-muted); margin: 0 0 12px; line-height: 1.55">
          <strong>限制与核验边界：</strong>{{ cp.limitations }}（资料日期：{{ cp.observedAt }}）
        </p>

        <div style="margin-top: auto; padding-top: 10px; border-top: 1px solid var(--jj-border); display: flex; justify-content: space-between; align-items: center; gap: 8px">
          <a :href="`/brands/${cp.brandSlug}/`" style="font-size: 13px; font-weight: 600">查看品牌评测 →</a>
          <a
            v-if="cp.affiliateUrl"
            :href="cp.affiliateUrl"
            target="_blank"
            rel="nofollow sponsored noopener"
            style="font-size: 12.5px; font-weight: 600"
          >
            前往注册（含推广链接）↗
          </a>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.jj-warn-panel {
  background: #FEF6E6;
  border: 1px solid #ECCB88;
  border-radius: 12px;
  padding: 14px 18px;
  font-size: 13.5px;
  color: #5C3D05;
}

.jj-deals-controls {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  gap: 10px;
  margin: 18px 0;
}

.jj-input,
.jj-select {
  width: 100%;
  padding: 10px 12px;
  border-radius: 9px;
  border: 1px solid var(--jj-border);
  background: var(--jj-surface);
  color: var(--jj-ink);
  font-size: 14px;
}

.jj-deals-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.jj-deal-card {
  display: flex;
  flex-direction: column;
}

@media (max-width: 800px) {
  .jj-deals-controls,
  .jj-deals-grid {
    grid-template-columns: 1fr;
  }
}
</style>
