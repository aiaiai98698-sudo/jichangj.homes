<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  brands,
  evidenceList,
  calcMonthlyEquivalent,
  type BrandRecord,
} from '../utils/catalog'
import CouponCopyChip from './CouponCopyChip.vue'

const query = ref('')
const filterMode = ref<'all' | 'recommended' | 'other' | 'evidence' | 'historical'>('all')
const sortMode = ref<'commercial' | 'price_asc' | 'plans_desc'>('commercial')

const evidenceSlugs = new Set(evidenceList.map((e) => e.brandSlug))
const historicalSlugs = new Set(['yuzoucloud', 'lingdongcloud', 'wavenet', 'edgenova'])

function minEntryMonthlyEq(b: BrandRecord): number | null {
  const vals = b.plans
    .filter((p) => !p.isHistorical)
    .map((p) => calcMonthlyEquivalent(p))
    .filter((v): v is number => v !== null && v > 0)
  return vals.length > 0 ? Math.min(...vals) : null
}

const filteredBrands = computed(() => {
  const q = query.value.trim().toLowerCase()
  let list = brands.filter((b) => {
    if (filterMode.value === 'recommended' && !b.isRecommended) return false
    if (filterMode.value === 'other' && b.isRecommended) return false
    if (filterMode.value === 'evidence' && !evidenceSlugs.has(b.slug)) return false
    if (filterMode.value === 'historical' && !historicalSlugs.has(b.slug)) return false
    if (!q) return true
    return (
      b.name.toLowerCase().includes(q) ||
      b.slug.toLowerCase().includes(q) ||
      (b.couponCode && b.couponCode.toLowerCase().includes(q)) ||
      b.baseDataRaw.toLowerCase().includes(q)
    )
  })

  if (sortMode.value === 'price_asc') {
    list = [...list].sort((a, b) => {
      const pa = minEntryMonthlyEq(a) ?? 999999
      const pb = minEntryMonthlyEq(b) ?? 999999
      return pa - pb
    })
  } else if (sortMode.value === 'plans_desc') {
    list = [...list].sort((a, b) => b.plans.length - a.plans.length)
  }
  return list
})
</script>

<template>
  <div class="jj-brand-db">
    <div class="jj-controls-bar" data-pagefind-ignore>
      <input
        v-model="query"
        type="search"
        placeholder="搜索品牌名称、英文 slug、优惠码或套餐关键词…"
        aria-label="搜索机场品牌"
        class="jj-input"
      />
      <select v-model="filterMode" aria-label="按收录类别筛选" class="jj-select">
        <option value="all">全部 34 家品牌</option>
        <option value="recommended">15 家指定商业推荐</option>
        <option value="other">19 家其他收录品牌</option>
        <option value="evidence">含实测/解锁截图（17 家）</option>
        <option value="historical">历史档案（4 家）</option>
      </select>
      <select v-model="sortMode" aria-label="排序方式" class="jj-select">
        <option value="commercial">默认商业推荐顺序（非性能排名）</option>
        <option value="price_asc">按可折算月均入门价由低到高</option>
        <option value="plans_desc">按已录套餐记录数降序</option>
      </select>
    </div>

    <p v-if="filteredBrands.length === 0" class="jj-empty-state">
      未找到匹配“{{ query }}”的品牌，请尝试清空筛选或使用 <a href="/search/">Pagefind 全文搜索</a>。
    </p>

    <div class="jj-db-grid">
      <article v-for="b in filteredBrands" :key="b.slug" class="jj-ticket jj-db-card">
        <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px; margin-bottom: 8px">
          <span class="jj-badge" :class="b.isFlagship ? 'jj-badge-accent' : b.isRecommended ? 'jj-badge-dark' : ''">
            {{ b.isFlagship ? '01 · 第一主推' : b.isRecommended ? `${String(b.rank).padStart(2, '0')} · 商业推荐` : `${String(b.rank).padStart(2, '0')} · 其他收录` }}
          </span>
          <span v-if="evidenceSlugs.has(b.slug)" class="jj-badge jj-badge-warn">含实测原图</span>
          <span v-else-if="historicalSlugs.has(b.slug)" class="jj-badge">历史档案</span>
        </div>

        <h3 style="margin: 4px 0 6px; font-size: 1.15rem">
          <a :href="b.canonicalUrl" style="color: var(--jj-ink)">{{ b.name }}</a>
          <small style="font-weight: 400; color: var(--jj-muted); font-size: 12px; margin-left: 6px">{{ b.slug }}</small>
        </h3>

        <p style="margin: 0 0 10px; font-size: 13px; color: #4A4945; line-height: 1.6">
          {{ b.answerFirst.slice(0, 110) }}{{ b.answerFirst.length > 110 ? '…' : '' }}
        </p>

        <div style="font-size: 12.5px; color: var(--jj-muted); margin-bottom: 10px">
          <span>运营资料：{{ b.foundedYear ? `${b.foundedYear}年` : '未知' }}</span> ·
          <span>套餐记录：{{ b.plans.length > 0 ? `${b.plans.length} 条` : '仅入门提示' }}</span>
          <span v-if="minEntryMonthlyEq(b) !== null"> · 折合入门约 ¥{{ minEntryMonthlyEq(b) }}/月</span>
        </div>

        <div v-if="b.couponCode" style="margin-bottom: 10px" data-pagefind-ignore>
          <CouponCopyChip :code="b.couponCode" />
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 10px; border-top: 1px solid var(--jj-border); margin-top: auto">
          <a :href="b.canonicalUrl" style="font-weight: 700; font-size: 13.5px">阅读评测与完整数据 →</a>
          <a
            v-if="b.affiliateUrl"
            :href="b.affiliateUrl"
            target="_blank"
            rel="nofollow sponsored noopener"
            style="font-size: 12.5px; color: var(--jj-muted)"
          >
            推广入口 ↗
          </a>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.jj-controls-bar {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr) minmax(0, 1fr);
  gap: 10px;
  margin-bottom: 20px;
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

.jj-db-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.jj-db-card {
  display: flex;
  flex-direction: column;
}

.jj-empty-state {
  padding: 24px;
  background: var(--jj-warm);
  border-radius: 12px;
  text-align: center;
}

@media (max-width: 820px) {
  .jj-controls-bar,
  .jj-db-grid {
    grid-template-columns: 1fr;
  }
}
</style>
