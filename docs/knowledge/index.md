---
title: 网络知识学习中心：代理架构、订阅格式、分流规则、DNS与客户端实操全书
seoTitle: 网络知识学习中心：代理架构、订阅格式、分流规则、DNS与客户端实操全书
description: 机场节网络知识一级支柱专题：系统梳理客户端/内核/协议/配置四层模型、订阅链接解析安全、规则分流语法、DNS 防泄露、TUN 与系统代理对比以及 28 款主流客户端速查。
pageType: tech
breadcrumbTitle: 网络知识
publishedAt: 2026-12-10
updatedAt: 2026-12-10
sourceSummary: 通用机场代理客户端大全 V2.0、内容矩阵 V2.0 与网络技术实体库
faqs:
  - question: Clash 客户端、Mihomo 内核、VLESS 协议和 Clash YAML 订阅有什么区别？
    answer: 四者处于网络代理栈的四个不同层级：Clash Verge Rev/FlClash 是图形界面客户端；Mihomo（Clash.Meta）/sing-box/Xray 是底层执行网络连接的内核；VLESS/Trojan/Shadowsocks/Hysteria 2 是传输加密协议；Clash YAML 或 sing-box JSON 则是节点与分流规则配置文件格式。
  - question: 为什么开启了“系统代理”，命令行（Git / npm / curl）和部分桌面软件还是连不上？
    answer: 因为系统代理仅在操作系统设置里登记了一个本地 HTTP/SOCKS 端口，只对主动读取系统代理变量的浏览器或软件有效。命令行终端与许多游戏/桌面程序会直接跳过系统代理直连网卡，此时需要开启客户端的 TUN 虚拟网卡模式。
  - question: 什么是订阅链接（Subscription URL）？把订阅发给在线转换网站安全吗？
    answer: 订阅链接是一个包含了您个人账号鉴权密钥（Token）的配置文件拉取地址。把私人订阅粘贴到来历不明的在线订阅转换网站会导致密钥与节点列表泄露；建议在本地客户端（如 Clash Verge Rev 覆写功能）内完成规则调整。
  - question: 代理客户端里的“规则（Rule）”“全局（Global）”和“直连（Direct）”三种模式有什么区别？
    answer: 规则模式根据内置分流清单让国内网站直连、海外服务走代理，是日常最省流高效的模式；全局模式会把所有非局域网流量强行转发至海外节点，容易导致国内网站变慢且浪费机场流量；直连模式则等效于关闭代理。
  - question: 为什么很多机场强调不要开启“全局模式”看国内高清视频？
    answer: 开启全局模式后，您打开国内视频、网盘下载的所有数据都会绕道香港或新加坡服务器中转，不仅速度变慢、延迟升高，还会白白扣光每月有限的机场套餐流量。
  - question: 苹果手机和电脑上买过 Shadowrocket 后，能在 Android 或 Windows 上通用吗？
    answer: 不能。Shadowrocket 仅由开发者授权上架在苹果 iOS / iPadOS（及 M 系列 Mac）App Store 中；Android 和 Windows 用户应分别使用各自平台开源免费的 FlClash、v2rayNG、v2rayN 或 Clash Verge Rev。
---

# 网络知识学习中心：代理架构、订阅管理、分流与系统级原理全书

**Answer-First 核心导览**：在日常网络消费中，绝大多数“连不上、掉线、流量莫名其妙耗尽、终端工具超时”问题，根源都在于把**客户端界面、底层网络内核、代理协议、订阅配置格式、系统代理与 DNS 解析**混为一谈。本专题为您建立从入门认知到实操排障的完整技术地图，并串联站内四大专项子库：**[线路与协议百科](/network/)**、**[28 款客户端大全](/clients/)**、**[故障诊断中心](/diagnostics/)** 与 **[风险情报中心](/intel/)**。

---

## 一、四层分离模型：彻底看懂“客户端、内核、协议与配置”

在购买任何机场套餐前，先花三分钟理清现代代理工具的四层架构分工，从此不再被商家宣传术语绕晕：

| 技术层级 | 核心职能 | 典型代表实体 | 消费决策常见误区 |
|---|---|---|---|
| **第 1 层：GUI 图形客户端** | 提供窗口界面、节点测延迟、开关系统代理/TUN、管理订阅更新 | Clash Verge Rev、FlClash、v2rayN、Shadowrocket、Stash、Hiddify | 误以为买机场会自动附赠 iOS 付费客户端软件授权 |
| **第 2 层：Proxy Core（网络内核）** | 真正负责加解密数据包、执行分流匹配与并发转发的核心引擎 | **Mihomo**（原 Clash.Meta）、**sing-box**、**Xray-core** | 下载早已停更的旧内核软件（如旧 CFW），导致不支持新协议而超时 |
| **第 3 层：传输代理协议** | 客户端与机场服务器之间加密握手的通信规范 | Shadowsocks、VMess、VLESS、Trojan、Hysteria 2、AnyTLS | 以为“协议越新就一定越快”，忽略链路本身（直连 vs IEPL）才决定上限 |
| **第 4 层：配置与订阅格式** | 告诉客户端“有哪些服务器节点”和“什么域名走哪条线”的文件格式 | Clash YAML、sing-box JSON、通用节点 URI（Base64）、专属客户端私有接口 | 把 Clash YAML 链接直接塞进只认 Base64 URI 的老工具里报错 |

---

## 二、机场订阅（Subscription）工作机制与安全边界

### 2.1 一条订阅链接里到底包含什么？
当您购买了支持通用第三方订阅的机场（例如[光速云](/brands/guangsuyun/)、[星岛梦](/brands/xingdaomeng/)、[微风网络](/brands/breezenet/)）后，面板会提供一段类似 `https://sub.example.com/api/v1/client/subscribe?token=xxxx` 的地址。客户端拉取该地址时，服务器会根据您的 **User-Agent**（请求头标识）自动下发对应格式的配置清单，里面包含：
- **Proxies（节点池）**：每个节点的名字、服务器地址、端口、协议类型、加密方式与密码/UUID；
- **Proxy Groups（策略组）**：如“自动选择（url-test）”“故障转移（fallback）”“流媒体/AI 专用组”；
- **Rules（分流规则）**：决定哪些域名/IP 走 `DIRECT`（直连）、哪些走代理、哪些走 `REJECT`（拦截）。

### 2.2 保护订阅安全的“三不要”准则
1. **不要将个人订阅链接发给他人或贴进公开测试图床**：任何拥有该 URL 的人都能无密码拉取并消耗您的套餐流量，且容易触发后台多 IP 并发审计封禁。
2. **不要把完整订阅链接交给陌生“在线订阅转换”网站**：如果您需要给原版订阅增加自定义的 OpenAI 规则或调整策略组，请直接使用 [Clash Verge Rev](/clients/#clash-verge-rev) 内置的 **Merge / Script 覆写（Profiles Override）** 在您本机离线修改，零上传风险。
3. **不要忘记定期点击“更新订阅”**：当机场服务商替换新节点 IP 或增删地区出口（例如光速云批次从 62 节点增至 70 节点）时，旧缓存配置不会自动同步，手动刷新订阅即可拉取最新服务器列表。

---

## 三、分流规则与策略组实战原理

理解以下四条核心分流语法，就能解决 90% 的“国内网站变慢”或“某个 AI 网站总走错地区”的问题：

- **`DOMAIN-SUFFIX`（域名后缀匹配）**：例如 `DOMAIN-SUFFIX,openai.com,AI节点组`，表示所有以 `openai.com` 结尾的子域名（如 `chat.openai.com`、`api.openai.com`）统一强制走您指定的 `AI节点组`（如新加坡或美国节点），绝不误走香港节点。
- **`DOMAIN-KEYWORD`（域名关键词匹配）**：只要完整域名包含某词即命中，适合快速补充规则，但范围较宽容易误杀，建议优先使用精确的 `DOMAIN-SUFFIX`。
- **`GEOIP,CN,DIRECT`（中国大陆 IP 直连兜底）**：当网站域名不在预设列表内时，客户端通过本地 GeoIP 数据库查询目标服务器 IP 归属地——只要属于中国大陆（CN），立即直连不经过机场节点，保证国内网速满载且不浪费流量。
- **`MATCH,Final`（最终兜底策略）**：所有前面规则都未命中的海外冷门域名，统一交给默认主代理组处理。

> **规则优先级提醒**：分流清单是**自上而下**逐行匹配的，第一条命中的规则生效后即停止向下检查。因此，自己手写的自定义覆写规则必须插在清单最顶部（Prepend），否则会被下方通配规则提前截胡。

---

## 四、系统代理 vs TUN 虚拟网卡与 DNS 解析深度指南

关于“系统代理”和“TUN”的 SVG 原理对照图已放置在 [线路与协议技术百科](/network/)。此处补充消费者日常极易卡壳的三项配置常识：

### 4.1 什么时候必须开 TUN 模式？
- 使用 **Git / npm / pip / Docker / Homebrew / Cargo / Curl** 等终端命令行开发工具时；
- 使用 **Antigravity / Cursor / Claude Code / Codex** 等本地桌面编程助手或 CLI 工具时（部分 Electron 桌面程序虽支持系统代理，但其底层子进程仍直连网络，开启 TUN 可一次性接管全进程链路）；
- 在 Windows UWP 应用、微软商店应用或部分忽略系统代理变量的软件中需要稳定代理时。

### 4.2 为什么开了 TUN 会出现域名解析变慢或本地内网打不开？
因为 TUN 接管了三层网络流量后，连域名查询请求（DNS，UDP 53 端口）也一并交给了代理内核。此时如果配置不当会出现两大常见问题：
- **问题 A（DNS 泄露或污染）**：海外域名依然用国内运营商默认 DNS 解析，拿回错误 IP 后再交给代理节点连接导致打不开。主流解决机制是在 Mihomo / sing-box 中启用 **`fake-ip` 模式**——客户端立即返回一段 `198.18.0.0/16` 虚拟 IP 给本地程序，把真实域名透传给远端节点在海外端完成干净解析（Remote DNS），既快又干净。
- **问题 B（公司内网/NAS/打印机连不上）**：开启 TUN 后，请务必核对规则配置中对 `192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12` 及 `*.local` 内网域名设置了直连与 `fake-ip-filter` 跳过名单，否则内网路由器管理页和 NAS 访问会被误吞。

---

## 五、六大操作系统平台客户端实操选型与权限要点

不同操作系统的网络架构与沙盒权限完全不同，选对客户端与配置模式比盲目换节点更能立竿见影地改善卡顿与断流：

### 5.1 Windows 10 / 11 桌面端
- **推荐开源软件**：[Clash Verge Rev](/clients/#clash-verge-rev)（基于 Mihomo 内核）、[FlClash](/clients/#flclash)（跨平台 Flutter + Mihomo）或 [v2rayN](/clients/#v2rayn)（支持 Xray / sing-box / Mihomo 多核心切换）。
- **核心避坑**：Windows 开启 **TUN 虚拟网卡** 时必须赋予管理员权限并确认防火墙未拦截虚拟网卡流量；若遇到 Microsoft Store 应用或 UWP 程序（如新版 Outlook / 微软商店）开启系统代理后仍无法联网，需要在客户端工具栏中执行一次 `UWP Loopback` 回环解除豁免或直接切换至 TUN 模式。严禁继续下载已经停止维护多年的老旧 `Clash for Windows`。

### 5.2 macOS（Apple Silicon M 系列与 Intel）
- **推荐软件**：开源免费选择 [Clash Verge Rev](/clients/#clash-verge-rev)、[Clash Party](/clients/#clash-party) 或 [sing-box for macOS](/clients/#sing-box-macos)；若需要苹果生态高级脚本覆写与精细策略且预算充足，可了解官方 App Store 的付费软件 [Surge Mac](/clients/#surge-mac) 或 [Stash](/clients/#stash)。
- **核心避坑**：macOS 首次启动开源桌面端 DMG 时若弹出“无法验证开发者/已损坏”提示，应先在官方 GitHub 发布页核对 SHA-256 校验和与适用芯片架构（`arm64` 对应 M1–M4 芯片，`x64` 对应 Intel 芯片），通过“系统设置 → 隐私与安全性”核准授权；启用 TUN 模式时需输入本机管理员密码授权网络扩展权限。

### 5.3 Android 手机与平板
- **推荐开源软件**：[FlClash](/clients/#flclash)、[v2rayNG](/clients/#v2rayng)、[Clash Meta for Android](/clients/#clash-meta-for-android)、[Hiddify](/clients/#hiddify) 或 [Karing](/clients/#karing)。
- **核心避坑**：Android 系统下代理通过本地 `VpnService` 接口接管全机流量，因此**一次只能开启一个代理 App**。如果后台同时开启了手机自带双开、省电杀后台限制或国内某游戏加速器，会导致系统强行回收 VPN 权限从而每隔几分钟断线。务必把代理客户端加入系统电池优化白名单，并开启锁屏保活。

### 5.4 iPhone / iPad（iOS / iPadOS）
- **主流正规 App**：[Shadowrocket](/clients/#shadowrocket)、[Stash](/clients/#stash)、[Quantumult X](/clients/#quantumult-x)、[Surge 5](/clients/#surge-ios)、[Streisand](/clients/#streisand) 等（多为外区 App Store 付费软件，软件费与机场订阅费独立）。
- **核心避坑**：切勿在陌生网站通过“企业签名/描述文件”下载免费破解版小火箭，也不要登录他人公开分享的未知 Apple ID（一旦被远程锁机可能导致设备变砖及 iCloud 隐私泄露）。在 Shadowrocket 中启用按配置规则路由（Config）而不是全局代理（Proxy），能极大降低手机发热与流量损耗。

### 5.5 Linux 桌面与无头服务器
- **推荐软件**：桌面图形界面可用 [Clash Verge Rev](/clients/#clash-verge-rev) / [FlClash](/clients/#flclash)（`.AppImage` / `.deb`）；无头服务器或命令行环境适合 [v2rayA](/clients/#v2raya)（Web 管理面板）或直接运行 `sing-box` / `mihomo` 系统服务（systemd）。
- **核心避坑**：Linux 终端软件默认读取 `http_proxy` / `https_proxy` / `all_proxy` 环境变量，或者通过 `nftables` / `iptables` + TUN 接管流量。务必留意 `systemd-resolved`（`127.0.0.53`）与代理内核内置 DNS 端口之间的冲突。

### 5.6 OpenWrt 软路由与网关旁路代理
- **主流插件**：[OpenClash](/clients/#openclash)、[PassWall2](/clients/#passwall2)、[Nikki](/clients/#nikki)、[HomeProxy](/clients/#homeproxy)。
- **核心避坑**：刷入路由器插件前必须核对路由器机身架构（`x86_64` vs `aarch64` vs `mipsel`）以及剩余 Flash/RAM 存储空间；内存低于 256MB 的老旧硬路由开启完整 GeoIP 数据库极易 OOM 崩溃死机。同时务必把家庭智能电视、IPTV 机顶盒设为直连绕过，避免全家看国内电视也耗尽机场流量。

---

## 六、28 款主流代理客户端全平台速查总表

完整图文过滤与 AEO 问答请见 [28 款客户端知识库](/clients/)，以下为您精简列出全部 28 份官方项目映射以便快速查证下载源（严禁从非官方渠道下载破解/修改包）：

| 序号 | 客户端名称 | 覆盖平台 | 核心研究与技术特性 | 官方合法入口 |
|---:|---|---|---|---|
| 01 | [Clash Verge Rev](/clients/#clash-verge-rev) | Windows、macOS、Linux | Mihomo、Clash YAML、系统代理与TUN | [官方入口](https://github.com/clash-verge-rev/clash-verge-rev) |
| 02 | [v2rayN](/clients/#v2rayn) | Windows、macOS、Linux | 多核心、节点管理与配置格式 | [官方入口](https://github.com/2dust/v2rayN) |
| 03 | [FlClash](/clients/#flclash) | Windows、Android、macOS、Linux | 跨平台规则管理与Clash配置 | [官方入口](https://github.com/concord-net/FlClash) |
| 04 | [Clash Nyanpasu](/clients/#clash-nyanpasu) | Windows、macOS、Linux | 桌面配置增强、内核与迁移 | [官方入口](https://github.com/LibNyanpasu/clash-nyanpasu) |
| 05 | [Hiddify、Hiddify App](/clients/#hiddify) | Windows、Android、iOS/iPadOS、macOS、Linux | 跨平台多协议及配置导入 | [官方入口](https://github.com/hiddify/hiddify-app) |
| 06 | [Karing](/clients/#karing) | Windows、Android、iOS/iPadOS、macOS、Linux | 多订阅、路由规则与sing-box生态 | [官方入口](https://github.com/KaringX/karing) |
| 07 | [Clash Mi](/clients/#clash-mi) | Windows、Android、iOS/iPadOS、macOS、Linux | 跨平台Mihomo与YAML配置 | [官方入口](https://github.com/KaringX/clashmi) |
| 08 | [Mihomo Party、Clash Party](/clients/#clash-party) | Windows（原资料）；macOS、Linux安装包需按发行版核对 | 项目更名、配置迁移及覆写 | [官方入口](https://github.com/mihomo-party-org/clash-party) |
| 09 | [v2rayNG](/clients/#v2rayng) | Android | Android节点管理、Xray与v2fly | [官方入口](https://github.com/2dust/v2rayNG) |
| 10 | [Clash Meta for Android、CMFA](/clients/#clash-meta-for-android) | Android | Android规则配置、VPN权限及订阅 | [官方入口](https://github.com/MetaCubeX/ClashMetaForAndroid) |
| 11 | [NekoBox for Android、NekoBox](/clients/#nekobox-android) | Android | 历史客户端、维护归档及迁移 | [官方入口](https://github.com/MatsuriDayo/NekoBoxForAndroid) |
| 12 | [SFA、sing-box for Android](/clients/#sing-box-android) | Android | 官方图形客户端与原生配置 | [官方入口](https://sing-box.sagernet.org/clients/) |
| 13 | [Shadowrocket、小火箭](/clients/#shadowrocket) | iOS/iPadOS（原资料）；其他Apple设备以商店为准 | Apple设备规则代理、订阅及购买条件 | [官方入口](https://apps.apple.com/us/app/shadowrocket/id932747118) |
| 14 | [Stash](/clients/#stash) | iOS/iPadOS（原资料）；Apple TV等以商店为准 | Clash风格规则、策略组与覆写 | [官方入口](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349) |
| 15 | [Quantumult X、圈X、圈 X](/clients/#quantumult-x) | iOS/iPadOS（原资料）；其他Apple设备以商店为准 | 规则、请求重写、脚本与DNS | [官方入口](https://apps.apple.com/us/app/quantumult-x/id1443988620) |
| 16 | [Surge 5、Surge iOS](/clients/#surge-ios) | iOS/iPadOS | 移动端网络诊断、规则与授权 | [官方入口](https://apps.apple.com/us/app/surge-5/id1442620678) |
| 17 | [SFI、sing-box（SFI）](/clients/#sing-box-ios) | iOS/iPadOS | Apple官方客户端、配置及分发状态 | [官方入口](https://sing-box.sagernet.org/clients/apple/) |
| 18 | [Streisand](/clients/#streisand) | iOS/iPadOS | 多协议节点及Apple端版本条件 | [官方入口](https://apps.apple.com/us/app/streisand/id6450534064) |
| 19 | [Potatso](/clients/#potatso) | iOS/iPadOS（原资料） | 协议兼容、产品变化及软件付费 | [官方入口](https://apps.apple.com/us/app/potatso/id1239860606) |
| 20 | [OneClick](/clients/#oneclick) | iOS/iPadOS（原资料）；其他Apple设备以商店为准 | 轻量客户端与软件身份辨别 | [官方入口](https://apps.apple.com/us/app/oneclick-safe-easy-fast/id1545555197) |
| 21 | [Surge Mac](/clients/#surge-mac) | macOS | 桌面网络调试、授权及版本迁移 | [官方入口](https://nssurge.com/support/mac/release-notes/) |
| 22 | [SFM、sing-box for macOS](/clients/#sing-box-macos) | macOS | Apple原生配置与独立安装包 | [官方入口](https://sing-box.sagernet.org/clients/apple/) |
| 23 | [v2rayA](/clients/#v2raya) | Linux、部分路由与网关（原资料）；项目亦列Windows、macOS | Web管理、Linux主机及透明代理 | [官方入口](https://github.com/v2rayA/v2rayA) |
| 24 | [sing-box for Desktop、SFW、SFL（名称按发行版核实）](/clients/#sing-box-desktop) | Linux（原资料）；官方目录另列Windows | 官方桌面客户端与核心程序区分 | [官方入口](https://sing-box.sagernet.org/clients/) |
| 25 | [OpenClash](/clients/#openclash) | OpenWrt | 路由器规则代理与依赖核查 | [官方入口](https://github.com/vernesong/OpenClash) |
| 26 | [PassWall2、luci-app-passwall2](/clients/#passwall2) | OpenWrt | LuCI、多核心及访问控制 | [官方入口](https://github.com/Openwrt-Passwall/openwrt-passwall2) |
| 27 | [Nikki、luci-app-nikki](/clients/#nikki) | OpenWrt | Mihomo透明代理与固件前置条件 | [官方入口](https://github.com/nikkinikki-org/OpenWrt-nikki) |
| 28 | [HomeProxy](/clients/#homeproxy) | OpenWrt/ImmortalWrt环境（具体固件需核实） | sing-box路由代理、固件与架构 | [官方入口](https://github.com/immortalwrt/homeproxy) |

## 七、28 款客户端核心功能与兼容要点逐条精解（静态索引）

- **[Clash Verge Rev](/clients/#clash-verge-rev)**（Windows、macOS、Linux）：Clash Verge Rev是面向Windows、macOS、Linux的网络配置与连接管理软件档案。本文重点研究Mihomo、Clash YAML、系统代理与TUN，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。桌面图形客户端，项目说明支持Windows、macOS与Linux；原资料记录Mihomo、规则及TUN。（内核/事实：桌面图形客户端，项目说明支持Windows、macOS与Linux；原资料记录Mihomo、规则及TUN。）
- **[v2rayN](/clients/#v2rayn)**（Windows、macOS、Linux）：v2rayN是面向Windows、macOS、Linux的网络配置与连接管理软件档案。本文重点研究多核心、节点管理与配置格式，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目说明支持Xray、sing-box等核心及三大桌面平台；具体协议按选用核心与版本核对。（内核/事实：项目说明支持Xray、sing-box等核心及三大桌面平台；具体协议按选用核心与版本核对。）
- **[FlClash](/clients/#flclash)**（Windows、Android、macOS、Linux）：FlClash是面向Windows、Android、macOS、Linux的网络配置与连接管理软件档案。本文重点研究跨平台规则管理与Clash配置，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。原仓库chen08209/FlClash本次访问跳转至concord-net/FlClash；保留原地址供历史教程识别。项目基于ClashMeta。（内核/事实：原仓库chen08209/FlClash本次访问跳转至concord-net/FlClash；保留原地址供历史教程识别。项目基于ClashMeta。）
- **[Clash Nyanpasu](/clients/#clash-nyanpasu)**（Windows、macOS、Linux）：Clash Nyanpasu是面向Windows、macOS、Linux的网络配置与连接管理软件档案。本文重点研究桌面配置增强、内核与迁移，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。原资料记录桌面配置管理及多内核；各核心与平台的具体发行资产以项目版本为准。（内核/事实：原资料记录桌面配置管理及多内核；各核心与平台的具体发行资产以项目版本为准。）
- **[Hiddify、Hiddify App](/clients/#hiddify)**（Windows、Android、iOS/iPadOS、macOS、Linux）：Hiddify是面向Windows、Android、iOS/iPadOS、macOS、Linux的网络配置与连接管理软件档案。本文重点研究跨平台多协议及配置导入，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目资料列出sing-box、Xray及多种协议支持；具体功能以平台发行版为准。（内核/事实：项目资料列出sing-box、Xray及多种协议支持；具体功能以平台发行版为准。）
- **[Karing](/clients/#karing)**（Windows、Android、iOS/iPadOS、macOS、Linux）：Karing是面向Windows、Android、iOS/iPadOS、macOS、Linux的网络配置与连接管理软件档案。本文重点研究多订阅、路由规则与sing-box生态，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目说明支持Clash/sing-box路由规则；原资料将其列为sing-box系跨平台客户端。（内核/事实：项目说明支持Clash/sing-box路由规则；原资料将其列为sing-box系跨平台客户端。）
- **[Clash Mi](/clients/#clash-mi)**（Windows、Android、iOS/iPadOS、macOS、Linux）：Clash Mi是面向Windows、Android、iOS/iPadOS、macOS、Linux的网络配置与连接管理软件档案。本文重点研究跨平台Mihomo与YAML配置，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目名称及说明明确覆盖上述五类系统；具体发布包和系统要求以版本为准。（内核/事实：项目名称及说明明确覆盖上述五类系统；具体发布包和系统要求以版本为准。）
- **[Mihomo Party、Clash Party](/clients/#clash-party)**（Windows（原资料）；macOS、Linux安装包需按发行版核对）：Clash Party是面向Windows（原资料）；macOS、Linux安装包需按发行版核对的网络配置与连接管理软件档案。本文重点研究项目更名、配置迁移及覆写，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。本次核验项目已使用Clash Party名称，官方发布页仍可见发布记录。旧名称保留为别名。（内核/事实：本次核验项目已使用Clash Party名称，官方发布页仍可见发布记录。旧名称保留为别名。）
- **[v2rayNG](/clients/#v2rayng)**（Android）：v2rayNG是面向Android的网络配置与连接管理软件档案。本文重点研究Android节点管理、Xray与v2fly，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目说明为Android客户端，支持Xray及v2fly核心；不要与桌面v2rayN混同。（内核/事实：项目说明为Android客户端，支持Xray及v2fly核心；不要与桌面v2rayN混同。）
- **[Clash Meta for Android、CMFA](/clients/#clash-meta-for-android)**（Android）：Clash Meta for Android是面向Android的网络配置与连接管理软件档案。本文重点研究Android规则配置、VPN权限及订阅，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。官方仓库说明为Android规则隧道应用；包名com.github.metacubex.clash.meta。（内核/事实：官方仓库说明为Android规则隧道应用；包名com.github.metacubex.clash.meta。）
- **[NekoBox for Android、NekoBox](/clients/#nekobox-android)**（Android）：NekoBox for Android是面向Android的网络配置与连接管理软件档案。本文重点研究历史客户端、维护归档及迁移，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。原项目于2026-11-21归档；原资料亦记录其同名Google Play版本被第三方控制的警告。（内核/事实：原项目于2026-11-21归档；原资料亦记录其同名Google Play版本被第三方控制的警告。）
- **[SFA、sing-box for Android](/clients/#sing-box-android)**（Android）：sing-box for Android是面向Android的网络配置与连接管理软件档案。本文重点研究官方图形客户端与原生配置，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。官方客户端目录确认Android入口；配置与协议应按sing-box文档及实际版本核对。（内核/事实：官方客户端目录确认Android入口；配置与协议应按sing-box文档及实际版本核对。）
- **[Shadowrocket、小火箭](/clients/#shadowrocket)**（iOS/iPadOS（原资料）；其他Apple设备以商店为准）：Shadowrocket是面向iOS/iPadOS（原资料）；其他Apple设备以商店为准的网络配置与连接管理软件档案。本文重点研究Apple设备规则代理、订阅及购买条件，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。App Store产品页已核对；软件是网络工具，不附送机场服务或节点。（内核/事实：App Store产品页已核对；软件是网络工具，不附送机场服务或节点。）
- **[Stash](/clients/#stash)**（iOS/iPadOS（原资料）；Apple TV等以商店为准）：Stash是面向iOS/iPadOS（原资料）；Apple TV等以商店为准的网络配置与连接管理软件档案。本文重点研究Clash风格规则、策略组与覆写，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。App Store产品页已核对；具体协议、覆写及平台支持参考对应版本。（内核/事实：App Store产品页已核对；具体协议、覆写及平台支持参考对应版本。）
- **[Quantumult X、圈X、圈 X](/clients/#quantumult-x)**（iOS/iPadOS（原资料）；其他Apple设备以商店为准）：Quantumult X是面向iOS/iPadOS（原资料）；其他Apple设备以商店为准的网络配置与连接管理软件档案。本文重点研究规则、请求重写、脚本与DNS，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。App Store产品页已核对；原资料记录高级规则、重写、脚本功能。（内核/事实：App Store产品页已核对；原资料记录高级规则、重写、脚本功能。）
- **[Surge 5、Surge iOS](/clients/#surge-ios)**（iOS/iPadOS）：Surge 5是面向iOS/iPadOS的网络配置与连接管理软件档案。本文重点研究移动端网络诊断、规则与授权，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。App Store产品页已核对；原资料记录应用内购买，具体授权和功能按地区与版本核对。（内核/事实：App Store产品页已核对；原资料记录应用内购买，具体授权和功能按地区与版本核对。）
- **[SFI、sing-box（SFI）](/clients/#sing-box-ios)**（iOS/iPadOS）：sing-box for iOS是面向iOS/iPadOS的网络配置与连接管理软件档案。本文重点研究Apple官方客户端、配置及分发状态，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。官方Apple平台文档确认SFI/SFM/SFT命名体系；App Store名称与分发渠道可能变化，实际入口需从该文档复核。（内核/事实：官方Apple平台文档确认SFI/SFM/SFT命名体系；App Store名称与分发渠道可能变化，实际入口需从该文档复核。）
- **[Streisand](/clients/#streisand)**（iOS/iPadOS）：Streisand是面向iOS/iPadOS的网络配置与连接管理软件档案。本文重点研究多协议节点及Apple端版本条件，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。App Store产品页已核对；原资料列举VLESS、VMess、Trojan及Hysteria等，具体版本支持需确认。（内核/事实：App Store产品页已核对；原资料列举VLESS、VMess、Trojan及Hysteria等，具体版本支持需确认。）
- **[Potatso](/clients/#potatso)**（iOS/iPadOS（原资料））：Potatso是面向iOS/iPadOS（原资料）的网络配置与连接管理软件档案。本文重点研究协议兼容、产品变化及软件付费，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。本次商店资料称其兼容Mihomo(Clash)，并列出月订阅、年订阅或一次性购买；原旧协议描述作为历史资料。（内核/事实：本次商店资料称其兼容Mihomo(Clash)，并列出月订阅、年订阅或一次性购买；原旧协议描述作为历史资料。）
- **[OneClick](/clients/#oneclick)**（iOS/iPadOS（原资料）；其他Apple设备以商店为准）：OneClick是面向iOS/iPadOS（原资料）；其他Apple设备以商店为准的网络配置与连接管理软件档案。本文重点研究轻量客户端与软件身份辨别，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。商店资料列出Shadowsocks、Trojan、VMess等；原资料还记录订阅链接能力，须按版本核对。（内核/事实：商店资料列出Shadowsocks、Trojan、VMess等；原资料还记录订阅链接能力，须按版本核对。）
- **[Surge Mac](/clients/#surge-mac)**（macOS）：Surge Mac是面向macOS的网络配置与连接管理软件档案。本文重点研究桌面网络调试、授权及版本迁移，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。官方网站提供Mac版本发布说明，官方购买FAQ明确Mac版并非Mac App Store分发。（内核/事实：官方网站提供Mac版本发布说明，官方购买FAQ明确Mac版并非Mac App Store分发。）
- **[SFM、sing-box for macOS](/clients/#sing-box-macos)**（macOS）：sing-box for macOS是面向macOS的网络配置与连接管理软件档案。本文重点研究Apple原生配置与独立安装包，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。官方Apple平台文档列出SFM，具体安装方式与CPU架构以官方文档和发布资产为准。（内核/事实：官方Apple平台文档列出SFM，具体安装方式与CPU架构以官方文档和发布资产为准。）
- **[v2rayA](/clients/#v2raya)**（Linux、部分路由与网关（原资料）；项目亦列Windows、macOS）：v2rayA是面向Linux、部分路由与网关（原资料）；项目亦列Windows、macOS的网络配置与连接管理软件档案。本文重点研究Web管理、Linux主机及透明代理，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目说明为Web客户端，涉及Xray系核心及Linux、Windows、macOS；各平台透明代理能力需按文档确认。（内核/事实：项目说明为Web客户端，涉及Xray系核心及Linux、Windows、macOS；各平台透明代理能力需按文档确认。）
- **[sing-box for Desktop、SFW、SFL（名称按发行版核实）](/clients/#sing-box-desktop)**（Linux（原资料）；官方目录另列Windows）：sing-box for Desktop是面向Linux（原资料）；官方目录另列Windows的网络配置与连接管理软件档案。本文重点研究官方桌面客户端与核心程序区分，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。本次官方图形客户端目录已明确列出Windows及Linux的Desktop入口。（内核/事实：本次官方图形客户端目录已明确列出Windows及Linux的Desktop入口。）
- **[OpenClash](/clients/#openclash)**（OpenWrt）：OpenClash是面向OpenWrt的网络配置与连接管理软件档案。本文重点研究路由器规则代理与依赖核查，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目说明为OpenWrt的Clash客户端；原资料记录Mihomo/Clash规则代理及透明代理。（内核/事实：项目说明为OpenWrt的Clash客户端；原资料记录Mihomo/Clash规则代理及透明代理。）
- **[PassWall2、luci-app-passwall2](/clients/#passwall2)**（OpenWrt）：PassWall2是面向OpenWrt的网络配置与连接管理软件档案。本文重点研究LuCI、多核心及访问控制，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目说明为OpenWrt LuCI代理应用；原资料记录Xray、sing-box及访问控制。（内核/事实：项目说明为OpenWrt LuCI代理应用；原资料记录Xray、sing-box及访问控制。）
- **[Nikki、luci-app-nikki](/clients/#nikki)**（OpenWrt）：Nikki是面向OpenWrt的网络配置与连接管理软件档案。本文重点研究Mihomo透明代理与固件前置条件，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。本次项目README列出OpenWrt不低于24.10、Linux内核不低于5.13及firewall4。（内核/事实：本次项目README列出OpenWrt不低于24.10、Linux内核不低于5.13及firewall4。）
- **[HomeProxy](/clients/#homeproxy)**（OpenWrt/ImmortalWrt环境（具体固件需核实））：HomeProxy是面向OpenWrt/ImmortalWrt环境（具体固件需核实）的网络配置与连接管理软件档案。本文重点研究sing-box路由代理、固件与架构，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目说明定位ImmortalWrt，明确ARM64/AMD64；不能将其描述为适配全部OpenWrt设备。（内核/事实：项目说明定位ImmortalWrt，明确ARM64/AMD64；不能将其描述为适配全部OpenWrt设备。）

## 八、IPv6 泄露、WebRTC 泄露与规则集（Rule-Set）维护实务

当您把基础订阅跑通之后，以下三项进阶维护常识能显著提高日常稳定性与隐私边界：

1. **IPv6 分流与系统双栈兼容问题**：国内家庭宽带与手机 4G/5G 网络目前已广泛分配原生 IPv6 地址。如果您的机场节点服务器本身仅支持 IPv4 出口，但您电脑上的客户端配置没有处理好 IPv6 流量，访问同时具备 AAAA（IPv6）和 A（IPv4）记录的海外站点时，系统可能会直接绕过代理走本地 IPv6 导致连接超时或暴露本地运营商出口。解决思路是确认客户端内核开启正确的双栈路由或按配置规范处理 `ipv6: false` / DNS 过滤，避免盲目修改系统注册表破坏本地正常校园网 IPv6 服务。
2. **浏览器 WebRTC 与位置服务认知边界**：许多用户误以为连上了香港或美国代理节点，浏览器向所有网站汇报的地理位置就一定完全变成对应国家。实际上，现代浏览器中的 WebRTC 视频通话接口、HTML5 Geolocation 定位以及操作系统时区/语言都会向网页传递辅助信号。理解这一层技术边界，有助于正确排查某些海外流媒体或电商后台提示“位置不一致”的原因，而不会误以为是机场节点完全失效。
3. **Rule-Set 外部规则集更新超时处理**：现代 Mihomo / sing-box 客户端大量采用远程 `rule-providers`（外部规则集文件）替代过去几万行臃肿的单文件配置。在初次导入新配置时，客户端需要从 GitHub 等托管源拉取 `geosite`、`geoip` 或 `mrs` 二进制规则文件。如果遇到“卡在正在更新规则集导致全部节点无法启动”，往往是因为初次拉取远程规则文件时还没有开启代理（鸡生蛋问题）。通常只要临时开启一次内置节点更新规则集，或确认规则文件已随本地缓存生成即可顺利恢复。

---

## 九、常见故障三分钟自查逻辑（联动排障中心）

在点击任何机场客服工单前，按下面顺序排障通常能自己解决绝大多数报错（完整排查步骤见 [网络故障诊断中心](/diagnostics/)）：

1. **看时间**：确认电脑/手机系统时间已开启“自动从网络同步”，时间偏差大于 90 秒会导致 VMess/TLS 握手全部超时；
2. **看余额与流量**：登录机场面板核对套餐是否到期、流量是否已清零（注意部分倍率节点扣费速度）；
3. **看冲突软件**：确认电脑上没有同时运行两款代理客户端、国内游戏加速器或安全卫士网络劫持驱动；
4. **看内核版本**：确认客户端与内核（如 Mihomo / sing-box）处于官方近期维护版本，能够兼容 VLESS Reality 或 AnyTLS 等现代节点格式。

---

## 十、常见问题（AEO）

**Q1. Clash 客户端、Mihomo 内核、VLESS 协议和 Clash YAML 订阅有什么区别？**  
四者处于网络代理栈的四个不同层级：Clash Verge Rev/FlClash 是图形界面客户端；Mihomo（Clash.Meta）/sing-box/Xray 是底层执行网络连接的内核；VLESS/Trojan/Shadowsocks/Hysteria 2 是传输加密协议；Clash YAML 或 sing-box JSON 则是节点与分流规则配置文件格式。

**Q2. 为什么开启了“系统代理”，命令行（Git / npm / curl）和部分桌面软件还是连不上？**  
因为系统代理仅在操作系统设置里登记了一个本地 HTTP/SOCKS 端口，只对主动读取系统代理变量的浏览器或软件有效。命令行终端与许多游戏/桌面程序会直接跳过系统代理直连网卡，此时需要开启客户端的 TUN 虚拟网卡模式。

**Q3. 什么是订阅链接（Subscription URL）？把订阅发给在线转换网站安全吗？**  
订阅链接是一个包含了您个人账号鉴权密钥（Token）的配置文件拉取地址。把私人订阅粘贴到来历不明的在线订阅转换网站会导致密钥与节点列表泄露；建议在本地客户端（如 Clash Verge Rev 覆写功能）内完成规则调整。

**Q4. 代理客户端里的“规则（Rule）”“全局（Global）”和“直连（Direct）”三种模式有什么区别？**  
规则模式根据内置分流清单让国内网站直连、海外服务走代理，是日常最省流高效的模式；全局模式会把所有非局域网流量强行转发至海外节点，容易导致国内网站变慢且浪费机场流量；直连模式则等效于关闭代理。

**Q5. 为什么很多机场强调不要开启“全局模式”看国内高清视频？**  
开启全局模式后，您打开国内视频、网盘下载的所有数据都会绕道香港或新加坡服务器中转，不仅速度变慢、延迟升高，还会白白扣光每月有限的机场套餐流量。

**Q6. 苹果手机和电脑上买过 Shadowrocket 后，能在 Android 或 Windows 上通用吗？**  
不能。Shadowrocket 仅由开发者授权上架在苹果 iOS / iPadOS（及 M 系列 Mac）App Store 中；Android 和 Windows 用户应分别使用各自平台开源免费的 FlClash、v2rayNG、v2rayN 或 Clash Verge Rev。

---

**深入技术子频道**：[线路与协议技术百科（含原理图解）](/network/) ｜ [28 款代理客户端知识库](/clients/) ｜ [网络故障诊断中心](/diagnostics/) ｜ [风险情报与避坑](/intel/)
