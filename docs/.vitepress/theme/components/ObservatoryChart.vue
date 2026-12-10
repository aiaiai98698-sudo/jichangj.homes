<script setup lang="ts">
import { computed } from 'vue'

export interface PerfMetricRow {
  label: string
  latencyMs: number | null
  downloadMbps: number | null
  note?: string
}

const props = defineProps<{
  title: string
  brandName: string
  dataAttribute: string
  observedAt: string
  sourceLabel: string
  limitations: string
  rows: PerfMetricRow[]
}>()

const maxDownload = computed(() => {
  const vals = props.rows.map((r) => r.downloadMbps ?? 0)
  return Math.max(100, ...vals)
})
</script>

<template>
  <section class="jj-observatory" aria-label="专业网络观测数据报告">
    <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 10px; margin-bottom: 14px">
      <div>
        <div style="font-size: 12px; color: var(--jj-champagne); font-weight: 700; letter-spacing: 0.04em">
          DARK NETWORK OBSERVATORY · {{ brandName }}
        </div>
        <h3 style="margin: 4px 0 0; font-size: 1.15rem; color: var(--jj-obs-text)">{{ title }}</h3>
      </div>
      <div style="display: flex; flex-wrap: wrap; gap: 6px">
        <span class="jj-obs-pill">{{ dataAttribute }}</span>
        <span class="jj-obs-pill">记录日期：{{ observedAt }}</span>
      </div>
    </div>

    <!-- Zero-based SVG Bar Chart for Download Throughput -->
    <div style="background: var(--jj-obs-panel); border: 1px solid var(--jj-obs-border); border-radius: 12px; padding: 14px; margin-bottom: 14px">
      <div style="font-size: 12px; color: var(--jj-obs-muted); margin-bottom: 10px">
        零基线吞吐量对照（Mbps，历史文字记录仅供参考）与独立延迟（ms，越低代表当次往返越短）
      </div>
      <div style="display: grid; gap: 10px">
        <div v-for="row in rows" :key="row.label" class="jj-obs-bar-row">
          <span style="font-size: 13px; font-weight: 600; color: var(--jj-obs-text)">{{ row.label }}</span>
          <div style="height: 12px; background: var(--jj-obs-grid); border-radius: 999px; overflow: hidden">
            <div
              :style="{
                width: row.downloadMbps !== null ? `${Math.round((row.downloadMbps / maxDownload) * 100)}%` : '0%',
                height: '100%',
                background: 'linear-gradient(90deg, #CE5638, #F0C1A0)',
                borderRadius: '999px',
              }"
            />
          </div>
          <span class="tabular-nums jj-obs-bar-val" style="font-size: 12.5px; text-align: right; color: var(--jj-obs-text)">
            {{ row.downloadMbps !== null ? `${row.downloadMbps} Mbps` : '未知' }} ·
            {{ row.latencyMs !== null ? `${row.latencyMs} ms` : '未知' }}
          </span>
        </div>
      </div>
    </div>

    <!-- Static Readable HTML Table -->
    <div class="jj-observatory-table-wrap">
      <table>
        <thead>
          <tr>
            <th>地区 / 节点分组</th>
            <th>当次延迟 (ms)</th>
            <th>当次下载 (Mbps)</th>
            <th>数据状态与说明</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.label">
            <td>{{ row.label }}</td>
            <td class="tabular-nums">{{ row.latencyMs !== null ? `${row.latencyMs} ms` : '未知' }}</td>
            <td class="tabular-nums">{{ row.downloadMbps !== null ? `${row.downloadMbps} Mbps` : '未知' }}</td>
            <td style="color: var(--jj-obs-muted)">{{ row.note || dataAttribute }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div style="margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--jj-obs-border); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; font-size: 12px; color: var(--jj-obs-muted)">
      <span>来源：{{ sourceLabel }} ｜ 局限：{{ limitations }}</span>
      <span style="opacity: 0.45">整理/制图：机场节 JichangJ · jichangj.homes</span>
    </div>
  </section>
</template>

<style scoped>
.jj-obs-pill {
  font-size: 11.5px;
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--jj-obs-panel-2);
  border: 1px solid var(--jj-obs-border);
  color: var(--jj-obs-muted);
}

.jj-obs-bar-row {
  display: grid;
  grid-template-columns: 76px minmax(0, 1fr) 140px;
  align-items: center;
  gap: 10px;
}

@media (max-width: 520px) {
  .jj-obs-bar-row {
    grid-template-columns: 56px minmax(0, 1fr);
  }
  .jj-obs-bar-val {
    grid-column: 1 / -1;
    text-align: left !important;
  }
}
</style>
