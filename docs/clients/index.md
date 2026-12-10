---
title: 通用机场代理客户端大全（28款全库内核、全平台下载入口与收费授权指南）
seoTitle: 机场代理客户端大全（28款）：Clash Verge Rev/FlClash/v2rayN/Shadowrocket/OpenClash 全解
description: 完整录入并分类对比 28 款主流合法代理客户端档案（Windows/macOS/Android/iOS/OpenWrt），明示 Mihomo/sing-box/Xray 核心区别、免费开源与苹果商店授权真实费用对比及全部高频故障问答。
---

# 通用机场代理客户端大全（28 款全库档案与跨平台选型指南）

> <strong>核心结论（Answer-First）</strong>：买了机场订阅并不是终点，选对客户端决定了一半以上的体验流畅度。全库 **28 款合法客户端档案** 覆盖 Windows、macOS、Android、iOS/iPadOS 与 OpenWrt 软路由五大阵营。<strong>最核心的消费真相是：Windows / macOS / Linux / Android / OpenWrt 平台的主流开源旗舰工具全部 100% 免费使用（软件授权成本 ¥0）；仅苹果 iOS/iPadOS App Store 生态中部分核心成熟客户端涉及独立应用商店付费授权，且购买机场套餐本身绝对不会自动赠送第三方收费软件授权！</strong>

<DirectoryExplorer kind="clients" />

---

## 一、核心引擎内核进化史（选软件先认准背后的 Mihomo / sing-box / Xray）

很多新手会被客户端五花八门的名字绕晕。其实，绝大多数现代代理客户端更像是“外壳界面”，真正负责处理网络加密、路由分流、TUN 接管与 DNS 解析的是里面那颗开源底层核心引擎：

1. <strong>Mihomo 内核（原 Clash.Meta 开源继任者）</strong>：当前桌面端（如 `Clash Verge Rev`、`Clash Party`、`FlClash`、`Clash Nyanpasu`、`Clash Mi`）以及路由器（`OpenClash`、`Nikki`）最广泛使用的核心！完美接管早年原版 Clash 停止维护留下的生态位，原汁原味支持 `VLESS`、`Hysteria 2`、`AnyTLS`、`Trojan`、`Shadowsocks` 与先进的标准 `YAML` 规则集订阅，也是绝大多数现代机场默认一键下发的主力订阅兼容标准。
2. **sing-box 新一代跨平台统一通用内核**：被业内视为架构高度极简高效、原生支持多内核并存的新一代网络平台（对应客户端如 `sing-box for Desktop / Android / iOS / macOS`、`Hiddify`、`Karing`、`NekoBox` 及路由器 `HomeProxy`）。对内存占用极为克制，在移动端和极低配置软路由上抗断连能力极强。
3. **Xray-core / V2Ray-core 经典稳定核心**：专注原生 VLESS + XTLS-Vision 等前沿流控实现，拥有极高稳态运行记录，主力驱动桌面端口碑极佳的 `v2rayN`、`v2rayNG` 以及 `PassWall2`。

---

## 二、全库 28 款客户端分平台全量静态对照档案（零 JS 完整可索引名录）

### 1. 桌面及跨平台主力客户端（Windows / macOS / Linux 全端开源与高阶方案）

| 序号 | 客户端项目名称 | 涵盖平台生态 | 核心架构特征与原资料审校提示（V2.0 库基线） | 合规官方检索入口 |
|---:|---|---|---|---|
| 01 | Clash Verge Rev | Windows / macOS / Linux | 桌面图形客户端，项目说明支持Windows、macOS与Linux；原资料记录Mihomo、规则及TUN。 | [官方入口](https://github.com/clash-verge-rev/clash-verge-rev) |
| 02 | v2rayN | Windows / macOS / Linux | 项目说明支持Xray、sing-box等核心及三大桌面平台；具体协议按选用核心与版本核对。 | [官方入口](https://github.com/2dust/v2rayN) |
| 03 | FlClash | Windows / Android / macOS / Linux | 原仓库chen08209/FlClash本次访问跳转至concord-net/FlClash；保留原地址供历史教程识别。项目基于ClashMeta。 | [官方入口](https://github.com/concord-net/FlClash) |
| 04 | Clash Nyanpasu | Windows / macOS / Linux | 原资料记录桌面配置管理及多内核；各核心与平台的具体发行资产以项目版本为准。 | [官方入口](https://github.com/LibNyanpasu/clash-nyanpasu) |
| 05 | Hiddify、Hiddify App | Windows / Android / iOS / iPadOS / macOS / Linux | 项目资料列出sing-box、Xray及多种协议支持；具体功能以平台发行版为准。 | [官方入口](https://github.com/hiddify/hiddify-app) |
| 06 | Karing | Windows / Android / iOS / iPadOS / macOS / Linux | 项目说明支持Clash/sing-box路由规则；原资料将其列为sing-box系跨平台客户端。 | [官方入口](https://github.com/KaringX/karing) |
| 07 | Clash Mi | Windows / Android / iOS / iPadOS / macOS / Linux | 项目名称及说明明确覆盖上述五类系统；具体发布包和系统要求以版本为准。 | [官方入口](https://github.com/KaringX/clashmi) |
| 08 | Mihomo Party、Clash Party | Windows（原资料）；macOS / Linux安装包需按发行版核对 | 本次核验项目已使用Clash Party名称，官方发布页仍可见发布记录。旧名称保留为别名。 | [官方入口](https://github.com/mihomo-party-org/clash-party) |
| 21 | Surge Mac | macOS | 官方网站提供Mac版本发布说明，官方购买FAQ明确Mac版并非Mac App Store分发。 | [官方入口](https://nssurge.com/support/mac/release-notes/) |
| 22 | SFM、sing-box for macOS | macOS | 官方Apple平台文档列出SFM，具体安装方式与CPU架构以官方文档和发布资产为准。 | [官方入口](https://sing-box.sagernet.org/clients/apple/) |
| 24 | sing-box for Desktop、SFW、SFL（名称按发行版核实） | Linux（原资料）；官方目录另列Windows | 本次官方图形客户端目录已明确列出Windows及Linux的Desktop入口。 | [官方入口](https://sing-box.sagernet.org/clients/) |

### 2. 移动端主力客户端（Android / iPhone iOS / iPadOS 全端档案）

| 序号 | 客户端项目名称 | 涵盖平台生态 | 核心架构特征与原资料审校提示（V2.0 库基线） | 合规官方检索入口 |
|---:|---|---|---|---|
| 09 | v2rayNG | Android | 项目说明为Android客户端，支持Xray及v2fly核心；不要与桌面v2rayN混同。 | [官方入口](https://github.com/2dust/v2rayNG) |
| 10 | Clash Meta for Android、CMFA | Android | 官方仓库说明为Android规则隧道应用；包名com.github.metacubex.clash.meta。 | [官方入口](https://github.com/MetaCubeX/ClashMetaForAndroid) |
| 11 | NekoBox for Android、NekoBox | Android | 原项目于2026-11-21归档；原资料亦记录其同名Google Play版本被第三方控制的警告。 | [官方入口](https://github.com/MatsuriDayo/NekoBoxForAndroid) |
| 12 | SFA、sing-box for Android | Android | 官方客户端目录确认Android入口；配置与协议应按sing-box文档及实际版本核对。 | [官方入口](https://sing-box.sagernet.org/clients/) |
| 13 | Shadowrocket、小火箭 | iOS / iPadOS（原资料）；其他Apple设备以商店为准 | App Store产品页已核对；软件是网络工具，不附送机场服务或节点。 | [官方入口](https://apps.apple.com/us/app/shadowrocket/id932747118) |
| 14 | Stash | iOS / iPadOS（原资料）；Apple TV等以商店为准 | App Store产品页已核对；具体协议、覆写及平台支持参考对应版本。 | [官方入口](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349) |
| 15 | Quantumult X、圈X、圈 X | iOS / iPadOS（原资料）；其他Apple设备以商店为准 | App Store产品页已核对；原资料记录高级规则、重写、脚本功能。 | [官方入口](https://apps.apple.com/us/app/quantumult-x/id1443988620) |
| 16 | Surge 5、Surge iOS | iOS / iPadOS | App Store产品页已核对；原资料记录应用内购买，具体授权和功能按地区与版本核对。 | [官方入口](https://apps.apple.com/us/app/surge-5/id1442620678) |
| 17 | SFI、sing-box（SFI） | iOS / iPadOS | 官方Apple平台文档确认SFI/SFM/SFT命名体系；App Store名称与分发渠道可能变化，实际入口需从该文档复核。 | [官方入口](https://sing-box.sagernet.org/clients/apple/) |
| 18 | Streisand | iOS / iPadOS | App Store产品页已核对；原资料列举VLESS、VMess、Trojan及Hysteria等，具体版本支持需确认。 | [官方入口](https://apps.apple.com/us/app/streisand/id6450534064) |
| 19 | Potatso | iOS / iPadOS（原资料） | 本次商店资料称其兼容Mihomo(Clash)，并列出月订阅、年订阅或一次性购买；原旧协议描述作为历史资料。 | [官方入口](https://apps.apple.com/us/app/potatso/id1239860606) |
| 20 | OneClick | iOS / iPadOS（原资料）；其他Apple设备以商店为准 | 商店资料列出Shadowsocks、Trojan、VMess等；原资料还记录订阅链接能力，须按版本核对。 | [官方入口](https://apps.apple.com/us/app/oneclick-safe-easy-fast/id1545555197) |

### 3. 路由器端专属包（OpenWrt / 软路由全屋网络中枢）

| 序号 | 客户端项目名称 | 涵盖平台生态 | 核心架构特征与原资料审校提示（V2.0 库基线） | 合规官方检索入口 |
|---:|---|---|---|---|
| 23 | v2rayA | Linux / 部分路由与网关（原资料）；项目亦列Windows / macOS | 项目说明为Web客户端，涉及Xray系核心及Linux、Windows、macOS；各平台透明代理能力需按文档确认。 | [官方入口](https://github.com/v2rayA/v2rayA) |
| 25 | OpenClash | OpenWrt | 项目说明为OpenWrt的Clash客户端；原资料记录Mihomo/Clash规则代理及透明代理。 | [官方入口](https://github.com/vernesong/OpenClash) |
| 26 | PassWall2、luci-app-passwall2 | OpenWrt | 项目说明为OpenWrt LuCI代理应用；原资料记录Xray、sing-box及访问控制。 | [官方入口](https://github.com/Openwrt-Passwall/openwrt-passwall2) |
| 27 | Nikki、luci-app-nikki | OpenWrt | 本次项目README列出OpenWrt不低于24.10、Linux内核不低于5.13及firewall4。 | [官方入口](https://github.com/nikkinikki-org/OpenWrt-nikki) |
| 28 | HomeProxy | OpenWrt / ImmortalWrt环境（具体固件需核实） | 项目说明定位ImmortalWrt，明确ARM64/AMD64；不能将其描述为适配全部OpenWrt设备。 | [官方入口](https://github.com/immortalwrt/homeproxy) |

---

## 三、极其关键的软件费用正本清源：免费开源 vs 苹果区付费授权与三大安全铁律

在接触各类客户端前，务必牢记机场节梳理的**软件采购成本与安全边界红线**：

1. **绝对不要为 Windows / Android / macOS 开源端花一分钱或下载国内收费中文打包版**：`Clash Verge Rev`、`FlClash`、`v2rayN`、`v2rayNG`、`Hiddify`、`Karing` 与 `OpenClash` 等全部在 GitHub 公开托管源代码且免费发布！如果百度搜索遇到需要扫二维码关注公众号付费才能下、或者带奇怪捆绑安装包的网站，<strong>100% 是高仿盗版或捆绑木马陷阱，立刻关闭页面！</strong>
2. **苹果 iOS（iPhone / iPad）正版授权现状**：因苹果系统不允许未经 App Store 审查随意侧载网络代理插件，主流 iOS 工具如 <strong>Shadowrocket（俗称小火箭）</strong>、**Stash**、<strong>Quantumult X（圈X）</strong>、**Surge 5** 或 **Streisand / Potatso / OneClick** 均在海外区域 App Store 上架。<strong>您可能需要准备合法个人外区 Apple ID 账号自行按苹果商店标价一次性购买或按订阅授权（部分存在地区免付费/内置限定规则）</strong>。
   - **安全警告**：<strong>严禁去淘宝、拼多多或来历不明群聊买几十块钱所谓的“包下正版小火箭共享永久苹果账号”并在手机的系统设置（iCloud 主登录入口）登录陌生人的 Apple ID！</strong> 一旦在手机“设置”主界面登录陌生人 ID，恶意卖家极可能一分钟后通过“查找我的 iPhone”功能远程锁死您的手机主板并勒索钱财！即便仅登录 App Store 商店切换下载，用完也必须第一时间退回自己的主力 ID 并开启双重认证。
3. <strong>购买机场前重点核查哪几家对第三方客户端设有严苛门槛？</strong>
   - <strong><a href="/brands/guangsuyun/">光速云</a></strong>：兼具成熟自研端与全开放第三方 Clash/Shadowrocket 订阅，自由度极佳；
   - <strong><a href="/brands/invisible/">隐形人</a></strong>：原档案明确**彻底不提供第三方通用订阅链接**，全平台依赖专属客户端；软路由与苹果小火箭玩家绝不能误选；
   - <strong><a href="/brands/kuaili/">快狸</a></strong>：常规五档月付存在第三方订阅限制，仅针对一次性包另有规定；
   - <strong><a href="/brands/flycat/">飞猫云</a> 与 <a href="/brands/worryfree/">无忧链接</a> 与 <a href="/brands/roxi/">Roxi</a></strong>：分别存在主打专属端且第三方兼容性待核（飞猫）、图文口径相互打架（无忧）及客户端协议列表彻底空缺待查（Roxi）状况，买前必须亲赴官网询问清晰。

---

## 四、按设备组合的“最省钱零试错软件推荐流”

- <strong>组合 1：Windows 电脑 ＋ Android 手机（软件总花费 ¥0）</strong>：电脑装 `Clash Verge Rev`（或经典极简 `v2rayN`），安卓装 `v2rayNG` 或 `FlClash`，全部从各自官方 GitHub Releases 核对 SHA256 或官方地址拉取安装。
- <strong>组合 2：macOS 笔记本 ＋ iPhone 手机（轻量省钱主力组）</strong>：Mac 直接装开源免费的 `Clash Verge Rev` 或 `FlClash`（¥0）；iPhone 可按个人需求在合法 App Store 区域核对购买轻量高兼容主流工具（例如支持绝大多数机场常规格式的一键导入工具），切记核实无需重复购买好几个同质化收费软件。
- <strong>组合 3：全家多手机 ＋ 电视盒子 ＋ 游戏主机接入 OpenWrt 软路由（软件总花费 ¥0）</strong>：在硬件内存 ≥ 512MB 的合规软路由固件中配合 `OpenClash`（Mihomo 内核）、`Nikki` 或 `PassWall2` 统一接管分流。

---

## 五、全库 28 款客户端高频专业实操问答精选（源于 V2.0 客户端知识库真实收录 84 条全量问答）

以下完整汇集并核验自 `data/clients.json` 底层 **全库 28 款合法客户端的 84 组专业原档问答**，涵盖内核架构差异、系统代理与 TUN 模式细节、订阅兼容性及防踩坑操作指导：

<strong>Q1. 【Clash Verge Rev】开启系统代理是否就等于开启TUN？</strong>  
不是。系统代理依赖应用遵循代理设置，TUN是另一类流量接管机制；具体权限、路由及行为取决于系统和客户端版本。

<strong>Q2. 【Clash Verge Rev】Clash Verge Rev官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://github.com/clash-verge-rev/clash-verge-rev。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q3. 【Clash Verge Rev】Clash Verge Rev能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Clash Verge Rev当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q4. 【v2rayN】为什么同一节点换核心后可能无法连接？</strong>  
核心实现、传输参数与版本能力可能不同；应核对节点协议、TLS及传输配置，不能认为所有核心完全兼容。

<strong>Q5. 【v2rayN】v2rayN官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://github.com/2dust/v2rayN。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q6. 【v2rayN】v2rayN能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及v2rayN当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q7. 【FlClash】旧版下载链接是否需要更新？</strong>  
需要检查项目迁移后的发布页与安装包签名；旧仓库跳转不代表任意镜像或同名安装包都可信。

<strong>Q8. 【FlClash】FlClash官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://github.com/concord-net/FlClash。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q9. 【FlClash】FlClash能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及FlClash当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q10. 【Clash Nyanpasu】能直接复用其他Clash客户端的全部设置吗？</strong>  
不能保证。订阅内容、应用偏好、覆写脚本与内核设置是不同层次，迁移时须分别核对。

<strong>Q11. 【Clash Nyanpasu】Clash Nyanpasu官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://github.com/LibNyanpasu/clash-nyanpasu。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q12. 【Clash Nyanpasu】Clash Nyanpasu能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Clash Nyanpasu当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q13. 【Hiddify、Hiddify App】自动选择节点是否保证最快？</strong>  
不保证。选择逻辑依赖测试目标、网络波动与配置；一次探测的结果不等于长期体验。

<strong>Q14. 【Hiddify、Hiddify App】Hiddify官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://github.com/hiddify/hiddify-app。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q15. 【Hiddify、Hiddify App】Hiddify能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Hiddify当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q16. 【Karing】支持Clash规则是否意味着所有Clash YAML都能直接使用？</strong>  
不是。规则支持、配置解析与节点协议兼容性分别核对，不能以其中一项推断全部兼容。

<strong>Q17. 【Karing】Karing官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://github.com/KaringX/karing。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q18. 【Karing】Karing能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Karing当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q19. 【Clash Mi】Clash Mi和Karing是同一个软件吗？</strong>  
不是。它们是不同软件实体；应分别记录内核、配置能力、发行渠道与适用条件。

<strong>Q20. 【Clash Mi】Clash Mi官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://github.com/KaringX/clashmi。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q21. 【Clash Mi】Clash Mi能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Clash Mi当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q22. 【Mihomo Party、Clash Party】Mihomo Party是不是停更了？</strong>  
不能仅凭旧名称判断。原项目已以Clash Party名称发布；旧教程须标注对应版本，升级前备份配置。

<strong>Q23. 【Mihomo Party、Clash Party】Clash Party官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://github.com/mihomo-party-org/clash-party。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q24. 【Mihomo Party、Clash Party】Clash Party能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Clash Party当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q25. 【v2rayNG】v2rayNG和v2rayN有什么区别？</strong>  
前者面向Android，后者是桌面客户端，核心、界面及配置导入能力须按各自版本判断。

<strong>Q26. 【v2rayNG】v2rayNG官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://github.com/2dust/v2rayNG。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q27. 【v2rayNG】v2rayNG能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及v2rayNG当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q28. 【Clash Meta for Android、CMFA】与旧Clash for Android是什么关系？</strong>  
两者不能仅凭名称视为相同发行包。应核实项目仓库、包名、维护状态与配置能力，旧教程单独标注。

<strong>Q29. 【Clash Meta for Android、CMFA】Clash Meta for Android官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://github.com/MetaCubeX/ClashMetaForAndroid。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q30. 【Clash Meta for Android、CMFA】Clash Meta for Android能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Clash Meta for Android当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q31. 【NekoBox for Android、NekoBox】现在还适合把NekoBox列为首选吗？</strong>  
不宜无条件推荐原归档项目。可保留历史资料与合法迁移指南，其他同名或分叉项目须单独验证。

<strong>Q32. 【NekoBox for Android、NekoBox】NekoBox for Android官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://github.com/MatsuriDayo/NekoBoxForAndroid。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q33. 【NekoBox for Android、NekoBox】NekoBox for Android能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及NekoBox for Android当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q34. 【SFA、sing-box for Android】SFA能否导入任意机场订阅？</strong>  
不能保证。原生配置、节点URI及其他客户端订阅格式不是同一概念，应核实当前客户端实际解析能力。

<strong>Q35. 【SFA、sing-box for Android】sing-box for Android官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://sing-box.sagernet.org/clients/。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q36. 【SFA、sing-box for Android】sing-box for Android能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及sing-box for Android当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q37. 【Shadowrocket、小火箭】购买小火箭后还需要购买机场吗？</strong>  
如果没有已有的兼容网络服务或服务器配置，仍需要另行取得合法可用的服务；软件购买与服务订阅不是同一费用。

<strong>Q38. 【Shadowrocket、小火箭】Shadowrocket官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://apps.apple.com/us/app/shadowrocket/id932747118。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q39. 【Shadowrocket、小火箭】Shadowrocket能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Shadowrocket当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q40. 【Stash】Stash支持Clash配置是否代表完全兼容Mihomo？</strong>  
不能如此推断。配置字段、策略组、覆写和协议实现存在版本差异，须核对文档与实际配置。

<strong>Q41. 【Stash】Stash官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q42. 【Stash】Stash能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Stash当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q43. 【Quantumult X、圈X、圈 X】Quantumult X能直接使用所有Clash订阅吗？</strong>  
不保证。应区分专用配置格式、节点订阅及规则资源，第三方脚本或证书须审慎审核。

<strong>Q44. 【Quantumult X、圈X、圈 X】Quantumult X官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://apps.apple.com/us/app/quantumult-x/id1443988620。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q45. 【Quantumult X、圈X、圈 X】Quantumult X能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Quantumult X当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q46. 【Surge 5、Surge iOS】购买iOS版本是否自动获得Mac授权？</strong>  
不能假定。不同平台及授权类型可能具有不同购买条件，以官方授权说明为准。

<strong>Q47. 【Surge 5、Surge iOS】Surge 5官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://apps.apple.com/us/app/surge-5/id1442620678。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q48. 【Surge 5、Surge iOS】Surge 5能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Surge 5当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q49. 【SFI、sing-box（SFI）】找不到旧名称的sing-box应用怎么办？</strong>  
先检查项目官方Apple分发文档及当前商店入口；不能仅凭名称安装同名应用，也不建议使用来历不明的安装包。

<strong>Q50. 【SFI、sing-box（SFI）】sing-box for iOS官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://sing-box.sagernet.org/clients/apple/。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q51. 【SFI、sing-box（SFI）】sing-box for iOS能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及sing-box for iOS当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q52. 【Streisand】是否支持所有Hysteria版本？</strong>  
不能只凭协议家族名称确认。Hysteria与Hysteria 2以及传输参数应按当前版本逐项核对。

<strong>Q53. 【Streisand】Streisand官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://apps.apple.com/us/app/streisand/id6450534064。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q54. 【Streisand】Streisand能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Streisand当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q55. 【Potatso】Potatso还是只支持旧版Shadowsocks吗？</strong>  
不是可靠的当前概括。当前商店说明已涉及Mihomo兼容，具体协议与收费规则应按版本及地区重新核对。

<strong>Q56. 【Potatso】Potatso官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://apps.apple.com/us/app/potatso/id1239860606。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q57. 【Potatso】Potatso能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Potatso当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q58. 【OneClick】OneClick是否代表所有同名应用都兼容？</strong>  
不是。必须根据App Store产品ID及开发者身份确定软件，不能按同名搜索结果随意下载安装。

<strong>Q59. 【OneClick】OneClick官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://apps.apple.com/us/app/oneclick-safe-easy-fast/id1545555197。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q60. 【OneClick】OneClick能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及OneClick当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q61. 【Surge Mac】Surge Mac应该去哪里下载？</strong>  
从开发者官网的发布与下载入口核对适用版本；不要把iOS应用商店版本与Mac独立安装程序混为一谈。

<strong>Q62. 【Surge Mac】Surge Mac官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://nssurge.com/support/mac/release-notes/。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q63. 【Surge Mac】Surge Mac能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Surge Mac当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q64. 【SFM、sing-box for macOS】SFM与sing-box命令行内核相同吗？</strong>  
不是同一交付形态。图形客户端提供平台管理功能，命令行核心侧重配置执行；版本及安装包须分别核对。

<strong>Q65. 【SFM、sing-box for macOS】sing-box for macOS官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://sing-box.sagernet.org/clients/apple/。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q66. 【SFM、sing-box for macOS】sing-box for macOS能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及sing-box for macOS当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q67. 【v2rayA】没有桌面环境的Linux设备能使用v2rayA吗？</strong>  
原资料将其列为适合无传统桌面的场景。需核对服务运行环境、权限、管理界面访问范围与网络配置。

<strong>Q68. 【v2rayA】v2rayA官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://github.com/v2rayA/v2rayA。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q69. 【v2rayA】v2rayA能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及v2rayA当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q70. 【sing-box for Desktop、SFW、SFL（名称按发行版核实）】sing-box Desktop和命令行版本需要分别写教程吗？</strong>  
可以合并在一个软件实体下分章节，明确图形版及核心程序的安装、配置方式差异，不应混用安装命令。

<strong>Q71. 【sing-box for Desktop、SFW、SFL（名称按发行版核实）】sing-box for Desktop官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://sing-box.sagernet.org/clients/。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q72. 【sing-box for Desktop、SFW、SFL（名称按发行版核实）】sing-box for Desktop能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及sing-box for Desktop当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q73. 【OpenClash】为什么路由器能安装插件却可能无法正常联网？</strong>  
插件、核心、CPU架构、固件、防火墙和DNS配置分别影响运行；应依据日志定位，不宜盲目替换网络规则。

<strong>Q74. 【OpenClash】OpenClash官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://github.com/vernesong/OpenClash。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q75. 【OpenClash】OpenClash能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及OpenClash当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q76. 【PassWall2、luci-app-passwall2】PassWall2与PassWall是同一个安装包吗？</strong>  
不应混同。确认项目名、插件包名、固件及依赖，分别阅读文档并保留恢复方案。

<strong>Q77. 【PassWall2、luci-app-passwall2】PassWall2官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://github.com/Openwrt-Passwall/openwrt-passwall2。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q78. 【PassWall2、luci-app-passwall2】PassWall2能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及PassWall2当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q79. 【Nikki、luci-app-nikki】OpenWrt 23.05可以直接使用当前Nikki吗？</strong>  
当前所查README要求OpenWrt 24.10及以上，不能按当前版本直接承诺兼容23.05；历史版本单独核实。

<strong>Q80. 【Nikki、luci-app-nikki】Nikki官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://github.com/nikkinikki-org/OpenWrt-nikki。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q81. 【Nikki、luci-app-nikki】Nikki能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Nikki当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

<strong>Q82. 【HomeProxy】所有OpenWrt路由器都支持HomeProxy吗？</strong>  
不能保证。应检查固件分支、CPU架构、依赖包及项目支持范围，先备份再进行合法网络管理。

<strong>Q83. 【HomeProxy】HomeProxy官方下载入口在哪里？</strong>  
本次核对的项目或产品页为https://github.com/immortalwrt/homeproxy。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。

<strong>Q84. 【HomeProxy】HomeProxy能使用所有机场套餐吗？</strong>  
不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及HomeProxy当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

---

## 六、新装好客户端导入订阅后，三步快检到底有没有“真配顺”的验收方法

软件安装并导入订阅链接不是结束，花一分钟过一遍这三步才算彻底搞定：
1. **核对当前已加载节点数与规则更新时间戳**：确认面板里的列表不是空的，并且规则集显示为刚同步下来的最新时间（非报错红字）。
2. **用“国内高频网站 + 海外轻检索”双窗口做分流验证**：先在规则模式下打开国内网站（如 B 站或本地新闻网），在软件的“活动连接/日志”页面亲眼看到它们的路由出站写着 <strong>`DIRECT`</strong>（证明没有浪费付费外网流量）；随后打开目标海外技术文档站点看到路由走向所选定香港或新加坡节点（证明代理通道真实工作）。
3. **测试一次重启软件与重启电脑后的自动恢复行为**：关闭再重开一次客户端，看系统设置或状态栏图标是否顺畅恢复接管而无残留端口报错。

---

**关联频道**：[15 大网络常见故障与客户端报错排错手册](/diagnostics/) ｜ [网络协议与 TUN/DNS 原理百科](/network/) ｜ [J-Ledger 预算计算客户端附加费](/tools/subscription-ledger/)
