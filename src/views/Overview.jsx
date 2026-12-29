import React, { useEffect, useMemo, useState } from 'react'
import {
  Activity, AlertTriangle, ArrowUpRight, BatteryCharging, BellRing, Bot, CalendarClock, CheckCircle2,
  ChevronRight, Clock, CloudSun, Cpu, Droplets, Gauge, LayoutDashboard, MapPin, MonitorPlay, Plane,
  RefreshCw, Route, ShieldCheck, Siren, Sparkles, Sun, TrendingUp, Wind, Zap, Building2, Wrench,
} from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar, Cell } from 'recharts'
import { CampusMap, KpiCard, Panel, Progress, Tag, Ring, DeviceStatus, BatteryBar, ScheduleRow, hoursFromWindow } from '../components.jsx'
import { DEVICES, TASKS, ALARMS, SEVERITY, ALARM_STATUS, TASK_STATUS, STATIONS, DOMAINS, ENERGY, PROJECT, BRAND, LOW_ALTITUDE } from '../data.js'

const chartTip = { background: '#0a1428', border: '1px solid rgba(133,166,255,.3)', borderRadius: 8, fontSize: 11, color: '#eef3ff' }

export function Dashboard({ onSelectDevice, onSelectStation, onNavigate, showToast }) {
  const [refreshing, setRefreshing] = useState(false)
  const onlineCount = DEVICES.filter(d => d.online).length
  const busyCount = DEVICES.filter(d => d.status === 'busy').length
  const pendingAlarms = ALARMS.filter(a => a.status === 'pending' || a.status === 'processing')
  const runningTasks = TASKS.filter(t => t.status === 'running')
  const nextTasks = TASKS.filter(t => t.status === 'pending' || t.status === 'paused').slice(0, 4)
  const doRefresh = () => {
    setRefreshing(true)
    setTimeout(() => { setRefreshing(false); showToast?.('运行数据已刷新（演示）') }, 600)
  }
  const catStats = useMemo(() => {
    const map = {}
    DEVICES.forEach(d => { map[d.category] = (map[d.category] || 0) + 1 })
    return Object.entries(map).map(([name, count]) => ({ name, count }))
  }, [])
  const trend = useMemo(() => [42, 39, 46, 48, 41, 44, 46], [])
  const maxCat = Math.max(...catStats.map(c => c.count))

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-title"><LayoutDashboard />首页 · 园区运行总览</div>
          <div className="page-desc">南太湖CBD智能体枢纽运行态势：一个平台覆盖四大场景域，设备、任务、告警与能源一屏统管。</div>
        </div>
        <div className="page-actions">
          <span className="tag neutral"><CalendarClock size={11} />2026-12-29 星期二</span>
          <button className="btn" onClick={doRefresh}><RefreshCw size={13} className={refreshing ? 'spin' : ''} />刷新数据</button>
          <button className="btn primary" onClick={() => onNavigate('ops')}><MonitorPlay size={13} />进入运营大屏</button>
        </div>
      </div>

      <div className="ticker">
        <span className="ticker-label"><Siren size={13} />严重告警</span>
        <div className="ticker-track">
          <div className="ticker-inner">
            {[0, 1].map(rep => (
              <React.Fragment key={rep}>
                <span><b>15:21</b> 设备机房温湿度异常 · B1 配电房 · 处理中</span>
                <span><b>14:12</b> 消防通道杂物占用 · B1 消防通道 3 号门 · 待处理</span>
                <span><b>10:42</b> 屋面气象站阵风超限 · 低空架次已顺延</span>
                <span><b>15:47</b> 园区东入口机动车违停 · 现场核实中</span>
              </React.Fragment>
            ))}
          </div>
        </div>
        <button className="btn sm ghost" onClick={() => onNavigate('alarms')}>全部告警<ChevronRight size={12} /></button>
      </div>

      <div className="hero-strip">
        <div className="hero-card">
          <img src="/assets/cbd-hero.png" alt="南太湖CBD" />
          <div className="veil" />
          <div className="hero-inner">
            <div>
              <div className="hero-kicker">NANTAIHU CBD · CITY AGENT HUB</div>
              <div className="hero-title">南太湖CBD智能体枢纽<small>静态交通 · 园区室内外 · 公共服务节点 · 低空与末端物流</small></div>
            </div>
            <div className="hero-meta">
              <div><b>170 万㎡</b>总建筑面积</div>
              <div><b>4 大</b>场景域</div>
              <div><b>5 处</b>驿站节点 P1–P5</div>
              <div><b>318 m</b>湖笔主地标</div>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 12 }}>
          <KpiCard label="接入设备 · 在线率" value={`${onlineCount}/${DEVICES.length}`} unit={`${((onlineCount / DEVICES.length) * 100).toFixed(1)}%`} icon={Cpu}
            foot={`作业中 ${busyCount} 台 · 回充/补能 4 台`} trend="+2 台" glow="rgba(51,204,255,.26)" />
          <KpiCard label="今日调度任务" value="46" unit="项" icon={Route}
            foot="执行中 8 · 已完成 31 · 待执行 7" trend="+9.5%" glow="rgba(85,121,255,.26)" />
          <KpiCard label="待处置告警" value={pendingAlarms.length} unit="条" icon={AlertTriangle}
            foot="严重 2 · 一般 2 · 提示 3" trend="较昨日 -3" trendTone="down" glow="rgba(255,107,107,.24)" />
          <KpiCard label="事件闭环率" value="96.8" unit="%" icon={CheckCircle2}
            foot="平均处置时长 38 分钟" trend="+1.6%" glow="rgba(52,223,160,.24)" />
        </div>
      </div>

      <div className="grid g21" style={{ marginBottom: 12 }}>
        <Panel className="map-panel" title="园区空间运行一张图" icon={MapPin} sub="P1–P5 站点 · 编队实时位置 · 告警点位"
          right={<div className="map-legend">
            <span className="legend-item"><i style={{ background: '#f5a623' }} />A 服务驿站</span>
            <span className="legend-item"><i style={{ background: '#33ccff' }} />B 补给驿站</span>
            <span className="legend-item"><i style={{ background: '#9b70ff' }} />C 低空驿站</span>
          </div>}>
          <CampusMap onSelectStation={onSelectStation} />
          <div className="map-foot">
            <span>示意图仅表达园区功能分区与点位关系，不作为地理测绘依据</span>
            <span className="mono">LIVE · 3s 刷新</span>
          </div>
        </Panel>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Panel title="今日任务执行" icon={Activity} sub={`${runningTasks.length} 项执行中`}
            right={<button className="btn sm ghost" onClick={() => onNavigate('tasks')}>任务中心<ChevronRight size={12} /></button>}>
            {runningTasks.slice(0, 5).map(t => (
              <div className="task-mini" key={t.id}>
                <div className="task-mini-top">
                  <span className="strong ellipsis" style={{ maxWidth: 190 }}>{t.name}</span>
                  <span className="mono tiny muted">{t.progress}%</span>
                </div>
                <Progress value={t.progress} tone={t.type === '补能' || t.type === '驿站' ? 'amber' : ''} />
                <div className="tiny muted" style={{ marginTop: 4 }}>{t.window} · {t.route} · {t.devices.length} 台设备</div>
              </div>
            ))}
          </Panel>

          <Panel title="实时事件" icon={BellRing} sub="按时间倒序"
            right={<span className="live-dot"><i />LIVE</span>}>
            <div className="feed">
              {ALARMS.slice(0, 6).map(a => (
                <div className="feed-item" key={a.id}>
                  <div className="feed-icon" style={{ background: `${SEVERITY[a.severity].color}18`, color: SEVERITY[a.severity].color }}>
                    {a.category === '低空安全' || a.category === '低空巡查' ? <Plane size={13} /> : a.category === '能源告警' ? <Zap size={13} /> : <AlertTriangle size={13} />}
                  </div>
                  <div className="feed-main">
                    <div className="feed-title">{a.title}
                      <Tag style={{ color: SEVERITY[a.severity].color, background: `${SEVERITY[a.severity].color}14`, borderColor: `${SEVERITY[a.severity].color}33` }}>{SEVERITY[a.severity].label}</Tag>
                    </div>
                    <div className="feed-desc">{a.location} · {a.source}</div>
                  </div>
                  <div className="feed-time">{a.time}</div>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>

      <div className="section-label" style={{ marginTop: 4 }}>四大场景域 · 按需组合配置</div>
      <div className="domain-cards" style={{ marginBottom: 12 }}>
        {DOMAINS.map(d => {
          const count = DEVICES.filter(x => x.domain === d.id).length
          const taskCount = TASKS.filter(t => t.domain === d.id).length
          return (
            <div className="domain-card" key={d.id} style={{ '--dc': d.color }} onClick={() => onNavigate('devices')}>
              <div className="domain-num">SCENE {d.id}</div>
              <div className="domain-name">{d.name}</div>
              <div className="domain-desc">{d.desc}</div>
              <div className="domain-foot">
                <span><b>{count}</b> 台设备</span><span><b>{taskCount}</b> 项任务</span>
                <span style={{ marginLeft: 'auto', color: d.color }}>查看设备 →</span>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid g3">
        <Panel title="设备在线与分类" icon={Gauge} sub={`${DEVICES.length} 项接入`}>
          <div className="ring-wrap" style={{ marginBottom: 8 }}>
            <Ring value={Math.round(onlineCount / DEVICES.length * 100)} label={`${Math.round(onlineCount / DEVICES.length * 100)}%`} sub="在线率" />
            <div style={{ flex: 1 }}>
              {catStats.slice(0, 5).map((c, i) => (
                <div className="bar-row" key={c.name}>
                  <span className="nm">{c.name}</span>
                  <span className="bar"><i style={{ width: `${c.count / maxCat * 100}%`, background: ['#33ccff', '#34dfa0', '#f5a623', '#9b70ff', '#5579ff'][i % 5] }} /></span>
                  <span className="val">{c.count} 项</span>
                </div>
              ))}
            </div>
          </div>
          <div className="tiny muted">离线设备：RM-POL-02 低空走廊智慧灯杆 · 计划 17:30 完成检修</div>
        </Panel>

        <Panel title="能源与补能" icon={BatteryCharging} sub="今日 24h 负荷（kW）"
          right={<button className="btn sm ghost" onClick={() => onNavigate('energy')}>详情<ChevronRight size={12} /></button>}>
          <div style={{ height: 112 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ENERGY.curve} margin={{ top: 6, right: 4, left: -26, bottom: 0 }}>
                <defs>
                  <linearGradient id="loadG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#33ccff" stopOpacity={0.45} /><stop offset="1" stopColor="#33ccff" stopOpacity={0.02} /></linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(133,166,255,.08)" vertical={false} />
                <XAxis dataKey="h" tick={{ fill: '#64769c', fontSize: 9 }} axisLine={false} tickLine={false} interval={5} />
                <YAxis tick={{ fill: '#64769c', fontSize: 9 }} axisLine={false} tickLine={false} width={40} />
                <Tooltip contentStyle={chartTip} formatter={(v) => [`${v} kW`, '园区负荷']} labelFormatter={(l) => `${l}:00`} />
                <Area type="monotone" dataKey="load" stroke="#33ccff" strokeWidth={2} fill="url(#loadG)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', gap: 14, marginTop: 6 }}>
            <div><div className="tiny muted">今日充电量</div><div className="mono" style={{ fontSize: 17, fontWeight: 700 }}>4,286 <small className="tiny muted">kWh</small></div></div>
            <div><div className="tiny muted">削峰填谷节省</div><div className="mono" style={{ fontSize: 17, fontWeight: 700, color: '#34dfa0' }}>¥3,240</div></div>
            <div><div className="tiny muted">储能放电</div><div className="mono" style={{ fontSize: 17, fontWeight: 700 }}>1,120 <small className="tiny muted">kWh</small></div></div>
          </div>
        </Panel>

        <Panel title="夜间低峰作业窗口" icon={Clock} sub="错峰排班 · 22:00–06:00"
          right={<button className="btn sm ghost" onClick={() => onNavigate('tasks')}>排班<ChevronRight size={12} /></button>}>
          <div className="tiny muted" style={{ marginBottom: 6, display: 'flex', justifyContent: 'space-between' }}>
            <span>00</span><span>06</span><span>12</span><span>18</span><span>23</span>
          </div>
          <ScheduleRow label="地库巡检 T-001" hours={hoursFromWindow('22:00–05:00')} color="#33ccff" />
          <ScheduleRow label="地库扫洗 T-002" hours={hoursFromWindow('00:30–04:30')} color="#34dfa0" />
          <ScheduleRow label="道路清扫 T-003" hours={hoursFromWindow('05:00–07:00')} color="#34dfa0" />
          <ScheduleRow label="大堂洗扫 T-005" hours={hoursFromWindow('20:00–23:00')} color="#34dfa0" />
          <ScheduleRow label="充电削峰 T-011" hours={hoursFromWindow('23:00–06:00')} color="#f5a623" />
          <div className="tiny muted" style={{ marginTop: 8, lineHeight: 1.7 }}>
            <Tag tone="amber" style={{ marginRight: 6 }}>提示</Tag>T-001 与 T-002 在 B1 同层重叠 3.5h，已按路线分区错峰，建议扫洗起步顺延 15 分钟。
          </div>
        </Panel>
      </div>
    </div>
  )
}

/* ================= Ops big screen ================= */
export function OpsScreen({ onSelectStation, onSelectDevice }) {
  const [now, setNow] = useState(new Date())
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t) }, [])
  const online = DEVICES.filter(d => d.online).length
  const pending = ALARMS.filter(a => a.status === 'pending' || a.status === 'processing')
  const clamp = (n) => (n < 10 ? `0${n}` : `${n}`)
  const clock = `${clamp(now.getHours())}:${clamp(now.getMinutes())}:${clamp(now.getSeconds())}`
  const bars = [
    { name: '巡检', v: 14, c: '#33ccff' }, { name: '清洁', v: 12, c: '#34dfa0' }, { name: '迎宾', v: 6, c: '#f5a623' },
    { name: '补能', v: 8, c: '#ff8a5b' }, { name: '低空', v: 7, c: '#9b70ff' }, { name: '物流', v: 5, c: '#5579ff' },
  ]
  const maxBar = Math.max(...bars.map(b => b.v))
  return (
    <div className="ops">
      <div className="ops-head">
        <div>
          <div className="ops-title">南太湖CBD · 城市智能体运营中心</div>
          <div className="ops-sub">CITY AGENT OPERATION CENTER / {BRAND.subtitle}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="ops-clock">{clock}</div>
          <div className="tiny muted" style={{ marginTop: 2 }}>2026-12-29 星期二 · 晴 6℃ · 夜间作业窗口 22:00–06:00</div>
        </div>
      </div>

      <div className="ops-grid">
        {/* left col */}
        <div className="ops-col">
          <Panel title="设备在线率" icon={Cpu}>
            <div className="ring-wrap" style={{ justifyContent: 'space-between' }}>
              <Ring value={Math.round(online / DEVICES.length * 100)} size={92} label={`${Math.round(online / DEVICES.length * 100)}%`} sub="在线率" />
              <div style={{ flex: 1, paddingLeft: 6 }}>
                <div className="ops-big-num"><b style={{ color: '#eaf7ff' }}>{DEVICES.length}</b><span className="tiny muted">项接入设备</span></div>
                <div className="tiny muted" style={{ marginTop: 5, lineHeight: 1.8 }}>
                  作业中 <b style={{ color: '#33ccff' }}>{DEVICES.filter(d => d.status === 'busy').length}</b> 项<br />
                  回充 / 补能 <b style={{ color: '#f5a623' }}>{DEVICES.filter(d => d.status === 'charging').length}</b> 项<br />
                  离线 <b style={{ color: '#ff6b6b' }}>1</b> 项
                </div>
              </div>
            </div>
            <div style={{ marginTop: 8 }}>
              {[{ l: '巡检机器狗', v: 96 }, { l: '扫洗清洁', v: 100 }, { l: '迎宾讲解', v: 100 }, { l: '低空装备', v: 94 }].map(x => (
                <div className="bar-row" key={x.l}><span className="nm">{x.l}</span><span className="bar"><i style={{ width: `${x.v}%`, background: 'linear-gradient(90deg,#2b8fff,#33ccff)' }} /></span><span className="val">{x.v}%</span></div>
              ))}
            </div>
          </Panel>

          <Panel title="事件与告警" icon={BellRing} sub={`${pending.length} 条未闭环`}>
            {pending.slice(0, 5).map(a => (
              <div className="ops-alarm" key={a.id}>
                <span className="sev" style={{ background: SEVERITY[a.severity].color, boxShadow: `0 0 8px ${SEVERITY[a.severity].color}` }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="t ellipsis">{a.title}</div>
                  <div className="m ellipsis">{a.location} · {ALARM_STATUS[a.status].label}</div>
                </div>
                <span className="tm">{a.time}</span>
              </div>
            ))}
          </Panel>

          <Panel title="驿站节点" icon={MapPin}>
            {STATIONS.map(s => (
              <div key={s.id} className="bar-row" style={{ cursor: 'pointer' }} onClick={() => onSelectStation?.(s)}>
                <span className="nm"><b className="mono" style={{ color: { A: '#f5a623', B: '#33ccff', C: '#9b70ff' }[s.type] }}>{s.code}</b> {s.typeName}</span>
                <span className="bar"><i style={{ width: s.id === 'P5' ? '72%' : '94%', background: { A: '#f5a623', B: '#33ccff', C: '#9b70ff' }[s.type] }} /></span>
                <span className="val">{s.id === 'P5' ? '试运行' : '运行中'}</span>
              </div>
            ))}
          </Panel>
        </div>

        {/* center col */}
        <div className="ops-col">
          <div className="ops-stat-row" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
            {[
              { l: '今日任务', v: 46, u: '项', c: '#33ccff' },
              { l: '巡检里程', v: '42.6', u: 'km', c: '#34dfa0' },
              { l: '清洁覆盖', v: '18.6', u: '万㎡', c: '#f5a623' },
              { l: '补能电量', v: '4,286', u: 'kWh', c: '#ff8a5b' },
              { l: '低空架次', v: 126, u: '本月', c: '#9b70ff' },
            ].map(k => (
              <div className="ops-stat" key={k.l}>
                <b style={{ color: k.c }}>{k.v}<small style={{ fontSize: 10, fontWeight: 500, color: 'var(--muted)', marginLeft: 3 }}>{k.u}</small></b>
                <span>{k.l}</span>
              </div>
            ))}
          </div>
          <Panel className="map-panel" title="园区智能体协同态势" icon={MapPin} sub="多设备接入 · 任务编排 · 状态可视">
            <CampusMap height={400} onSelectStation={onSelectStation} showToolbar={false} />
          </Panel>
          <div className="grid g2">
            <Panel title="任务类型分布" icon={Route} sub="今日 46 项">
              {bars.map(b => (
                <div className="bar-row" key={b.name}><span className="nm">{b.name}</span><span className="bar"><i style={{ width: `${b.v / maxBar * 100}%`, background: b.c, boxShadow: `0 0 8px ${b.c}66` }} /></span><span className="val">{b.v} 项</span></div>
              ))}
            </Panel>
            <Panel title="重点任务进度" icon={Activity} sub="执行中">
              {TASKS.filter(t => t.status === 'running').slice(0, 6).map(t => (
                <div className="task-mini" key={t.id}>
                  <div className="task-mini-top"><span className="ellipsis" style={{ maxWidth: 210 }}>{t.name}</span><span className="mono tiny" style={{ color: '#7fdcff' }}>{t.progress}%</span></div>
                  <Progress value={t.progress} tone={t.domain === '04' ? 'amber' : ''} />
                </div>
              ))}
            </Panel>
          </div>
        </div>

        {/* right col */}
        <div className="ops-col">
          <Panel title="能源微网" icon={Zap} sub="24h 负荷与储能">
            <div style={{ height: 92 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ENERGY.curve} margin={{ top: 4, right: 0, left: -30, bottom: 0 }}>
                  <XAxis dataKey="h" tick={{ fill: '#64769c', fontSize: 8 }} axisLine={false} tickLine={false} interval={5} />
                  <YAxis tick={{ fill: '#64769c', fontSize: 8 }} axisLine={false} tickLine={false} width={34} />
                  <Tooltip contentStyle={chartTip} formatter={(v) => [`${v} kW`, '负荷']} labelFormatter={(l) => `${l}:00`} />
                  <Bar dataKey="load" radius={[2, 2, 0, 0]}>
                    {ENERGY.curve.map((d, i) => <Cell key={i} fill={d.storage < 0 ? '#f5a623' : '#33ccff'} opacity={0.85} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="ops-stat-row" style={{ marginTop: 6 }}>
              <div className="ops-stat"><b style={{ fontSize: 18 }}>4,286</b><span>充电 kWh</span></div>
              <div className="ops-stat"><b style={{ fontSize: 18, color: '#34dfa0' }}>72%</b><span>谷电占比</span></div>
              <div className="ops-stat"><b style={{ fontSize: 18, color: '#f5a623' }}>¥3,240</b><span>节省电费</span></div>
            </div>
          </Panel>

          <Panel title="低空「一网统飞」" icon={Plane} sub="本月运行">
            {LOW_ALTITUDE.fleet.map(f => (
              <div className="ops-alarm" key={f.id}>
                <span className="sev" style={{ background: '#9b70ff', boxShadow: '0 0 8px #9b70ff' }} />
                <div style={{ flex: 1 }}>
                  <div className="t mono">{f.id}</div>
                  <div className="m">{f.role} · {f.status}</div>
                </div>
                <Tag tone="violet">电量 {f.battery}%</Tag>
              </div>
            ))}
            <div className="ops-stat-row" style={{ marginTop: 8 }}>
              <div className="ops-stat"><b style={{ fontSize: 18, color: '#c3a8ff' }}>126</b><span>飞行架次</span></div>
              <div className="ops-stat"><b style={{ fontSize: 18 }}>3,840</b><span>采集影像</span></div>
              <div className="ops-stat"><b style={{ fontSize: 18, color: '#34dfa0' }}>34%</b><span>跨部门复用</span></div>
            </div>
          </Panel>

          <Panel title="服务与补能效率" icon={BatteryCharging}>
            <div className="bar-row"><span className="nm">事件闭环率</span><span className="bar"><i style={{ width: '96.8%', background: '#34dfa0' }} /></span><span className="val">96.8%</span></div>
            <div className="bar-row"><span className="nm">设备在线率</span><span className="bar"><i style={{ width: '97.1%', background: '#33ccff' }} /></span><span className="val">97.1%</span></div>
            <div className="bar-row"><span className="nm">任务准点率</span><span className="bar"><i style={{ width: '98.4%', background: '#f5a623' }} /></span><span className="val">98.4%</span></div>
            <div className="bar-row"><span className="nm">清洁复核合格</span><span className="bar"><i style={{ width: '98.2%', background: '#9b70ff' }} /></span><span className="val">98.2%</span></div>
            <div className="tiny muted" style={{ marginTop: 6, lineHeight: 1.7 }}>平均处置 38 分钟 · 迎宾今日接待 316 人次 · 零售出单最快 15 秒</div>
          </Panel>
        </div>
      </div>
    </div>
  )
}
