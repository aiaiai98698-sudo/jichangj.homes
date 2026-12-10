<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  plans,
  calcMonthlyEquivalent,
  calcNominalCostPerGb,
  calcNominalTotalTrafficGb,
} from '../utils/catalog'

const props = withDefaults(
  defineProps<{
    initialCycle?: 'monthly' | 'yearly' | 'one_time' | 'semiannual_quarterly' | 'historical'
  }>(),
  { initialCycle: 'monthly' },
)

const activeCycle = ref(props.initialCycle)
const sortBy = ref<'price_asc' | 'per_gb_asc' | 'traffic_desc'>('price_asc')
const search = ref('')

const filteredPlans = computed(() => {
  const q = search.value.trim().toLowerCase()
  const list = plans.filter((p) => {
    if (activeCycle.value === 'historical') {
      if (!p.isHistorical) return false
    } else {
      if (p.isHistorical) return false
      if (activeCycle.value === 'monthly' && p.billingCycle !== 'monthly') return false
      if (activeCycle.value === 'yearly' && p.billingCycle !== 'yearly') return false
      if (activeCycle.value === 'one_time' && p.billingCycle !== 'one_time') return false
      if (
        activeCycle.value === 'semiannual_quarterly' &&
        !['quarterly', 'semiannual', 'biennial', 'triennial'].includes(p.billingCycle)
      )
        return false
    }
    if (!q) return true
    return p.brandName.toLowerCase().includes(q) || p.name.toLowerCase().includes(q)
  })

  return [...list].sort((a, b) => {
    if (sortBy.value === 'per_gb_asc') {
      return (calcNominalCostPerGb(a) ?? 999999) - (calcNominalCostPerGb(b) ?? 999999)
    }
    if (sortBy.value === 'traffic_desc') {
      return (calcNominalTotalTrafficGb(b) ?? -1) - (calcNominalTotalTrafficGb(a) ?? -1)
    }
    return (a.priceCny ?? 999999) - (b.priceCny ?? 999999)
  })
})
</script>

<template>
  <div>
    <!-- Strictly Separated Cycle Tabs -->
    <div class="jj-cycle-tabs" role="tablist" aria-label="按付款周期切换价格数据库">
      <button type="button" :class="{ active: activeCycle === 'monthly' }" @click="activeCycle = 'monthly'">月付套餐</button>
      <button type="button" :class="{ active: activeCycle === 'yearly' }" @click="activeCycle = 'yearly'">年付套餐</button>
      <button type="button" :class="{ active: activeCycle === 'one_time' }" @click="activeCycle = 'one_time'">一次性总流量</button>
      <button type="button" :class="{ active: activeCycle === 'semiannual_quarterly' }" @click="activeCycle = 'semiannual_quarterly'">季付 / 半年 / 多年付</button>
      <button type="button" :class="{ active: activeCycle === 'historical' }" @click="activeCycle = 'historical'">历史价格快照</button>
    </div>

    <div class="jj-price-toolbar" data-pagefind-ignore>
      <input v-model="search" type="search" placeholder="筛选品牌或套餐名…" class="jj-input" aria-label="筛选套餐" />
      <select v-model="sortBy" class="jj-select" aria-label="套餐排序口径">
        <option value="price_asc">按实付金额由低到高</option>
        <option value="per_gb_asc">按名义每 GB 成本由低到高</option>
        <option value="traffic_desc">按周期名义总流量由高到低</option>
      </select>
    </div>

    <p style="font-size: 13px; color: var(--jj-muted); margin-bottom: 12px">
      当前口径共匹配 <strong>{{ filteredPlans.length }}</strong> 条记录。不同付款周期严禁直接混排；历史快照（2026-08-09）不混入现行在售比较。
    </p>

    <div style="overflow-x: auto">
      <table>
        <thead>
          <tr>
            <th>品牌</th>
            <th>套餐名称</th>
            <th>实付价格</th>
            <th>付款周期</th>
            <th>名义流量</th>
            <th>流量周期</th>
            <th>折合月价</th>
            <th>名义每 GB</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in filteredPlans" :key="p.planId">
            <td><a :href="`/brands/${p.brandSlug}/`"><strong>{{ p.brandName }}</strong></a></td>
            <td>{{ p.name }}</td>
            <td class="tabular-nums">{{ p.rawPrice }}</td>
            <td>{{ p.rawCycle }}</td>
            <td class="tabular-nums">{{ p.rawTraffic }}</td>
            <td>{{ p.rawTrafficCycle }}</td>
            <td class="tabular-nums">
              {{ calcMonthlyEquivalent(p) !== null ? `¥${calcMonthlyEquivalent(p)}/月` : '—' }}
            </td>
            <td class="tabular-nums">
              {{ calcNominalCostPerGb(p) !== null ? `¥${calcNominalCostPerGb(p)}/GB` : '未知' }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.jj-cycle-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.jj-cycle-tabs button {
  padding: 8px 14px;
  border-radius: 9px;
  border: 1px solid var(--jj-border);
  background: var(--jj-surface);
  color: var(--jj-ink);
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
}

.jj-cycle-tabs button.active {
  background: var(--jj-accent);
  border-color: var(--jj-accent);
  color: #FFFFFF;
}

.jj-price-toolbar {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
  gap: 10px;
  margin-bottom: 12px;
}

.jj-input,
.jj-select {
  width: 100%;
  padding: 9px 12px;
  border-radius: 9px;
  border: 1px solid var(--jj-border);
  background: var(--jj-surface);
  color: var(--jj-ink);
  font-size: 14px;
}

@media (max-width: 720px) {
  .jj-price-toolbar {
    grid-template-columns: 1fr;
  }
}
</style>
