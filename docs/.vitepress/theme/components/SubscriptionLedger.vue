<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import {
  brands,
  plans,
  calcMonthlyEquivalent,
  calcNominalTotalTrafficGb,
  calcNominalCostPerGb,
  calcOneTimeEstimatedMonths,
  calcDiscountedPrice,
  type PlanRecord,
} from '../utils/catalog'

interface SavedLedgerEntry {
  id: string
  brandName: string
  planName: string
  basePrice: number
  discountPercent: number
  finalPrice: number
  billingCycleLabel: string
  nominalTotalGb: number | null
  costPerGb: number | null
  annualizedSpend: number | null
  clientFee: number
  note: string
}

const STORAGE_KEY = 'jichangj_ledger_v1'

const selectedBrandSlug = ref('guangsuyun')
const selectedPlanId = ref('guangsuyun-p1')
const userMonthlyUsageGb = ref(120)
const userDiscountPercent = ref(100) // 100 = 无折扣，80 = 8折
const extraClientSoftwareFee = ref(0) // 例如一次性买 Shadowrocket 等软件预算
const annualBudgetCap = ref(300)
const savedEntries = ref<SavedLedgerEntry[]>([])

const brandPlans = computed(() => {
  return plans.filter((p) => p.brandSlug === selectedBrandSlug.value)
})

function onBrandChange() {
  const first = brandPlans.value[0]
  selectedPlanId.value = first ? first.planId : ''
}

const currentPlan = computed<PlanRecord | undefined>(() => {
  return plans.find((p) => p.planId === selectedPlanId.value)
})

const discountFactor = computed(() => {
  if (!Number.isFinite(userDiscountPercent.value) || userDiscountPercent.value <= 0 || userDiscountPercent.value > 100) {
    return null
  }
  return userDiscountPercent.value / 100
})

const calcResult = computed(() => {
  const p = currentPlan.value
  if (!p) return null
  const totalGb = calcNominalTotalTrafficGb(p)
  const monthlyEq = calcMonthlyEquivalent(p)
  const basePerGb = calcNominalCostPerGb(p)
  const discountEval = calcDiscountedPrice(p.priceCny, discountFactor.value)
  const finalPay = discountEval ? discountEval.finalPrice : p.priceCny
  const savedAmount = discountEval ? discountEval.saved : 0
  const oneTimeMonths = calcOneTimeEstimatedMonths(p, userMonthlyUsageGb.value)

  // Estimated 12-month spend based on billing cycle + optional client fee
  let estimatedAnnualSpend: number | null = null
  if (finalPay !== null) {
    if (p.billingCycle === 'monthly') estimatedAnnualSpend = Number((finalPay * 12 + extraClientSoftwareFee.value).toFixed(2))
    else if (p.billingCycle === 'quarterly') estimatedAnnualSpend = Number((finalPay * 4 + extraClientSoftwareFee.value).toFixed(2))
    else if (p.billingCycle === 'semiannual') estimatedAnnualSpend = Number((finalPay * 2 + extraClientSoftwareFee.value).toFixed(2))
    else if (p.billingCycle === 'yearly') estimatedAnnualSpend = Number((finalPay + extraClientSoftwareFee.value).toFixed(2))
    else if (p.billingCycle === 'biennial') estimatedAnnualSpend = Number((finalPay / 2 + extraClientSoftwareFee.value).toFixed(2))
    else if (p.billingCycle === 'triennial') estimatedAnnualSpend = Number((finalPay / 3 + extraClientSoftwareFee.value).toFixed(2))
    else if (p.billingCycle === 'one_time') estimatedAnnualSpend = Number((finalPay + extraClientSoftwareFee.value).toFixed(2))
  }

  const finalPerGb =
    finalPay !== null && finalPay > 0 && totalGb !== null && totalGb > 0
      ? Number((finalPay / totalGb).toFixed(3))
      : basePerGb

  return {
    plan: p,
    totalGb,
    monthlyEq,
    finalPay,
    savedAmount,
    finalPerGb,
    oneTimeMonths,
    estimatedAnnualSpend,
    withinBudget:
      estimatedAnnualSpend !== null && annualBudgetCap.value > 0
        ? estimatedAnnualSpend <= annualBudgetCap.value
        : null,
  }
})

function saveToLedger() {
  const r = calcResult.value
  if (!r || r.plan.priceCny === null || r.finalPay === null) return
  const entry: SavedLedgerEntry = {
    id: `${r.plan.planId}-${Date.now()}`,
    brandName: r.plan.brandName,
    planName: r.plan.name,
    basePrice: r.plan.priceCny,
    discountPercent: userDiscountPercent.value,
    finalPrice: r.finalPay,
    billingCycleLabel: r.plan.rawCycle,
    nominalTotalGb: r.totalGb,
    costPerGb: r.finalPerGb,
    annualizedSpend: r.estimatedAnnualSpend,
    clientFee: extraClientSoftwareFee.value,
    note: userDiscountPercent.value < 100 ? `用户输入 ${userDiscountPercent.value}% 折扣` : '原资料价格',
  }
  savedEntries.value = [entry, ...savedEntries.value].slice(0, 20)
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedEntries.value))
  } catch {
    // ignore quota errors
  }
}

function removeEntry(id: string) {
  savedEntries.value = savedEntries.value.filter((x) => x.id !== id)
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedEntries.value))
  } catch {
    // ignore
  }
}

function clearLedger() {
  savedEntries.value = []
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // ignore
  }
}

function exportCsv() {
  const rows = [
    ['品牌', '套餐名称', '原资料价格(CNY)', '折扣(%)', '折后实付(CNY)', '周期', '名义总流量(GB)', '每GB成本(CNY)', '含软件年预估支出(CNY)', '备注'],
    ...savedEntries.value.map((e) => [
      e.brandName,
      e.planName,
      String(e.basePrice),
      String(e.discountPercent),
      String(e.finalPrice),
      e.billingCycleLabel,
      e.nominalTotalGb !== null ? String(e.nominalTotalGb) : '未知',
      e.costPerGb !== null ? String(e.costPerGb) : '未知',
      e.annualizedSpend !== null ? String(e.annualizedSpend) : '未知',
      e.note,
    ]),
  ]
  const csv = '\uFEFF' + rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'jichangj-subscription-ledger.csv'
  a.click()
  URL.revokeObjectURL(url)
}

onMounted(() => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) savedEntries.value = JSON.parse(raw)
  } catch {
    savedEntries.value = []
  }
})
</script>

<template>
  <div class="jj-ledger">
    <div class="jj-ledger-grid">
      <!-- Left: Inputs -->
      <div class="jj-ticket">
        <h3 style="margin-top: 0">1. 选择品牌、套餐与消费假设</h3>
        <div class="jj-form-stack">
          <label>
            <span>选择机场品牌（34 家）</span>
            <select v-model="selectedBrandSlug" @change="onBrandChange">
              <option v-for="b in brands" :key="b.slug" :value="b.slug">
                {{ String(b.rank).padStart(2, '0') }}. {{ b.name }}（{{ b.plans.length > 0 ? `${b.plans.length} 档` : '无完整价表' }}）
              </option>
            </select>
          </label>

          <label>
            <span>选择套餐档位</span>
            <select v-model="selectedPlanId" :disabled="brandPlans.length === 0">
              <option v-if="brandPlans.length === 0" value="">该品牌暂无完整套餐价格表</option>
              <option v-for="p in brandPlans" :key="p.planId" :value="p.planId">
                {{ p.name }} — {{ p.rawPrice }} / {{ p.rawCycle }}（{{ p.rawTraffic }} · {{ p.rawTrafficCycle }}）
              </option>
            </select>
          </label>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px">
            <label>
              <span>预计月用量（GB/月）</span>
              <input v-model.number="userMonthlyUsageGb" type="number" min="1" max="5000" />
            </label>
            <label>
              <span>用户自填折扣（%，100=无折）</span>
              <input v-model.number="userDiscountPercent" type="number" min="10" max="100" />
            </label>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px">
            <label>
              <span>客户端软件额外预算（元）</span>
              <input v-model.number="extraClientSoftwareFee" type="number" min="0" max="2000" />
            </label>
            <label>
              <span>年度订阅总预算上限（元）</span>
              <input v-model.number="annualBudgetCap" type="number" min="1" max="20000" />
            </label>
          </div>
        </div>
      </div>

      <!-- Right: Computed Output -->
      <div class="jj-ticket" style="background: var(--jj-obs-bg); color: var(--jj-obs-text); border-color: var(--jj-obs-border)">
        <h3 style="margin-top: 0; color: var(--jj-champagne)">2. 同口径成本核算结果（实时估算）</h3>
        <div v-if="calcResult">
          <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px">
            <span class="jj-badge jj-badge-dark">{{ calcResult.plan.brandName }} · {{ calcResult.plan.name }}</span>
            <span v-if="calcResult.plan.isHistorical" class="jj-badge jj-badge-warn">历史快照价格</span>
            <span v-if="userDiscountPercent < 100" class="jj-badge jj-badge-warn">含用户输入 {{ userDiscountPercent }}% 折扣假设</span>
          </div>

          <div class="jj-ledger-kpis">
            <div>
              <span>周期实付（含假设折扣）</span>
              <strong class="tabular-nums">
                {{ calcResult.finalPay !== null ? `¥${calcResult.finalPay}` : '未知' }}
              </strong>
              <small v-if="calcResult.savedAmount > 0">较原价省 ¥{{ calcResult.savedAmount }}</small>
            </div>
            <div>
              <span>年付/周期折合月价</span>
              <strong class="tabular-nums">
                {{ calcResult.monthlyEq !== null ? `¥${calcResult.monthlyEq}/月` : '一次性套餐不适用' }}
              </strong>
              <small>按原价 ÷ 周期月数</small>
            </div>
            <div>
              <span>名义每 GB 成本</span>
              <strong class="tabular-nums">
                {{ calcResult.finalPerGb !== null ? `¥${calcResult.finalPerGb}/GB` : '缺少流量字段' }}
              </strong>
              <small>总流量：{{ calcResult.totalGb !== null ? `${calcResult.totalGb} GB` : '未知' }}</small>
            </div>
            <div>
              <span>预计年度总支出（含软件）</span>
              <strong class="tabular-nums">
                {{ calcResult.estimatedAnnualSpend !== null ? `¥${calcResult.estimatedAnnualSpend}` : '未知' }}
              </strong>
              <small v-if="calcResult.withinBudget !== null">
                {{ calcResult.withinBudget ? '✓ 处于预算上限内' : '⚠ 超出预设年度预算' }}
              </small>
            </div>
          </div>

          <p v-if="calcResult.oneTimeMonths !== null" style="font-size: 13px; color: var(--jj-champagne); margin: 12px 0 0">
            一次性流量估算：按每月 {{ userMonthlyUsageGb }} GB 消耗计算，约可使用 <strong>{{ calcResult.oneTimeMonths }} 个月</strong>（不代表商家运营期限承诺）。
          </p>

          <div style="margin-top: 16px; display: flex; flex-wrap: wrap; gap: 10px">
            <button type="button" class="jj-cta-pill" style="border: none; cursor: pointer" @click="saveToLedger">
              + 加入本地账本对比
            </button>
            <a :href="`/brands/${calcResult.plan.brandSlug}/`" style="color: var(--jj-champagne); font-size: 13px; align-self: center">
              查看品牌原档与核验条件 →
            </a>
          </div>
        </div>
        <p v-else style="color: var(--jj-obs-muted); font-size: 14px">
          当前所选品牌缺少完整套餐表，无法强行计算成本。您可切换至含完整套餐表的品牌，或对照其品牌档案页内的入门提示。
        </p>
      </div>
    </div>

    <!-- Saved Ledger Table (LocalStorage) -->
    <div class="jj-ticket" style="margin-top: 22px">
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px">
        <div>
          <h3 style="margin: 0">3. 我的本地对比账本（仅保存于当前浏览器）</h3>
          <span style="font-size: 12px; color: var(--jj-muted)">不收集订阅地址、账号或支付信息；支持公开数据 CSV 导出</span>
        </div>
        <div style="display: flex; gap: 8px">
          <button
            type="button"
            class="jj-search-btn"
            :disabled="savedEntries.length === 0"
            @click="exportCsv"
          >
            导出 CSV
          </button>
          <button
            type="button"
            class="jj-search-btn"
            :disabled="savedEntries.length === 0"
            @click="clearLedger"
          >
            清空记录
          </button>
        </div>
      </div>

      <p v-if="savedEntries.length === 0" style="font-size: 13.5px; color: var(--jj-muted); margin: 0">
        尚未添加对比记录。请在上方选择任意套餐后点击“加入本地账本对比”。
      </p>

      <div v-else style="overflow-x: auto">
        <table>
          <thead>
            <tr>
              <th>品牌 / 套餐</th>
              <th>原资料价</th>
              <th>折后实付</th>
              <th>周期</th>
              <th>每 GB 成本</th>
              <th>含软件年预估</th>
              <th>口径备注</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in savedEntries" :key="item.id">
              <td><strong>{{ item.brandName }}</strong> · {{ item.planName }}</td>
              <td class="tabular-nums">¥{{ item.basePrice }}</td>
              <td class="tabular-nums">¥{{ item.finalPrice }}</td>
              <td>{{ item.billingCycleLabel }}</td>
              <td class="tabular-nums">{{ item.costPerGb !== null ? `¥${item.costPerGb}` : '未知' }}</td>
              <td class="tabular-nums">{{ item.annualizedSpend !== null ? `¥${item.annualizedSpend}` : '未知' }}</td>
              <td style="font-size: 12px; color: var(--jj-muted)">{{ item.note }}</td>
              <td>
                <button type="button" class="jj-del-btn" @click="removeEntry(item.id)">移除</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.jj-ledger-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.jj-form-stack {
  display: grid;
  gap: 12px;
}

.jj-form-stack label {
  display: grid;
  gap: 5px;
  font-size: 13px;
  font-weight: 600;
  color: var(--jj-ink);
}

.jj-form-stack select,
.jj-form-stack input {
  width: 100%;
  padding: 9px 11px;
  border-radius: 8px;
  border: 1px solid var(--jj-border);
  background: var(--jj-surface);
  color: var(--jj-ink);
  font-size: 14px;
}

.jj-ledger-kpis {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.jj-ledger-kpis > div {
  background: var(--jj-obs-panel);
  border: 1px solid var(--jj-obs-border);
  border-radius: 10px;
  padding: 12px;
}

.jj-ledger-kpis span {
  display: block;
  font-size: 12px;
  color: var(--jj-obs-muted);
}

.jj-ledger-kpis strong {
  display: block;
  font-size: 1.35rem;
  color: var(--jj-champagne);
  margin: 4px 0 2px;
}

.jj-ledger-kpis small {
  font-size: 11.5px;
  color: #94A3B8;
}

.jj-del-btn {
  padding: 3px 8px;
  border: 1px solid var(--jj-border);
  border-radius: 6px;
  background: var(--jj-surface);
  cursor: pointer;
  font-size: 12px;
}

@media (max-width: 860px) {
  .jj-ledger-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
  .jj-ledger-kpis {
    grid-template-columns: 1fr;
  }
}
</style>
