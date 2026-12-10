<script setup lang="ts">
defineProps<{
  variant: 'routing' | 'proxy-mode'
}>()
</script>

<template>
  <figure class="jj-observatory" style="margin: 22px 0">
    <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; margin-bottom: 12px">
      <strong style="color: var(--jj-champagne); font-size: 13.5px">
        {{ variant === 'routing' ? '技术原理示意：直连、BGP 中转与 IEPL/IPLC 专线机制对比' : '技术原理示意：系统代理（System Proxy）与 TUN 虚拟网卡流量接管对比' }}
      </strong>
      <span style="font-size: 11.5px; padding: 2px 8px; border-radius: 999px; background: var(--jj-obs-panel-2); border: 1px solid var(--jj-obs-border); color: var(--jj-obs-muted)">
        通用原理示意 · 非特定品牌实测拓扑
      </span>
    </div>

    <svg
      v-if="variant === 'routing'"
      viewBox="0 0 860 280"
      width="860"
      height="280"
      style="width: 100%; height: auto; display: block; background: var(--jj-obs-panel); border-radius: 12px; border: 1px solid var(--jj-obs-border)"
      role="img"
      aria-label="网络直连、公网中转与内网专线路径原理示意图"
    >
      <!-- Row 1: Direct -->
      <text x="24" y="42" fill="#B3C0D1" font-size="13" font-weight="700">1. 公网直连模式</text>
      <rect x="24" y="56" width="130" height="44" rx="8" fill="#1E2B40" stroke="#334155"/>
      <text x="89" y="83" text-anchor="middle" fill="#F1F5F9" font-size="13">用户设备/客户端</text>
      <line x1="154" y1="78" x2="660" y2="78" stroke="#8CA9D6" stroke-width="2" stroke-dasharray="6 5"/>
      <text x="407" y="70" text-anchor="middle" fill="#8CA9D6" font-size="12">公网跨境路由（受本地运营商国际出口拥塞影响）</text>
      <rect x="660" y="56" width="170" height="44" rx="8" fill="#1E2B40" stroke="#334155"/>
      <text x="745" y="83" text-anchor="middle" fill="#F1F5F9" font-size="13">海外目标节点/服务</text>

      <!-- Row 2: Relay / BGP -->
      <text x="24" y="136" fill="#B3C0D1" font-size="13" font-weight="700">2. 公网中转 / BGP 调度</text>
      <rect x="24" y="150" width="130" height="44" rx="8" fill="#1E2B40" stroke="#334155"/>
      <text x="89" y="177" text-anchor="middle" fill="#F1F5F9" font-size="13">用户设备/客户端</text>
      <line x1="154" y1="172" x2="290" y2="172" stroke="#54C6A0" stroke-width="2"/>
      <rect x="290" y="150" width="180" height="44" rx="8" fill="#1E2B40" stroke="#54C6A0"/>
      <text x="380" y="177" text-anchor="middle" fill="#F1F5F9" font-size="13">国内入口 / BGP 调度节点</text>
      <line x1="470" y1="172" x2="660" y2="172" stroke="#E7B96B" stroke-width="2" stroke-dasharray="5 4"/>
      <text x="565" y="164" text-anchor="middle" fill="#E7B96B" font-size="12">经中转出境</text>
      <rect x="660" y="150" width="170" height="44" rx="8" fill="#1E2B40" stroke="#334155"/>
      <text x="745" y="177" text-anchor="middle" fill="#F1F5F9" font-size="13">海外落地节点/目标</text>

      <!-- Row 3: IEPL/IPLC -->
      <text x="24" y="226" fill="#F0C1A0" font-size="13" font-weight="700">3. 资料标称 IEPL / IPLC 专线模式（概念示意）</text>
      <rect x="24" y="236" width="130" height="34" rx="8" fill="#1E2B40" stroke="#334155"/>
      <text x="89" y="258" text-anchor="middle" fill="#F1F5F9" font-size="12">用户设备</text>
      <line x1="154" y1="253" x2="290" y2="253" stroke="#54C6A0" stroke-width="2"/>
      <rect x="290" y="236" width="180" height="34" rx="8" fill="#1E2B40" stroke="#CE5638"/>
      <text x="380" y="258" text-anchor="middle" fill="#F1F5F9" font-size="12">专线入口端</text>
      <line x1="470" y1="253" x2="660" y2="253" stroke="#CE5638" stroke-width="3"/>
      <text x="565" y="246" text-anchor="middle" fill="#F0C1A0" font-size="11.5">点对点内网传输层</text>
      <rect x="660" y="236" width="170" height="34" rx="8" fill="#1E2B40" stroke="#CE5638"/>
      <text x="745" y="258" text-anchor="middle" fill="#F1F5F9" font-size="12">海外落地出口</text>
    </svg>

    <svg
      v-else
      viewBox="0 0 860 220"
      width="860"
      height="220"
      style="width: 100%; height: auto; display: block; background: var(--jj-obs-panel); border-radius: 12px; border: 1px solid var(--jj-obs-border)"
      role="img"
      aria-label="系统代理与TUN模式流量接管路径对比原理图"
    >
      <rect x="28" y="28" width="380" height="164" rx="12" fill="#1E2B40" stroke="#334155"/>
      <text x="48" y="58" fill="#F0C1A0" font-size="14" font-weight="700">A. 系统代理（System Proxy）</text>
      <text x="48" y="88" fill="#F1F5F9" font-size="13">1. 仅向系统登记本地 HTTP/SOCKS 端口</text>
      <text x="48" y="114" fill="#B3C0D1" font-size="12.5">2. 依赖浏览器/软件主动遵循系统代理设置</text>
      <text x="48" y="140" fill="#E7B96B" font-size="12.5">3. 命令行、部分桌面应用与 UDP 流量可能绕过</text>
      <text x="48" y="168" fill="#8CA9D6" font-size="12">适用：常规网页浏览，无需管理员驱动权限</text>

      <rect x="452" y="28" width="380" height="164" rx="12" fill="#1E2B40" stroke="#CE5638"/>
      <text x="472" y="58" fill="#54C6A0" font-size="14" font-weight="700">B. TUN 虚拟网卡模式</text>
      <text x="472" y="88" fill="#F1F5F9" font-size="13">1. 在操作系统网络层创建虚拟网卡接口</text>
      <text x="472" y="114" fill="#B3C0D1" font-size="12.5">2. 接管系统内绝大多数 TCP/UDP 与 DNS 请求</text>
      <text x="472" y="140" fill="#E7B96B" font-size="12.5">3. 通常需要管理员/Root 权限，需留意 DNS 规则</text>
      <text x="472" y="168" fill="#8CA9D6" font-size="12">适用：终端 CLI、桌面应用不遵循代理的场景</text>
    </svg>

    <figcaption style="margin-top: 10px; font-size: 12.5px; color: var(--jj-obs-muted); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px">
      <span>说明：以上仅作网络机制原理讲解，各机场实际中转城市、物理路线与客户端权限须结合具体资料与系统版本核对。</span>
      <span style="opacity: 0.45">整理/制图：机场节 JichangJ · jichangj.homes</span>
    </figcaption>
  </figure>
</template>
