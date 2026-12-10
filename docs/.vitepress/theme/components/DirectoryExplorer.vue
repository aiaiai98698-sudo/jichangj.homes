<script setup lang="ts">
import { computed, ref } from 'vue'
import { clients, aiTools, freeResources } from '../utils/catalog'

const props = defineProps<{
  kind: 'clients' | 'ai' | 'resources'
}>()

const query = ref('')
const selectedGroup = ref('全部')

const items = computed(() => {
  if (props.kind === 'clients') {
    return clients.map((c) => ({
      id: c.clientId,
      title: c.name,
      group: c.platforms[0] || '跨平台',
      meta: `支持平台：${c.platformsRaw} ｜ 核验日期：${c.checkedAt}`,
      desc: c.answerFirst,
      limitations: c.facts,
      officialUrl: c.officialUrl,
      qas: c.qas,
      extraGroups: c.platforms,
    }))
  }
  if (props.kind === 'ai') {
    return aiTools.map((a) => ({
      id: a.entityId || a.code.toLowerCase(),
      title: a.name,
      group: a.category,
      meta: `提供方：${a.provider} ｜ 分类：${a.category} ｜ ${a.status}`,
      desc: a.intro || a.metaDescription,
      limitations: a.limitations,
      officialUrl: a.officialUrl,
      qas: a.qas,
      extraGroups: [a.category],
    }))
  }
  return freeResources.map((r) => ({
    id: r.resourceId,
    title: r.name,
    group: r.category,
    meta: `提供方：${r.provider} ｜ 免费类型：${r.freeType} ｜ 平台：${r.platforms}`,
    desc: r.answerFirst,
    limitations: r.limitations,
    officialUrl: r.officialUrl,
    qas: r.qas,
    extraGroups: [r.category],
  }))
})

const groups = computed(() => {
  const set = new Set<string>(['全部'])
  for (const it of items.value) {
    for (const g of it.extraGroups) set.add(g)
  }
  return Array.from(set)
})

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return items.value.filter((it) => {
    if (selectedGroup.value !== '全部' && !it.extraGroups.includes(selectedGroup.value)) return false
    if (!q) return true
    return (
      it.title.toLowerCase().includes(q) ||
      it.id.toLowerCase().includes(q) ||
      it.desc.toLowerCase().includes(q) ||
      it.meta.toLowerCase().includes(q)
    )
  })
})
</script>

<template>
  <div>
    <div class="jj-dir-controls" data-pagefind-ignore>
      <input
        v-model="query"
        type="search"
        :placeholder="`搜索${kind === 'clients' ? '客户端名称、内核或系统' : kind === 'ai' ? 'AI 工具、提供方或场景' : '免费资源、开源项目或工具'}…`"
        aria-label="筛选知识库条目"
        class="jj-input"
      />
      <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px">
        <button
          v-for="g in groups"
          :key="g"
          type="button"
          class="jj-pill-btn"
          :class="{ active: selectedGroup === g }"
          @click="selectedGroup = g"
        >
          {{ g }}
        </button>
      </div>
    </div>

    <p style="font-size: 13px; color: var(--jj-muted); margin: 12px 0 16px">
      共显示 <strong>{{ filtered.length }}</strong> / {{ items.length }} 份结构化实体档案（含稳定锚点与 AEO 问答）。
    </p>

    <div class="jj-dir-grid">
      <article v-for="item in filtered" :id="item.id" :key="item.id" class="jj-ticket jj-dir-card">
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px">
          <span class="jj-badge">{{ item.group }}</span>
          <code style="font-size: 11px">#{{ item.id }}</code>
        </div>
        <h3 style="margin: 4px 0 6px; font-size: 1.12rem; color: var(--jj-ink)">{{ item.title }}</h3>
        <div style="font-size: 12px; color: var(--jj-muted); margin-bottom: 8px">{{ item.meta }}</div>
        <p style="font-size: 13.5px; color: #34373B; margin: 0 0 8px; line-height: 1.6">{{ item.desc }}</p>
        <p v-if="item.limitations" style="font-size: 12.5px; color: #7C4A15; background: var(--jj-warm); padding: 8px 10px; border-radius: 8px; margin: 0 0 10px">
          <strong>使用条件与边界：</strong>{{ item.limitations }}
        </p>

        <details v-if="item.qas.length > 0" style="margin-bottom: 10px; font-size: 13px">
          <summary style="cursor: pointer; font-weight: 600; color: var(--jj-accent)">
            查看 AEO 问答（{{ item.qas.length }} 条）
          </summary>
          <div style="margin-top: 8px; display: grid; gap: 8px">
            <div v-for="q in item.qas" :key="q.id">
              <strong>{{ q.question }}</strong>
              <p style="margin: 2px 0 0; color: #4A4945">{{ q.answer }}</p>
            </div>
          </div>
        </details>

        <div style="margin-top: auto; padding-top: 8px; border-top: 1px solid var(--jj-border); display: flex; justify-content: space-between; font-size: 12.5px">
          <a
            v-if="item.officialUrl"
            :href="item.officialUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            官方项目 / 入口 ↗
          </a>
          <span v-else style="color: var(--jj-muted)">官方入口待核</span>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.jj-input {
  width: 100%;
  padding: 10px 12px;
  border-radius: 9px;
  border: 1px solid var(--jj-border);
  background: var(--jj-surface);
  color: var(--jj-ink);
  font-size: 14px;
}

.jj-pill-btn {
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid var(--jj-border);
  background: var(--jj-surface);
  color: var(--jj-ink);
  font-size: 12.5px;
  cursor: pointer;
}

.jj-pill-btn.active {
  background: var(--jj-accent);
  border-color: var(--jj-accent);
  color: #FFFFFF;
  font-weight: 600;
}

.jj-dir-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.jj-dir-card {
  display: flex;
  flex-direction: column;
}

@media (max-width: 820px) {
  .jj-dir-grid {
    grid-template-columns: 1fr;
  }
}
</style>
