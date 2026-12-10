<script setup lang="ts">
import { computed, ref } from 'vue'
import { brands, evidenceList, getBrandBySlug, type BrandRecord } from '../utils/catalog'

const selectedSlugs = ref<string[]>(['guangsuyun', 'twilight', 'xingdaomeng'])
const evidenceSlugs = new Set(evidenceList.map((e) => e.brandSlug))

function toggleBrand(slug: string) {
  if (selectedSlugs.value.includes(slug)) {
    if (selectedSlugs.value.length > 2) {
      selectedSlugs.value = selectedSlugs.value.filter((s) => s !== slug)
    }
    return
  }
  if (selectedSlugs.value.length < 4) {
    selectedSlugs.value = [...selectedSlugs.value, slug]
  }
}

const comparedBrands = computed<BrandRecord[]>(() => {
  return selectedSlugs.value.map((s) => getBrandBySlug(s)).filter((b): b is BrandRecord => Boolean(b))
})

function factVal(b: BrandRecord, suffix: string): string {
  return b.facts[`${b.slug}-${suffix}`]?.value || '未知 / 待核实'
}
</script>

<template>
  <div>
    <div class="jj-ticket" style="margin-bottom: 18px" data-pagefind-ignore>
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 10px">
        <strong>选择 2–4 家品牌加入横向对比（当前已选 {{ selectedSlugs.length }}/4 家）：</strong>
        <button
          type="button"
          class="jj-search-btn"
          @click="selectedSlugs = ['guangsuyun', 'twilight']"
        >
          重置为默认 2 家
        </button>
      </div>
      <div style="display: flex; flex-wrap: wrap; gap: 6px">
        <button
          v-for="b in brands"
          :key="b.slug"
          type="button"
          class="jj-chip-btn"
          :class="{ active: selectedSlugs.includes(b.slug) }"
          :disabled="!selectedSlugs.includes(b.slug) && selectedSlugs.length >= 4"
          @click="toggleBrand(b.slug)"
        >
          {{ b.name }}
        </button>
      </div>
    </div>

    <div style="overflow-x: auto">
      <table>
        <thead>
          <tr>
            <th style="min-width: 130px">对比维度</th>
            <th v-for="b in comparedBrands" :key="b.slug" style="min-width: 210px">
              <a :href="b.canonicalUrl">{{ b.name }}</a>
              <div style="font-size: 11.5px; font-weight: 400; color: var(--jj-muted)">
                {{ b.isFlagship ? '第 01 主推' : b.isRecommended ? `商业推荐 #${b.rank}` : `其他收录 #${b.rank}` }}
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>运营年份资料</strong></td>
            <td v-for="b in comparedBrands" :key="b.slug">{{ b.foundedYear ? `${b.foundedYear}年（资料记载）` : '未知' }}</td>
          </tr>
          <tr>
            <td><strong>套餐与实付范围</strong></td>
            <td v-for="b in comparedBrands" :key="b.slug">{{ factVal(b, 'plans') }}</td>
          </tr>
          <tr>
            <td><strong>资料记载优惠码</strong></td>
            <td v-for="b in comparedBrands" :key="b.slug">{{ b.couponCode || '未知 / 未提供' }}</td>
          </tr>
          <tr>
            <td><strong>线路、协议与地区</strong></td>
            <td v-for="b in comparedBrands" :key="b.slug">{{ factVal(b, 'network') }}</td>
          </tr>
          <tr>
            <td><strong>客户端与订阅条件</strong></td>
            <td v-for="b in comparedBrands" :key="b.slug">{{ factVal(b, 'client') }}</td>
          </tr>
          <tr>
            <td><strong>AI 与流媒体资料</strong></td>
            <td v-for="b in comparedBrands" :key="b.slug">{{ factVal(b, 'availability') }}</td>
          </tr>
          <tr>
            <td><strong>实测截图证据</strong></td>
            <td v-for="b in comparedBrands" :key="b.slug">
              {{ evidenceSlugs.has(b.slug) ? '有原始截图（review-required）' : '无截图（仅资料/文字记录）' }}
            </td>
          </tr>
          <tr>
            <td><strong>限制与待核验</strong></td>
            <td v-for="b in comparedBrands" :key="b.slug">{{ factVal(b, 'limits') }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.jj-chip-btn {
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid var(--jj-border);
  background: var(--jj-surface);
  color: var(--jj-ink);
  font-size: 12.5px;
  cursor: pointer;
}

.jj-chip-btn.active {
  background: var(--jj-accent);
  border-color: var(--jj-accent);
  color: #FFFFFF;
  font-weight: 600;
}

.jj-chip-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
</style>
