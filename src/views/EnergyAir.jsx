import React, { useState } from 'react'
import {
  Zap, BatteryCharging, Sun, ArrowRight, Download, RefreshCw, Gauge, TrendingUp, Droplets, Wind,
  Plane, Radio, ShieldCheck, MapPin, Clock, Play, Share2, Eye, Activity, Boxes, Power, Layers,
} from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, BarChart, Bar, Cell } from 'recharts'
import { Panel, KpiCard, Tag, Ring } from '../components.jsx'
import { ENERGY, LOW_ALTITUDE, DEVICES } from '../data.js'

const tip = { background: '#0a1428', border: '1px solid rgba(133,166,255,.3)', borderRadius: 8, fontSize: 11, color: '#eef3ff' }

/* ================= Energy ================= */
export function EnergyView({ showToast }) {
  const [mode, setMode] = useState('day')
  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-title"><Zap />能源与补能 · 场位桩一体化</div>
          <div className="page-desc">固定充电桩 + 移动储能充电机器人 + 便携储能与光伏，统一计量、统一调度；谷电时段集中补能，日间高峰放电削峰，降低用电成本。</div>
        </div>
        <div className="page-actions">
          <button className="btn" onClick={() => showToast('已导出能源运营日报（演示）')}><Download size={13} />导出日报</button>
          <button className="btn primary" onClick={() => showToast('已下发削峰填谷策略：23:00–06:00 谷电充电，08:00–18:00 储能放电（演示）')}><Power size={13} />下发调度策略</button>
        </div>
      </div>

      <div className="grid g4" style={{ marginBottom: 12 }}>
        {ENERGY.kpis.map((k, i) => (
          <KpiCard key={i} label={k.label} value={k.value} unit={k.unit} icon={[Zap, Sun, TrendingUp, BatteryCharging][i]}
            trend={k.delta} glow={['rgba(51,204,255,.24)', 'rgba(245,166,35,.24)', 'rgba(52,223,160,.24)', 'rgba(155,112,255,.24)'][i]}
            foot={['今日累计 · 86 单', '谷电 23:00–06:00', '较固定电价方案', '移动储能 + 便携储能'][i]} />
        ))}
      </div>

      <div className="grid g21" style={{ marginBottom: 12 }}>
        <Panel title="园区 24 小时负荷与储能充放" icon={Gauge} sub="负荷 kW · 储能充放 kW（负值为充电）· 光伏 kW"
          right={<div style={{ display: 'flex', gap: 5 }}>
            {[{ k: 'day', l: '今日' }, { k: 'week', l: '本周' }].map(x => <button key={x.k} className={`filter-chip ${mode === x.k ? 'active' : ''}`} onClick={() => setMode(x.k)}>{x.l}</button>)}
          </div>}>
          <div style={{ height: 270 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ENERGY.curve} margin={{ top: 8, right: 10, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="gLoad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#33ccff" stopOpacity={0.42} /><stop offset="1" stopColor="#33ccff" stopOpacity={0.02} /></linearGradient>
                  <linearGradient id="gPv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f5a623" stopOpacity={0.4} /><stop offset="1" stopColor="#f5a623" stopOpacity={0.02} /></linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(133,166,255,.08)" vertical={false} />
                <XAxis dataKey="h" tick={{ fill: '#64769c', fontSize: 10 }} axisLine={false} tickLine={false} interval={1} />
                <YAxis tick={{ fill: '#64769c', fontSize: 10 }} axisLine={false} tickLine={false} width={50} />
                <Tooltip contentStyle={tip} labelFormatter={(l) => `${l}:00`} formatter={(v, n) => [`${v} kW`, { load: '园区负荷', storage: '储能充放', pv: '光伏出力' }[n]]} />
                <Legend wrapperStyle={{ fontSize: 10, color: '#8494b4' }} formatter={(v) => ({ load: '园区负荷', storage: '储能充放（负=充电）', pv: '光伏出力' }[v])} />
                <Area type="monotone" dataKey="pv" stroke="#f5a623" strokeWidth={1.6} fill="url(#gPv)" />
                <Area type="monotone" dataKey="storage" stroke="#34dfa0" strokeWidth={1.6} fill="rgba(52,223,160,.08)" />
                <Area type="monotone" dataKey="load" stroke="#33ccff" strokeWidth={2.2} fill="url(#gLoad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="tiny muted" style={{ marginTop: 6 }}>谷电时段 23:00–06:00 集中充电，日间 08:00–18:00 储能放电削峰；移动储能配合临时补能与应急保电。</div>
        </Panel>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Panel title="光储充微网协同" icon={Sun} sub="节点能源协同">
            <div className="energy-flow">
              <div className="flow-node"><Sun size={16} style={{ color: '#f5a623' }} /><b>312</b><span>光伏出力 kW</span><small>日间峰值</small></div>
              <div className="flow-arrow"><ArrowRight size={16} /></div>
              <div className="flow-node"><BatteryCharging size={16} style={{ color: '#34dfa0' }} /><b>1,120</b><span>储能放电 kWh</span><small>SOC 72%</small></div>
              <div className="flow-arrow"><ArrowRight size={16} /></div>
              <div className="flow-node"><Zap size={16} style={{ color: '#33ccff' }} /><b>5,920</b><span>峰值负荷 kW</span><small>削峰 18%</small></div>
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 12 }}>
              <Ring value={72} size={74} stroke={6} color="#f5a623" label="72%" sub="谷电占比" />
              <div className="tiny muted" style={{ lineHeight: 1.85, flex: 1 }}>
                · 光伏 + 储能 + EMS 按点位集成，削峰填谷<br />
                · 固定桩 24 台 / 移动储能 4 台 / 便携储能 18 台<br />
                · 与巡检、清洁错峰，保障夜间补能
              </div>
            </div>
          </Panel>
          <Panel title="储能资产" icon={Boxes}>
            {ENERGY.storage.map(s => (
              <div className="task-mini" key={s.name}>
                <div className="task-mini-top"><span className="strong">{s.name}</span><span className="mono tiny muted">{s.count} 台</span></div>
                <div className="tiny muted" style={{ marginTop: 3 }}>{s.model} · {s.state} · SOC {s.soc}</div>
              </div>
            ))}
          </Panel>
        </div>
      </div>

      <div className="grid g2" style={{ marginBottom: 12 }}>
        <Panel title="固定充电桩 · 场站补能基础设施" icon={Zap} sub="单机 7 / 14 / 60 / 120 kW 可选">
          <div className="table-wrap">
            <table className="tbl">
              <thead><tr><th>充电桩群</th><th>数量</th><th>单机功率</th><th>部署区域</th><th>在线</th><th>今日充电量</th></tr></thead>
              <tbody>
                {ENERGY.chargers.map(c => (
                  <tr key={c.name}>
                    <td className="strong">{c.name}</td>
                    <td className="mono">{c.count} 台</td>
                    <td className="mono">{c.power}</td>
                    <td className="tiny">{c.area}</td>
                    <td><Tag tone={c.online === c.count ? 'green' : 'amber'} dot>{c.online}/{c.count}</Tag></td>
                    <td className="mono tiny">{c.today}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="tiny muted" style={{ marginTop: 8, lineHeight: 1.75 }}>1.0 级计量 · 支持扫码、刷卡与 APP 支付 · 整机 IP54 · -30℃ ~ +70℃ · 4G / 以太网 · 过压 / 过流 / 漏电多重保护。</div>
        </Panel>

        <Panel title="移动储能与便携储能" icon={BatteryCharging} sub="从「车找桩」到「桩找车」">
          <div className="grid g2">
            {[
              { img: 'mobile-charger.png', n: '移动储能机器人', m: '50kW / 70kWh', d: '磷酸铁锂 ≥8000 次循环 · 60kW 直流快放 · 30 分钟充 3–4 台 60kWh 乘用车', t: ['转折半径 2.5m', '爬坡 25°', '满电 60km'] },
              { img: 'energy-robot.png', n: '移动储能充电机器人', m: '184.32kWh / 60kW', d: '184.32kWh / 300Ah 车规级电池 · 300–1000V · CCS1/CCS2/GBT · OCPP 1.6J', t: ['IP67 电池包', '越障 70mm', '可进地库'] },
              { img: 'portable-power.png', n: '便携储能电源', m: '288Wh — 1004.8Wh', d: '光伏输入 12–60V DC / 最大 200W · 纯正弦波 · 多接口输出', t: ['5.4kg 便携', '8000 次循环', '应急备用'] },
              { img: 'charger-family.png', n: '移动储能 / 充电设施', m: '车—桩—网一体化', d: '核心部件 3 年免费保修 · 每年 2 次上门电池检测并出具 SOH 报告', t: ['远程 OTA', 'BMS 监控', 'SOH 报告'] },
            ].map(x => (
              <div className="device-row" key={x.n} style={{ alignItems: 'flex-start', padding: 10 }}>
                <img src={`/assets/${x.img}`} alt="" style={{ width: 64, height: 54, marginTop: 2 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="strong" style={{ fontSize: 12.5 }}>{x.n}</div>
                  <div className="mono tiny" style={{ color: '#7fdcff', marginTop: 2 }}>{x.m}</div>
                  <div className="tiny muted" style={{ marginTop: 4, lineHeight: 1.55 }}>{x.d}</div>
                  <div className="chips" style={{ marginTop: 6 }}>{x.t.map(t => <Tag key={t} tone="neutral">{t}</Tag>)}</div>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <Panel title="削峰填谷调度时序" icon={Clock} sub="23:00–06:00 谷电充电 · 08:00–18:00 放电">
        <div className="sched-row">
          <div className="lbl">谷电充电</div>
          <div className="track">
            {Array.from({ length: 24 }, (_, h) => <div key={h} className={`sched-cell ${(h >= 23 || h < 6) ? 'on' : ''}`} style={(h >= 23 || h < 6) ? { background: '#f5a62333', borderColor: '#f5a62377' } : undefined} />)}
          </div>
        </div>
        <div className="sched-row">
          <div className="lbl">储能放电削峰</div>
          <div className="track">
            {Array.from({ length: 24 }, (_, h) => <div key={h} className={`sched-cell ${(h >= 8 && h < 18) ? 'on' : ''}`} style={(h >= 8 && h < 18) ? { background: '#34dfa033', borderColor: '#34dfa077' } : undefined} />)}
          </div>
        </div>
        <div className="tiny muted" style={{ marginTop: 8 }}>单日削峰填谷节省电费约 3,240 元；移动储能按需补位，不依赖配电增容与固定车位。</div>
      </Panel>
    </div>
  )
}

/* ================= Low altitude ================= */
export function LowAltitudeView({ showToast }) {
  const maxShared = Math.max(...LOW_ALTITUDE.departments.map(d => d.shared))
  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-title"><Plane />低空经济 · 一网统飞</div>
          <div className="page-desc">统筹无人机与自动机巢，汇总各部门需求、合并同区域同航线任务；一次采集、多部门按权限共享；AI 识别线索派单、现场核查、复查归档全程留痕。</div>
        </div>
        <div className="page-actions">
          <button className="btn" onClick={() => showToast('已同步属地低空综合服务平台（演示）')}><Share2 size={13} />接入属地平台</button>
          <button className="btn primary" onClick={() => showToast('已合并今日同航线任务 2 组，减少重复飞行（演示）')}><RefreshCw size={13} />合并同航线任务</button>
        </div>
      </div>

      <div className="grid g4" style={{ marginBottom: 12 }}>
        {LOW_ALTITUDE.kpis.map((k, i) => (
          <KpiCard key={i} label={k.label} value={k.value} unit={k.unit} icon={[Plane, Eye, Activity, Share2][i]} foot={k.sub}
            glow={['rgba(155,112,255,.26)', 'rgba(51,204,255,.24)', 'rgba(245,166,35,.24)', 'rgba(52,223,160,.24)'][i]} />
        ))}
      </div>

      <div className="grid g21" style={{ marginBottom: 12 }}>
        <Panel title="今日飞行任务" icon={Plane} sub="P5 屋面机巢 · 自动起降换电"
          right={<span className="live-dot"><i />LIVE</span>}>
          <div className="table-wrap">
            <table className="tbl">
              <thead><tr><th>时间</th><th>航线</th><th>任务</th><th>状态</th><th>时长</th><th>影像</th></tr></thead>
              <tbody>
                {LOW_ALTITUDE.missions.map((m, i) => (
                  <tr key={i} className="clickable" onClick={() => showToast(`查看航线 ${m.route} 影像与线索（演示）`)}>
                    <td className="mono">{m.time}</td>
                    <td className="mono tiny">{m.route}</td>
                    <td className="strong">{m.name}</td>
                    <td><Tag tone={m.status === '执行中' ? 'cyan' : 'green'} dot>{m.status}</Tag></td>
                    <td className="mono tiny">{m.dur}</td>
                    <td className="mono tiny">{m.imgs} 张</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid g3" style={{ marginTop: 12 }}>
            <div className="kv"><div className="k">空域协调</div><div className="v tiny">接入属地低空平台，飞行计划统一报备</div></div>
            <div className="kv"><div className="k">飞行安全</div><div className="v tiny">气象阈值自动顺延 · 自动换电 · 消防围栏</div></div>
            <div className="kv"><div className="k">数据安全</div><div className="v tiny">一次采集 · 按权限分发 · 全程留痕</div></div>
          </div>
        </Panel>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Panel title="无人机编队" icon={Radio} sub={`${LOW_ALTITUDE.fleet.length} 架在册`}>
            {LOW_ALTITUDE.fleet.map(f => (
              <div className="device-row" key={f.id} style={{ marginBottom: 6 }}>
                <img src="/assets/drone.png" alt="" />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12 }} className="mono">{f.id}</div>
                  <div className="tiny muted">{f.role}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <Tag tone={f.status === '作业中' ? 'cyan' : f.status === '应急待命' ? 'green' : 'amber'} dot>{f.status}</Tag>
                  <div className="tiny mono muted" style={{ marginTop: 3 }}>{f.battery}%</div>
                </div>
              </div>
            ))}
          </Panel>
          <Panel title="机巢与起降点" icon={MapPin}>
            {LOW_ALTITUDE.nests.map(n => (
              <div className="task-mini" key={n.id}>
                <div className="task-mini-top"><span className="strong">{n.name}</span><Tag tone={n.state === '在线' ? 'green' : 'amber'} dot>{n.state}</Tag></div>
                <div className="tiny muted" style={{ marginTop: 3 }}>{n.pos} · {n.detail}</div>
              </div>
            ))}
          </Panel>
        </div>
      </div>

      <div className="grid g3" style={{ marginBottom: 12 }}>
        <Panel title="一次采集 · 多部门共享" icon={Share2} sub="按权限分发影像与线索">
          {LOW_ALTITUDE.departments.map(d => (
            <div className="bar-row" key={d.name}>
              <span className="nm">{d.name}</span>
              <span className="bar"><i style={{ width: `${d.shared / 48 * 100}%`, background: '#9b70ff', boxShadow: '0 0 8px rgba(155,112,255,.5)' }} /></span>
              <span className="val">{d.shared} 条</span>
            </div>
          ))}
          {LOW_ALTITUDE.departments.map(d => (
            <div key={d.name} className="tiny muted" style={{ marginTop: 5, lineHeight: 1.6 }}><b style={{ color: 'var(--text-2)' }}>{d.name}：</b>{d.focus}</div>
          ))}
        </Panel>
        <Panel title="AI 识别线索分布" icon={Activity} sub="本月 38 条">
          {[
            { n: '水面漂浮物', v: 12, c: '#33ccff' }, { n: '垃圾堆放', v: 9, c: '#34dfa0' }, { n: '路面病害', v: 6, c: '#f5a623' },
            { n: '排口异常', v: 4, c: '#9b70ff' }, { n: '占道经营', v: 4, c: '#ff8a5b' }, { n: '烟火 / 内涝', v: 3, c: '#ff6b6b' },
          ].map(x => (
            <div className="bar-row" key={x.n}>
              <span className="nm">{x.n}</span>
              <span className="bar"><i style={{ width: `${x.v / 12 * 100}%`, background: x.c }} /></span>
              <span className="val">{x.v} 条</span>
            </div>
          ))}
          <div className="tiny muted" style={{ marginTop: 8, lineHeight: 1.7 }}>线索按「发现—交办—核查—复查归档」闭环，跨部门复用率 34%。</div>
        </Panel>
        <Panel title="低空驿站 · 四区配置" icon={Layers} sub="P5 屋面站">
          <div className="device-hero" style={{ padding: 8, marginBottom: 8 }}>
            <img src="/assets/lowaltitude-station.png" alt="" style={{ width: 108, height: 74, objectFit: 'cover' }} />
            <div className="tiny muted" style={{ lineHeight: 1.7, flex: 1 }}>
              屋面自动机巢 / 起降坪<br />自动换电 · 气象传感 · 降噪降尘<br />地面约 1.4㎡ 级接驳柜<br />电池防爆存储与消防围栏
            </div>
          </div>
          <div className="chips">
            {['政务与园区巡检接续', '商圈即时配送', '低空打卡与科普展示', '自动起降换电', '地空接驳'].map(t => <Tag key={t} tone="violet">{t}</Tag>)}
          </div>
          <div className="tiny muted" style={{ marginTop: 8, lineHeight: 1.75 }}>优先接入属地已建成的楼顶无人机机场网络；需完成屋面承重、净空、噪声与消防评估，并纳入统一空域审批。</div>
        </Panel>
      </div>
    </div>
  )
}
