import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  X, Sparkles, Send, History, Wrench, MapPin, Bot, Battery, Activity, Cpu, Plane, Truck, Dog,
  Trash2, Coffee, Radio, Zap, Wifi, AlertTriangle, CheckCircle2, Clock, Play, Pause, RotateCcw,
  ChevronRight, ShieldCheck, Eye, Layers, MessageSquare, Navigation, Gauge, Droplets, Sun, Wind,
  Building2, Package, Route, Siren, BellRing, FileText, RefreshCw, Power, Camera, User, Users,
  Lightbulb, Volume2, SlidersHorizontal, CircleDot, Boxes, Home, Thermometer, ArrowRight, Info,
  CheckCheck, Download, Share2,
} from 'lucide-react'
import { STATIONS, STATUS_META, ALARMS, SEVERITY, ALARM_STATUS, DEVICES, TASKS, TASK_STATUS, LOW_ALTITUDE, ENERGY, REPORTS } from './data.js'

/* ---------------- Primitives ---------------- */
export function Tag({ tone = 'neutral', children, dot = false, style }) {
  return (
    <span className={`tag ${tone}`} style={style}>
      {dot && <i className="tag-dot" />}
      {children}
    </span>
  )
}

export function Panel({ title, icon: Icon, sub, right, children, style, className = '', bodyStyle }) {
  return (
    <section className={`panel ${className}`} style={style}>
      {(title || right) && (
        <div className="panel-head">
          {Icon && <Icon size={14} style={{ color: 'var(--cyan)', flex: '0 0 14px' }} />}
          {title && <div className="panel-title">{title}</div>}
          {sub && <div className="panel-sub">{sub}</div>}
          <div className="spacer" />
          {right}
        </div>
      )}
      <div className="panel-body" style={bodyStyle}>{children}</div>
    </section>
  )
}

export function KpiCard({ label, value, unit, foot, glow = 'rgba(51,204,255,.24)', icon: Icon, trend, trendTone = 'up' }) {
  return (
    <div className="kpi-card" style={{ '--glow': glow }}>
      <div className="kpi-label">{Icon && <Icon size={12} />}{label}</div>
      <div className="kpi-value">{value}{unit && <small>{unit}</small>}</div>
      <div className="kpi-foot">
        {trend && <span className={`trend ${trendTone}`}>{trend}</span>}
        {foot}
      </div>
    </div>
  )
}

export function Progress({ value, tone = '', style }) {
  return (
    <div className={`progress ${tone}`} style={style}>
      <i style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  )
}

export function DeviceStatus({ status }) {
  const m = STATUS_META[status] || STATUS_META.offline
  return <Tag style={{ color: m.color, background: `${m.color}18`, borderColor: `${m.color}44` }} dot>{m.label}</Tag>
}

export function BatteryBar({ value }) {
  if (value === null || value === undefined) return <span className="muted tiny">—</span>
  const color = value >= 60 ? '#34dfa0' : value >= 30 ? '#f5a623' : '#ff6b6b'
  return (
    <span className="batt">
      <span className="batt-bar"><i style={{ width: `${value}%`, background: color, boxShadow: `0 0 6px ${color}` }} /></span>
      <span>{value}%</span>
    </span>
  )
}

export function Ring({ value, size = 88, stroke = 7, color = '#33ccff', label, sub }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  return (
    <div className="ring" style={{ width: size, height: size, flexBasis: size }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(133,166,255,.14)" strokeWidth={stroke} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none"
          strokeDasharray={c} strokeDashoffset={c * (1 - value / 100)} strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 5px ${color})`, transition: 'stroke-dashoffset .8s ease' }} />
      </svg>
      <div className="ring-label">
        <div><b style={{ color }}>{label ?? `${value}%`}</b><span>{sub}</span></div>
      </div>
    </div>
  )
}

export function Sparkline({ data, color = '#33ccff', width = 96, height = 28 }) {
  const max = Math.max(...data), min = Math.min(...data)
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * width},${height - ((v - min) / (max - min || 1)) * (height - 4) - 2}`).join(' ')
  return (
    <svg width={width} height={height} style={{ overflow: 'visible' }}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 4px ${color})` }} />
    </svg>
  )
}

/* ---------------- Drawer ---------------- */
export function Drawer({ open, onClose, children, width }) {
  useEffect(() => {
    if (!open) return
    const fn = (e) => { if (e.key === 'Escape') onClose?.() }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [open, onClose])
  if (!open) return null
  return (
    <>
      <div className="overlay" onClick={onClose} />
      <aside className="drawer" style={width ? { width: `min(${width}px, 94vw)` } : undefined}>{children}</aside>
    </>
  )
}

/* ---------------- Schedule helpers ---------------- */
export function hoursFromWindow(win) {
  const m = win.match(/(\d{1,2}):\d{2}\s*[–\-—~]\s*(\d{1,2}):\d{2}/)
  if (!m) {
    const pts = [...win.matchAll(/(\d{1,2}):\d{2}/g)].map(x => parseInt(x[1]))
    return [...new Set(pts)]
  }
  const s = parseInt(m[1]), e = parseInt(m[2])
  const out = []
  if (e > s) { for (let h = s; h < e; h++) out.push(h) }
  else { for (let h = s; h < 24; h++) out.push(h); for (let h = 0; h < e; h++) out.push(h) }
  return out
}

export function ScheduleRow({ label, hours, color = '#33ccff' }) {
  return (
    <div className="sched-row">
      <div className="lbl" title={label}>{label}</div>
      <div className="track">
        {Array.from({ length: 24 }, (_, h) => (
          <div key={h} className={`sched-cell ${hours.includes(h) ? 'on' : (h >= 8 && h < 18) ? 'peak' : ''}`}
            style={hours.includes(h) ? { background: `${color}33`, borderColor: `${color}77` } : undefined} title={`${h}:00`} />
        ))}
      </div>
    </div>
  )
}

/* ---------------- Campus Map (schematic, not a geographic map) ---------------- */
const STATION_COLORS = { A: '#f5a623', B: '#33ccff', C: '#9b70ff' }

export function CampusMap({ layers = { patrol: true, clean: true, energy: true, air: true, alarm: true }, onSelectStation, activeStation, height, showToolbar = false, onToggleLayer }) {
  const [tip, setTip] = useState(null)
  const layerKeys = [
    { key: 'patrol', label: '巡检编队', color: '#33ccff' },
    { key: 'clean', label: '清洁编队', color: '#34dfa0' },
    { key: 'energy', label: '补能节点', color: '#f5a623' },
    { key: 'air', label: '低空航线', color: '#9b70ff' },
    { key: 'alarm', label: '告警点位', color: '#ff6b6b' },
  ]
  return (
    <div className="map-wrap" style={{ padding: showToolbar ? undefined : '4px 6px 2px' }}>
      {showToolbar && (
        <div className="map-toolbar">
          {layerKeys.map(l => (
            <button key={l.key} className={`layer-toggle ${layers[l.key] ? 'on' : ''}`} onClick={() => onToggleLayer?.(l.key)}>
              <i style={{ width: 6, height: 6, borderRadius: '50%', background: l.color, display: 'inline-block', boxShadow: `0 0 6px ${l.color}` }} />
              {l.label}
            </button>
          ))}
          <span className="tiny muted" style={{ marginLeft: 'auto' }}>园区空间示意 · 非地理地图</span>
        </div>
      )}
      <svg viewBox="0 0 1000 560" className="campus-svg" style={height ? { height } : undefined}>
        <defs>
          <linearGradient id="mapBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#081226" /><stop offset="1" stopColor="#060b18" />
          </linearGradient>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="rgba(120,160,255,.07)" strokeWidth="1" />
          </pattern>
          <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(51,204,255,.14)" strokeWidth="1" />
          </pattern>
          <filter id="glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgba(51,204,255,.22)" /><stop offset="1" stopColor="rgba(43,105,255,.12)" />
          </linearGradient>
          <linearGradient id="tower" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgba(51,204,255,.22)" /><stop offset="1" stopColor="rgba(51,204,255,.04)" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1000" height="560" rx="12" fill="url(#mapBg)" />
        <rect x="0" y="0" width="1000" height="560" rx="12" fill="url(#grid)" />

        {/* 河道（东侧水系示意） */}
        <path d="M0,0 H46 C58,120 34,210 48,320 C60,420 40,500 52,560 H0 Z" fill="url(#water)" />
        {[70, 190, 310, 430, 520].map((y, i) => (
          <path key={i} d={`M6,${y} q12,-6 22,0 t22,0`} stroke="rgba(140,225,255,.35)" strokeWidth="1.2" fill="none" className="wave" />
        ))}
        <text x="14" y="300" fill="#5e86b8" fontSize="10" transform="rotate(-90 14 300)" letterSpacing="3">河 道</text>

        {/* 道路 */}
        <g>
          <rect x="48" y="386" width="952" height="26" fill="rgba(20,32,60,.85)" />
          <line x1="52" y1="399" x2="1000" y2="399" stroke="rgba(133,166,255,.32)" strokeWidth="1" strokeDasharray="10 8" />
          <rect x="466" y="30" width="24" height="530" fill="rgba(20,32,60,.8)" />
          <line x1="478" y1="34" x2="478" y2="556" stroke="rgba(133,166,255,.26)" strokeWidth="1" strokeDasharray="10 8" />
          <rect x="56" y="240" width="930" height="16" fill="rgba(20,32,60,.55)" />
          <rect x="56" y="556" width="944" height="0" />
        </g>

        {/* 绿化带 */}
        {[[86, 358, 360, 18], [560, 358, 130, 18], [700, 356, 220, 18], [62, 236, 396, 10], [560, 236, 130, 10]].map((r, i) => (
          <rect key={i} x={r[0]} y={r[1]} width={r[2]} height={r[3]} rx="8" fill="rgba(52,223,160,.09)" stroke="rgba(52,223,160,.18)" strokeWidth="1" />
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => (
          <g key={i}>
            <circle cx={90 + i * 26} cy={367} r="4.4" fill="rgba(52,223,160,.5)" />
            <circle cx={760 + i * 20} cy={365} r="4" fill="rgba(52,223,160,.42)" />
          </g>
        ))}

        {/* 地库 B1 示意区 */}
        <g>
          <rect x="76" y="424" width="322" height="110" rx="14" fill="url(#hatch)" stroke="rgba(51,204,255,.3)" strokeWidth="1.2" strokeDasharray="6 5" />
          <text x="88" y="442" fill="#6f93c4" fontSize="10.5" letterSpacing="1">地库 B1 · 地下空间示意（-1F）</text>
          {[0, 1, 2, 3, 4, 5].map(i => (
            <rect key={i} x={98 + i * 48} y={462} width="38" height="24" rx="3" fill="rgba(51,204,255,.07)" stroke="rgba(51,204,255,.18)" strokeWidth="1" />
          ))}
          <rect x="98" y="498" width="286" height="14" rx="4" fill="rgba(51,204,255,.06)" stroke="rgba(51,204,255,.16)" strokeWidth="1" />
        </g>

        {/* 后勤通道 */}
        <rect x="690" y="424" width="242" height="106" rx="14" fill="rgba(245,166,35,.05)" stroke="rgba(245,166,35,.26)" strokeWidth="1.2" strokeDasharray="5 5" />
        <text x="702" y="442" fill="#b78c4a" fontSize="10.5" letterSpacing="1">后勤通道 · 环卫停靠点</text>

        {/* 建筑群 */}
        {/* 西区 · 湖上居 & 金融办公 */}
        <g>
          <rect x="68" y="62" width="216" height="164" rx="10" fill="rgba(19,31,58,.72)" stroke="rgba(133,166,255,.2)" />
          <rect x="82" y="78" width="46" height="60" rx="5" fill="rgba(133,166,255,.12)" stroke="rgba(133,166,255,.22)" />
          <rect x="136" y="78" width="46" height="60" rx="5" fill="rgba(133,166,255,.12)" stroke="rgba(133,166,255,.22)" />
          <rect x="190" y="78" width="80" height="60" rx="5" fill="rgba(133,166,255,.16)" stroke="rgba(133,166,255,.26)" />
          <text x="230" y="112" fill="#9fb6de" fontSize="10.5" textAnchor="middle">金融办公</text>
          <text x="82" y="196" fill="#8ea3c8" fontSize="10.5">西区 · 湖上居（高端住宅）</text>
          <text x="82" y="214" fill="#5d7196" fontSize="9.5">约 49.5 万㎡ · 含约 13 万㎡住宅</text>
        </g>

        {/* 湖笔主地标 */}
        <g>
          <polygon points="318,96 364,72 410,96 410,196 364,220 318,196" fill="url(#tower)" stroke="rgba(51,204,255,.5)" strokeWidth="1.2" />
          <polygon points="318,96 364,72 410,96 364,120" fill="rgba(51,204,255,.2)" stroke="rgba(51,204,255,.55)" strokeWidth="1.1" />
          <line x1="364" y1="120" x2="364" y2="220" stroke="rgba(51,204,255,.35)" strokeWidth="1" />
          {[136, 152, 168, 184, 200].map((y, i) => (
            <g key={i}><line x1="322" y1={y} x2="360" y2={y + 20} stroke="rgba(51,204,255,.18)" strokeWidth="1" /><line x1="368" y1={y + 20} x2="406" y2={y} stroke="rgba(51,204,255,.18)" strokeWidth="1" /></g>
          ))}
          <text x="364" y="238" fill="#c8ecff" fontSize="11.5" textAnchor="middle" fontWeight="700">湖笔主地标</text>
          <text x="364" y="253" fill="#6fa6d8" fontSize="9.5" textAnchor="middle">318m · 66F · 约 14.5 万㎡</text>
        </g>

        {/* 次地标 + 演艺大厅 */}
        <g>
          <rect x="530" y="74" width="104" height="122" rx="8" fill="rgba(51,204,255,.09)" stroke="rgba(51,204,255,.36)" />
          <rect x="530" y="74" width="104" height="22" rx="8" fill="rgba(51,204,255,.2)" />
          <text x="582" y="168" fill="#bfe9ff" fontSize="11" textAnchor="middle" fontWeight="700">次地标</text>
          <text x="582" y="183" fill="#7fa9cc" fontSize="9.5" textAnchor="middle">199.9m · 36F</text>
          <rect x="642" y="140" width="66" height="56" rx="8" fill="rgba(155,112,255,.12)" stroke="rgba(155,112,255,.34)" />
          <text x="675" y="165" fill="#c9b4ff" fontSize="9.5" textAnchor="middle">演艺大厅</text>
          <text x="675" y="179" fill="#7d6aa8" fontSize="8.5" textAnchor="middle">4.275 万㎡</text>
        </g>

        {/* 东区 */}
        <g>
          <rect x="724" y="62" width="224" height="166" rx="10" fill="rgba(19,31,58,.72)" stroke="rgba(133,166,255,.2)" />
          <rect x="742" y="80" width="82" height="54" rx="5" fill="rgba(155,112,255,.1)" stroke="rgba(155,112,255,.24)" />
          <rect x="836" y="80" width="94" height="54" rx="5" fill="rgba(133,166,255,.12)" stroke="rgba(133,166,255,.22)" />
          <text x="783" y="112" fill="#b9a8e6" fontSize="10" textAnchor="middle">酒店</text>
          <text x="883" y="112" fill="#a9bce0" fontSize="10" textAnchor="middle">公寓 / 商业</text>
          <text x="742" y="164" fill="#9fb6de" fontSize="11">东区 · 酒店 / 公寓式酒店 / 商业</text>
          <text x="742" y="181" fill="#5d7196" fontSize="9.5">约 39.2 万㎡ · 临近沪苏湖铁路</text>
        </g>

        {/* 裙楼与 P1 广场 */}
        <g>
          <path d="M338,262 H492 V366 H338 Z" rx="10" fill="rgba(19,31,58,.78)" stroke="rgba(133,166,255,.24)" />
          <path d="M338,262 H492 V284 H338 Z" fill="rgba(51,204,255,.1)" />
          <text x="415" y="302" fill="#a9c2e8" fontSize="11" textAnchor="middle">裙楼商业 · 服务大厅</text>
          <text x="415" y="318" fill="#5d7196" fontSize="9.5" textAnchor="middle">共享食堂 / 会议中心 / 健身房</text>
          <circle cx="440" cy="340" r="24" fill="rgba(245,166,35,.06)" stroke="rgba(245,166,35,.35)" strokeWidth="1" strokeDasharray="3 3" />
          <text x="440" y="343" fill="#d9a955" fontSize="8.5" textAnchor="middle">P1 外广场</text>
        </g>

        {/* P2 办公楼大堂 */}
        <g>
          <rect x="716" y="254" width="184" height="112" rx="10" fill="rgba(19,31,58,.78)" stroke="rgba(133,166,255,.24)" />
          <rect x="716" y="254" width="184" height="20" rx="10" fill="rgba(51,204,255,.09)" />
          <text x="808" y="296" fill="#a9c2e8" fontSize="11" textAnchor="middle">办公楼大堂 · 服务中心</text>
          <text x="808" y="312" fill="#5d7196" fontSize="9.5" textAnchor="middle">P2 轻量分舱 ×3–5</text>
        </g>

        {/* 低空航线 */}
        {layers.air && (
          <g>
            <path id="airPath" d="M600,104 C690,26 860,34 902,98 C938,154 780,206 640,170 C580,154 560,120 600,104" fill="none" stroke="rgba(155,112,255,.5)" strokeWidth="1.3" strokeDasharray="6 6" className="dashflow" />
            <circle r="3.6" fill="#9b70ff" filter="url(#glow)">
              <animateMotion dur="14s" repeatCount="indefinite" begin="0s"><mpath href="#airPath" /></animateMotion>
            </circle>
            <circle r="2.6" fill="#c9b4ff" opacity=".8">
              <animateMotion dur="14s" repeatCount="indefinite" begin="7s"><mpath href="#airPath" /></animateMotion>
            </circle>
            <text x="892" y="52" fill="#a98bf0" fontSize="9.5">低空航线 · R-AIR-01</text>
          </g>
        )}

        {/* 巡检路线 */}
        {layers.patrol && (
          <g>
            <path id="patrolPath" d="M120,500 H372 V540 H120 Z" fill="none" stroke="rgba(51,204,255,.34)" strokeWidth="1.1" strokeDasharray="4 5" className="dashflow" />
            <path id="patrolRoad" d="M506,370 C620,352 720,330 860,322 C930,322 950,356 900,372" fill="none" stroke="rgba(51,204,255,.28)" strokeWidth="1.1" strokeDasharray="4 5" className="dashflow" />
            <circle r="3.4" fill="#33ccff" filter="url(#glow)">
              <animateMotion dur="11s" repeatCount="indefinite"><mpath href="#patrolPath" /></animateMotion>
            </circle>
            <circle r="3.2" fill="#33ccff" filter="url(#glow)">
              <animateMotion dur="16s" repeatCount="indefinite" begin="3s"><mpath href="#patrolRoad" /></animateMotion>
            </circle>
            <circle r="2.6" fill="#8fe6ff">
              <animateMotion dur="16s" repeatCount="indefinite" begin="11s" keyPoints="1;0" keyTimes="0;1" calcMode="linear"><mpath href="#patrolRoad" /></animateMotion>
            </circle>
          </g>
        )}

        {/* 清洁路线 */}
        {layers.clean && (
          <g>
            <path id="cleanRoad" d="M506,384 H960" fill="none" stroke="rgba(52,223,160,.32)" strokeWidth="1.2" strokeDasharray="4 5" className="dashflow" />
            <path id="cleanB1" d="M150,472 H400 V512 H150" fill="none" stroke="rgba(52,223,160,.34)" strokeWidth="1.1" strokeDasharray="4 5" className="dashflow" />
            <circle r="3.2" fill="#34dfa0" filter="url(#glow)">
              <animateMotion dur="12s" repeatCount="indefinite"><mpath href="#cleanRoad" /></animateMotion>
            </circle>
            <circle r="3" fill="#34dfa0" filter="url(#glow)">
              <animateMotion dur="13s" repeatCount="indefinite" begin="2s"><mpath href="#cleanB1" /></animateMotion>
            </circle>
          </g>
        )}

        {/* 物流路线 */}
        {layers.energy && (
          <g>
            <path id="logPath" d="M462,330 L506,330 L506,300 L790,300" fill="none" stroke="rgba(245,166,35,.38)" strokeWidth="1.1" strokeDasharray="3 5" className="dashflow" />
            <circle r="3" fill="#f5a623" filter="url(#glow)">
              <animateMotion dur="10s" repeatCount="indefinite"><mpath href="#logPath" /></animateMotion>
            </circle>
          </g>
        )}

        {/* 告警点位 */}
        {layers.alarm && (
          <g>
            {[[258, 470, '#ff6b6b'], [540, 70, '#f5a623'], [930, 180, '#ff6b6b']].map((a, i) => (
              <g key={i} transform={`translate(${a[0]},${a[1]})`}>
                <circle r="10" fill="none" stroke={a[2]} strokeWidth="1.2" opacity=".7">
                  <animate attributeName="r" values="5;14;5" dur="2.4s" repeatCount="indefinite" begin={`${i * 0.7}s`} />
                  <animate attributeName="opacity" values=".8;0;.8" dur="2.4s" repeatCount="indefinite" begin={`${i * 0.7}s`} />
                </circle>
                <circle r="3.4" fill={a[2]} filter="url(#glow)" />
              </g>
            ))}
          </g>
        )}

        {/* 驿站站点 */}
        {STATIONS.map(s => {
          const c = STATION_COLORS[s.type]
          const active = activeStation === s.id
          const labelPos = { P1: [0, 46], P2: [0, 40], P3: [0, 40], P4: [0, 40], P5: [0, -34] }[s.id] || [0, 36]
          return (
            <g key={s.id} className="station-hit" transform={`translate(${s.x},${s.y})`}
              onClick={() => onSelectStation?.(s)}
              onMouseEnter={() => setTip(s)} onMouseLeave={() => setTip(null)}>
              <circle r={active ? 24 : 19} fill={`${c}18`} stroke={`${c}88`} strokeWidth="1.2" className="station-ring" strokeDasharray="3 3">
                <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="18s" repeatCount="indefinite" />
              </circle>
              <circle r={active ? 11 : 9} fill={`${c}26`} stroke={c} strokeWidth="1.8" filter="url(#glow)" />
              <circle r="3.4" fill="#fff" />
              <g transform={`translate(${labelPos[0]},${labelPos[1]})`}>
                <rect x="-46" y="-12" width="92" height="24" rx="6" fill="rgba(6,11,24,.88)" stroke={`${c}66`} strokeWidth="1" />
                <text x="0" y="2" textAnchor="middle" fill="#eaf4ff" fontSize="10.5" fontWeight="700">{s.code} · {s.typeName}</text>
                <text x="0" y="12" textAnchor="middle" fill="#7c8fb3" fontSize="8">{s.area}</text>
              </g>
            </g>
          )
        })}

        {/* 右下角标尺/指北 */}
        <g transform="translate(952,528)" opacity=".75">
          <circle r="16" fill="rgba(8,14,30,.7)" stroke="rgba(133,166,255,.25)" />
          <polygon points="0,-11 4,4 0,1 -4,4" fill="#33ccff" />
          <text x="0" y="-15" textAnchor="middle" fill="#7f93b8" fontSize="8">N</text>
        </g>
      </svg>

      {tip && (
        <div className="map-tip" style={{ left: `${Math.min(78, (tip.x / 1000) * 100 + 2)}%`, top: `${Math.max(4, (tip.y / 560) * 100 - 20)}%` }}>
          <div style={{ fontWeight: 700, fontSize: 12, color: '#fff' }}>{tip.code} · {tip.name}</div>
          <div className="tiny muted" style={{ marginTop: 3 }}>{tip.position}</div>
          <div style={{ marginTop: 5, display: 'flex', gap: 6, alignItems: 'center' }}>
            <Tag tone={tip.type === 'A' ? 'amber' : tip.type === 'B' ? 'cyan' : 'violet'}>{tip.type} {tip.typeName}</Tag>
            <span className="tiny muted">{tip.area}</span>
          </div>
        </div>
      )}
    </div>
  )
}

/* ---------------- Device Drawer ---------------- */
export function DeviceDrawer({ device, onClose, onAction }) {
  if (!device) return null
  const m = STATUS_META[device.status] || STATUS_META.offline
  const relatedTask = TASKS.filter(t => t.devices.includes(device.id))
  return (
    <Drawer open={!!device} onClose={onClose}>
      <div className="drawer-head">
        <div>
          <h3>{device.name}</h3>
          <div className="sub">{device.id} · {device.model} · {device.station} 站</div>
        </div>
        <button className="close-x" onClick={onClose}><X size={14} /></button>
      </div>
      <div className="drawer-body">
        <div className="device-hero">
          <img src={`/assets/${device.image}`} alt={device.name} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
              <Tag style={{ color: m.color, background: `${m.color}18`, borderColor: `${m.color}44` }} dot>{m.label}</Tag>
              <Tag tone="neutral">{device.category}</Tag>
            </div>
            <div className="tiny muted" style={{ lineHeight: 1.7 }}>
              位置：{device.location}<br />
              当前任务：{device.task}<br />
              今日在线 {device.hours}h · 今日任务 {device.tasks} 次
            </div>
            <div style={{ marginTop: 8 }}><BatteryBar value={device.battery} /></div>
          </div>
        </div>

        <div className="btn-row" style={{ marginTop: 0 }}>
          <button className="btn primary" onClick={() => onAction?.('已下发指令：立即执行当前任务')}><Play size={13} />立即执行</button>
          <button className="btn" onClick={() => onAction?.('已下发指令：返回驿站回充')}><Battery size={13} />回充 / 补能</button>
          <button className="btn" onClick={() => onAction?.('已下发指令：暂停作业并原地待命')}><Pause size={13} />暂停</button>
          <button className="btn" onClick={() => onAction?.('已发起：调用设备实时视频')}><Eye size={13} />实时视频</button>
        </div>

        <div className="section-label">设备参数（方案摘录）</div>
        <div className="kv-grid">
          {device.specs.map((s, i) => (
            <div className="kv" key={i}><div className="k">{s.k}</div><div className="v">{s.v}</div></div>
          ))}
        </div>

        <div className="section-label">AI 识别 / 能力标签</div>
        <div className="chips">
          {device.ai.map((a, i) => <Tag key={i} tone="cyan">{a}</Tag>)}
        </div>

        <div className="section-label">接入与固件</div>
        <div className="kv-grid">
          <div className="kv"><div className="k">接入协议</div><div className="v">{device.protocol}</div></div>
          <div className="kv"><div className="k">固件版本</div><div className="v mono">{device.firmware}</div></div>
        </div>

        <div className="section-label">关联任务</div>
        {relatedTask.length ? relatedTask.map(t => (
          <div className="device-row" key={t.id} style={{ marginBottom: 6 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, color: 'var(--text)' }}>{t.name}</div>
              <div className="tiny muted" style={{ marginTop: 2 }}>{t.id} · {t.window} · {t.freq}</div>
            </div>
            <Tag style={{ color: TASK_STATUS[t.status].color, background: `${TASK_STATUS[t.status].color}18`, borderColor: `${TASK_STATUS[t.status].color}44` }}>{TASK_STATUS[t.status].label}</Tag>
          </div>
        )) : <div className="tiny muted">暂无关联任务</div>}
      </div>
      <div className="drawer-foot">
        <button className="btn" onClick={onClose}>关闭</button>
        <button className="btn primary" onClick={() => onAction?.('已生成设备运维工单，等待派单')}><Wrench size={13} />生成运维工单</button>
      </div>
    </Drawer>
  )
}

/* ---------------- Station Drawer ---------------- */
export function StationDrawer({ station, onClose, onAction }) {
  if (!station) return null
  const c = STATION_COLORS[station.type]
  return (
    <Drawer open={!!station} onClose={onClose}>
      <div className="drawer-head">
        <div>
          <h3>{station.code} · {station.name}</h3>
          <div className="sub">{station.position} · {station.phase}</div>
        </div>
        <button className="close-x" onClick={onClose}><X size={14} /></button>
      </div>
      <div className="drawer-body">
        <div className="device-hero">
          <img src={`/assets/${station.image}`} alt={station.name} />
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 7 }}>
              <Tag style={{ color: c, background: `${c}18`, borderColor: `${c}44` }}>{station.type} {station.typeName}</Tag>
              <Tag tone="green" dot>运行中</Tag>
            </div>
            <div className="tiny muted" style={{ lineHeight: 1.7 }}>
              面积：{station.area}<br />落位：{station.position}<br />节奏：{station.phase}
            </div>
          </div>
        </div>

        <div className="grid g3" style={{ marginTop: 4 }}>
          {station.kpi.map((k, i) => (
            <div className="kv" key={i}>
              <div className="k">{k.label}</div>
              <div className="v mono" style={{ fontSize: 16, fontWeight: 700 }}>{k.value}</div>
            </div>
          ))}
        </div>

        <div className="section-label">驿站功能</div>
        <div className="chips">
          {station.functions.map((f, i) => <Tag key={i} tone="neutral">{f}</Tag>)}
        </div>

        <div className="section-label">在场设备 / 设施</div>
        <div className="chips">
          {station.devices.map((d, i) => <Tag key={i} tone="cyan">{d}</Tag>)}
        </div>

        <div className="section-label">方案说明</div>
        <div className="tiny" style={{ color: 'var(--text-2)', lineHeight: 1.8 }}>{station.note}</div>

        <div className="section-label">运行巡检</div>
        <div className="timeline">
          {[
            { t: '设备状态自检完成', m: '回充舱 / 充电位 / 网络链路全部正常', done: true },
            { t: '任务编排已同步', m: '与城市智能体平台排班一致', done: true },
            { t: '下一班次待执行', m: station.phase, done: false },
          ].map((x, i) => (
            <div className={`tl-item ${x.done ? 'done' : 'wait'}`} key={i}>
              <div className="tl-title">{x.t}</div>
              <div className="tl-meta">{x.m}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="drawer-foot">
        <button className="btn" onClick={onClose}>关闭</button>
        <button className="btn" onClick={() => onAction?.(`已打开 ${station.code} 站点地图编辑`)}><MapPin size={13} />地图编辑</button>
        <button className="btn primary" onClick={() => onAction?.(`已下发 ${station.code} 站点巡检工单`)}><Wrench size={13} />站点巡检</button>
      </div>
    </Drawer>
  )
}

/* ---------------- Assistant ---------------- */
function buildReply(q) {
  const text = q
  const pending = ALARMS.filter(a => a.status === 'pending' || a.status === 'processing')
  if (/告警|待处置|预警|异常/.test(text)) {
    const lines = pending.slice(0, 5).map(a => `· ${a.time} ${a.title}（${SEVERITY[a.severity].label} · ${ALARM_STATUS[a.status].label}）— ${a.location}`).join('\n')
    return {
      tools: ['查询告警中心', '关联设备状态'],
      text: `当前共有 ${pending.length} 条未闭环告警，其中待处理 2 条、处理中 3 条：\n${lines}\n\n建议优先处置「消防通道杂物占用」与「设备机房温湿度异常」，两条均已定位点位并生成工单。需要我按区域或类型导出完整台账吗？`,
    }
  }
  if (/简报|报告|日报|巡检/.test(text)) {
    const r = REPORTS[0]
    return {
      tools: ['读取巡检报告', '汇总设备与告警', '生成简报'],
      text: `已为你生成《${r.title}》摘要：\n· 周期：${r.period}\n· 覆盖：${r.coverage}\n· 识别异常 ${r.issues} 项，已闭环 ${r.closed} 项，闭环率 ${r.rate}\n· 关键结论：${r.summary}\n\n完整报告含整改前后对比与影像抽检记录，可在「巡检报告」模块查看、分享或导出。`,
    }
  }
  if (/P3|补给|驿站|回充/.test(text)) {
    const s = STATIONS.find(x => x.id === 'P3')
    return {
      tools: ['查询站点档案', '核对设备在线状态'],
      text: `${s.code} ${s.name}（${s.area}）当前保障情况：\n· 功能：${s.functions.join('、')}\n· 在场设备：${s.devices.join('、')}\n· 成效：${s.kpi.map(k => `${k.label} ${k.value}`).join(' · ')}\n\n提示：${s.note}\n暂无设备缺口；建议关注 RM-DOG-05 回充结束后与 20:00 洗扫班次的衔接。`,
    }
  }
  if (/排班|冲突|低峰|错峰|夜间/.test(text)) {
    return {
      tools: ['读取任务计划', '时段重叠检测', '设备状态校验'],
      text: `夜间低峰时段（22:00–06:00）排班检查结果：\n· T-001 地库巡检 22:00–05:00 与 T-002 地库坡道扫洗 00:30–04:30 在 B1 同层重叠，已按路线分区错峰（R-B1-01 / R-B1-02），需保持车道上「巡检优先、扫洗避让」；\n· T-011 充电桩削峰填谷 23:00–06:00 与巡检重叠，但充电区独立，无通道冲突；\n· P3 回充舱 6 位，22:00–05:00 峰值占用 4 位，余量 2 位。\n\n结论：排班可用，建议将 T-002 起步时间顺延 15 分钟可完全消除坡道交汇。`,
    }
  }
  if (/低空|统飞|无人机|飞行/.test(text)) {
    const k = LOW_ALTITUDE.kpis
    return {
      tools: ['读取低空巡检平台', '汇总飞行架次', '统计跨部门复用'],
      text: `12 月「一网统飞」运行成效：\n· 飞行 ${k[0].value} 架次（计划完成率 96.2%）\n· 采集影像 ${k[1].value} 张，识别线索 ${k[2].value} 条，已交办 31 条\n· 合并同航线任务 24 次，跨部门复用率 ${k[3].value}\n· 应急优先调度 4 次，响应时间 <8 分钟\n\n提示：P5 屋面机巢已接入属地低空平台，西区楼顶机巢待接入。`,
    }
  }
  if (/能源|充电|储能|补能|光伏/.test(text)) {
    return {
      tools: ['读取能源管理', '统计充放电量'],
      text: `今日园区能源运行：\n· 充电量 4,286 kWh，谷电占比 72%\n· 削峰填谷节省电费 3,240 元，储能放电 1,120 kWh\n· 固定充电桩 24 台全部在线；移动储能 4 台（2 台待命 / 2 台作业）\n· 便携储能 18 台（应急物资柜）\n\n建议：23:00 后谷电时段集中补能，移动储能配合削峰。`,
    }
  }
  if (/设备|在线率|在线/.test(text)) {
    const total = DEVICES.length
    const online = DEVICES.filter(d => d.online).length
    const busy = DEVICES.filter(d => d.status === 'busy').length
    return {
      tools: ['读取设备台账', '统计在线状态'],
      text: `当前接入设备 ${total} 项（含设备群组）：\n· 在线 ${online} 项，在线率 ${(online / total * 100).toFixed(1)}%\n· 作业中 ${busy} 项，回充 / 补能 4 项，待命其余\n· 覆盖 4 大场景域、P1–P5 五个驿站节点\n\n需要我列出离线或低电量设备吗？`,
    }
  }
  if (/项目|方案|南太湖|背景|规模/.test(text)) {
    return {
      tools: ['读取方案知识库'],
      text: `南太湖CBD智能体枢纽：湖州城市集团投资 150 亿元，总建筑面积 170 万㎡；主地标「湖笔」318 米、66 层，次地标 199.9 米、36 层，东区约 39.2 万㎡、西区约 49.5 万㎡，累计招商去化率 33.1%。\n\n平台按「一脑 · 三站 · 多节点 · 两张网」建设，覆盖停车与车行、园区室内外、公共服务节点、低空与末端物流四大场景域。`,
    }
  }
  return {
    tools: ['读取平台上下文'],
    text: `我是润铭智能助手，已接入南太湖CBD 智能体枢纽的实时运行数据。你可以问我：\n· 今天的待处置告警与处置建议\n· 生成地库夜间巡检简报\n· P3 补给驿站保障情况\n· 夜间低峰排班冲突检查\n· 低空「一网统飞」成效\n· 园区能源与补能运行`,
  }
}

const HISTORY_SESSIONS = [
  { t: '夜间低峰排班冲突检查', m: '今天 15:42 · 识别 1 处可优化时段', q: '夜间低峰排班有没有冲突？' },
  { t: '12 月低空一网统飞成效', m: '今天 11:20 · 生成 4 项指标摘要', q: '低空一网统飞本月成效如何？' },
  { t: '地库夜间巡检简报', m: '昨天 09:05 · 已发布至巡检报告', q: '生成一份地库夜间巡检简报' },
]

export function Assistant({ open, onOpen, onClose }) {
  const [tab, setTab] = useState('chat')
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const [msgs, setMsgs] = useState([
    { role: 'ai', text: '你好，我是润铭智能助手。已接入南太湖CBD 智能体枢纽的站点、设备、任务与告警数据，可帮你查运行、出简报、做排班检查。', tools: [] },
  ])
  const bodyRef = useRef(null)
  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight
  }, [msgs, thinking, tab, open])

  const ask = (q) => {
    const question = (q ?? input).trim()
    if (!question) return
    setTab('chat')
    setMsgs(m => [...m, { role: 'me', text: question }])
    setInput('')
    setThinking(true)
    setTimeout(() => {
      const r = buildReply(question)
      setMsgs(m => [...m, { role: 'ai', text: r.text, tools: r.tools }])
      setThinking(false)
    }, 700)
  }

  if (!open) {
    return (
      <button className="assistant-fab" onClick={onOpen}>
        <Sparkles /> 润铭助手 <i className="spark" />
      </button>
    )
  }

  return (
    <div className="assistant">
      <div className="asst-head">
        <div className="asst-avatar"><Bot size={16} /></div>
        <div style={{ flex: 1 }}>
          <div className="asst-name">润铭助手 <span className="tiny" style={{ color: '#7fdcff', fontWeight: 400 }}>· 智能体平台问答</span></div>
          <div className="asst-sub">已连接 南太湖CBD 智能体枢纽 · 在线</div>
        </div>
        <button className="icon-btn" onClick={onClose} style={{ width: 28, height: 28 }}><X size={13} /></button>
      </div>
      <div className="asst-tabs">
        {[{ k: 'chat', l: '对话', I: MessageSquare }, { k: 'history', l: '历史会话', I: History }, { k: 'ops', l: '运维任务', I: Wrench }].map(t => (
          <button key={t.k} className={`asst-tab ${tab === t.k ? 'active' : ''}`} onClick={() => setTab(t.k)}><t.I size={12} style={{ verticalAlign: -2, marginRight: 4 }} />{t.l}</button>
        ))}
        <span style={{ marginLeft: 'auto', alignSelf: 'center' }} className="tiny muted mono">HOS-Agent</span>
      </div>

      {tab === 'chat' && (
        <>
          <div className="asst-body" ref={bodyRef}>
            {msgs.map((m, i) => (
              <div className={`msg ${m.role === 'ai' ? 'ai' : 'me'}`} key={i}>
                <div className="who">{m.role === 'ai' ? <Sparkles size={12} /> : <User size={12} />}</div>
                <div>
                  {m.tools?.length > 0 && (
                    <div className="tool-chips">
                      {m.tools.map((t, j) => <span className="tool-chip" key={j}><CheckCheck size={9} style={{ verticalAlign: -1, marginRight: 3 }} />{t}</span>)}
                    </div>
                  )}
                  <div className="bubble" style={{ whiteSpace: 'pre-line' }}>{m.text}</div>
                </div>
              </div>
            ))}
            {thinking && (
              <div className="msg ai">
                <div className="who"><Sparkles size={12} /></div>
                <div className="bubble" style={{ color: 'var(--muted)' }}>正在调用平台工具读取数据…</div>
              </div>
            )}
            {msgs.length === 1 && (
              <div className="prompt-chips" style={{ marginTop: 4 }}>
                {['南太湖CBD 今天有哪些待处置告警？', '生成一份地库夜间巡检简报', 'P3 补给驿站还缺哪些保障？', '夜间低峰排班有没有冲突？', '低空一网统飞本月成效如何？'].map((p, i) => (
                  <button className="prompt-chip" key={i} onClick={() => ask(p)}><Lightbulb size={11} style={{ verticalAlign: -1, marginRight: 5, color: 'var(--cyan)' }} />{p}</button>
                ))}
              </div>
            )}
          </div>
          <div className="asst-foot">
            <div className="asst-input-row">
              <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') ask() }} placeholder="问问园区运行、告警、排班…" />
              <button className="asst-send" onClick={() => ask()}><Send size={13} /></button>
            </div>
            <div className="asst-note">演示模式 · 回答基于平台内置方案与样例数据</div>
          </div>
        </>
      )}

      {tab === 'history' && (
        <div className="asst-body">
          {HISTORY_SESSIONS.map((h, i) => (
            <div className="hist-item" key={i} style={{ cursor: 'pointer' }} onClick={() => { setTab('chat'); ask(h.q) }}>
              <div className="t">{h.t}</div>
              <div className="m">{h.m}</div>
            </div>
          ))}
          <div className="tiny muted" style={{ marginTop: 4, textAlign: 'center' }}>点击历史会话可重新发起查询</div>
        </div>
      )}

      {tab === 'ops' && (
        <div className="asst-body">
          {[
            { t: '生成地库夜间巡检简报', s: '已完成', m: '今天 16:05 · 产物：巡检日报 PDF' },
            { t: '导出本周告警台账', s: '已完成', m: '今天 15:30 · 产物：CSV 42 条' },
            { t: '夜间低峰排班冲突检查', s: '已完成', m: '今天 15:42 · 识别 1 处可优化' },
            { t: 'P3 补给驿站保障核查', s: '待执行', m: '计划 17:00 自动执行' },
          ].map((o, i) => (
            <div className="hist-item" key={i}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div className="t" style={{ flex: 1 }}>{o.t}</div>
                <Tag tone={o.s === '已完成' ? 'green' : 'amber'}>{o.s}</Tag>
              </div>
              <div className="m">{o.m}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

/* ---------------- Toast ---------------- */
export function Toast({ text }) {
  if (!text) return null
  return <div className="toast"><CheckCircle2 size={14} />{text}</div>
}

/* ---------------- misc icons map ---------------- */
export const DOMAIN_ICONS = { '01': Zap, '02': Building2, '03': Coffee, '04': Plane }
