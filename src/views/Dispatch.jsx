import React, { useMemo, useState } from 'react'
import {
  ListChecks, Route, Clock, Play, Pause, Plus, Download, RefreshCw, ChevronRight, AlertTriangle,
  BellRing, Siren, ShieldCheck, Filter, Search, CheckCircle2, XCircle, Eye, Share2, FileText,
  CalendarClock, Gauge, MapPin, Activity, Wrench, Zap, ArrowRight, Trash2, Radio, Settings2, Send,
  Layers, TrendingUp, CircleDot, X,
} from 'lucide-react'
import { Panel, Tag, KpiCard, Progress, Drawer, ScheduleRow, hoursFromWindow } from '../components.jsx'
import { TASKS, TASK_STATUS, ROUTES, ALARMS, SEVERITY, ALARM_STATUS, REPORTS, DOMAINS, DEVICES, STATIONS } from '../data.js'

/* ================= Tasks ================= */
const EXEC_LOGS = [
  { id: 'EX-12129-018', task: '地库夜间巡检', time: '02:00–02:30', device: 'RM-DOG-01', status: 'done', dur: '30 分钟', result: '完成 28 点位，异常 2 项，已生成工单', area: 'B1 车库' },
  { id: 'EX-12129-017', task: '地库坡道扫洗', time: '00:30–04:30', device: 'RM-SCR-01', status: 'running', dur: '进行中', result: '已覆盖 62%，剩余坡道下端', area: 'B1 坡道' },
  { id: 'EX-12129-016', task: '园区末端配送', time: '16:20–16:55', device: 'RM-LGV-01', status: 'running', dur: '进行中', result: '第 3 趟 · 剩余 2 个点位', area: 'P1 → P2' },
  { id: 'EX-12129-015', task: '屋面低空巡查', time: '15:30–15:48', device: 'RM-UAV-01', status: 'done', dur: '18 分钟', result: '影像 46 张，线索 1 条（河道漂浮物）', area: '园区及周边 1.5km' },
  { id: 'EX-12129-014', task: '大堂迎宾讲解', time: '15:00–15:40', device: 'RM-WEL-01', status: 'done', dur: '40 分钟', result: '接待 32 人次，讲解 2 场', area: 'P1 广场 → P2 大堂' },
  { id: 'EX-12129-013', task: '充电桩削峰填谷', time: '13:35–14:10', device: 'RM-CHG-01', status: 'failed', dur: '异常终止', result: 'A-03 桩通信中断，已自动重连补传订单', area: 'B1 充电区 A' },
  { id: 'EX-12129-012', task: '园区道路与绿化巡检', time: '13:00–13:45', device: 'RM-DOG-03', status: 'done', dur: '45 分钟', result: '完成 22 点位，异常 1 项（非机动车乱停）', area: '园区道路' },
  { id: 'EX-12129-011', task: '大堂走廊洗扫', time: '12:10–13:00', device: 'RM-ISR-02', status: 'done', dur: '50 分钟', result: '覆盖 2,100㎡，污渍识别 12 次', area: '裙楼公共走廊' },
]

export function TasksView({ initialTab = 'plan', showToast, onNavigate }) {
  const [tab, setTab] = useState(initialTab)
  React.useEffect(() => { setTab(initialTab) }, [initialTab])
  const [statusF, setStatusF] = useState('all')
  const [typeF, setTypeF] = useState('all')
  const [kw, setKw] = useState('')
  const [sel, setSel] = useState(null)
  const [routeSel, setRouteSel] = useState(null)

  const types = useMemo(() => [...new Set(TASKS.map(t => t.type))], [])
  const list = useMemo(() => TASKS.filter(t =>
    (statusF === 'all' || t.status === statusF) && (typeF === 'all' || t.type === typeF) &&
    (!kw || t.name.includes(kw) || t.id.toLowerCase().includes(kw.toLowerCase()))
  ), [statusF, typeF, kw])

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-title"><ListChecks />任务管理 · 统一编排</div>
          <div className="page-desc">按区域、时段与设备状态统一编排作业、补能与应急任务，衔接智慧停车、充电管理与低空巡检；支持事件触发与自动派单。</div>
        </div>
        <div className="page-actions">
          <button className="btn" onClick={() => showToast('已导出本周排班与任务台账（演示）')}><Download size={13} />导出排班</button>
          <button className="btn primary" onClick={() => showToast('新建任务：请选择场景域、路线模板、设备与时段（演示）')}><Plus size={13} />新建任务</button>
        </div>
      </div>

      <div className="grid g4" style={{ marginBottom: 12 }}>
        <KpiCard label="今日调度任务" value="46" unit="项" icon={ListChecks} foot="计划内 42 · 事件触发 4" trend="+9.5%" glow="rgba(51,204,255,.24)" />
        <KpiCard label="执行中" value={TASKS.filter(t => t.status === 'running').length} unit="项" icon={Play} foot="巡检 3 · 清洁 1 · 迎宾 1 · 低空 1 · 物流 1 · 补能 2" glow="rgba(85,121,255,.24)" />
        <KpiCard label="待执行" value={TASKS.filter(t => t.status === 'pending').length} unit="项" icon={Clock} foot="最近：20:00 大堂走廊洗扫" glow="rgba(245,166,35,.24)" />
        <KpiCard label="任务准点率" value="98.4" unit="%" icon={CheckCircle2} foot="本周 268 项 · 逾时 4 项" trend="+0.6%" glow="rgba(52,223,160,.24)" />
      </div>

      <div className="tabs">
        {[
          { k: 'plan', l: '任务计划' }, { k: 'schedule', l: '夜间排班' }, { k: 'logs', l: '执行记录' }, { k: 'routes', l: '路线模板' },
        ].map(t => <button key={t.k} className={`tab ${tab === t.k ? 'active' : ''}`} onClick={() => setTab(t.k)}>{t.l}</button>)}
      </div>

      {tab === 'plan' && (
        <Panel title="任务计划" icon={ListChecks} sub={`共 ${list.length} 项`}
          right={<button className="btn sm ghost" onClick={() => { setStatusF('all'); setTypeF('all'); setKw('') }}><RefreshCw size={12} />重置</button>}>
          <div className="filters">
            <div className="search-input"><Search size={13} /><input value={kw} onChange={e => setKw(e.target.value)} placeholder="搜索任务名称 / 编号" /></div>
            <select className="input" value={statusF} onChange={e => setStatusF(e.target.value)}>
              <option value="all">全部状态</option>
              {Object.entries(TASK_STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
            <select className="input" value={typeF} onChange={e => setTypeF(e.target.value)}>
              <option value="all">全部类型</option>
              {types.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="table-wrap">
            <table className="tbl">
              <thead><tr><th>任务</th><th>类型</th><th>时段 / 频率</th><th>设备</th><th>路线</th><th>站点</th><th>进度</th><th>状态</th><th style={{ textAlign: 'right' }}>操作</th></tr></thead>
              <tbody>
                {list.map(t => (
                  <tr key={t.id} className="clickable" onClick={() => setSel(t)}>
                    <td>
                      <div className="strong" style={{ fontSize: 12.5 }}>{t.name}</div>
                      <div className="tiny muted mono">{t.id} · 优先级 {t.priority}</div>
                    </td>
                    <td><Tag tone={t.type === '巡检' ? 'cyan' : t.type === '清洁' ? 'green' : t.type === '低空' ? 'violet' : t.type === '补能' ? 'amber' : 'neutral'}>{t.type}</Tag></td>
                    <td><div style={{ fontSize: 12 }}>{t.window}</div><div className="tiny muted">{t.freq}</div></td>
                    <td className="tiny mono">{t.devices.slice(0, 2).join(' / ')}{t.devices.length > 2 ? ` +${t.devices.length - 2}` : ''}</td>
                    <td className="tiny mono">{t.route}</td>
                    <td><Tag tone="neutral">{t.station}</Tag></td>
                    <td style={{ minWidth: 78 }}>
                      {t.status === 'running' ? <><Progress value={t.progress} /><span className="tiny mono muted">{t.progress}%</span></> : <span className="tiny muted">—</span>}
                    </td>
                    <td><Tag style={{ color: TASK_STATUS[t.status].color, background: `${TASK_STATUS[t.status].color}18`, borderColor: `${TASK_STATUS[t.status].color}44` }} dot>{TASK_STATUS[t.status].label}</Tag></td>
                    <td style={{ textAlign: 'right' }}>
                      <button className="btn sm" onClick={(e) => { e.stopPropagation(); setSel(t) }}><Eye size={12} />详情</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      )}

      {tab === 'schedule' && (
        <div className="grid g21">
          <Panel title="24 小时作业排班视图" icon={CalendarClock} sub="低峰错峰 · 作业与补能自动匹配"
            right={<button className="btn sm" onClick={() => showToast('已运行排班冲突检测：发现 1 处可优化时段（演示）')}><Gauge size={12} />冲突检测</button>}>
            <div className="tiny muted" style={{ display: 'grid', gridTemplateColumns: '120px 1fr', marginBottom: 6 }}>
              <span>任务</span>
              <span style={{ display: 'flex', justifyContent: 'space-between', paddingRight: 4 }}><i>00</i><i>04</i><i>08</i><i>12</i><i>16</i><i>20</i><i>23</i></span>
            </div>
            {TASKS.map(t => {
              const color = t.type === '清洁' ? '#34dfa0' : t.type === '低空' ? '#9b70ff' : t.type === '补能' ? '#f5a623' : t.type === '迎宾' ? '#ff8a5b' : '#33ccff'
              const hrs = hoursFromWindow(t.window)
              return (
                <div key={t.id} style={{ opacity: t.status === 'paused' ? 0.5 : 1 }}>
                  <ScheduleRow label={`${t.id.replace('T-', '')} ${t.name}`} hours={hrs.length ? hrs : (t.window === '全天' ? Array.from({ length: 24 }, (_, i) => i) : [])} color={color} />
                </div>
              )
            })}
            <div className="tiny muted" style={{ marginTop: 8, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <span><i style={{ display: 'inline-block', width: 10, height: 8, background: 'rgba(51,204,255,.3)', borderRadius: 2, marginRight: 4 }} />排班时段</span>
              <span><i style={{ display: 'inline-block', width: 10, height: 8, background: 'rgba(245,166,35,.12)', borderRadius: 2, marginRight: 4 }} />日间高峰（08–18）</span>
              <span>脉冲 = 每 2 小时/定时任务按最近时段示意</span>
            </div>
          </Panel>
          <Panel title="排班建议" icon={Sparkle} sub="基于时段重叠与设备状态">
            {[
              { t: 'B1 同层作业重叠', d: 'T-001 地库巡检（22:00–05:00）与 T-002 坡道扫洗（00:30–04:30）重叠 3.5h。已按 R-B1-01 / R-B1-02 分区错峰，建议扫洗起步顺延 15 分钟。', tone: 'amber' },
              { t: '回充舱占用可控', d: 'P3 回充舱 6 位，22:00–05:00 峰值占用 4 位，余量 2 位；RM-DOG-05 凌晨 03:10 回充完成后可衔接早班巡查。', tone: 'green' },
              { t: '补能窗口匹配', d: '充电桩削峰填谷（23:00–06:00）与夜间作业不冲突；谷电电价时段覆盖 72% 补能需求。', tone: 'cyan' },
              { t: '气象顺延机制', d: '屋面阵风 >10.8m/s 时自动顺延低空架次；T-008 已配置自动顺延与补飞规则。', tone: 'violet' },
            ].map((x, i) => (
              <div className="arch-layer" key={i} style={{ '--ac': { amber: '#f5a623', green: '#34dfa0', cyan: '#33ccff', violet: '#9b70ff' }[x.tone], marginBottom: 9 }}>
                <div className="lt" style={{ fontSize: 12.5 }}>{x.t}</div>
                <div className="ld" style={{ fontSize: 11 }}>{x.d}</div>
              </div>
            ))}
          </Panel>
        </div>
      )}

      {tab === 'logs' && (
        <Panel title="执行记录" icon={Activity} sub="按执行时间倒序 · 支持按任务与设备追溯">
          <div className="table-wrap">
            <table className="tbl">
              <thead><tr><th>执行编号</th><th>任务</th><th>时段</th><th>执行设备</th><th>区域</th><th>结果</th><th>状态</th></tr></thead>
              <tbody>
                {EXEC_LOGS.map(l => (
                  <tr key={l.id}>
                    <td className="mono tiny">{l.id}</td>
                    <td className="strong">{l.task}</td>
                    <td className="mono tiny">{l.time}</td>
                    <td className="mono tiny">{l.device}</td>
                    <td className="tiny">{l.area}</td>
                    <td className="tiny" style={{ maxWidth: 300 }}>{l.result}</td>
                    <td>
                      <Tag tone={l.status === 'done' ? 'green' : l.status === 'running' ? 'cyan' : 'red'} dot>
                        {l.status === 'done' ? '已完成' : l.status === 'running' ? '执行中' : '异常'}
                      </Tag>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      )}

      {tab === 'routes' && (
        <Panel title="路线模板" icon={Route} sub={`${ROUTES.length} 条路线 · 与任务计划关联`}
          right={<button className="btn sm" onClick={() => showToast('新建路线：在地图上绘制路径并绑定点位编码（演示）')}><Plus size={12} />新建路线</button>}>
          <div className="table-wrap">
            <table className="tbl">
              <thead><tr><th>路线编号</th><th>路线名称</th><th>类型</th><th>覆盖区域</th><th>里程</th><th>时长</th><th>适配设备</th><th>点位</th><th>站点</th><th>状态</th></tr></thead>
              <tbody>
                {ROUTES.map(r => (
                  <tr key={r.id} className="clickable" onClick={() => setRouteSel(r)}>
                    <td className="mono tiny strong">{r.id}</td>
                    <td className="strong">{r.name}</td>
                    <td><Tag tone={r.type === '巡检' ? 'cyan' : r.type === '清洁' ? 'green' : r.type === '低空' ? 'violet' : r.type === '补能' ? 'amber' : 'neutral'}>{r.type}</Tag></td>
                    <td className="tiny">{r.area}</td>
                    <td className="mono tiny">{r.length}</td>
                    <td className="mono tiny">{r.duration}</td>
                    <td className="tiny">{r.device}</td>
                    <td className="mono tiny">{r.points} 个</td>
                    <td><Tag tone="neutral">{r.station}</Tag></td>
                    <td><Tag tone={r.status === '启用' ? 'green' : 'amber'} dot>{r.status}</Tag></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      )}

      {/* Task detail drawer */}
      <Drawer open={!!sel} onClose={() => setSel(null)}>
        {sel && (
          <>
            <div className="drawer-head">
              <div>
                <h3>{sel.name}</h3>
                <div className="sub">{sel.id} · {sel.type}任务 · 优先级 {sel.priority}</div>
              </div>
              <button className="close-x" onClick={() => setSel(null)}><X size={14} /></button>
            </div>
            <div className="drawer-body">
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <Tag style={{ color: TASK_STATUS[sel.status].color, background: `${TASK_STATUS[sel.status].color}18`, borderColor: `${TASK_STATUS[sel.status].color}44` }} dot>{TASK_STATUS[sel.status].label}</Tag>
                <Tag tone="neutral">{DOMAINS.find(d => d.id === sel.domain)?.name}</Tag>
                <Tag tone="cyan">{sel.freq}</Tag>
              </div>
              <div className="section-label">执行窗口</div>
              <div className="kv-grid">
                <div className="kv"><div className="k">作业时段</div><div className="v mono">{sel.window}</div></div>
                <div className="kv"><div className="k">最近执行</div><div className="v">{sel.lastRun}</div></div>
                <div className="kv"><div className="k">下次执行</div><div className="v">{sel.nextRun}</div></div>
                <div className="kv"><div className="k">关联站点</div><div className="v">{sel.station}</div></div>
                <div className="kv"><div className="k">路线模板</div><div className="v mono">{sel.route}</div></div>
                <div className="kv"><div className="k">当前进度</div><div className="v mono">{sel.progress}%</div></div>
              </div>
              <Progress value={sel.progress} style={{ marginTop: 8 }} />
              <div className="section-label">任务内容</div>
              <div className="tiny" style={{ color: 'var(--text-2)', lineHeight: 1.8 }}>{sel.desc}</div>
              <div className="section-label">执行设备</div>
              {sel.devices.map(id => {
                const d = DEVICES.find(x => x.id === id)
                return (
                  <div className="device-row" key={id} style={{ marginBottom: 6 }}>
                    <img src={`/assets/${d?.image}`} alt="" />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12 }}>{d?.name} <span className="mono tiny muted">{id}</span></div>
                      <div className="tiny muted">{d?.location} · 电量 {d?.battery ?? '—'}%</div>
                    </div>
                    <Tag tone="cyan">{d?.status === 'busy' ? '作业中' : d?.status === 'charging' ? '回充中' : '待命'}</Tag>
                  </div>
                )
              })}
              <div className="section-label">执行链路</div>
              <div className="timeline">
                <div className="tl-item done"><div className="tl-title">任务编排</div><div className="tl-meta">按区域、时段与设备状态自动匹配路线与补能节奏</div></div>
                <div className="tl-item done"><div className="tl-title">下发设备</div><div className="tl-meta">设备接单并校验电量 / 定位 / 地图版本</div></div>
                <div className={`tl-item ${sel.progress > 0 ? 'done' : 'wait'}`}><div className="tl-title">现场作业</div><div className="tl-meta">轨迹、影像与识别结果实时回传</div></div>
                <div className={`tl-item ${sel.progress >= 100 ? 'done' : 'wait'}`}><div className="tl-title">复核归档</div><div className="tl-meta">异常生成工单，按「发现—派单—处置—复核」留痕</div></div>
              </div>
            </div>
            <div className="drawer-foot">
              <button className="btn" onClick={() => { showToast(`已暂停任务 ${sel.id}（演示）`); setSel(null) }}><Pause size={13} />暂停</button>
              <button className="btn" onClick={() => { showToast(`已复制任务 ${sel.id} 为草稿（演示）`); setSel(null) }}><Plus size={13} />复制任务</button>
              <button className="btn primary" onClick={() => { showToast(`已下发 ${sel.id} 立即执行指令（演示）`); setSel(null) }}><Play size={13} />立即执行</button>
            </div>
          </>
        )}
      </Drawer>
    </div>
  )
}

function Sparkle({ size = 13 }) {
  return <TrendingUp size={size} style={{ color: 'var(--cyan)' }} />
}

/* ================= Alarms / Events ================= */
const ROUTING_RULES = [
  { name: '消防通道占用', src: '机器狗 / 视频监控', cond: '严重及以上', to: '物业值守', ch: '企业微信 + 短信', on: true },
  { name: '设备机房温湿度异常', src: '机器狗（设备层）', cond: '连续 2 次超阈值', to: '运维工程师', ch: '工单 + 电话', on: true },
  { name: '充电桩离线', src: '充电桩', cond: '离线 > 3 分钟', to: '能源运维', ch: '自动重连 + 工单', on: true },
  { name: '气象阵风超限', src: '机巢气象站', cond: '> 10.8 m/s', to: '低空运维', ch: '自动顺延架次', on: true },
  { name: '未授权飞行物', src: '属地低空平台', cond: '园区空域', to: '低空平台值守', ch: '平台推送 + 告警', on: true },
  { name: '移动储能 SOH 低阈值', src: 'BMS', cond: '< 88%', to: '能源运维', ch: '提醒 + 年度检测', on: true },
  { name: '地面积水 / 垃圾暴露', src: '机器狗 / 扫洗车', cond: '识别置信度 > 85%', to: '保洁班组', ch: '工单', on: true },
]

export function AlarmsView({ alarms, setAlarms, initialTab = 'alarm', showToast }) {
  const [tab, setTab] = useState(initialTab)
  React.useEffect(() => { setTab(initialTab) }, [initialTab])
  const [sev, setSev] = useState('all')
  const [st, setSt] = useState('all')
  const [selId, setSelId] = useState(null)
  const [auto, setAuto] = useState({
    '夜间巡检异常自动派单': true, '充电桩离线自动重连': true, '气象超限自动顺延架次': true,
    'SOH 低阈值提醒': true, '告警 15 分钟未处置自动升级': false, '重复告警自动合并': true,
  })
  const list = useMemo(() => alarms.filter(a => (sev === 'all' || a.severity === sev) && (st === 'all' || a.status === st)), [alarms, sev, st])
  const sel = alarms.find(a => a.id === selId)
  const cnt = {
    pending: alarms.filter(a => a.status === 'pending').length,
    processing: alarms.filter(a => a.status === 'processing').length,
    resolved: alarms.filter(a => a.status === 'resolved').length,
    ignored: alarms.filter(a => a.status === 'ignored').length,
  }
  const act = (id, status, msg) => {
    setAlarms(as => as.map(a => a.id === id ? { ...a, status, assignee: status === 'resolved' ? (a.assignee === '—' ? '润铭运营' : a.assignee) : a.assignee } : a))
    showToast(msg)
  }

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-title"><BellRing />预警中心 · 发现—派单—处置—复核</div>
          <div className="page-desc">告警中心聚合 AI 识别与设备告警，事件中心配置路由规则与通知渠道，告警自动化按阈值触发派单、顺延与升级。</div>
        </div>
        <div className="page-actions">
          <button className="btn" onClick={() => showToast('已按当前筛选条件导出告警台账 CSV（演示）')}><Download size={13} />导出台账</button>
          <button className="btn primary" onClick={() => showToast('已创建值班交接班记录（演示）')}><Send size={13} />值班交接</button>
        </div>
      </div>

      <div className="grid g4" style={{ marginBottom: 12 }}>
        <KpiCard label="待处理" value={cnt.pending} unit="条" icon={AlertTriangle} foot="包含严重 1 条 · 一般 1 条" glow="rgba(255,107,107,.26)" />
        <KpiCard label="处理中" value={cnt.processing} unit="条" icon={Activity} foot="均已派单至责任人" glow="rgba(245,166,35,.24)" />
        <KpiCard label="已解决" value={cnt.resolved} unit="条" icon={CheckCircle2} foot="今日累计闭环 6 条" glow="rgba(52,223,160,.24)" />
        <KpiCard label="平均处置时长" value="38" unit="分钟" icon={Clock} foot="较上周 -6 分钟" trend="-13.6%" glow="rgba(51,204,255,.24)" />
      </div>

      <div className="tabs">
        {[{ k: 'alarm', l: '告警中心' }, { k: 'event', l: '事件中心' }, { k: 'auto', l: '告警自动化' }].map(t => (
          <button key={t.k} className={`tab ${tab === t.k ? 'active' : ''}`} onClick={() => setTab(t.k)}>{t.l}</button>
        ))}
      </div>

      {tab === 'alarm' && (
        <Panel title="告警列表" icon={Siren} sub={`共 ${list.length} 条`}
          right={<div style={{ display: 'flex', gap: 6 }}>
            <select className="input" value={sev} onChange={e => setSev(e.target.value)}>
              <option value="all">全部级别</option>
              {Object.entries(SEVERITY).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
            <select className="input" value={st} onChange={e => setSt(e.target.value)}>
              <option value="all">全部状态</option>
              {Object.entries(ALARM_STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
          </div>}>
          <div className="table-wrap">
            <table className="tbl">
              <thead><tr><th>时间</th><th>告警标题</th><th>类别</th><th>级别</th><th>来源</th><th>点位</th><th>AI 识别</th><th>状态</th><th>处置人</th><th style={{ textAlign: 'right' }}>操作</th></tr></thead>
              <tbody>
                {list.map(a => (
                  <tr key={a.id} className="clickable" onClick={() => setSelId(a.id)}>
                    <td className="mono tiny">{a.date.slice(5)} {a.time}</td>
                    <td><div className="strong" style={{ fontSize: 12.5 }}>{a.title}</div><div className="tiny muted mono">{a.id}</div></td>
                    <td className="tiny">{a.category}</td>
                    <td><Tag style={{ color: SEVERITY[a.severity].color, background: `${SEVERITY[a.severity].color}18`, borderColor: `${SEVERITY[a.severity].color}44` }} dot>{SEVERITY[a.severity].label}</Tag></td>
                    <td className="tiny mono">{a.source}</td>
                    <td className="tiny">{a.location}</td>
                    <td><Tag tone="cyan">{a.ai}</Tag></td>
                    <td><Tag style={{ color: ALARM_STATUS[a.status].color, background: `${ALARM_STATUS[a.status].color}18`, borderColor: `${ALARM_STATUS[a.status].color}44` }} dot>{ALARM_STATUS[a.status].label}</Tag></td>
                    <td className="tiny">{a.assignee}</td>
                    <td style={{ textAlign: 'right' }}>
                      {a.status === 'pending' && <button className="btn sm primary" onClick={(e) => { e.stopPropagation(); act(a.id, 'processing', `已派单：${a.title}（演示）`) }}><Send size={11} />派单</button>}
                      {a.status === 'processing' && <button className="btn sm" onClick={(e) => { e.stopPropagation(); act(a.id, 'resolved', `已标记解决：${a.title}（演示）`) }}><CheckCircle2 size={11} />解决</button>}
                      {(a.status === 'resolved' || a.status === 'ignored') && <button className="btn sm ghost" onClick={(e) => { e.stopPropagation(); setSelId(a.id) }}><Eye size={11} />详情</button>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      )}

      {tab === 'event' && (
        <div className="grid g21">
          <Panel title="事件路由规则" icon={Radio} sub="告警 → 事件 → 派单 → 通知">
            <div className="table-wrap">
              <table className="tbl">
                <thead><tr><th>事件类型</th><th>触发来源</th><th>触发条件</th><th>派单对象</th><th>通知渠道</th><th>状态</th></tr></thead>
                <tbody>
                  {ROUTING_RULES.map(r => (
                    <tr key={r.name}>
                      <td className="strong">{r.name}</td>
                      <td className="tiny">{r.src}</td>
                      <td className="tiny mono">{r.cond}</td>
                      <td><Tag tone="cyan">{r.to}</Tag></td>
                      <td className="tiny">{r.ch}</td>
                      <td><Tag tone="green" dot>启用</Tag></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
          <Panel title="事件流" icon={Activity} sub="最近 24 小时">
            {alarms.slice(0, 8).map(a => (
              <div className="ops-alarm" key={a.id} style={{ cursor: 'pointer' }} onClick={() => { setTab('alarm'); setSelId(a.id) }}>
                <span className="sev" style={{ background: SEVERITY[a.severity].color, boxShadow: `0 0 8px ${SEVERITY[a.severity].color}` }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="t ellipsis">{a.title}</div>
                  <div className="m ellipsis">{a.source} → {a.assignee === '—' ? '待派单' : a.assignee} · {ALARM_STATUS[a.status].label}</div>
                </div>
                <span className="tm">{a.time}</span>
              </div>
            ))}
          </Panel>
        </div>
      )}

      {tab === 'auto' && (
        <div className="grid g2">
          <Panel title="自动化规则" icon={Zap} sub="按阈值与时段自动执行">
            {Object.entries(auto).map(([k, v]) => (
              <div className="set-row" key={k}>
                <div><div className="set-k">{k}</div><div className="set-d">{{
                  '夜间巡检异常自动派单': '识别到消防通道占用、设备异常等，自动生成工单并派单至责任人',
                  '充电桩离线自动重连': '通信中断超过 3 分钟自动重连并补传订单，失败后转工单',
                  '气象超限自动顺延架次': '屋面阵风或降水超阈值，自动顺延低空架次并通知低空运维',
                  'SOH 低阈值提醒': '移动储能 SOH 低于 88% 时提醒并列入年度上门检测',
                  '告警 15 分钟未处置自动升级': '待处理超过 15 分钟升级至园区运营负责人',
                  '重复告警自动合并': '同点位同类型告警 10 分钟内合并为一条事件',
                }[k]}</div></div>
                <button className={`switch ${v ? 'on' : ''}`} onClick={() => { setAuto(s => ({ ...s, [k]: !s[k] })); showToast(`${k} 已${v ? '关闭' : '开启'}（演示）`) }} />
              </div>
            ))}
          </Panel>
          <Panel title="自动化执行日志" icon={FileText} sub="今日">
            {[
              { t: '14:12', n: '消防通道占用自动派单', r: '成功 · 物业值守', s: 'done' },
              { t: '13:36', n: '重复告警合并（非机动车乱停 ×3）', r: '成功 · 合并为 1 条事件', s: 'done' },
              { t: '10:42', n: '气象阵风超限自动顺延架次', r: '成功 · 10:42 → 11:10', s: 'done' },
              { t: '09:55', n: '充电桩离线自动重连', r: '成功 · A-03 已恢复', s: 'done' },
              { t: '08:30', n: '未授权飞行物推送属地平台', r: '已核实 · 解除', s: 'done' },
            ].map((l, i) => (
              <div className="feed-item" key={i}>
                <div className="feed-icon"><Zap size={13} /></div>
                <div className="feed-main"><div className="feed-title">{l.n}</div><div className="feed-desc">{l.r}</div></div>
                <div className="feed-time">{l.t}</div>
              </div>
            ))}
          </Panel>
        </div>
      )}

      <Drawer open={!!sel} onClose={() => setSelId(null)}>
        {sel && (
          <>
            <div className="drawer-head">
              <div>
                <h3>{sel.title}</h3>
                <div className="sub">{sel.id} · {sel.category} · {sel.date} {sel.time}</div>
              </div>
              <button className="close-x" onClick={() => setSelId(null)}><X size={14} /></button>
            </div>
            <div className="drawer-body">
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
                <Tag style={{ color: SEVERITY[sel.severity].color, background: `${SEVERITY[sel.severity].color}18`, borderColor: `${SEVERITY[sel.severity].color}44` }} dot>{SEVERITY[sel.severity].label}</Tag>
                <Tag style={{ color: ALARM_STATUS[sel.status].color, background: `${ALARM_STATUS[sel.status].color}18`, borderColor: `${ALARM_STATUS[sel.status].color}44` }} dot>{ALARM_STATUS[sel.status].label}</Tag>
                <Tag tone="cyan">AI：{sel.ai}</Tag>
              </div>
              <div className="device-hero" style={{ padding: 10 }}>
                <img src={`/assets/${sel.image}`} alt="" style={{ objectFit: 'cover' }} />
                <div style={{ flex: 1 }}>
                  <div className="tiny muted" style={{ lineHeight: 1.8 }}>
                    来源设备：<span className="mono" style={{ color: 'var(--text)' }}>{sel.source}</span><br />
                    点位：<span style={{ color: 'var(--text)' }}>{sel.location}</span><br />
                    处置人：{sel.assignee}<br />
                    识别方式：{sel.ai}
                  </div>
                </div>
              </div>
              <div className="section-label">事件描述</div>
              <div className="tiny" style={{ color: 'var(--text-2)', lineHeight: 1.8 }}>{sel.desc}</div>
              <div className="section-label">处置链路</div>
              <div className="timeline">
                <div className="tl-item done"><div className="tl-title">发现 · 自动截图与定位</div><div className="tl-meta">{sel.time} · {sel.source} 识别「{sel.ai}」</div></div>
                <div className={`tl-item ${sel.status !== 'pending' ? 'done' : 'wait'}`}><div className="tl-title">派单 · 责任人确认</div><div className="tl-meta">{sel.assignee === '—' ? '待派单' : `已派单至 ${sel.assignee}`}</div></div>
                <div className={`tl-item ${sel.status === 'resolved' ? 'done' : 'wait'}`}><div className="tl-title">处置 · 现场整改</div><div className="tl-meta">{sel.status === 'resolved' ? '现场已整改并上传前后对比' : '待现场处置'}</div></div>
                <div className={`tl-item ${sel.status === 'resolved' ? 'done' : 'wait'}`}><div className="tl-title">复核 · 归档留痕</div><div className="tl-meta">{sel.status === 'resolved' ? '复核通过，纳入巡检报告' : '待复核'}</div></div>
              </div>
            </div>
            <div className="drawer-foot">
              {sel.status === 'pending' && <button className="btn" onClick={() => { act(sel.id, 'ignored', `已忽略告警 ${sel.id}（演示）`); setSelId(null) }}><XCircle size={13} />忽略</button>}
              {sel.status === 'pending' && <button className="btn primary" onClick={() => { act(sel.id, 'processing', `已派单：${sel.title}（演示）`); setSelId(null) }}><Send size={13} />派单处置</button>}
              {sel.status === 'processing' && <button className="btn primary" onClick={() => { act(sel.id, 'resolved', `已标记解决：${sel.title}（演示）`); setSelId(null) }}><CheckCircle2 size={13} />标记解决</button>}
              {(sel.status === 'resolved' || sel.status === 'ignored') && <button className="btn" onClick={() => { showToast('已生成告警处置档案（演示）'); setSelId(null) }}><FileText size={13} />生成档案</button>}
            </div>
          </>
        )}
      </Drawer>
    </div>
  )
}

/* ================= Reports ================= */
export function ReportsView({ showToast }) {
  const [sel, setSel] = useState(REPORTS[0])
  const [type, setType] = useState('全部')
  const types = ['全部', ...new Set(REPORTS.map(r => r.type))]
  const list = REPORTS.filter(r => type === '全部' || r.type === type)
  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-title"><FileText />巡检报告 · 运营成果</div>
          <div className="page-desc">交付巡检影像与异常清单、分析报告、整改前后对比与复查档案；按任务台账、影像抽检记录、响应与维保记录、数据移交清单验收。</div>
        </div>
        <div className="page-actions">
          <button className="btn" onClick={() => showToast('已生成分享链接：/patrol-report/share/rp-20261229 （演示）')}><Share2 size={13} />分享报告</button>
          <button className="btn primary" onClick={() => showToast('已导出 PDF 报告（演示）')}><Download size={13} />导出 PDF</button>
        </div>
      </div>

      <div className="grid g4" style={{ marginBottom: 12 }}>
        <KpiCard label="本月报告" value={REPORTS.length} unit="份" icon={FileText} foot="巡检 / 清洁 / 低空 / 能源 / 专项" glow="rgba(51,204,255,.24)" />
        <KpiCard label="问题闭环率" value="92.6" unit="%" icon={CheckCircle2} foot="本周 54 项 · 闭环 50 项" trend="+3.2%" glow="rgba(52,223,160,.24)" />
        <KpiCard label="影像抽检" value="3,840" unit="张" icon={Eye} foot="可见光 + 红外 · 抽检合格率 98%" glow="rgba(155,112,255,.24)" />
        <KpiCard label="复查档案" value="128" unit="份" icon={ShieldCheck} foot="整改前后对比留痕" glow="rgba(245,166,35,.24)" />
      </div>

      <div className="filters">
        {types.map(t => <button key={t} className={`filter-chip ${type === t ? 'active' : ''}`} onClick={() => setType(t)}>{t}</button>)}
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1.05fr 1.3fr', alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {list.map(r => (
            <div className="report-card" key={r.id} onClick={() => setSel(r)} style={sel?.id === r.id ? { borderColor: 'rgba(51,204,255,.55)', boxShadow: '0 0 24px rgba(51,204,255,.1)' } : undefined}>
              <div className="report-top">
                <Tag tone={r.type.includes('低空') ? 'violet' : r.type.includes('能源') ? 'amber' : r.type.includes('清洁') ? 'green' : 'cyan'}>{r.type}</Tag>
                <span className="tiny muted mono" style={{ marginLeft: 'auto' }}>{r.date}</span>
              </div>
              <div className="report-title">{r.title}</div>
              <div className="report-meta">{r.coverage}</div>
              <div className="report-stats">
                <div><b>{r.issues}</b>发现问题</div>
                <div><b>{r.closed}</b>已闭环</div>
                <div><b>{r.rate}</b>闭环率</div>
              </div>
            </div>
          ))}
        </div>

        <Panel title={sel?.title || '报告详情'} icon={FileText} sub={sel ? `${sel.type} · ${sel.date}` : ''}
          right={<button className="btn sm ghost" onClick={() => showToast('已打开报告预览（演示）')}><Eye size={12} />预览</button>}>
          {sel && (
            <>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', padding: 12, borderRadius: 12, border: '1px solid var(--line)', background: 'rgba(10,18,38,.7)', marginBottom: 4 }}>
                <img src={`/assets/${sel.image}`} alt="" style={{ width: 120, height: 84, objectFit: 'cover', borderRadius: 8, background: 'rgba(255,255,255,.04)' }} />
                <div style={{ flex: 1 }}>
                  <div className="tiny muted">统计周期</div>
                  <div style={{ fontSize: 12.5, marginTop: 3 }}>{sel.period}</div>
                  <div className="tiny muted" style={{ marginTop: 7 }}>编制：{sel.author} · 审核：润铭运营</div>
                </div>
              </div>
              <div className="grid g3" style={{ marginTop: 10 }}>
                <div className="kv"><div className="k">发现问题</div><div className="v mono" style={{ fontSize: 18, fontWeight: 700 }}>{sel.issues}</div></div>
                <div className="kv"><div className="k">已闭环</div><div className="v mono" style={{ fontSize: 18, fontWeight: 700, color: '#34dfa0' }}>{sel.closed}</div></div>
                <div className="kv"><div className="k">闭环率</div><div className="v mono" style={{ fontSize: 18, fontWeight: 700, color: '#33ccff' }}>{sel.rate}</div></div>
              </div>
              <div className="section-label">核心结论</div>
              <div className="tiny" style={{ color: 'var(--text-2)', lineHeight: 1.85 }}>{sel.summary}</div>
              <div className="section-label">亮点与核查记录</div>
              {sel.highlights.map((h, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', marginBottom: 6 }}>
                  <CheckCircle2 size={13} style={{ color: 'var(--green)', marginTop: 2, flex: '0 0 13px' }} />
                  <span className="tiny" style={{ color: 'var(--text-2)', lineHeight: 1.7 }}>{h}</span>
                </div>
              ))}
              <div className="section-label">交付物</div>
              <div className="chips">
                {['巡检影像与异常清单', '分析报告 PDF', '整改前后对比', '复查档案', '数据移交清单'].map(x => <Tag key={x} tone="neutral">{x}</Tag>)}
              </div>
            </>
          )}
        </Panel>
      </div>
    </div>
  )
}
