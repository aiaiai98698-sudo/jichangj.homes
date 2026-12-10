<script setup lang="ts">
import { brands } from '../utils/catalog'
import { primaryNav, footerBottomLinks, footerTrustLinks } from '../navigation'
</script>

<template>
  <div class="jj-sitemap-view">
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 18px; margin-bottom: 28px">
      <section v-for="sec in primaryNav" :key="sec.href" class="jj-ticket">
        <h3 style="margin-top: 0">
          <a :href="sec.href">{{ sec.label }}</a>
        </h3>
        <ul style="padding-left: 18px; margin: 0; font-size: 13.5px">
          <li v-for="child in sec.children" :key="child.href">
            <a :href="child.href">{{ child.label }}</a>
          </li>
        </ul>
      </section>
    </div>

    <section class="jj-ticket" style="margin-bottom: 24px">
      <h3 style="margin-top: 0">全部 34 家机场品牌独立评测规范页面</h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 8px; font-size: 13.5px">
        <a v-for="b in brands" :key="b.slug" :href="b.canonicalUrl">
          {{ String(b.rank).padStart(2, '0') }}. {{ b.name }}
        </a>
      </div>
    </section>

    <section class="jj-ticket">
      <h3 style="margin-top: 0">可信度中心与法律政策文档</h3>
      <div style="display: flex; flex-wrap: wrap; gap: 12px; font-size: 13.5px">
        <a v-for="t in footerTrustLinks" :key="t.href" :href="t.href">{{ t.label }}</a>
        <a v-for="l in footerBottomLinks" :key="l.href" :href="l.href">{{ l.label }}</a>
      </div>
    </section>
  </div>
</template>
