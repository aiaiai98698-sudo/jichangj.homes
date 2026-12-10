<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'

interface SearchHit {
  id: string
  url: string
  title: string
  excerpt: string
  category: string
}

const HISTORY_KEY = 'jichangj_search_history_v1'

const query = ref('')
const activeCategory = ref('全部')
const loading = ref(false)
const indexReady = ref(false)
const results = ref<SearchHit[]>([])
const history = ref<string[]>([])
let pfInstance: { search: (q: string, opts?: { filters?: Record<string, string> }) => Promise<{ results: Array<{ id: string; data: () => Promise<{ url: string; meta?: { title?: string }; excerpt: string }> }> }> } | null = null

const categories = [
  '全部',
  '机场品牌',
  '套餐价格',
  '优惠情报',
  '年度专题',
  '客户端',
  '网络技术',
  'AI工具',
  '免费资源',
  '故障诊断',
  '事实证据',
  '站内专题',
]

const sampleQueries = [
  '光速云',
  'Roxi',
  'AMM',
  '99元年付',
  '147元一次性',
  'IEPL',
  'Clash',
  'Shadowrocket',
  'ChatGPT',
  '节点超时',
]

function detectCategory(url: string): string {
  if (url.includes('/brands/')) return '机场品牌'
  if (url.includes('/pricing/')) return '套餐价格'
  if (url.includes('/deals/')) return '优惠情报'
  if (url.includes('/calendar/')) return '年度专题'
  if (url.includes('/clients/')) return '客户端'
  if (url.includes('/network/') || url.includes('/knowledge/')) return '网络技术'
  if (url.includes('/ai/')) return 'AI工具'
  if (url.includes('/resources/')) return '免费资源'
  if (url.includes('/diagnostics/') || url.includes('/intel/')) return '故障诊断'
  if (url.includes('/evidence/') || url.includes('/lab/')) return '事实证据'
  return '站内专题'
}

const filteredResults = computed(() => {
  if (activeCategory.value === '全部') return results.value
  return results.value.filter((r) => r.category === activeCategory.value)
})

async function runSearch(term?: string) {
  const q = (term !== undefined ? term : query.value).trim()
  if (term !== undefined) query.value = term
  if (!q) {
    results.value = []
    return
  }
  loading.value = true
  if (!history.value.includes(q)) {
    history.value = [q, ...history.value].slice(0, 8)
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history.value))
    } catch {
      // ignore
    }
  }

  try {
    if (!pfInstance) {
      const pfPath = '/pagefind/pagefind.js'
      const mod = await import(/* @vite-ignore */ pfPath)
      if (mod.options) await mod.options({ ranking: { termFrequency: 0.7 } })
      pfInstance = mod
      indexReady.value = true
    }
    const searchOpts = activeCategory.value !== '全部' ? { filters: { 栏目: activeCategory.value } } : undefined
    const resp = await pfInstance!.search(q, searchOpts)
    const slice = resp.results.slice(0, 30)
    const hydrated = await Promise.all(
      slice.map(async (r) => {
        const d = await r.data()
        return {
          id: r.id,
          url: d.url,
          title: d.meta?.title || d.url,
          excerpt: d.excerpt,
          category: detectCategory(d.url),
        }
      }),
    )
    results.value = hydrated
  } catch {
    indexReady.value = false
    results.value = []
  } finally {
    loading.value = false
  }
}

function selectCategory(cat: string) {
  activeCategory.value = cat
  if (query.value.trim()) {
    runSearch()
  }
}

function clearHistory() {
  history.value = []
  try {
    localStorage.removeItem(HISTORY_KEY)
  } catch {
    // ignore
  }
}

onMounted(async () => {
  try {
    const raw = localStorage.getItem(HISTORY_KEY)
    if (raw) history.value = JSON.parse(raw)
  } catch {
    history.value = []
  }

  const params = new URLSearchParams(window.location.search)
  const q = params.get('q')
  if (q) {
    await runSearch(q)
  }
})
</script>

<template>
  <div class="jj-search-page">
    <form class="jj-search-form" @submit.prevent="runSearch()">
      <input
        v-model="query"
        type="search"
        placeholder="输入品牌名、优惠码、套餐金额、客户端或排障问题（如：光速云 / AMM / 99元年付 / IEPL）…"
        aria-label="站内中文搜索"
        class="jj-search-input"
      />
      <button type="submit" class="jj-cta-pill" style="border: none; cursor: pointer; padding: 0 20px">
        {{ loading ? '检索中…' : '搜索' }}
      </button>
    </form>

    <!-- Category Filter Pills -->
    <div style="display: flex; flex-wrap: wrap; gap: 6px; margin: 14px 0">
      <button
        v-for="cat in categories"
        :key="cat"
        type="button"
        class="jj-pill-btn"
        :class="{ active: activeCategory === cat }"
        @click="selectCategory(cat)"
      >
        {{ cat }}
      </button>
    </div>

    <!-- Sample Queries & Local History -->
    <div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: center; font-size: 13px; margin-bottom: 18px">
      <div>
        <span style="color: var(--jj-muted)">示例检索词：</span>
        <button
          v-for="sq in sampleQueries"
          :key="sq"
          type="button"
          class="jj-quick-tag"
          @click="runSearch(sq)"
        >
          {{ sq }}
        </button>
      </div>
      <div v-if="history.length > 0">
        <span style="color: var(--jj-muted)">本地历史：</span>
        <button
          v-for="hq in history"
          :key="hq"
          type="button"
          class="jj-quick-tag"
          @click="runSearch(hq)"
        >
          {{ hq }}
        </button>
        <button type="button" class="jj-clear-btn" @click="clearHistory">清空历史</button>
      </div>
    </div>

    <!-- Results -->
    <div v-if="query && !loading && filteredResults.length === 0" class="jj-ticket" style="background: var(--jj-warm)">
      <strong>未检索到匹配结果。</strong>
      <p style="margin: 6px 0 0; font-size: 13.5px">
        {{ indexReady ? '请尝试更换关键词、英文品牌名（如 Roxi / Firefly）或清空分类筛选。' : '当前运行于开发模式或尚未生成 Pagefind 静态索引；请运行 npm run build && npm run preview 验证完整中文分词检索。' }}
      </p>
    </div>

    <div v-else class="jj-search-results">
      <article v-for="hit in filteredResults" :key="hit.id" class="jj-ticket">
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 4px">
          <span class="jj-badge">{{ hit.category }}</span>
          <code style="font-size: 11.5px">{{ hit.url }}</code>
        </div>
        <h3 style="margin: 4px 0 6px; font-size: 1.1rem">
          <a :href="hit.url">{{ hit.title }}</a>
        </h3>
        <p style="margin: 0; font-size: 13.5px; color: #4A4945" v-html="hit.excerpt" />
      </article>
    </div>
  </div>
</template>

<style scoped>
.jj-search-form {
  display: flex;
  gap: 10px;
}

.jj-search-input {
  flex: 1;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid var(--jj-border);
  background: var(--jj-surface);
  color: var(--jj-ink);
  font-size: 15px;
}

.jj-pill-btn {
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid var(--jj-border);
  background: var(--jj-surface);
  font-size: 12.5px;
  cursor: pointer;
}

.jj-pill-btn.active {
  background: var(--jj-accent);
  border-color: var(--jj-accent);
  color: #FFFFFF;
}

.jj-quick-tag {
  margin: 2px 4px;
  padding: 2px 8px;
  border-radius: 6px;
  border: 1px solid var(--jj-border);
  background: var(--jj-warm);
  font-size: 12px;
  cursor: pointer;
}

.jj-clear-btn {
  margin-left: 6px;
  background: transparent;
  border: none;
  color: var(--jj-accent);
  font-size: 12px;
  cursor: pointer;
  text-decoration: underline;
}

.jj-search-results {
  display: grid;
  gap: 12px;
}

@media (max-width: 600px) {
  .jj-search-form {
    flex-direction: column;
  }
  .jj-search-form button {
    height: 44px;
  }
}
</style>
