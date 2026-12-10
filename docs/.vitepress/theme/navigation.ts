export interface NavChild {
  label: string
  href: string
  desc: string
}

export interface NavItem {
  label: string
  href: string
  children: NavChild[]
}

export const primaryNav: NavItem[] = [
  {
    label: '机场精选',
    href: '/recommend/',
    children: [
      { label: '综合机场推荐总览', href: '/recommend/', desc: '第一主推光速云与 15 家商业推荐分层导览' },
      { label: '多维度机场参考排行', href: '/recommend/ranking/', desc: '区分商业推荐、价格口径与实测批次回溯' },
      { label: '机场品牌对比工作台', href: '/compare/', desc: '自选 2–4 家品牌或套餐同口径横向对照' },
      { label: '机场转达与购买入口核查', href: '/offers/', desc: '原始推广链接核验状态与注册前检查清单' },
    ],
  },
  {
    label: '优惠情报',
    href: '/deals/',
    children: [
      { label: 'J-Deals 优惠码情报中心', href: '/deals/', desc: '36 条品牌资料优惠码、复制反馈与核验分级' },
      { label: '优惠规则与折算指南', href: '/deals/guide/', desc: '辨别长周期阶梯折扣、不打折档位与叠加限制' },
      { label: '历史优惠与促销档案', href: '/deals/history/', desc: '限量款、历史折扣及待核实活动边界记录' },
      { label: 'J-Calendar 年度消费专题', href: '/calendar/', desc: '新年、开学季、双十一与黑五订阅预算研究' },
    ],
  },
  {
    label: '价格研究',
    href: '/pricing/',
    children: [
      { label: 'J-Price 套餐价格数据库', href: '/pricing/', desc: '231 条原始价格记录按周期与流量口径拆解' },
      { label: '分周期价格排行榜', href: '/pricing/ranking/', desc: '月付、年付折合月价与每 GB 名义成本榜' },
      { label: '月付机场套餐专题', href: '/pricing/monthly/', desc: '低试错月付方案对比与多档月付特征' },
      { label: '年付机场套餐专题', href: '/pricing/yearly/', desc: '99 元等年付总价与折合月价风险提示' },
      { label: '不限时一次性流量专题', href: '/pricing/one-time/', desc: '按总额度计费的一次性流量与预计可用月数' },
      { label: '历史价格快照档案', href: '/pricing/history/', desc: '2026-08-09 历史多周期价格记录与变更说明' },
    ],
  },
  {
    label: '品牌评测',
    href: '/brands/',
    children: [
      { label: '34 家机场品牌完整档案库', href: '/brands/', desc: '15 家商业推荐 ＋ 19 家其他收录完整检索' },
      { label: '光速云旗舰深度评测', href: '/brands/guangsuyun/', desc: '七档套餐、IEPL/IPLC、AMM 优惠与三批次证据' },
      { label: '全站品牌评测索引聚合', href: '/reviews/', desc: '按 S/A/B/C 研究深度与证据完整度浏览' },
      { label: 'J-Evidence 事实证据中心', href: '/evidence/', desc: '23 份测速与解锁原图档案（含 review-required 说明）' },
    ],
  },
  {
    label: '消费指南',
    href: '/shopping-guide/',
    children: [
      { label: '机场购买前消费指南', href: '/shopping-guide/', desc: '从认识机场到核查退款与客户端的完整路径' },
      { label: 'J-Ledger 订阅成本账本', href: '/tools/subscription-ledger/', desc: '月/季/年付折算、每 GB 成本与本地 CSV 导出' },
      { label: '消费决策工具箱', href: '/tools/', desc: '订阅预算、品牌比较与周期测算工具入口' },
      { label: '高频应用场景研究', href: '/scenarios/', desc: '新手、学生、多设备、AI 办公与流媒体核查' },
    ],
  },
  {
    label: '网络知识',
    href: '/knowledge/',
    children: [
      { label: '网络知识学习中心', href: '/knowledge/', desc: '订阅导入、分流规则、系统代理与 DNS 基础' },
      { label: '线路与协议技术百科', href: '/network/', desc: 'IEPL、IPLC、BGP、VLESS、Hysteria 2 原理图解' },
      { label: '28 款代理客户端知识库', href: '/clients/', desc: 'Windows / macOS / Android / iOS / Linux / OpenWrt' },
      { label: '网络故障诊断与排查', href: '/diagnostics/', desc: '节点超时、订阅失败与客户端启动异常排查' },
      { label: '风险情报与消费避坑', href: '/intel/', desc: '长期订阅风险、免费服务局限与虚假测速识别' },
    ],
  },
  {
    label: '工具资源',
    href: '/resources/',
    children: [
      { label: '48 项免费资源分享中心', href: '/resources/', desc: '测速诊断、SEO 站长工具、开源软件与免费学习' },
      { label: '45 款 AI 工具知识中心', href: '/ai/', desc: '对话助手、AI 编程、搜索与本地模型的消费边界' },
      { label: '研究方法与数据实验室', href: '/lab/', desc: 'Dark Network Observatory 十二类专业图表体系' },
      { label: 'Pagefind 全站中文搜索', href: '/search/', desc: '检索品牌、套餐、优惠码、客户端、AI 与故障知识' },
    ],
  },
]

export const footerNavLinks = [
  { label: '机场精选', href: '/recommend/' },
  { label: '优惠情报', href: '/deals/' },
  { label: '价格研究', href: '/pricing/' },
  { label: '品牌评测', href: '/brands/' },
  { label: '消费指南', href: '/shopping-guide/' },
  { label: '网络知识', href: '/knowledge/' },
  { label: '客户端大全', href: '/clients/' },
  { label: 'AI 工具库', href: '/ai/' },
  { label: '免费资源', href: '/resources/' },
  { label: '订阅成本账本', href: '/tools/subscription-ledger/' },
]

export const footerTrustLinks = [
  { label: '评测方法', href: '/methodology/' },
  { label: '优惠核验口径', href: '/deals/guide/' },
  { label: '价格计算口径', href: '/pricing/' },
  { label: '事实证据中心', href: '/evidence/' },
  { label: '编辑原则', href: '/editorial-policy/' },
  { label: '商业推广说明', href: '/disclosure/' },
  { label: '消费风险情报', href: '/intel/' },
  { label: '内容纠错', href: '/corrections/' },
  { label: '联系方式', href: '/contact/' },
  { label: '年度消费专题', href: '/calendar/' },
]

export const footerBottomLinks = [
  { label: '关于我们', href: '/about/' },
  { label: '隐私政策', href: '/privacy/' },
  { label: '服务条款', href: '/terms/' },
  { label: '免责声明', href: '/disclaimer/' },
  { label: '内容纠错', href: '/corrections/' },
  { label: '更新记录', href: '/changelog/' },
  { label: 'Sitemap', href: '/sitemap/' },
]
