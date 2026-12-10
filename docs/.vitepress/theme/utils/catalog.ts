import brandsRaw from '@data/brands.json'
import plansRaw from '@data/plans.json'
import couponsRaw from '@data/coupons.json'
import evidenceRaw from '@data/evidence.json'
import clientsRaw from '@data/clients.json'
import aiToolsRaw from '@data/ai-tools.json'
import freeResourcesRaw from '@data/free-resources.json'
import auditSummaryRaw from '@data/audit-summary.json'

export interface PlanRecord {
  planId: string
  brandSlug: string
  brandName: string
  name: string
  rawCycle: string
  rawPrice: string
  rawTraffic: string
  rawTrafficCycle: string
  extraNotes: string | null
  isHistorical: boolean
  priceCny: number | null
  trafficGb: number | null
  billingCycle: string
  billingCycleLabel: string
  trafficCycle: string
  trafficCycleLabel: string
  source: string
  availabilityStatus: string
}

export interface BrandRecord {
  rank: number
  slug: string
  name: string
  tierLabel: string
  isRecommended: boolean
  isFlagship: boolean
  foundedYear: number | null
  affiliateUrl: string | null
  couponCode: string | null
  couponCodes?: string[]
  baseDataRaw: string
  seoTitleCandidate: string
  h1Candidate: string
  metaDescriptionCandidate: string
  canonicalUrl: string
  searchIntent: string
  infoDelta: string
  answerFirst: string
  facts: Record<string, { relation: string; value: string; status: string }>
  features: string[]
  plans: PlanRecord[]
  historicalTextPerf: {
    observedDate: string | null
    condition: string | null
    records: { region: string; latency: string; download: string }[]
    note: string
  }
  aiStreamingNotes: string[]
  keywords: { intent: string; keyword: string; anchor: string }[]
  priceNotes: string
  qas: { id: string; question: string; answer: string }[]
  editorialGuide: Record<string, string>
  rawIntro: string
}

export interface CouponRecord {
  couponId: string
  brandSlug: string
  brandName: string
  rank: number
  isRecommended: boolean
  couponCode: string
  discountSummary: string
  eligibleScope: string
  status: string
  statusLabel: string
  observedAt: string
  verifiedAt: string | null
  affiliateUrl: string | null
  limitations: string
}

export interface EvidenceRecord {
  evidenceId: string
  brandSlug: string
  brandName: string
  kind: string
  dataStatus: string
  reviewStatus: string
  testedAt: string
  displayDate: string
  protocolDisplayed: string
  toolFamily: string
  dateConfidence: string
  reviewNote: string
  originalFile: string
  publicPath: string
  width: number | null
  height: number | null
  sha256: string
  limitations: string[]
}

export interface ClientRecord {
  index: number
  clientId: string
  name: string
  platforms: string[]
  platformsRaw: string
  officialUrl: string
  checkedInfo: string
  facts: string
  focus: string
  answerFirst: string
  seoTitle: string
  h1: string
  metaDescription: string
  keywords: string[]
  qas: { id: string; question: string; answer: string }[]
  checkedAt: string
}

export interface AiToolRecord {
  code: string
  entityId: string
  name: string
  category: string
  provider: string
  officialUrl: string
  status: string
  sources: string[]
  seoTitle: string
  h1: string
  metaDescription: string
  intro: string
  mainTask: string
  limitations: string
  factStatus: string
  keywords: string[]
  qas: { id: string; question: string; answer: string }[]
  checkedAt: string
}

export interface FreeResourceRecord {
  code: string
  resourceId: string
  name: string
  provider: string
  category: string
  platforms: string
  officialUrl: string
  verificationStatus: string
  freeType: string
  answerFirst: string
  limitations: string
  seoTitle: string
  h1: string
  metaDescription: string
  keywords: string[]
  qas: { id: string; question: string; answer: string }[]
  checkedAt: string
}

export const brands = brandsRaw as unknown as BrandRecord[]
export const plans = plansRaw as PlanRecord[]
export const coupons = couponsRaw as CouponRecord[]
export const evidenceList = evidenceRaw as EvidenceRecord[]
export const clients = clientsRaw as ClientRecord[]
export const aiTools = aiToolsRaw as AiToolRecord[]
export const freeResources = freeResourcesRaw as FreeResourceRecord[]
export const auditSummary = auditSummaryRaw

export const flagshipHomeFixedTiers = [
  {
    planId: 'guangsuyun-p1',
    name: '极速版',
    cycleLabel: '月付',
    priceText: '¥25 / 月',
    trafficText: '168GB / 月',
    note: '资料记载全节点×1倍率，单节点标称最高2.5Gbps；周期长付另有阶梯折待核验',
  },
  {
    planId: 'guangsuyun-p3',
    name: '量子版',
    cycleLabel: '月付',
    priceText: '¥68 / 月',
    trafficText: '568GB / 月',
    note: '大流量月付档，适合高频跨区域办公与多设备日常负载',
  },
  {
    planId: 'guangsuyun-p6',
    name: '轻量版',
    cycleLabel: '年付',
    priceText: '¥99 / 年',
    trafficText: '69GB / 月',
    note: '实付99元/年（折合8.25元/月）；原资料注明不打折，不代表按月购买',
  },
  {
    planId: 'guangsuyun-p7',
    name: '致敬斯诺克147永久套餐',
    cycleLabel: '一次性',
    priceText: '¥147 / 次',
    trafficText: '247GB 总流量',
    note: '一次性总流量（不代表无限流量或永久运营保证）；原资料注明不打折',
  },
] as const

export function getBrandBySlug(slug: string): BrandRecord | undefined {
  return brands.find((b) => b.slug === slug)
}

export function getEvidenceByBrand(slug: string): EvidenceRecord[] {
  return evidenceList.filter((e) => e.brandSlug === slug)
}

export function getCouponsByBrand(slug: string): CouponRecord[] {
  return coupons.filter((c) => c.brandSlug === slug)
}

/**
 * Pure deterministic cost calculation helpers (Section 11.2 of V26.0).
 * Returns null whenever required inputs are missing or invalid; never invents 0 or guesses.
 */
export function calcMonthlyEquivalent(plan: PlanRecord): number | null {
  if (plan.priceCny === null || plan.priceCny < 0) return null
  if (plan.billingCycle === 'monthly') return plan.priceCny
  if (plan.billingCycle === 'quarterly') return Number((plan.priceCny / 3).toFixed(2))
  if (plan.billingCycle === 'semiannual') return Number((plan.priceCny / 6).toFixed(2))
  if (plan.billingCycle === 'yearly') return Number((plan.priceCny / 12).toFixed(2))
  if (plan.billingCycle === 'biennial') return Number((plan.priceCny / 24).toFixed(2))
  if (plan.billingCycle === 'triennial') return Number((plan.priceCny / 36).toFixed(2))
  return null
}

export function calcNominalTotalTrafficGb(plan: PlanRecord): number | null {
  if (plan.trafficGb === null || plan.trafficGb <= 0) return null
  if (plan.trafficCycle === 'one_time' || plan.billingCycle === 'one_time') return plan.trafficGb
  if (plan.trafficCycle === 'yearly_total') return plan.trafficGb
  if (plan.trafficCycle === 'daily_reset') {
    if (plan.billingCycle === 'monthly') return Number((plan.trafficGb * 30).toFixed(2))
    if (plan.billingCycle === 'yearly') return Number((plan.trafficGb * 365).toFixed(2))
    return null
  }
  if (plan.trafficCycle === 'monthly_reset') {
    if (plan.billingCycle === 'monthly') return plan.trafficGb
    if (plan.billingCycle === 'quarterly') return Number((plan.trafficGb * 3).toFixed(2))
    if (plan.billingCycle === 'semiannual') return Number((plan.trafficGb * 6).toFixed(2))
    if (plan.billingCycle === 'yearly') return Number((plan.trafficGb * 12).toFixed(2))
    if (plan.billingCycle === 'biennial') return Number((plan.trafficGb * 24).toFixed(2))
    if (plan.billingCycle === 'triennial') return Number((plan.trafficGb * 36).toFixed(2))
  }
  return null
}

export function calcNominalCostPerGb(plan: PlanRecord): number | null {
  if (plan.priceCny === null || plan.priceCny <= 0) return null
  const totalGb = calcNominalTotalTrafficGb(plan)
  if (totalGb === null || totalGb <= 0) return null
  return Number((plan.priceCny / totalGb).toFixed(3))
}

export function calcOneTimeEstimatedMonths(plan: PlanRecord, monthlyUsageGb: number): number | null {
  if (plan.billingCycle !== 'one_time' && plan.trafficCycle !== 'one_time') return null
  if (plan.trafficGb === null || plan.trafficGb <= 0) return null
  if (!Number.isFinite(monthlyUsageGb) || monthlyUsageGb <= 0) return null
  return Number((plan.trafficGb / monthlyUsageGb).toFixed(1))
}

export function calcDiscountedPrice(
  basePriceCny: number | null,
  discountFactor: number | null,
): { finalPrice: number; saved: number } | null {
  if (basePriceCny === null || discountFactor === null) return null
  if (basePriceCny < 0 || discountFactor <= 0 || discountFactor > 1) return null
  const finalPrice = Number((basePriceCny * discountFactor).toFixed(2))
  const saved = Number((basePriceCny - finalPrice).toFixed(2))
  return { finalPrice, saved }
}
