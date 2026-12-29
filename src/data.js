// 南太湖CBD智能体枢纽 · 平台演示数据
// 口径来源：《南太湖CBD机器人场景落地方案》（厦门市润铭网络科技有限公司）
// 说明：设备与运行数据为演示样例，设备型号与参数摘自方案原文，落地以现场核定为准。

export const BRAND = {
  cn: '润铭科技',
  en: 'RUNMING',
  company: '厦门市润铭网络科技有限公司',
  platform: '城市智能体调度平台',
  subtitle: 'UNIFIED CITY AGENT DISPATCH SYSTEM',
  project: '南太湖CBD智能体枢纽',
  city: '湖州 · 南太湖CBD',
  operator: '湖州城市集团',
}

export const PROJECT = {
  invest: '150 亿元',
  investLabel: '湖州城市集团投资额',
  area: '170 万㎡',
  areaLabel: '总建筑面积',
  landmark: '318 米',
  landmarkLabel: '「湖笔」主地标 · 66 层',
  rate: '33.1%',
  rateLabel: '累计招商去化率（32.86 万㎡）',
  buildings: [
    { name: '湖笔主地标', desc: '约 14.5 万㎡，五星级酒店、云端公寓、超甲级办公与高端商业，获 LEED CS 金级预认证', tag: '318m / 66F' },
    { name: '次地标与演艺大厅', desc: '约 199.9 米、36 层、约 9.4 万㎡，配套约 4.275 万㎡演艺大厅', tag: '199.9m / 36F' },
    { name: '东区', desc: '约 39.2 万㎡，酒店、公寓式酒店与商业，临近沪苏湖铁路', tag: '39.2 万㎡' },
    { name: '西区', desc: '约 49.5 万㎡，含约 13 万㎡高端住宅「湖上居」与约 13 万㎡次地标，定位金融办公总部', tag: '49.5 万㎡' },
  ],
}

export const DOMAINS = [
  {
    id: '01',
    name: '停车与车行空间',
    short: '静态交通空间',
    color: '#33ccff',
    desc: '车位管理、补能与地库巡检扫洗，夜间与低峰时段错峰排班',
    items: [
      { name: '智慧停车', device: '道闸一体机 · 视频 · 集团管理平台', note: '车位编码与状态实时同步，覆盖计费缴费、车位共享与数据分析' },
      { name: '充电补能', device: '基础充电桩 / 移动储能机器人', note: '固定桩 + 移动储能补齐临时补能，统一计量与调度' },
      { name: '无人化巡检', device: '轮足机器狗', note: '地库与停车场定时巡查，异常识别上报，轨迹与处置留档' },
      { name: '无人化车场扫洗', device: '无人扫洗清洁车', note: '地库地面拖洗，与巡检、充电按时段错峰排班' },
    ],
  },
  {
    id: '02',
    name: '园区室内外空间',
    short: '园区室内外空间',
    color: '#34dfa0',
    desc: '迎宾、巡检、清扫与洗扫共用一套点位与时段编排，自动匹配补能节奏',
    items: [
      { name: '迎宾讲解', device: '迎宾机器人', note: '招商中心、展厅与楼宇大堂接待、咨询、引导与多点讲解' },
      { name: '无人化巡检', device: '轮足机器狗（室内外共用）', note: '道路、绿化、楼道与设备管廊定时巡查，AI 识别异常并留档' },
      { name: '道路扫地清洁', device: '室外扫地设备', note: '园区室外道路与广场清扫，夜间及低峰编队作业' },
      { name: '室内扫洗一体', device: '洗扫机器人', note: '大堂、走廊与公共区域洗扫拖一体，自动回充、加排水与过闸乘梯' },
    ],
  },
  {
    id: '03',
    name: '公共服务节点',
    short: '公共服务节点',
    color: '#f5a623',
    desc: '便民服务、补能支撑、节点感知与应急保障，一脑三站多节点两张网',
    items: [
      { name: '服务驿站 A', device: '零售 / 便民 / 导览引流', note: '旗舰 60–120㎡，大堂分舱 5–15㎡，24h 自助运营' },
      { name: '补给驿站 B', device: '回充 / 换电 / 加水排污 / 备件', note: '地库 30–50㎡、室外 20–40㎡，机器狗低电归巢满电续巡' },
      { name: '低空驿站 C', device: '屋面机巢 / 接驳柜 / 电池存储', note: '自动起降、自动换电、地空接驳与数据可视化' },
      { name: '补能与应急', device: '充电桩 / 移动储能 / 便携储能与光伏 / 智慧灯杆', note: '园区微网削峰填谷，突发事件应急供电与现场保障' },
    ],
  },
  {
    id: '04',
    name: '低空与末端物流',
    short: '低空与末端物流',
    color: '#9b70ff',
    desc: '一次采集、多部门共享、空地一体配送，接入属地低空综合服务平台',
    items: [
      { name: '一网统飞巡检', device: '无人机 + 自动机巢', note: '汇总需求、合并同航线任务，可见光与红外 AI 识别' },
      { name: '低空驿站', device: '屋面自动机巢 / 起降坪 / 接驳柜', note: '自动起降、自动换电，与地面末端配送接驳' },
      { name: '无人物流', device: '无人物流车', note: 'L4 自动驾驶，6m³ 货箱，园区末端与夜间低峰配送' },
      { name: '低空政务巡查', device: '水利 / 生态环境 / 城管 / 交通 / 应急', note: '一次巡飞、按权限分发，减少重复飞行与设备闲置' },
    ],
  },
]

export const STATIONS = [
  {
    id: 'P1',
    code: 'P1',
    name: '服务驿站 · 旗舰站',
    type: 'A',
    typeName: '服务驿站',
    area: '60–120㎡',
    position: '裙楼外广场 / 主题街区主入口',
    phase: 'M0–M3 首批投用',
    x: 455,
    y: 320,
    status: '运行中',
    image: 'service-kiosk.png',
    functions: ['现制饮品与机器人零售', '自主取货舱 150–300 SKU', '便民服务与活动引流', '休憩座椅 / 手机充电 / 快递暂存 / 医药箱'],
    devices: ['迎宾机器人 ×2', '机械臂咖啡亭', '冰淇淋亭', '自主取货舱', '无人配送接驳位'],
    kpi: [
      { label: '今日零售订单', value: '428 单' },
      { label: '出单最快', value: '15 秒' },
      { label: '在岗运维', value: '0.3 人' },
    ],
    note: '旗舰站 60–120㎡；写字楼大堂设 5–15㎡ 轻量分舱；单店 0.2–0.3 人运维，1 人可管 3–5 店。',
  },
  {
    id: 'P2',
    code: 'P2',
    name: '服务驿站 · 大堂轻量分舱',
    type: 'A',
    typeName: '服务驿站',
    area: '5–15㎡ × 3–5 处',
    position: '办公楼大堂与服务中心',
    phase: 'M0–M3 首批投用',
    x: 800,
    y: 292,
    status: '运行中',
    image: 'service-kiosk.png',
    functions: ['迎宾接待与业务咨询', '楼宇导览与多点讲解', '轻量零售与自助取货', '快递暂存与便民服务'],
    devices: ['迎宾机器人 ×2', '轻量分舱 ×3', '自助取货柜', '信息发布屏'],
    kpi: [
      { label: '今日接待', value: '316 人次' },
      { label: '讲解场次', value: '18 场' },
      { label: '分舱数量', value: '3 / 5' },
    ],
    note: '大堂分舱 5–15㎡ 轻量布设，与 P1 旗舰站形成「旗舰 + 分舱」服务网络。',
  },
  {
    id: 'P3',
    code: 'P3',
    name: '补给驿站 · 地库站',
    type: 'B',
    typeName: '补给驿站',
    area: '30–50㎡',
    position: '地库区，靠近停车区与物业机房',
    phase: 'M0–M3 夜间试运行',
    x: 235,
    y: 468,
    status: '运行中',
    image: 'supply-station.png',
    functions: ['机器狗密闭回充舱', '清洁机器人自动充电 / 加水 / 排污 / 垃圾打包', '热插拔电池与备件柜', '现场运维工位与监控屏'],
    devices: ['轮足机器狗 ×3', '无人扫洗清洁车 ×2', '固定充电桩 ×16', '移动储能机器人 ×1'],
    kpi: [
      { label: '夜间巡检时长', value: '2h → 30min' },
      { label: '地库清洁替代', value: '约 16 人' },
      { label: '回充舱位', value: '6 位' },
    ],
    note: '机器狗夜间低电自主回舱、满电续巡；单轮巡检时长由 2 小时压缩至 30 分钟；地库清洁 2 台机器人可替代约 16 人。',
  },
  {
    id: 'P4',
    code: 'P4',
    name: '补给驿站 · 室外站',
    type: 'B',
    typeName: '补给驿站',
    area: '20–40㎡',
    position: '后勤通道 / 环卫停靠点',
    phase: 'M0–M3 夜间试运行',
    x: 840,
    y: 470,
    status: '运行中',
    image: 'supply-station.png',
    functions: ['室外清扫设备停靠与充电', '移动储能充电机器人停靠位', '备件与耗材周转', '应急物资暂存'],
    devices: ['室外扫地设备 ×3', '移动储能充电机器人 ×2', '应急侦察机器狗 ×1', '无人物流车充电位'],
    kpi: [
      { label: '停靠充电位', value: '8 位' },
      { label: '储能停靠位', value: '2 位' },
      { label: '备件周转', value: '48 项' },
    ],
    note: '室外区 20–40㎡，位于后勤通道或环卫停靠点，可预留移动储能充电机器人停靠位。',
  },
  {
    id: 'P5',
    code: 'P5',
    name: '低空驿站 · 屋面站',
    type: 'C',
    typeName: '低空驿站',
    area: '屋面机巢 + 接驳柜 + 存储区',
    position: '屋面及邻近地面',
    phase: 'M3–M9 接入属地平台',
    x: 600,
    y: 118,
    status: '试运行',
    image: 'lowaltitude-station.png',
    functions: ['屋面自动机巢 / 起降坪', '自动换电与气象传感', '地面约 1.4㎡ 级接驳柜', '电池防爆存储与消防围栏'],
    devices: ['巡检无人机 ×3', '自动机巢 ×1', '地空接驳柜 ×2', '气象传感站'],
    kpi: [
      { label: '本月飞行', value: '126 架次' },
      { label: '机巢自动化率', value: '96%' },
      { label: '地空接驳', value: '试运行' },
    ],
    note: '优先接入属地已建成的楼顶无人机机场网络，共享空域、调度与安全体系；需完成屋面承重、净空、噪声与消防评估。',
  },
]

export const CATEGORIES = [
  { id: 'all', name: '全部设备' },
  { id: '巡检机器狗', name: '巡检机器狗' },
  { id: '扫洗清洁', name: '扫洗清洁' },
  { id: '迎宾讲解', name: '迎宾讲解' },
  { id: '补能设施', name: '补能设施' },
  { id: '低空装备', name: '低空装备' },
  { id: '无人物流', name: '无人物流' },
  { id: '智慧灯杆', name: '智慧灯杆' },
  { id: '驿站终端', name: '驿站终端' },
]

export const DEVICES = [
  {
    id: 'RM-DOG-01', name: '轮足巡检机器狗', model: '巡检型 · 地库', category: '巡检机器狗', domain: '01', station: 'P3',
    status: 'busy', battery: 78, location: 'B1 坡道—车位区', task: '地库夜间巡检', online: true, hours: 6.2, tasks: 5,
    image: 'robot-dog.png', protocol: 'RTK / UWB / 视觉', firmware: 'v2.4.1',
    specs: [
      { k: '定位方式', v: 'RTK / UWB / 视觉无缝切换' },
      { k: '通行能力', v: '轮式巡航 + 足式越障，可上下台阶' },
      { k: '夜视能力', v: '星光级低照度成像' },
      { k: '回充方式', v: '低电自主回舱 · 密闭回充舱' },
    ],
    ai: ['车牌停放核对', '通道占用', '机动车违停', '非机动车乱停', '火情烟雾', '人员闯入', '地面积水', '照明异常', '门窗未闭', '设备状态异常'],
  },
  {
    id: 'RM-DOG-02', name: '轮足巡检机器狗', model: '巡检型 · 地库', category: '巡检机器狗', domain: '01', station: 'P3',
    status: 'busy', battery: 64, location: 'B1 车位区 C 区', task: '地库夜间巡检', online: true, hours: 5.8, tasks: 5,
    image: 'robot-dog.png', protocol: 'RTK / UWB / 视觉', firmware: 'v2.4.1',
    specs: [{ k: '定位方式', v: 'RTK / UWB / 视觉无缝切换' }, { k: '通行能力', v: '轮式巡航 + 足式越障' }, { k: '夜视能力', v: '星光级低照度成像' }, { k: '回充方式', v: '低电自主回舱' }],
    ai: ['车牌停放核对', '通道占用', '非机动车乱停', '地面积水', '照明异常', '设备间异常'],
  },
  {
    id: 'RM-DOG-03', name: '轮足巡检机器狗', model: '巡检型 · 室外', category: '巡检机器狗', domain: '02', station: 'P4',
    status: 'busy', battery: 92, location: '园区东区道路', task: '园区道路与绿化巡检', online: true, hours: 4.6, tasks: 6,
    image: 'patrol-dog.png', protocol: 'RTK / 视觉', firmware: 'v2.4.1',
    specs: [{ k: '定位方式', v: 'RTK / 视觉无缝切换' }, { k: '覆盖场景', v: '道路、广场、绿化带、草坪、台阶坡道' }, { k: '夜视能力', v: '星光级成像' }, { k: '防护', v: '室外全天候巡检' }],
    ai: ['垃圾暴露', '绿化异常', '树木倒伏', '流动摊贩', '道路积水', '设施异常'],
  },
  {
    id: 'RM-DOG-04', name: '轮足巡检机器狗', model: '巡检型 · 室内', category: '巡检机器狗', domain: '02', station: 'P2',
    status: 'online', battery: 85, location: '大堂 / 电梯厅', task: '室内楼道巡查', online: true, hours: 3.1, tasks: 4,
    image: 'robot-dog.png', protocol: 'UWB / 视觉', firmware: 'v2.4.0',
    specs: [{ k: '通行能力', v: '门槛、电梯厅、楼梯与狭窄通道轮足切换' }, { k: '定位方式', v: 'UWB / 视觉融合' }, { k: '低照度', v: '定时巡查 · 照明识别' }, { k: '回充方式', v: 'P2 分舱回充' }],
    ai: ['照明异常', '门窗未闭', '通道占用', '设备状态异常'],
  },
  {
    id: 'RM-DOG-05', name: '轮足巡检机器狗', model: '巡检型 · 设备层', category: '巡检机器狗', domain: '02', station: 'P3',
    status: 'charging', battery: 31, location: 'P3 补给驿站回充舱', task: '设备机房巡检', online: true, hours: 2.4, tasks: 2,
    image: 'robot-dog.png', protocol: 'UWB / 视觉', firmware: 'v2.4.0',
    specs: [{ k: '巡检对象', v: '配电房、水泵房、设备间' }, { k: '识别内容', v: '设备状态检测、设备间异常监测、门窗锁闭' }, { k: '闭环方式', v: '异常自动派单复核' }, { k: '回充', v: '密闭回充舱' }],
    ai: ['设备状态异常', '设备间异常', '门窗未闭', '温湿度异常'],
  },
  {
    id: 'RM-DOG-06', name: '应急侦察机器狗', model: '应急型 · 红外喊话', category: '巡检机器狗', domain: '03', station: 'P4',
    status: 'online', battery: 96, location: 'P4 应急待命位', task: '应急待命', online: true, hours: 0.4, tasks: 0,
    image: 'emergency-dog.png', protocol: 'RTK / 4G / 5G', firmware: 'v2.4.1',
    specs: [{ k: '挂载', v: '可见光、红外热成像、麦克风阵列' }, { k: '应急能力', v: '烟火识别、异常温升、呼救声识别、双向语音喊话' }, { k: '越障', v: '轮式巡航 + 足式越障，可上台阶、爬坡、碎石路面' }, { k: '调度', v: '接指令优先就近调派' }],
    ai: ['烟火', '异常温升', '呼救声', '人员被困'],
  },
  {
    id: 'RM-SCR-01', name: '无人扫洗清洁车', model: '车场扫洗型', category: '扫洗清洁', domain: '01', station: 'P3',
    status: 'busy', battery: 72, location: 'B1 坡道—主车道', task: '地库坡道扫洗', online: true, hours: 5.5, tasks: 3,
    image: 'scrubber-car.png', protocol: '自主导航', firmware: 'v3.1.0',
    specs: [{ k: '清水 / 污水箱', v: '75 L / 60 L' }, { k: '最长续航', v: '7.5 小时' }, { k: '空间适配', v: '坡道、立柱与限高区域，覆盖大空间室内车场' }, { k: '作业方式', v: '地面拖洗 · 自动回充 · 与巡检错峰' }],
    ai: ['垃圾清运', '地面污渍', '作业轨迹核查'],
  },
  {
    id: 'RM-SCR-02', name: '无人扫洗清洁车', model: '车场扫洗型', category: '扫洗清洁', domain: '01', station: 'P3',
    status: 'charging', battery: 44, location: 'P3 补给驿站', task: '待排班', online: true, hours: 4.9, tasks: 3,
    image: 'scrubber-car.png', protocol: '自主导航', firmware: 'v3.1.0',
    specs: [{ k: '清水 / 污水箱', v: '75 L / 60 L' }, { k: '最长续航', v: '7.5 小时' }, { k: '回充', v: '自动回充 · 加排水' }, { k: '排班', v: '夜间与低峰时段作业' }],
    ai: ['垃圾清运', '地面污渍', '作业轨迹核查'],
  },
  {
    id: 'RM-SWP-01', name: '室外扫地设备', model: '巡扫一体型', category: '扫洗清洁', domain: '02', station: 'P4',
    status: 'busy', battery: 88, location: '园区主环道', task: '园区道路清晨清扫', online: true, hours: 2.2, tasks: 2,
    image: 'outdoor-sweeper.png', protocol: 'RTK / 视觉', firmware: 'v2.8.3',
    specs: [{ k: '作业方式', v: '巡扫一体 · 自动回充' }, { k: '安全能力', v: '低速运行 + 感知避障' }, { k: '适用范围', v: '园区主次干道、广场与外围车行区域' }, { k: '编队', v: '夜间与低峰时段编队作业' }],
    ai: ['作业轨迹', '覆盖面积', '清扫效果核查'],
  },
  {
    id: 'RM-SWP-02', name: '室外扫地设备', model: '巡扫一体型', category: '扫洗清洁', domain: '02', station: 'P4',
    status: 'busy', battery: 69, location: '东区外广场', task: '园区道路清晨清扫', online: true, hours: 2.0, tasks: 2,
    image: 'outdoor-sweeper.png', protocol: 'RTK / 视觉', firmware: 'v2.8.3',
    specs: [{ k: '作业方式', v: '巡扫一体 · 自动回充' }, { k: '安全能力', v: '感知避障' }, { k: '适用范围', v: '主次干道、广场' }, { k: '补能节奏', v: '作业与补能自动匹配' }],
    ai: ['作业轨迹', '覆盖面积', '清扫效果核查'],
  },
  {
    id: 'RM-SWP-03', name: '室外扫地设备', model: '巡扫一体型', category: '扫洗清洁', domain: '02', station: 'P4',
    status: 'charging', battery: 52, location: 'P4 室外补给站', task: '待排班', online: true, hours: 1.8, tasks: 2,
    image: 'outdoor-sweeper.png', protocol: 'RTK / 视觉', firmware: 'v2.8.3',
    specs: [{ k: '作业方式', v: '巡扫一体 · 自动回充' }, { k: '适用范围', v: '园区主次干道、广场' }, { k: '补能', v: 'P4 室外补给站' }, { k: '排班', v: '低峰编队作业' }],
    ai: ['作业轨迹', '覆盖面积', '清扫效果核查'],
  },
  {
    id: 'RM-ISR-01', name: '室内洗扫机器人', model: '标准配置', category: '扫洗清洁', domain: '02', station: 'P2',
    status: 'busy', battery: 61, location: '写字楼大堂', task: '大堂走廊洗扫', online: true, hours: 3.4, tasks: 2,
    image: 'indoor-scrubber.png', protocol: '激光 + 3D 视觉', firmware: 'v4.0.2',
    specs: [{ k: '机身尺寸 / 重量', v: '629 × 552 × 695 mm / 75 kg' }, { k: '适用面积', v: '500–1500㎡ 中轻度污渍洗地' }, { k: '清洁宽度', v: '洗地 400mm / 扫地 500mm' }, { k: '功能', v: '洗扫推吸四合一 · 自动回充、加排水、过闸乘梯' }],
    ai: ['AI 视觉识别污渍', '自适应清洁机构', '清洁剂浓度调节'],
  },
  {
    id: 'RM-ISR-02', name: '室内洗扫机器人', model: '增强配置', category: '扫洗清洁', domain: '02', station: 'P2',
    status: 'busy', battery: 47, location: '裙楼公共走廊', task: '大堂走廊洗扫', online: true, hours: 3.2, tasks: 2,
    image: 'indoor-scrubber.png', protocol: '激光 + 3D 视觉', firmware: 'v4.0.2',
    specs: [{ k: '适用面积', v: '500–2500㎡ 顽固污渍洗地' }, { k: '覆盖效率', v: '洗地 700–1000㎡/h · 巡检 1500–3000㎡/h' }, { k: '续航与噪声', v: '50Ah 电池 · 噪声 <70dB' }, { k: '通过性', v: '越障 20mm · 爬坡 8° · IPX4' }],
    ai: ['AI 视觉识别污渍', '零贴边盘刷', '双清洁药剂自动加注'],
  },
  {
    id: 'RM-ISR-03', name: '室内洗扫机器人', model: '增强配置', category: '扫洗清洁', domain: '02', station: 'P2',
    status: 'online', battery: 90, location: 'P2 大堂分舱充电位', task: '待排班', online: true, hours: 2.6, tasks: 2,
    image: 'indoor-scrubber.png', protocol: '激光 + 3D 视觉', firmware: 'v4.0.2',
    specs: [{ k: '适用面积', v: '500–2500㎡ 顽固污渍洗地' }, { k: '覆盖效率', v: '700–1000㎡/h' }, { k: '物联网', v: '闸机、门禁、电梯互联，跨楼层作业' }, { k: '云端', v: '7×24 状态上传、清洁报表、远程升级' }],
    ai: ['AI 视觉识别污渍', '零贴边盘刷', '远程升级'],
  },
  {
    id: 'RM-ISR-04', name: '室内洗扫机器人', model: '标准配置', category: '扫洗清洁', domain: '02', station: 'P2',
    status: 'charging', battery: 28, location: 'P2 大堂分舱充电位', task: '待排班', online: true, hours: 2.1, tasks: 2,
    image: 'indoor-scrubber.png', protocol: '激光 + 3D 视觉', firmware: 'v4.0.2',
    specs: [{ k: '适用面积', v: '500–1500㎡ 中轻度污渍洗地' }, { k: '清洁宽度', v: '洗地 400mm / 扫地 500mm' }, { k: '功能', v: '洗扫推吸四合一' }, { k: '补能', v: '自动回充、加排水' }],
    ai: ['AI 视觉识别污渍', '自适应清洁机构'],
  },
  {
    id: 'RM-WEL-01', name: '迎宾机器人', model: '展厅 / 招商中心型', category: '迎宾讲解', domain: '02', station: 'P1',
    status: 'busy', battery: 74, location: 'P1 服务驿站广场', task: '迎宾讲解', online: true, hours: 5.0, tasks: 3,
    image: 'reception.png', protocol: '激光雷达 / WiFi / 4G·5G', firmware: 'v5.2.0',
    specs: [{ k: '身高 / 重量', v: '155–170 cm / 40–69 kg' }, { k: '续航', v: '20AH 聚合物锂电池 · 续航 9 小时' }, { k: '交互', v: '27 寸十点触摸全景屏（16:9）· 四麦阵列语音唤醒与声源定位' }, { k: '导航', v: '激光雷达 40m / 精度 2cm · 超声波避障 0.5–1m' }],
    ai: ['人脸识别迎宾', '中英文对话', 'DeepSeek / ChatGPT 接入', '主动迎宾', '引导带领', '多点讲解'],
  },
  {
    id: 'RM-WEL-02', name: '迎宾机器人', model: '大堂型', category: '迎宾讲解', domain: '02', station: 'P2',
    status: 'online', battery: 81, location: 'P2 办公楼大堂', task: '大堂迎宾讲解', online: true, hours: 4.2, tasks: 3,
    image: 'reception.png', protocol: '激光雷达 / WiFi', firmware: 'v5.2.0',
    specs: [{ k: '身高 / 重量', v: '155–170 cm / 40–69 kg' }, { k: '续航', v: '9 小时 · 自主充电 / 手动充电' }, { k: '导航', v: '激光雷达 · 探测 40m · 精度 2cm · 防晒光干扰' }, { k: '动作', v: '头部、胳膊、小臂、手指可运动，行走 / 转弯 / 急停' }],
    ai: ['人脸识别迎宾', '业务咨询', '视频与网页呈现', 'Windows / Android SDK'],
  },
  {
    id: 'RM-CHG-01', name: '直流充电桩群', model: '60kW 一体机 ×4', category: '补能设施', domain: '01', station: 'P3',
    status: 'online', battery: null, location: 'B1 充电区 A', task: '削峰填谷 · 谷电充电', online: true, hours: 12, tasks: 1,
    image: 'charger.png', protocol: 'OCPP 1.6J / 4G', firmware: 'v1.9.2',
    specs: [{ k: '单机功率', v: '7 / 14 / 60 / 120 kW 可选（示例）' }, { k: '输入', v: 'AC 380V' }, { k: '计量', v: '1.0 级计量 · 扫码 / 刷卡 / APP 支付' }, { k: '防护', v: 'IP54 · -30℃ ~ +70℃ · 4G / 以太网' }],
    ai: ['远程监控', '故障告警', '远程升级', '能耗计量'],
  },
  {
    id: 'RM-CHG-02', name: '交流充电桩群', model: '14kW ×12', category: '补能设施', domain: '01', station: 'P3',
    status: 'online', battery: null, location: 'B1 充电区 B', task: '削峰填谷 · 谷电充电', online: true, hours: 12, tasks: 1,
    image: 'charger-family.png', protocol: 'OCPP 1.6J / 4G', firmware: 'v1.9.2',
    specs: [{ k: '单机功率', v: '14 kW' }, { k: '输入', v: 'AC 380V' }, { k: '支付', v: '扫码 / 刷卡 / APP' }, { k: '通信', v: '4G / 以太网' }],
    ai: ['远程监控', '故障告警', '统一计量'],
  },
  {
    id: 'RM-CHG-03', name: '直流充电桩群', model: '120kW ×2', category: '补能设施', domain: '03', station: 'P4',
    status: 'online', battery: null, location: '东区地面停车区', task: '削峰填谷 · 谷电充电', online: true, hours: 12, tasks: 1,
    image: 'charger.png', protocol: 'OCPP 1.6J / 4G', firmware: 'v1.9.2',
    specs: [{ k: '单机功率', v: '120 kW' }, { k: '安全防护', v: '过压、过流、漏电多重保护' }, { k: '整机防护', v: 'IP54 · -30℃ ~ +70℃' }, { k: '协同', v: '车—桩—网一体化运营' }],
    ai: ['远程监控', '故障告警', '削峰填谷'],
  },
  {
    id: 'RM-MEE-01', name: '移动储能机器人', model: '50kW / 70kWh', category: '补能设施', domain: '01', station: 'P3',
    status: 'online', battery: 82, location: 'P3 停靠位', task: '移动补能待命', online: true, hours: 3.0, tasks: 2,
    image: 'mobile-charger.png', protocol: 'OCPP / 4G', firmware: 'v2.1.0',
    specs: [{ k: '储能 / 输出', v: '50 kW / 70 kWh' }, { k: '电池循环', v: '磷酸铁锂 ≥8000 次' }, { k: '快放能力', v: '60 kW 直流快放 · 30 分钟充 3–4 台 60kWh 乘用车' }, { k: '机动性', v: '四轮独立悬挂 · 转弯半径 2.5m · 爬坡 25° · 涉水 15cm · 满电空载 60km' }],
    ai: ['BMS 实时监控', '远程 OTA', 'SOH 报告', '核心部件 3 年保修'],
  },
  {
    id: 'RM-MEE-02', name: '移动储能机器人', model: '50kW / 70kWh', category: '补能设施', domain: '03', station: 'P4',
    status: 'busy', battery: 57, location: '西区广场活动保电', task: '活动临时保电', online: true, hours: 4.2, tasks: 1,
    image: 'mobile-charger.png', protocol: 'OCPP / 4G', firmware: 'v2.1.0',
    specs: [{ k: '储能 / 输出', v: '50 kW / 70 kWh' }, { k: '充放电效率', v: '≥92%' }, { k: '应用', v: '活动保电、临时补能、应急供电' }, { k: '维保', v: '每年 2 次上门电池检测并出具 SOH 报告' }],
    ai: ['BMS 实时监控', '远程 OTA', 'SOH 报告'],
  },
  {
    id: 'RM-EMR-01', name: '移动储能充电机器人', model: '184.32kWh / 60kW', category: '补能设施', domain: '03', station: 'P4',
    status: 'online', battery: 90, location: 'P4 储能停靠位', task: '应急供电待命', online: true, hours: 5.4, tasks: 2,
    image: 'energy-robot.png', protocol: 'CCS1 / CCS2 / GBT / OCPP 1.6J', firmware: 'v2.6.0',
    specs: [{ k: '储能电池', v: '184.32 kWh / 300 Ah 车规级 · 电池包 IP67 · 整机 IP54' }, { k: '输出', v: '最大 60 kW · 300–1000V · 效率 92%' }, { k: '自主移动', v: '最高 5 km/h · 满载爬坡 8% · 越障 70mm' }, { k: '场景', v: '停车场、服务区、商业体与应急保障，可进入地库' }],
    ai: ['自主寻位补能', '削峰填谷', '应急保障', 'SOH 监测'],
  },
  {
    id: 'RM-EMR-02', name: '移动储能充电机器人', model: '184.32kWh / 60kW', category: '补能设施', domain: '03', station: 'P3',
    status: 'busy', battery: 66, location: '东区地面停车区', task: '临时补能服务', online: true, hours: 3.6, tasks: 1,
    image: 'energy-robot.png', protocol: 'CCS1 / CCS2 / GBT / OCPP 1.6J', firmware: 'v2.6.0',
    specs: [{ k: '储能电池', v: '184.32 kWh / 300 Ah' }, { k: '输出', v: '60 kW 直流 · 300–1000V' }, { k: '补能', v: '手机下单，自主行驶至目标车位' }, { k: '价值', v: '无需配电增容与固定车位，依托现有场地削峰填谷' }],
    ai: ['自主寻位补能', '削峰填谷', 'SOH 监测'],
  },
  {
    id: 'RM-PPS-01', name: '便携储能电源', model: '1004.8Wh / 8000 次', category: '补能设施', domain: '03', station: 'P4',
    status: 'online', battery: 88, location: 'P4 应急物资柜', task: '应急备用', online: true, hours: 0, tasks: 0,
    image: 'portable-power.png', protocol: 'IoT / 蓝牙', firmware: 'v1.4.0',
    specs: [{ k: '容量谱系', v: '288Wh/300W（5.4kg）· 430Wh/500W（2000 次）· 1004.8Wh/8000 次' }, { k: '光伏输入', v: '12–60V DC · 最大 200W · 可配折叠太阳能板' }, { k: '输出', v: 'AC / USB / DC 多接口 · 纯正弦波' }, { k: '场景', v: '户外作业、移动办公、设备调试、单兵应急用电' }],
    ai: ['节点能源协同', '光伏 + 储能 + EMS'],
  },
  {
    id: 'RM-UAV-01', name: '巡检无人机', model: '可见光 + 红外', category: '低空装备', domain: '04', station: 'P5',
    status: 'busy', battery: 86, location: 'P5 屋面机巢', task: '屋面低空巡查', online: true, hours: 2.8, tasks: 4,
    image: 'drone.png', protocol: 'RTK / 4G / 5G', firmware: 'v3.0.1',
    specs: [{ k: '挂载', v: '可见光、红外、喊话、照明' }, { k: '机场', v: '自动机巢 · 自动起降与充电' }, { k: '调度', v: '一网统飞 · 同航线任务合并' }, { k: '共享', v: '一次采集、多部门按权限共享' }],
    ai: ['水面漂浮物', '排口异常', '垃圾堆放', '违建施工', '路面病害', '烟火', '内涝积水'],
  },
  {
    id: 'RM-UAV-02', name: '巡检无人机', model: '可见光 + 红外', category: '低空装备', domain: '04', station: 'P5',
    status: 'charging', battery: 58, location: 'P5 自动机巢', task: '自动换电', online: true, hours: 1.6, tasks: 3,
    image: 'drone.png', protocol: 'RTK / 4G', firmware: 'v3.0.1',
    specs: [{ k: '挂载', v: '可见光、红外' }, { k: '机场', v: '自动换电 · 气象传感' }, { k: '任务', v: '园区与周边河道周期性巡查' }, { k: '交付', v: '巡检影像与异常清单' }],
    ai: ['垃圾堆放', '占道经营', '井盖缺失', '火点'],
  },
  {
    id: 'RM-UAV-03', name: '应急无人机', model: '喊话 + 照明', category: '低空装备', domain: '04', station: 'P5',
    status: 'online', battery: 93, location: 'P5 起降坪', task: '应急待命', online: true, hours: 0.2, tasks: 0,
    image: 'drone.png', protocol: 'RTK / 4G / 5G', firmware: 'v3.0.1',
    specs: [{ k: '挂载', v: '喊话、照明、可见光、红外' }, { k: '调度', v: '应急航线优先调度' }, { k: '用途', v: '火点、内涝与受灾范围快速勘察' }, { k: '机巢', v: '自动起降与充电' }],
    ai: ['火点跟踪', '受灾范围评估', '人员聚集监测'],
  },
  {
    id: 'RM-NST-01', name: '自动机巢', model: '屋面自动换电型', category: '低空装备', domain: '04', station: 'P5',
    status: 'online', battery: null, location: '次地标屋面', task: '机巢值守', online: true, hours: 24, tasks: 5,
    image: 'lowaltitude-station.png', protocol: '低空调度平台', firmware: 'v2.2.0',
    specs: [{ k: '能力', v: '自动起降、自动换电、气象传感、降噪降尘' }, { k: '安全', v: '电池防爆存储与消防围栏' }, { k: '接驳', v: '地面约 1.4㎡ 级接驳柜' }, { k: '落地', v: '优先接入属地已建成的楼顶无人机机场网络' }],
    ai: ['自动换电', '气象监测', '飞行安全'],
  },
  {
    id: 'RM-LGV-01', name: '无人物流车', model: 'L4 · 6m³ 货箱', category: '无人物流', domain: '04', station: 'P1',
    status: 'busy', battery: 63, location: 'P1 → P2 配送线路', task: '园区末端配送', online: true, hours: 4.8, tasks: 5,
    image: 'logistics-van.png', protocol: '4G / 5G / RTK', firmware: 'v2.5.0',
    specs: [{ k: '自动驾驶', v: 'L4 级自动驾驶' }, { k: '货箱 / 载重', v: '6 m³ 货箱 · 最大 1600kg（参考示例）' }, { k: '运力', v: '单车单次可装 800–1000 件' }, { k: '补能', v: '低电自动返回补给驿站或选定充电位' }],
    ai: ['云端派单', '路径规划', '多点串行配送', '动态改派'],
  },
  {
    id: 'RM-LGV-02', name: '无人物流车', model: 'L4 · 6m³ 货箱', category: '无人物流', domain: '04', station: 'P4',
    status: 'busy', battery: 71, location: '东区商业网点', task: '园区末端配送', online: true, hours: 4.1, tasks: 5,
    image: 'logistics-van.png', protocol: '4G / 5G / RTK', firmware: 'v2.5.0',
    specs: [{ k: '自动驾驶', v: 'L4' }, { k: '货箱 / 载重', v: '6 m³ / 最大 1600kg' }, { k: '场景', v: '商超补货、食堂与办公物料、设备备件与应急物资' }, { k: '运行', v: '支持夜间与低峰时段运行' }],
    ai: ['云端派单', '路径规划', '状态监控'],
  },
  {
    id: 'RM-LGV-03', name: '无人物流车', model: 'L4 · 6m³ 货箱', category: '无人物流', domain: '04', station: 'P1',
    status: 'charging', battery: 39, location: 'P1 接驳充电位', task: '补能中', online: true, hours: 3.9, tasks: 4,
    image: 'logistics-van.png', protocol: '4G / 5G / RTK', firmware: 'v2.5.0',
    specs: [{ k: '自动驾驶', v: 'L4' }, { k: '补能', v: '自动充电桩补能 · 夜间集中补能' }, { k: '安全', v: '运行边界、远程接管机制与专项保险' }, { k: '覆盖', v: '快递驿站到楼宇 / 社区网点接驳' }],
    ai: ['云端派单', '路径规划', '远程接管'],
  },
  {
    id: 'RM-POL-01', name: '智慧灯杆', model: '道路综合型', category: '智慧灯杆', domain: '03', station: 'P4',
    status: 'online', battery: null, location: '园区主路', task: '感知值守', online: true, hours: 24, tasks: 1,
    image: 'smart-pole.png', protocol: 'MQTT / 4G', firmware: 'v1.8.0',
    specs: [{ k: '挂载', v: '智能照明 + 环境气象 + 交通视频监控 + AI 感知' }, { k: '通信发布', v: '通信微基站、无线接入、公共广播、信息发布屏' }, { k: '补能应急', v: '智能充电、应急呼叫、无人机起降平台' }, { k: '联动', v: '与低空驿站、补给站、平台告警联动' }],
    ai: ['环境监测', '视频监控', '应急呼叫', '信息发布'],
  },
  {
    id: 'RM-POL-02', name: '智慧灯杆', model: '低空走廊型', category: '智慧灯杆', domain: '03', station: 'P4',
    status: 'offline', battery: null, location: '低空走廊沿线', task: '离线检修（计划 17:30 恢复）', online: false, hours: 16, tasks: 1,
    image: 'smart-pole.png', protocol: 'MQTT / 4G', firmware: 'v1.8.0',
    specs: [{ k: '挂载', v: '无人机平台 + 通信 + 应急呼叫' }, { k: '作用', v: '轻量化起降与中转点，与低空驿站组成地面节点网络' }, { k: '应急', v: '应急呼叫、公共广播与信息发布联动' }, { k: '供电', v: '智能充电接入统一能源调度' }],
    ai: ['起降中转', '应急呼叫', '通信中继'],
  },
  {
    id: 'RM-STN-P1', name: '驿站终端 · 服务驿站', model: 'A 旗舰站', category: '驿站终端', domain: '03', station: 'P1',
    status: 'online', battery: null, location: 'P1 裙楼外广场', task: '24h 自助运营', online: true, hours: 24, tasks: 2,
    image: 'service-kiosk.png', protocol: 'MQTT / 4G', firmware: 'v1.3.0',
    specs: [{ k: '形态', v: '旗舰站 60–120㎡ · 24h 自助' }, { k: '零售', v: '机械臂咖啡亭 / 冰淇淋亭 1.4–2.5㎡ · 取货舱 150–300 SKU · 出单 15–70 秒' }, { k: '运维', v: '单店 0.2–0.3 人 · 1 人可管 3–5 店' }, { k: '引流', v: '休憩座椅、手机充电、快递暂存、医药箱、直饮水与问询' }],
    ai: ['销量监测', '补货提醒', '设备告警'],
  },
  {
    id: 'RM-STN-P3', name: '驿站终端 · 补给驿站', model: 'B 地库站', category: '驿站终端', domain: '03', station: 'P3',
    status: 'online', battery: null, location: 'P3 地库区', task: '回充补给值守', online: true, hours: 24, tasks: 3,
    image: 'supply-station.png', protocol: 'MQTT / 4G', firmware: 'v1.3.0',
    specs: [{ k: '面积', v: '地库 30–50㎡ · 室外 20–40㎡' }, { k: '功能', v: '机器狗密闭回充舱、清洁机器人充水电排污、热插拔电池与备件柜、运维工位' }, { k: '成效', v: '巡检单轮 2h → 30min · 地库清洁 2 台替代约 16 人' }, { k: '布局', v: '分区布点，不占商业黄金位' }],
    ai: ['回充调度', '电池热插拔', '备件库存', '能耗监测'],
  },
  {
    id: 'RM-STN-P5', name: '驿站终端 · 低空驿站', model: 'C 屋面站', category: '驿站终端', domain: '04', station: 'P5',
    status: 'online', battery: null, location: 'P5 屋面', task: '低空接驳值守', online: true, hours: 24, tasks: 2,
    image: 'lowaltitude-station.png', protocol: '低空调度平台', firmware: 'v1.2.0',
    specs: [{ k: '四区配置', v: '屋面自动机巢/起降坪、地面约 1.4㎡ 级接驳柜、电池防爆存储与消防围栏、运行数据可视化与打卡窗' }, { k: '业务', v: '政务与园区巡检接续、商圈即时配送、低空打卡与科普展示' }, { k: '落地', v: '共享空域、调度与安全体系；需完成屋面承重、净空、噪声与消防评估' }],
    ai: ['起降调度', '自动换电', '接驳柜管理', '飞行数据'],
  },
]

export const STATUS_META = {
  online: { label: '在线待命', color: '#34dfa0' },
  busy: { label: '作业中', color: '#33ccff' },
  charging: { label: '回充 / 补能', color: '#f5a623' },
  offline: { label: '离线', color: '#6b7a99' },
  fault: { label: '故障', color: '#ff6b6b' },
}

export const TASK_STATUS = {
  running: { label: '执行中', color: '#33ccff' },
  pending: { label: '待执行', color: '#f5a623' },
  done: { label: '已完成', color: '#34dfa0' },
  paused: { label: '已暂停', color: '#9b70ff' },
  skipped: { label: '已跳过', color: '#6b7a99' },
  failed: { label: '异常', color: '#ff6b6b' },
}

export const TASKS = [
  { id: 'T-001', name: '地库夜间巡检', type: '巡检', domain: '01', window: '22:00–05:00', freq: '每天', devices: ['RM-DOG-01', 'RM-DOG-02'], route: 'R-B1-01', station: 'P3', status: 'running', progress: 62, lastRun: '今日 22:00', nextRun: '今日 22:00', priority: '高', desc: '沿车库车道、坡道与出入口定线巡查；车牌停放核对、通道占用、违停识别；识别火情烟雾、人员闯入、积水与照明异常。' },
  { id: 'T-002', name: '地库坡道扫洗', type: '清洁', domain: '01', window: '00:30–04:30', freq: '每天', devices: ['RM-SCR-01', 'RM-SCR-02'], route: 'R-B1-02', station: 'P3', status: 'running', progress: 48, lastRun: '今日 00:30', nextRun: '明日 00:30', priority: '中', desc: '车场地面拖洗作业，与巡检、充电按时段错峰排班；作业记录纳入统一平台。' },
  { id: 'T-003', name: '园区道路清晨清扫', type: '清洁', domain: '02', window: '05:00–07:00', freq: '工作日', devices: ['RM-SWP-01', 'RM-SWP-02', 'RM-SWP-03'], route: 'R-ROAD-01', station: 'P4', status: 'pending', progress: 0, lastRun: '今日 05:00', nextRun: '明日 05:00', priority: '中', desc: '夜间与低峰时段编队作业，覆盖园区主次干道与广场，作业轨迹与覆盖面积可核查。' },
  { id: 'T-004', name: '大堂迎宾讲解', type: '迎宾', domain: '02', window: '08:00–18:00', freq: '每天', devices: ['RM-WEL-01', 'RM-WEL-02'], route: 'R-LOBBY-01', station: 'P1 / P2', status: 'running', progress: 55, lastRun: '今日 08:00', nextRun: '明日 08:00', priority: '中', desc: '招商中心、展厅与楼宇大堂迎宾接待、业务咨询、引导带领与多点讲解。' },
  { id: 'T-005', name: '大堂走廊洗扫', type: '清洁', domain: '02', window: '20:00–23:00', freq: '每天', devices: ['RM-ISR-01', 'RM-ISR-02', 'RM-ISR-03', 'RM-ISR-04'], route: 'R-LOBBY-02', station: 'P2', status: 'pending', progress: 0, lastRun: '昨日 20:00', nextRun: '今日 20:00', priority: '中', desc: '大堂、走廊与楼宇公共区域洗扫拖一体作业；自动回充、加排水与过闸乘梯。' },
  { id: 'T-006', name: '园区道路与绿化巡检', type: '巡检', domain: '02', window: '09:00–17:00', freq: '每 2 小时', devices: ['RM-DOG-03'], route: 'R-ROAD-02', station: 'P4', status: 'running', progress: 35, lastRun: '今日 15:00', nextRun: '今日 17:00', priority: '中', desc: '沿道路、广场与绿化带定线巡航，覆盖草坪、台阶与坡道；识别设施与环境异常并上报。' },
  { id: 'T-007', name: '室内楼道与设备机房巡查', type: '巡检', domain: '02', window: '10:00 / 15:00', freq: '每天', devices: ['RM-DOG-04', 'RM-DOG-05'], route: 'R-IN-01', station: 'P2 / P3', status: 'running', progress: 20, lastRun: '今日 15:00', nextRun: '明日 10:00', priority: '中', desc: '大堂、走廊、楼道与配电房、水泵房、设备间定时巡查；照明、门窗、设备状态异常识别。' },
  { id: 'T-008', name: '屋面低空巡查（一网统飞）', type: '低空', domain: '04', window: '07:30 / 15:30', freq: '每天', devices: ['RM-UAV-01', 'RM-UAV-02'], route: 'R-AIR-01', station: 'P5', status: 'running', progress: 71, lastRun: '今日 15:30', nextRun: '明日 07:30', priority: '高', desc: '统筹无人机与自动机巢，合并同航线任务；可见光与红外影像叠加行业识别算法。' },
  { id: 'T-009', name: '河道与排口专项巡飞', type: '低空', domain: '04', window: '09:00', freq: '每周二、四', devices: ['RM-UAV-01'], route: 'R-AIR-02', station: 'P5', status: 'pending', progress: 0, lastRun: '昨日 09:00', nextRun: '明日 09:00', priority: '中', desc: '水利查漂浮物与堤防、生态环境查排口、城管查垃圾堆放、交通查路面破损、应急查受灾范围。' },
  { id: 'T-010', name: '园区末端配送', type: '物流', domain: '04', window: '10:00–17:00', freq: '每天', devices: ['RM-LGV-01', 'RM-LGV-02', 'RM-LGV-03'], route: 'R-LOG-01', station: 'P1 → P2', status: 'running', progress: 42, lastRun: '今日 10:00', nextRun: '明日 10:00', priority: '中', desc: '快递驿站到楼宇 / 社区网点接驳与配送；多点串行配送与动态改派。' },
  { id: 'T-011', name: '充电桩削峰填谷', type: '补能', domain: '03', window: '23:00–06:00', freq: '每天', devices: ['RM-CHG-01', 'RM-CHG-02', 'RM-CHG-03'], route: '—', station: 'P3 / P4', status: 'running', progress: 80, lastRun: '今日 23:00', nextRun: '明日 23:00', priority: '中', desc: '谷电时段集中补能，降低用电成本；设备状态、订单与能耗接入统一平台。' },
  { id: 'T-012', name: '移动储能应急待命', type: '补能', domain: '03', window: '全天', freq: '每天', devices: ['RM-EMR-01', 'RM-MEE-01'], route: '—', station: 'P3 / P4', status: 'running', progress: 100, lastRun: '长期', nextRun: '长期', priority: '高', desc: '为救援设备与应急车辆供电；便携储能支撑单兵与临时用电，可光伏补给。' },
  { id: 'T-013', name: '服务驿站补货与巡检', type: '驿站', domain: '03', window: '09:00 / 21:00', freq: '每天', devices: ['RM-STN-P1'], route: 'R-STN-01', station: 'P1 / P2', status: 'pending', progress: 0, lastRun: '今日 09:00', nextRun: '今日 21:00', priority: '低', desc: '零售补货、设备巡检、耗材更换与异常处置。' },
  { id: 'T-014', name: '地库消防通道专项复核', type: '巡检', domain: '01', window: '13:00', freq: '每周一', devices: ['RM-DOG-05'], route: 'R-B1-03', station: 'P3', status: 'paused', progress: 0, lastRun: '本周一 13:00', nextRun: '下周一 13:00', priority: '中', desc: '消防通道占用、杂物堆放、防火门锁闭专项复核与整改留档。' },
  { id: 'T-015', name: '夜间应急联动演练', type: '应急', domain: '03', window: '15:00', freq: '单次 · 12-30', devices: ['RM-DOG-06', 'RM-UAV-03', 'RM-EMR-01'], route: 'R-EMG-01', station: 'P4 / P5', status: 'pending', progress: 0, lastRun: '—', nextRun: '12-30 15:00', priority: '高', desc: '接报研判 → 就近调派 → 现场回传 → 处置复盘；无人机、机器狗、储能与补给驿站按优先级调度。' },
]

export const ROUTES = [
  { id: 'R-B1-01', name: '地库夜间巡检线', type: '巡检', area: 'B1 车库全域', length: '2.4 km', duration: '30 分钟 / 轮', device: '轮足机器狗', points: 28, station: 'P3', status: '启用' },
  { id: 'R-B1-02', name: '地库坡道扫洗线', type: '清洁', area: 'B1 坡道—主车道', length: '1.8 km', duration: '4 小时', device: '无人扫洗清洁车', points: 16, station: 'P3', status: '启用' },
  { id: 'R-B1-03', name: '消防通道复核线', type: '巡检', area: 'B1 消防通道与设备间', length: '0.9 km', duration: '25 分钟', device: '轮足机器狗', points: 12, station: 'P3', status: '启用' },
  { id: 'R-ROAD-01', name: '园区道路清扫线', type: '清洁', area: '主次干道与广场', length: '5.6 km', duration: '2 小时', device: '室外扫地设备', points: 34, station: 'P4', status: '启用' },
  { id: 'R-ROAD-02', name: '园区道路巡检线', type: '巡检', area: '道路、绿化带与广场', length: '3.2 km', duration: '45 分钟', device: '轮足机器狗', points: 22, station: 'P4', status: '启用' },
  { id: 'R-LOBBY-01', name: '大堂迎宾讲解线', type: '迎宾', area: 'P1 广场—P2 大堂', length: '0.6 km', duration: '20 分钟 / 场', device: '迎宾机器人', points: 8, station: 'P1 / P2', status: '启用' },
  { id: 'R-LOBBY-02', name: '大堂走廊洗扫线', type: '清洁', area: '大堂、走廊与公共区域', length: '1.1 km', duration: '3 小时', device: '室内洗扫机器人', points: 14, station: 'P2', status: '启用' },
  { id: 'R-IN-01', name: '室内楼道与设备层线', type: '巡检', area: '大堂、楼道、设备机房', length: '1.3 km', duration: '40 分钟', device: '轮足机器狗', points: 18, station: 'P2 / P3', status: '启用' },
  { id: 'R-AIR-01', name: '园区屋面低空巡查线', type: '低空', area: '园区及周边 1.5km', length: '6.8 km', duration: '18 分钟 / 架次', device: '巡检无人机', points: 9, station: 'P5', status: '启用' },
  { id: 'R-AIR-02', name: '河道与排口专项巡飞线', type: '低空', area: '周边河道与排口', length: '12.4 km', duration: '28 分钟 / 架次', device: '巡检无人机', points: 14, station: 'P5', status: '启用' },
  { id: 'R-LOG-01', name: '园区末端配送线', type: '物流', area: 'P1 驿站—各楼宇落客区', length: '2.1 km', duration: '35 分钟 / 趟', device: '无人物流车', points: 6, station: 'P1 → P2', status: '启用' },
  { id: 'R-EMG-01', name: '应急联动航线与地面线', type: '应急', area: '园区全域', length: '按事件定位', duration: '优先调度', device: '无人机 / 机器狗 / 储能', points: 5, station: 'P4 / P5', status: '待演练' },
]

export const ALARM_STATUS = {
  pending: { label: '待处理', color: '#ff6b6b' },
  processing: { label: '处理中', color: '#f5a623' },
  resolved: { label: '已解决', color: '#34dfa0' },
  ignored: { label: '已忽略', color: '#6b7a99' },
}

export const SEVERITY = {
  info: { label: '提示', color: '#33ccff' },
  minor: { label: '一般', color: '#f5a623' },
  major: { label: '严重', color: '#ff8a5b' },
  critical: { label: '致命', color: '#ff4d4f' },
}

export const ALARMS = [
  { id: 'AL-20261229-001', time: '16:02', date: '2026-12-29', title: '地库 B1 照明异常', category: '设施状态', severity: 'minor', source: 'RM-DOG-01', location: 'B1 车位区 C-12 上方', status: 'pending', assignee: '—', ai: '照明设备异常', desc: '夜间巡查识别到 B1 C-12 区域照明亮度低于阈值，疑似灯具故障，已截图并定位点位。', image: 'robot-dog.png' },
  { id: 'AL-20261229-002', time: '15:47', date: '2026-12-29', title: '园区东入口机动车违停', category: '秩序管理', severity: 'info', source: 'RM-DOG-03', location: '东区入口消防通道', status: 'processing', assignee: '物业值守 · 王工', ai: '机动车违停', desc: '车辆占用消防通道 8 分钟，已语音提醒并推送现场图像，待现场核实。', image: 'patrol-dog.png' },
  { id: 'AL-20261229-003', time: '15:21', date: '2026-12-29', title: '设备机房温湿度异常', category: '设备状态', severity: 'major', source: 'RM-DOG-05', location: 'B1 配电房', status: 'processing', assignee: '运维工程师 · 陈工', ai: '设备状态异常', desc: '配电房温度 38.6℃，高于阈值 32℃；已自动生成工单并派单复核。', image: 'robot-dog.png' },
  { id: 'AL-20261229-004', time: '14:58', date: '2026-12-29', title: '地库坡道积水', category: '环境面貌', severity: 'minor', source: 'RM-SCR-01', location: 'B1 坡道下端', status: 'resolved', assignee: '保洁班组', ai: '地面积水', desc: '坡道下端积水 2.4㎡，已派单清扫并复核完成。', image: 'scrubber-car.png' },
  { id: 'AL-20261229-005', time: '14:12', date: '2026-12-29', title: '消防通道杂物占用', category: '安全防控', severity: 'major', source: 'RM-DOG-02', location: 'B1 消防通道 3 号门', status: 'pending', assignee: '—', ai: '通道占用', desc: '消防通道堆放装修材料，占用宽度约 0.8m，已推送现场图并生成工单。', image: 'robot-dog.png' },
  { id: 'AL-20261229-006', time: '13:36', date: '2026-12-29', title: '非机动车乱停放 ×3', category: '秩序管理', severity: 'info', source: 'RM-DOG-03', location: 'P2 大堂外侧', status: 'resolved', assignee: '物业值守', ai: '非机动车乱停', desc: '3 辆非机动车占用无障碍通道，已现场整理并复核。', image: 'patrol-dog.png' },
  { id: 'AL-20261229-007', time: '12:05', date: '2026-12-29', title: '河道巡检发现漂浮物聚集', category: '低空巡查', severity: 'info', source: 'RM-UAV-01', location: '园区东侧河道 200m 段', status: 'processing', assignee: '河长办', ai: '水面漂浮物', desc: '巡飞影像识别漂浮物聚集区约 6㎡，影像已按权限共享至水利部门。', image: 'drone.png' },
  { id: 'AL-20261229-008', time: '11:18', date: '2026-12-29', title: '移动储能 SOH 低于阈值', category: '能源告警', severity: 'info', source: 'RM-MEE-01', location: 'P3 停靠位', status: 'resolved', assignee: '能源运维', ai: '电池 SOH 监测', desc: 'SOH 86%，低于 88% 提醒阈值，已列入年度上门电池检测计划。', image: 'mobile-charger.png' },
  { id: 'AL-20261229-009', time: '10:42', date: '2026-12-29', title: '屋面气象站阵风超限', category: '低空安全', severity: 'minor', source: 'RM-NST-01', location: 'P5 屋面机巢', status: 'resolved', assignee: '低空运维', ai: '气象监测', desc: '阵风 12.8m/s 超过飞行阈值，已自动暂停 10:42 架次并顺延至 11:10 执行。', image: 'lowaltitude-station.png' },
  { id: 'AL-20261229-010', time: '09:55', date: '2026-12-29', title: '直流充电桩通信中断', category: '能源告警', severity: 'minor', source: 'RM-CHG-01', location: 'B1 充电区 A-03', status: 'resolved', assignee: '能源运维', ai: '设备离线告警', desc: 'A-03 桩 4G 通信中断 3 分钟，已自动重连，订单补传成功。', image: 'charger.png' },
  { id: 'AL-20261229-011', time: '09:12', date: '2026-12-29', title: '绿化带树木倒伏风险', category: '环境面貌', severity: 'minor', source: 'RM-DOG-03', location: '西区绿化带', status: 'resolved', assignee: '绿化养护', ai: '树木倒伏', desc: '识别到 1 株乔木倾斜，已设置围挡并安排扶正。', image: 'patrol-dog.png' },
  { id: 'AL-20261229-012', time: '08:30', date: '2026-12-29', title: '未授权飞行物预警', category: '低空安全', severity: 'critical', source: '低空综合服务平台', location: '园区东北侧空域', status: 'ignored', assignee: '属地低空平台', ai: '空域监测', desc: '属地低空平台推送未授权飞行物告警，经核实为周边航拍活动，已记录并解除。', image: 'drone.png' },
]

export const REPORTS = [
  {
    id: 'RP-20261229-01', title: '南太湖CBD 地库夜间巡检日报', type: '巡检日报', date: '2026-12-29', period: '2026-12-28 22:00 — 12-29 05:00',
    coverage: 'B1 车位 1,284 个 · 坡道 6 条 · 设备间 12 间', issues: 6, closed: 5, rate: '83.3%', author: '地库巡检编队',
    summary: '夜间两轮巡检共识别异常 6 项：照明异常 1 项、消防通道占用 1 项、地面积水 1 项、非机动车乱停 3 项。其中 5 项已闭环，消防通道占用已升级派单。',
    highlights: ['机器狗低电自主回舱 4 次，单轮巡检时长 30 分钟', '车牌停放核对 1,284 次，异常 0 起', '夜间红外火情识别 0 起'],
    image: 'robot-dog.png',
  },
  {
    id: 'RP-20261229-02', title: '园区道路清扫周报（W52）', type: '清洁周报', date: '2026-12-28', period: '2026-12-22 — 12-28',
    coverage: '道路与广场 18.6 万㎡ · 编队作业 42 班次', issues: 3, closed: 3, rate: '100%', author: '室外清洁编队',
    summary: '本周夜间与低峰编队作业 42 班次，累计作业里程 186 km，覆盖面积 18.6 万㎡；复核合格率 98.2%，3 项保洁质量问题均已返工并复核。',
    highlights: ['平均单班次覆盖 4,428㎡', '夜间作业占比 86%', '作业与补能自动匹配，无中途断电'],
    image: 'outdoor-sweeper.png',
  },
  {
    id: 'RP-20261228-03', title: '低空「一网统飞」月报（12 月）', type: '低空月报', date: '2026-12-28', period: '2026-12-01 — 12-28',
    coverage: '飞行 126 架次 · 影像 3,840 张 · 航线 12 条', issues: 38, closed: 31, rate: '81.6%', author: '低空巡检中心',
    summary: '本月统筹无人机与自动机巢完成 126 架次，合并同航线任务 24 次，减少重复飞行 16%；识别线索 38 条，已交办 31 条，7 条跟踪中。',
    highlights: ['跨部门复用率 34%', '应急优先调度 4 次，响应时间 <8 分钟', '水面漂浮物、垃圾堆放占线索 63%'],
    image: 'drone.png',
  },
  {
    id: 'RP-20261227-04', title: '室内洗扫与迎宾服务周报', type: '运营周报', date: '2026-12-27', period: '2026-12-21 — 12-27',
    coverage: '大堂 / 走廊 2.4 万㎡ · 接待 1,986 人次', issues: 2, closed: 2, rate: '100%', author: '室内服务编队',
    summary: '4 台室内洗扫机器人完成洗扫 28 班次，覆盖 2.4 万㎡；2 台迎宾机器人完成讲解 96 场、接待 1,986 人次，无投诉。',
    highlights: ['污渍 AI 识别 142 次，自动调节清洁机构', '自动过闸乘梯 36 次', '迎宾机器人日均在线 9.2 小时'],
    image: 'indoor-scrubber.png',
  },
  {
    id: 'RP-20261226-05', title: '园区能源与补能运营月报', type: '能源月报', date: '2026-12-26', period: '2026-12-01 — 12-26',
    coverage: '充电桩 24 台 · 移动储能 4 台 · 便携储能 18 台', issues: 5, closed: 5, rate: '100%', author: '能源运维组',
    summary: '本月充电量 9.8 万 kWh，谷电占比 72%，削峰填谷节省电费约 7.4 万元；移动储能应急保电 3 次，累计供电 420 kWh。',
    highlights: ['移动储能充电机器人单次 30 分钟充 3–4 台乘用车', '光储充微网自消纳率 61%', '设备在线率 99.2%'],
    image: 'energy-robot.png',
  },
  {
    id: 'RP-20261225-06', title: '地库消防通道专项复核报告', type: '专项报告', date: '2026-12-25', period: '2026-12-25 13:00 — 14:00',
    coverage: '消防通道 18 处 · 防火门 42 扇', issues: 4, closed: 4, rate: '100%', author: '安全运维组',
    summary: '专项复核发现消防通道占用 2 处、防火门未闭 1 处、应急照明异常 1 处，已全部现场整改并留存整改前后对比。',
    highlights: ['整改前后对比照片 8 组', '复核人：物业安全员 + 机器狗双确认', '纳入元旦节前安全检查台账'],
    image: 'emergency-dog.png',
  },
]

export const ENERGY = {
  kpis: [
    { label: '今日充电量', value: '4,286', unit: 'kWh', delta: '+8.2%', tone: 'up' },
    { label: '谷电占比', value: '72', unit: '%', delta: '+4.1%', tone: 'up' },
    { label: '削峰填谷节省', value: '3,240', unit: '元', delta: '+12.6%', tone: 'up' },
    { label: '储能放电', value: '1,120', unit: 'kWh', delta: '+6.8%', tone: 'up' },
  ],
  chargers: [
    { name: '直流充电桩 60kW', count: 4, power: '60 kW', area: 'P3 地库充电区 A', online: 4, today: '1,486 kWh' },
    { name: '交流充电桩 14kW', count: 12, power: '14 kW', area: 'P3 地库充电区 B', online: 12, today: '1,342 kWh' },
    { name: '直流充电桩 120kW', count: 2, power: '120 kW', area: 'P4 东区地面停车区', online: 2, today: '986 kWh' },
    { name: '交流充电桩 7kW', count: 6, power: '7 kW', area: '西区访客停车区', online: 6, today: '472 kWh' },
  ],
  storage: [
    { name: '移动储能机器人', model: '50kW / 70kWh', count: 2, state: '1 待命 / 1 保电', soc: '82% / 57%' },
    { name: '移动储能充电机器人', model: '184.32kWh / 60kW', count: 2, state: '1 待命 / 1 补能', soc: '90% / 66%' },
    { name: '便携储能电源', model: '288Wh — 1004.8Wh', count: 18, state: '应急物资柜', soc: '88%' },
  ],
  // 24 小时园区负荷（kW）与储能充放（kW，负值为充电）
  curve: [
    { h: '00', load: 2860, storage: -320, pv: 0 }, { h: '01', load: 2640, storage: -300, pv: 0 }, { h: '02', load: 2510, storage: -280, pv: 0 },
    { h: '03', load: 2460, storage: -260, pv: 0 }, { h: '04', load: 2580, storage: -240, pv: 0 }, { h: '05', load: 3120, storage: -180, pv: 0 },
    { h: '06', load: 3980, storage: 0, pv: 60 }, { h: '07', load: 4520, storage: 120, pv: 180 }, { h: '08', load: 5180, storage: 260, pv: 320 },
    { h: '09', load: 5620, storage: 300, pv: 420 }, { h: '10', load: 5740, storage: 280, pv: 480 }, { h: '11', load: 5890, storage: 240, pv: 520 },
    { h: '12', load: 5480, storage: 180, pv: 500 }, { h: '13', load: 5560, storage: 200, pv: 460 }, { h: '14', load: 5780, storage: 260, pv: 400 },
    { h: '15', load: 5920, storage: 320, pv: 300 }, { h: '16', load: 6040, storage: 360, pv: 180 }, { h: '17', load: 5860, storage: 340, pv: 60 },
    { h: '18', load: 5240, storage: 240, pv: 0 }, { h: '19', load: 4980, storage: 180, pv: 0 }, { h: '20', load: 4760, storage: 120, pv: 0 },
    { h: '21', load: 4320, storage: 40, pv: 0 }, { h: '22', load: 3680, storage: -160, pv: 0 }, { h: '23', load: 3120, storage: -280, pv: 0 },
  ],
}

export const LOW_ALTITUDE = {
  kpis: [
    { label: '本月飞行', value: '126', unit: '架次', sub: '计划完成率 96.2%' },
    { label: '采集影像', value: '3,840', unit: '张', sub: '可见光 + 红外' },
    { label: '识别线索', value: '38', unit: '条', sub: '已交办 31 条' },
    { label: '跨部门复用', value: '34', unit: '%', sub: '合并同航线 24 次' },
  ],
  departments: [
    { name: '水利', focus: '漂浮物 · 堤防 · 岸线占用', shared: 42 },
    { name: '生态环境', focus: '排口异常 · 地块变化', shared: 28 },
    { name: '城管', focus: '垃圾堆放 · 占道经营 · 渣土遗撒', shared: 36 },
    { name: '交通', focus: '路面破损 · 井盖缺失 · 拥堵', shared: 21 },
    { name: '应急', focus: '烟火 · 内涝 · 受灾范围', shared: 18 },
  ],
  fleet: [
    { id: 'RM-UAV-01', role: '园区与河道巡检', status: '作业中', battery: 86 },
    { id: 'RM-UAV-02', role: '园区与河道巡检', status: '机巢换电', battery: 58 },
    { id: 'RM-UAV-03', role: '应急勘察 / 喊话照明', status: '应急待命', battery: 93 },
  ],
  nests: [
    { id: 'P5-NEST-01', name: '屋面自动机巢', pos: '次地标屋面', state: '在线', detail: '自动换电 · 气象传感 · 降噪降尘' },
    { id: 'P1-NEST-02', name: '邻近地面起降点', pos: '东区地面', state: '在线', detail: '应急起降 · 人工换电' },
    { id: 'P3-NEST-03', name: '西区楼顶机巢', pos: '西区次地标屋面', state: '待接入', detail: '接入属地低空平台后启用' },
  ],
  missions: [
    { time: '15:30', route: 'R-AIR-01', name: '园区屋面低空巡查', status: '执行中', dur: '18 分钟', imgs: 46 },
    { time: '14:00', route: 'R-AIR-02', name: '河道与排口专项巡飞', status: '已完成', dur: '28 分钟', imgs: 72 },
    { time: '11:10', route: 'R-AIR-01', name: '园区屋面低空巡查', status: '已完成', dur: '17 分钟', imgs: 44 },
    { time: '09:00', route: 'R-AIR-02', name: '河道与排口专项巡飞', status: '已完成', dur: '29 分钟', imgs: 70 },
    { time: '07:30', route: 'R-AIR-01', name: '园区屋面低空巡查', status: '已完成', dur: '18 分钟', imgs: 45 },
  ],
}

export const PHASES = [
  { id: 'M0-M3', name: '轻资产验证', range: 'M0 – M3', status: '进行中', desc: 'P1 / P2 先投，P3 地库夜间试运行；跑通巡检、清扫、补能与迎宾最小闭环。', work: ['P1 旗舰站开业', 'P2 大堂分舱 3 处', 'P3 地库夜间试运行', '迎宾 / 巡检 / 扫洗编队入场'] },
  { id: 'M3-M9', name: '成网运行', range: 'M3 – M9', status: '待启动', desc: 'P5 低空驿站接入属地平台，开通即时配送与巡检接续，三站成网。', work: ['P5 屋面机巢接入', '低空即时配送试点', '无人配送与地空接驳', '能源微网调度上线'] },
  { id: 'M9-M18', name: '复制输出', range: 'M9 – M18', status: '规划中', desc: '向周边园区复制「一脑三站多节点两张网」模式，形成可输出运营标准。', work: ['周边园区复制', '运营标准手册', '多租户运营中心', '数据授权与合规体系'] },
]

export const CHECKS = [
  { title: '空间条件', items: ['候选点位面积', '屋面 / 地库属性', '水电网络条件'] },
  { title: '合规边界', items: ['空域与飞行审批', '食品经营许可', '人机混行保险'] },
  { title: '运营口径', items: ['营业时间', '补货频次', '异常处置', '数据授权'] },
]

export const LAYERS = [
  { key: 'brain', title: '经营与调度层 · 一脑', desc: '部署于园区现有运营中心，统一多机任务调度、事件闭环派单、电池与能耗管理、经营数据中台及安防权限；不新建机房。', tags: ['城市智能体平台', '智慧停充管理', '低空统管调度'] },
  { key: 'stations', title: '固定驿站层 · 三站', desc: 'A 服务驿站面向人的零售、便民与导览引流；B 机器人补给驿站提供回充、换电与清洁工作站；C 低空驿站承担起降、换电与巡检 / 配送接驳。', tags: ['A 服务驿站', 'B 补给驿站', 'C 低空驿站'] },
  { key: 'mobile', title: '移动作业层 · 多节点', desc: '机器狗巡检、导览、无人环卫、无人商清与地库清洗等编队由三站补能，不占商业面积。', tags: ['巡检编队', '清洁编队', '配送编队', '补能编队'] },
  { key: 'base', title: '底座接入层 · 两张网', desc: '低空网接入属地低空综合服务平台；设施网打通地下停车、楼宇机电与设备云，状态实时互通。', tags: ['低空网', '设施网', '设备云', '停车集团平台'] },
]

export const RECOGNITION = [
  { group: '安全防控', items: ['周界闯入', '夜间异常人员', '火情烟雾'] },
  { group: '秩序管理', items: ['机动车违停', '非机动车乱停放', '流动摊贩'] },
  { group: '设施状态', items: ['照明设备异常', '门窗未闭', '设备状态异常', '设备间异常'] },
  { group: '环境面貌', items: ['地面积水', '垃圾暴露', '树木倒伏', '绿化异常'] },
  { group: '低空专题', items: ['水面漂浮物', '排口异常', '违建施工', '路面病害', '烟火 / 内涝'] },
]

export const TENANTS = [
  { id: 'nantaihu', name: '南太湖CBD', sub: '湖州城市集团 · 170 万㎡', active: true },
  { id: 'east', name: '东区', sub: '酒店 / 公寓 / 商业 · 39.2 万㎡' },
  { id: 'west', name: '西区', sub: '湖上居 / 金融办公 · 49.5 万㎡' },
]

export const USERS = [
  { name: '润铭运营', role: '平台管理员', scope: '全平台', initial: '润' },
]

export const ASSISTANT_PROMPTS = [
  '南太湖CBD 今天有哪些待处置告警？',
  '生成一份地库夜间巡检简报',
  'P3 补给驿站还缺哪些保障？',
  '夜间低峰排班有没有冲突？',
  '低空一网统飞本月成效如何？',
]
