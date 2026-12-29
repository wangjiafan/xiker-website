import React, { useMemo, useState } from 'react'
import {
  Cpu, MapPin, Search, Download, Filter, RefreshCw, ChevronRight, Play, Pause, BatteryCharging,
  Layers, Plus, Settings2, Eye, Navigation, ShieldCheck, Wrench, Radio, Share2, Crosshair, List,
} from 'lucide-react'
import { CampusMap, DeviceStatus, BatteryBar, DeviceDrawer, StationDrawer, Panel, Tag, KpiCard, Progress } from '../components.jsx'
import { DEVICES, CATEGORIES, DOMAINS, STATIONS, STATUS_META, TASKS, PHASES, CHECKS } from '../data.js'

export function DevicesView({ selectedDevice, setSelectedDevice, showToast }) {
  const [cat, setCat] = useState('all')
  const [domain, setDomain] = useState('all')
  const [station, setStation] = useState('all')
  const [kw, setKw] = useState('')
  const [statusF, setStatusF] = useState('all')

  const list = useMemo(() => DEVICES.filter(d =>
    (cat === 'all' || d.category === cat) &&
    (domain === 'all' || d.domain === domain) &&
    (station === 'all' || d.station === station) &&
    (statusF === 'all' || d.status === statusF) &&
    (!kw || d.name.includes(kw) || d.id.toLowerCase().includes(kw.toLowerCase()) || d.task.includes(kw) || d.location.includes(kw))
  ), [cat, domain, station, statusF, kw])

  const online = DEVICES.filter(d => d.online).length
  const busy = DEVICES.filter(d => d.status === 'busy').length
  const charging = DEVICES.filter(d => d.status === 'charging').length

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-title"><Cpu />设备管理 · 一设备一编码</div>
          <div className="page-desc">统一编码管理巡检车、环卫设备、轮足机器人、清洁机器人、充电设施、移动储能、无人物流车、驿站终端与智慧灯杆；按统一编码关联点位。</div>
        </div>
        <div className="page-actions">
          <button className="btn" onClick={() => showToast('已按当前筛选条件导出设备台账 CSV（演示）')}><Download size={13} />导出设备台账</button>
          <button className="btn primary" onClick={() => showToast('设备接入向导：支持 MQTT / OCPP 1.6J / GB28181 / RTK（演示）')}><Plus size={13} />接入新设备</button>
        </div>
      </div>

      <div className="grid g4" style={{ marginBottom: 12 }}>
        <KpiCard label="接入设备" value={DEVICES.length} unit="项" icon={Cpu} foot="覆盖 4 大场景域 · 8 个设备类别" glow="rgba(51,204,255,.24)" />
        <KpiCard label="在线设备" value={online} unit={`/ ${DEVICES.length}`} icon={Radio} foot={`在线率 ${(online / DEVICES.length * 100).toFixed(1)}%`} trend="+2" glow="rgba(52,223,160,.24)" />
        <KpiCard label="作业中" value={busy} unit="台" icon={Play} foot="巡检 / 清洁 / 配送 / 补能编队" glow="rgba(85,121,255,.24)" />
        <KpiCard label="回充 / 补能" value={charging} unit="台" icon={BatteryCharging} foot="P2 / P3 / P4 驿站补能位" glow="rgba(245,166,35,.24)" />
      </div>

      <Panel
        title="设备台账"
        icon={List}
        sub={`共 ${list.length} 项`}
        right={<button className="btn sm ghost" onClick={() => { setCat('all'); setDomain('all'); setStation('all'); setStatusF('all'); setKw('') }}><RefreshCw size={12} />重置筛选</button>}
      >
        <div className="filters">
          {CATEGORIES.map(c => (
            <button key={c.id} className={`filter-chip ${cat === c.id ? 'active' : ''}`} onClick={() => setCat(c.id)}>{c.name}</button>
          ))}
        </div>
        <div className="filters">
          <div className="search-input" style={{ minWidth: 240 }}>
            <Search size={13} />
            <input value={kw} onChange={e => setKw(e.target.value)} placeholder="搜索设备名称 / 编号 / 任务 / 位置" />
          </div>
          <select className="input" value={domain} onChange={e => setDomain(e.target.value)}>
            <option value="all">全部场景域</option>
            {DOMAINS.map(d => <option key={d.id} value={d.id}>{d.id} {d.name}</option>)}
          </select>
          <select className="input" value={station} onChange={e => setStation(e.target.value)}>
            <option value="all">全部站点</option>
            {STATIONS.map(s => <option key={s.id} value={s.id}>{s.id} {s.typeName}</option>)}
          </select>
          <select className="input" value={statusF} onChange={e => setStatusF(e.target.value)}>
            <option value="all">全部状态</option>
            {Object.entries(STATUS_META).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </div>

        <div className="table-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>设备</th><th>类别</th><th>场景域</th><th>站点</th><th>状态</th><th>电量</th>
                <th>当前任务 / 位置</th><th>今日在线</th><th style={{ textAlign: 'right' }}>操作</th>
              </tr>
            </thead>
            <tbody>
              {list.map(d => (
                <tr key={d.id} className="clickable" onClick={() => setSelectedDevice(d)}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                      <div className="dev-thumb"><img src={`/assets/${d.image}`} alt="" /></div>
                      <div>
                        <div className="strong" style={{ fontSize: 12.5 }}>{d.name}</div>
                        <div className="tiny muted mono">{d.id} · {d.model}</div>
                      </div>
                    </div>
                  </td>
                  <td>{d.category}</td>
                  <td><span className="mono tiny" style={{ color: DOMAINS.find(x => x.id === d.domain)?.color }}>{d.domain}</span> <span className="tiny">{DOMAINS.find(x => x.id === d.domain)?.short}</span></td>
                  <td><Tag tone="neutral">{d.station}</Tag></td>
                  <td><DeviceStatus status={d.status} /></td>
                  <td><BatteryBar value={d.battery} /></td>
                  <td>
                    <div style={{ fontSize: 12 }}>{d.task}</div>
                    <div className="tiny muted">{d.location}</div>
                  </td>
                  <td className="mono">{d.hours}h</td>
                  <td style={{ textAlign: 'right' }}>
                    <button className="btn sm" onClick={(e) => { e.stopPropagation(); setSelectedDevice(d) }}><Settings2 size={12} />控制</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {list.length === 0 && <div className="tiny muted" style={{ padding: '26px 0', textAlign: 'center' }}>没有符合筛选条件的设备</div>}
        </div>
      </Panel>
    </div>
  )
}

export function StationsView({ selectedStation, setSelectedStation, showToast }) {
  const [layers, setLayers] = useState({ patrol: true, clean: true, energy: true, air: true, alarm: true })
  const toggle = (k) => setLayers(l => ({ ...l, [k]: !l[k] }))
  const [tab, setTab] = useState('overview')

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-title"><MapPin />站点管理 · 一脑三站多节点</div>
          <div className="page-desc">P1–P5 点位组合：A 服务驿站（P1 旗舰站 / P2 大堂分舱）、B 补给驿站（P3 地库站 / P4 室外站）、C 低空驿站（P5 屋面站）。点位清单以园区确认的空间条件为准。</div>
        </div>
        <div className="page-actions">
          <button className="btn" onClick={() => showToast('已导出 P1–P5 点位清单（演示）')}><Download size={13} />导出点位清单</button>
          <button className="btn primary" onClick={() => showToast('新增点位需先完成空间条件、合规边界、运营口径三项核查（演示）')}><Plus size={13} />新增点位</button>
        </div>
      </div>

      <div className="station-cards" style={{ marginBottom: 12 }}>
        {STATIONS.map(s => {
          const color = { A: '#f5a623', B: '#33ccff', C: '#9b70ff' }[s.type]
          return (
            <div className="station-card" key={s.id} onClick={() => setSelectedStation(s)}>
              <div className="pic">
                <img src={`/assets/${s.image}`} alt="" />
                <span className="code">{s.code}</span>
                <span className="type">{s.type} {s.typeName}</span>
              </div>
              <div className="info">
                <div className="nm">{s.name}</div>
                <div className="pos">{s.position}</div>
                <div className="meta">
                  <Tag style={{ color, background: `${color}18`, borderColor: `${color}44` }}>{s.area}</Tag>
                  <Tag tone={s.status === '运行中' ? 'green' : 'violet'} dot>{s.status}</Tag>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="tabs">
        <button className={`tab ${tab === 'overview' ? 'active' : ''}`} onClick={() => setTab('overview')}>站点分布与地图</button>
        <button className={`tab ${tab === 'detail' ? 'active' : ''}`} onClick={() => setTab('detail')}>点位配置清单</button>
        <button className={`tab ${tab === 'phase' ? 'active' : ''}`} onClick={() => setTab('phase')}>实施节奏与核查</button>
      </div>

      {tab === 'overview' && (
        <div className="grid g21">
          <Panel title="园区点位分布图" icon={Crosshair} sub="可切换图层 · 点击站点查看档案"
            right={<div className="tiny muted mono">P1–P5 · 5 处</div>}>
            <CampusMap showToolbar layers={layers} onToggleLayer={toggle} onSelectStation={setSelectedStation} />
            <div className="map-foot">
              <span>图层：巡检路线 / 清洁路线 / 补能物流 / 低空航线 / 告警点位</span>
              <span className="mono">SCHEMATIC · NOT FOR SURVEY</span>
            </div>
          </Panel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Panel title="驿站体系" icon={Layers} sub="一脑 · 三站 · 多节点 · 两张网">
              {[
                { t: 'A 服务驿站', c: '#f5a623', d: '面向人的零售、便民与导览引流；旗舰 60–120㎡ / 大堂分舱 5–15㎡', pts: 'P1 · P2' },
                { t: 'B 补给驿站', c: '#33ccff', d: '机器人回充、换电、加水排污与备件值守；地库 30–50㎡ / 室外 20–40㎡', pts: 'P3 · P4' },
                { t: 'C 低空驿站', c: '#9b70ff', d: '屋面机巢、起降坪、接驳柜与电池防爆存储', pts: 'P5' },
              ].map(x => (
                <div className="arch-layer" key={x.t} style={{ '--ac': x.c, marginBottom: 8, padding: '9px 12px 9px 14px' }}>
                  <div className="lt" style={{ fontSize: 12 }}>{x.t}<span className="tiny mono" style={{ marginLeft: 'auto', color: x.c }}>{x.pts}</span></div>
                  <div className="ld" style={{ fontSize: 10.5 }}>{x.d}</div>
                </div>
              ))}
            </Panel>
            <Panel title="点位速览" icon={List}>
              <table className="tbl">
                <thead><tr><th>点位</th><th>类型</th><th>面积</th><th>状态</th></tr></thead>
                <tbody>
                  {STATIONS.map(s => (
                    <tr key={s.id} className="clickable" onClick={() => setSelectedStation(s)}>
                      <td className="mono" style={{ color: { A: '#f5a623', B: '#33ccff', C: '#9b70ff' }[s.type], fontWeight: 700 }}>{s.code}</td>
                      <td>{s.name}</td>
                      <td className="tiny">{s.area}</td>
                      <td><Tag tone={s.status === '运行中' ? 'green' : 'violet'} dot>{s.status}</Tag></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Panel>
          </div>
        </div>
      )}

      {tab === 'detail' && (
        <Panel title="P1–P5 点位配置清单" icon={List} sub="功能 · 面积 · 在场设备">
          <div className="table-wrap">
            <table className="tbl">
              <thead><tr><th>点位</th><th>类型</th><th>落位</th><th>面积</th><th>核心功能</th><th>在场设备 / 设施</th><th>实施节奏</th></tr></thead>
              <tbody>
                {STATIONS.map(s => (
                  <tr key={s.id} className="clickable" onClick={() => setSelectedStation(s)}>
                    <td className="mono strong" style={{ color: { A: '#f5a623', B: '#33ccff', C: '#9b70ff' }[s.type] }}>{s.code}</td>
                    <td><Tag tone={s.type === 'A' ? 'amber' : s.type === 'B' ? 'cyan' : 'violet'}>{s.type} {s.typeName}</Tag></td>
                    <td className="tiny">{s.position}</td>
                    <td className="tiny mono">{s.area}</td>
                    <td className="tiny" style={{ maxWidth: 230 }}>{s.functions.slice(0, 3).join('；')}</td>
                    <td className="tiny" style={{ maxWidth: 230 }}>{s.devices.join('、')}</td>
                    <td className="tiny muted">{s.phase}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      )}

      {tab === 'phase' && (
        <div className="grid g2">
          <Panel title="三期推进节奏" icon={Navigation} sub="先内场后空域 · 先轻资产验证">
            {PHASES.map(p => (
              <div className="arch-layer" key={p.id} style={{ '--ac': '#33ccff', marginBottom: 10 }}>
                <div className="lt"><span className="mono" style={{ color: '#7fdcff', fontSize: 11 }}>{p.range}</span> {p.name}<Tag tone={p.status === '进行中' ? 'green' : p.status === '待启动' ? 'amber' : 'neutral'} style={{ marginLeft: 'auto' }}>{p.status}</Tag></div>
                <div className="ld">{p.desc}</div>
                <div className="chips">{p.work.map(w => <Tag key={w} tone="neutral">{w}</Tag>)}</div>
              </div>
            ))}
          </Panel>
          <Panel title="落地前三项核查" icon={ShieldCheck} sub="以园区确认的空间条件为准">
            {CHECKS.map(c => (
              <div className="check-card" key={c.title} style={{ marginBottom: 10 }}>
                <h4>{c.title}</h4>
                <div className="chips">{c.items.map(i => <span className="chip" key={i}>{i}</span>)}</div>
              </div>
            ))}
            <div className="tiny muted" style={{ lineHeight: 1.8 }}>园区已有低空平台时优先接入，不重复建设；空域协调、飞行安全与数据授权由牵头单位统一落实。</div>
          </Panel>
        </div>
      )}
    </div>
  )
}

export function DeviceDrawerHost({ device, setDevice, showToast }) {
  return <DeviceDrawer device={device} onClose={() => setDevice(null)} onAction={(msg) => showToast(msg)} />
}
export function StationDrawerHost({ station, setStation, showToast }) {
  return <StationDrawer station={station} onClose={() => setStation(null)} onAction={(msg) => showToast(msg)} />
}
