<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  code: string
  statusLabel?: string
}>()

const copied = ref(false)

async function copyCode() {
  try {
    await navigator.clipboard.writeText(props.code)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2200)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <span class="jj-coupon-chip">
    <code class="jj-coupon-code">{{ code }}</code>
    <button
      type="button"
      class="jj-coupon-btn"
      :aria-label="`复制优惠码 ${code}`"
      @click="copyCode"
    >
      {{ copied ? '已复制 ✓' : '复制' }}
    </button>
    <span v-if="statusLabel" class="jj-coupon-status">{{ statusLabel }}</span>
  </span>
</template>

<style scoped>
.jj-coupon-chip {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.jj-coupon-code {
  font-family: var(--jj-font-mono);
  font-weight: 700;
  font-size: 13.5px;
  padding: 3px 9px;
  border-radius: 6px;
  background: var(--jj-warm);
  border: 1px dashed var(--jj-accent);
  color: var(--jj-ink);
  user-select: all;
}

.jj-coupon-btn {
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid var(--jj-border);
  background: var(--jj-surface);
  color: var(--jj-ink);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.jj-coupon-btn:hover {
  border-color: var(--jj-accent);
  color: var(--jj-accent);
}

.jj-coupon-status {
  font-size: 11.5px;
  color: var(--jj-muted);
}
</style>
