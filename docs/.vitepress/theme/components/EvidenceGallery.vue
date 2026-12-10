<script setup lang="ts">
import { computed, ref } from 'vue'
import { evidenceList } from '../utils/catalog'

const batchFilter = ref<'all' | '2026-08-11' | '2026-08-19' | '2026-07-18'>('all')

const filtered = computed(() => {
  if (batchFilter.value === 'all') return evidenceList
  return evidenceList.filter((e) => e.displayDate === batchFilter.value)
})
</script>

<template>
  <div>
    <div class="jj-ev-filters" data-pagefind-ignore>
      <button type="button" :class="{ active: batchFilter === 'all' }" @click="batchFilter = 'all'">
        全部原始图片证据（{{ evidenceList.length }} 份）
      </button>
      <button type="button" :class="{ active: batchFilter === '2026-08-11' }" @click="batchFilter = '2026-08-11'">
        2026-08-11 16 家测速主批次（16）
      </button>
      <button type="button" :class="{ active: batchFilter === '2026-08-19' }" @click="batchFilter = '2026-08-19'">
        2026-08-19 光速云解锁/三网包（5）
      </button>
      <button type="button" :class="{ active: batchFilter === '2026-07-18' }" @click="batchFilter = '2026-07-18'">
        2026-07-18 无忧链接补图（2）
      </button>
    </div>

    <div class="jj-ev-gallery">
      <figure v-for="ev in filtered" :key="ev.evidenceId" class="jj-ticket jj-ev-item">
        <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px">
          <span class="jj-badge jj-badge-accent">{{ ev.brandName }}</span>
          <span class="jj-badge jj-badge-warn">{{ ev.dataStatus }} · {{ ev.reviewStatus }}</span>
          <span class="jj-badge">{{ ev.protocolDisplayed }}</span>
        </div>

        <a :href="ev.publicPath" target="_blank" rel="noopener noreferrer">
          <img
            :src="ev.publicPath"
            :alt="`${ev.brandName} ${ev.displayDate} 节点测速与解锁截图（${ev.protocolDisplayed}）`"
            :width="ev.width || 1122"
            :height="ev.height || 1402"
            loading="lazy"
            style="width: 100%; height: auto; border-radius: 8px; border: 1px solid var(--jj-border)"
          />
        </a>

        <figcaption style="margin-top: 10px; font-size: 12.5px; color: #34373B; line-height: 1.6">
          <div><strong>时间：</strong>{{ ev.testedAt }}</div>
          <div><strong>环境：</strong>{{ ev.toolFamily }}</div>
          <div v-if="ev.reviewNote"><strong>备注：</strong>{{ ev.reviewNote }}</div>
          <div style="margin-top: 6px">
            <a :href="`/brands/${ev.brandSlug}/`">查看 {{ ev.brandName }} 完整品牌档案 →</a>
          </div>
        </figcaption>
      </figure>
    </div>
  </div>
</template>

<style scoped>
.jj-ev-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
}

.jj-ev-filters button {
  padding: 8px 13px;
  border-radius: 9px;
  border: 1px solid var(--jj-border);
  background: var(--jj-surface);
  color: var(--jj-ink);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.jj-ev-filters button.active {
  background: var(--jj-accent);
  border-color: var(--jj-accent);
  color: #FFFFFF;
}

.jj-ev-gallery {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  min-width: 0;
}

.jj-ev-item {
  margin: 0;
  min-width: 0;
  max-width: 100%;
  overflow-wrap: anywhere;
}

@media (max-width: 780px) {
  .jj-ev-gallery {
    grid-template-columns: 1fr;
  }
}
</style>
