<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useData, useRoute } from 'vitepress'
import {
  primaryNav,
  footerNavLinks,
  footerTrustLinks,
  footerBottomLinks,
} from './navigation'
import { buildBreadcrumbs } from './seoSchema'

const { page, frontmatter } = useData()
const route = useRoute()

const mobileOpen = ref(false)
const openMenuIndex = ref<number | null>(null)
const scrollProgress = ref(0)

const isHome = computed(() => frontmatter.value?.layout === 'home' || route.path === '/')
const is404 = computed(() => page.value.isNotFound || route.path === '/404.html')
const hideAside = computed(() => isHome.value || is404.value || frontmatter.value?.aside === false)

const headings = computed(() => {
  const flat: Array<{ level: number; title: string; slug: string }> = []
  const walk = (list: any[]) => {
    for (const h of list || []) {
      if (h.level === 2 || h.level === 3) {
        flat.push({ level: h.level, title: h.title, slug: h.slug })
      }
      if (Array.isArray(h.children) && h.children.length) {
        walk(h.children)
      }
    }
  }
  walk(page.value.headers || [])
  return flat
})

const h2Headings = computed(() => headings.value.filter((h) => h.level === 2))

const pagefindCategory = computed(() => {
  const url = route.path || '/'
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
})

const breadcrumbs = computed(() =>
  buildBreadcrumbs(
    route.path,
    frontmatter.value,
    page.value.title,
    is404.value,
  ),
)

function updateScroll() {
  const doc = document.documentElement
  const total = doc.scrollHeight - doc.clientHeight
  scrollProgress.value = total > 0 ? Math.min(100, Math.round((window.scrollY / total) * 100)) : 0
}

watch(
  () => route.path,
  () => {
    mobileOpen.value = false
    openMenuIndex.value = null
  },
)

onMounted(() => {
  window.addEventListener('scroll', updateScroll, { passive: true })
  updateScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateScroll)
})
</script>

<template>
  <div class="jj-shell">
    <!-- Reading Progress -->
    <div class="jj-progress-track" aria-hidden="true">
      <div class="jj-progress-bar" :style="{ width: `${scrollProgress}%` }" />
    </div>

    <!-- Issue Masthead Strip -->
    <div class="jj-masthead-strip">
      <div class="jj-masthead-inner">
        <span class="jj-masthead-badge">
          <span>Jubilee Editorial · 数字网络消费节</span>
        </span>
        <div class="jj-masthead-meta">
          <span>精选好网络，订阅更有数</span>
          <span>数据核验截止：2026-12-10（公网生产版 · 34家品牌 / 231条定价档案）</span>
          <a href="/methodology/">查看评测与核验口径</a>
        </div>
      </div>
    </div>

    <!-- Header & Hover-Bridged Mega Menu -->
    <header class="jj-header">
      <div class="jj-header-inner">
        <a href="/" class="jj-logo-link" aria-label="机场节 JichangJ 首页">
          <img
            src="/horizontal-logo.svg"
            alt="机场节 JichangJ"
            width="220"
            height="44"
            class="jj-logo-desktop"
          />
          <img
            src="/mobile-logo.svg"
            alt="机场节"
            width="142"
            height="36"
            class="jj-logo-mobile"
          />
        </a>

        <nav aria-label="主导航">
          <ul class="jj-nav">
            <li
              v-for="(item, idx) in primaryNav"
              :key="item.href"
              class="jj-nav-item"
              :class="{ 'is-open': openMenuIndex === idx, 'is-right-aligned': idx >= primaryNav.length - 2 }"
              @mouseenter="openMenuIndex = idx"
              @mouseleave="openMenuIndex = null"
            >
              <a
                :href="item.href"
                class="jj-nav-trigger"
                :aria-current="route.path.startsWith(item.href) ? 'page' : undefined"
              >
                <span>{{ item.label }}</span>
                <span aria-hidden="true" style="font-size: 11px; opacity: 0.7">▾</span>
              </a>
              <div class="jj-mega-panel" role="region" :aria-label="`${item.label}子栏目`">
                <div class="jj-mega-header">
                  <span>{{ item.label }} · 频道入口</span>
                  <a :href="item.href" style="font-size: 12px; font-weight: 600">进入专题首页 →</a>
                </div>
                <div class="jj-mega-list">
                  <a
                    v-for="child in item.children"
                    :key="child.href"
                    :href="child.href"
                    class="jj-mega-link"
                  >
                    <div class="jj-mega-link-title">{{ child.label }}</div>
                    <div class="jj-mega-link-desc">{{ child.desc }}</div>
                  </a>
                </div>
              </div>
            </li>
          </ul>
        </nav>

        <div class="jj-header-actions">
          <a href="/search/" class="jj-search-btn" aria-label="站内搜索">
            <span>🔍</span>
            <span>搜索</span>
          </a>
          <a href="/tools/subscription-ledger/" class="jj-cta-pill">订阅账本</a>
          <button
            type="button"
            class="jj-mobile-toggle"
            :aria-expanded="mobileOpen"
            aria-label="展开或收起导航菜单"
            @click="mobileOpen = !mobileOpen"
          >
            {{ mobileOpen ? '✕' : '☰' }}
          </button>
        </div>
      </div>

      <!-- Mobile Accordion Drawer -->
      <div class="jj-mobile-drawer" :class="{ 'is-open': mobileOpen }">
        <div style="margin-bottom: 12px; display: flex; gap: 8px">
          <a href="/search/" class="jj-search-btn" style="flex: 1; justify-content: center">🔍 全站中文搜索</a>
          <a href="/tools/subscription-ledger/" class="jj-cta-pill" style="flex: 1; justify-content: center">订阅成本账本</a>
        </div>
        <div v-for="item in primaryNav" :key="item.href" class="jj-mobile-group">
          <a :href="item.href" class="jj-mobile-group-title">{{ item.label }}</a>
          <div class="jj-mobile-sublinks">
            <a v-for="child in item.children" :key="child.href" :href="child.href">
              {{ child.label }}
            </a>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Body -->
    <main class="jj-main">
      <div v-if="isHome">
        <Content />
      </div>

      <div v-else-if="is404" class="jj-article-body" style="max-width: 760px; margin: 40px auto; text-align: center">
        <span class="jj-badge jj-badge-warn">HTTP 404 · 页面不存在</span>
        <h1 style="margin-top: 16px">未找到您访问的页面</h1>
        <p style="color: var(--jj-muted)">
          您访问的路径在机场节（jichangj.homes）中不存在或尚未建立独立页面。您可以通过站内搜索或返回核心频道继续浏览。
        </p>
        <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 24px">
          <a href="/" class="jj-cta-pill">返回首页</a>
          <a href="/brands/" class="jj-search-btn">查看 34 家机场品牌库</a>
          <a href="/search/" class="jj-search-btn">前往 Pagefind 搜索</a>
        </div>
      </div>

      <div v-else class="jj-article-shell" :class="{ 'no-aside': hideAside }">
        <article class="jj-article-body jj-prose" data-content-body data-pagefind-body>
          <span data-pagefind-filter="栏目" hidden>{{ pagefindCategory }}</span>
          <nav class="jj-breadcrumb" aria-label="面包屑导航" data-pagefind-ignore>
            <template v-for="(c, i) in breadcrumbs" :key="i">
              <span v-if="i > 0" aria-hidden="true">/</span>
              <a v-if="c.href" :href="c.href">{{ c.label }}</a>
              <span v-else aria-current="page">{{ c.label }}</span>
            </template>
          </nav>

          <details v-if="h2Headings.length >= 4" class="jj-quick-jump" data-pagefind-ignore>
            <summary>
              <span>📑 本专题章节快速跳转（共 {{ h2Headings.length }} 个章节）</span>
              <span style="font-size: 12px; color: var(--jj-muted); font-weight: 400">点击展开/收起</span>
            </summary>
            <div class="jj-quick-jump-grid">
              <a v-for="h in h2Headings" :key="h.slug" :href="`#${h.slug}`">
                {{ h.title }}
              </a>
            </div>
          </details>

          <Content />

          <div
            v-if="frontmatter.updatedAt || frontmatter.sourceSummary"
            data-pagefind-ignore
            style="margin-top: 36px; padding-top: 16px; border-top: 1px solid var(--jj-border); font-size: 13px; color: var(--jj-muted); display: flex; flex-wrap: wrap; gap: 12px; justify-content: space-between"
          >
            <span v-if="frontmatter.updatedAt">内容核对与更新日期：{{ frontmatter.updatedAt }}</span>
            <span v-if="frontmatter.sourceSummary">资料口径：{{ frontmatter.sourceSummary }}</span>
            <a href="/corrections/">发现数据误差？提交纠错反馈</a>
          </div>
        </article>

        <aside v-if="!hideAside" class="jj-aside-rail" data-pagefind-ignore>
          <div v-if="headings.length > 0" class="jj-aside-card">
            <h3>本页阅读目录</h3>
            <ul class="jj-toc-list">
              <li
                v-for="h in headings"
                :key="h.slug"
                :style="{ paddingLeft: h.level === 3 ? '12px' : '0' }"
              >
                <a :href="`#${h.slug}`">{{ h.title }}</a>
              </li>
            </ul>
          </div>

          <div class="jj-aside-card">
            <h3>机场节快捷研究工具</h3>
            <div style="display: grid; gap: 8px">
              <a href="/tools/subscription-ledger/">🧮 J-Ledger 订阅成本账本</a>
              <a href="/compare/">⚖️ 品牌与套餐横向对比</a>
              <a href="/deals/">🎟️ J-Deals 真实优惠码</a>
              <a href="/evidence/">📊 J-Evidence 实测图库</a>
              <a href="/brands/guangsuyun/">🚀 光速云旗舰深度评测</a>
            </div>
          </div>

          <div class="jj-aside-card" style="background: var(--jj-warm)">
            <h3>商业与事实披露</h3>
            <p style="margin: 0; font-size: 12.5px; color: #4A4945; line-height: 1.6">
              本站商业推荐顺序与客观价格计算、历史测速相互独立。部分品牌链接含推广代码，通过链接注册可能为本站带来佣金。
            </p>
            <a href="/disclosure/" style="font-size: 12.5px; display: inline-block; margin-top: 6px">阅读完整商业披露 →</a>
          </div>
        </aside>
      </div>
    </main>

    <!-- Three-Column Editorial Footer -->
    <footer class="jj-footer" data-pagefind-ignore>
      <div class="jj-footer-inner">
        <div class="jj-footer-cols">
          <div>
            <img
              src="/horizontal-logo-dark.svg"
              alt="机场节 JichangJ"
              width="220"
              height="44"
            />
            <p>
              <strong>精选好网络，订阅更有数。</strong><br />
              机场节（JichangJ）专注中文机场推荐、34 家机场品牌档案、231 条套餐价格研究、优惠码核验、订阅成本账本及客户端/AI/免费资源消费知识。
            </p>
            <p>
              Telegram 联络：<a href="https://t.me/XXFF555333" target="_blank" rel="noopener noreferrer" style="color: var(--jj-champagne)">@XXFF555333</a>
            </p>
          </div>

          <div>
            <h3>核心导航频道</h3>
            <ul class="jj-footer-links">
              <li v-for="link in footerNavLinks" :key="link.href">
                <a :href="link.href">{{ link.label }}</a>
              </li>
            </ul>
          </div>

          <div>
            <h3>知识服务与可信度中心</h3>
            <ul class="jj-footer-links">
              <li v-for="link in footerTrustLinks" :key="link.href">
                <a :href="link.href">{{ link.label }}</a>
              </li>
            </ul>
          </div>
        </div>

        <div class="jj-footer-bottom">
          <div>Copyright © 2026 机场节 JichangJ（https://jichangj.homes）</div>
          <div class="jj-footer-legal">
            <a v-for="item in footerBottomLinks" :key="item.href" :href="item.href">
              {{ item.label }}
            </a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>
