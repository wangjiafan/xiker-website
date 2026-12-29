import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  LayoutDashboard, MonitorPlay, MapPin, Cpu, ListChecks, Route, BellRing, Radio, FileText, Zap, Plane,
  Smartphone, Settings, Search, Sparkles, User, CloudSun, ChevronRight, Menu, X, LogOut, ShieldCheck,
} from 'lucide-react'
import { Assistant, Toast } from './components.jsx'
import Login from './views/Login.jsx'
import { Dashboard, OpsScreen } from './views/Overview.jsx'
import { DevicesView, StationsView, DeviceDrawerHost, StationDrawerHost } from './views/Resources.jsx'
import { TasksView, AlarmsView, ReportsView } from './views/Dispatch.jsx'
import { EnergyView, LowAltitudeView } from './views/EnergyAir.jsx'
import { MiniProgramView, SettingsView } from './views/Solution.jsx'
import { ALARMS, BRAND, TENANTS } from './data.js'

const MENU = [
  { group: '总览', items: [
    { key: 'dashboard', label: '首页', icon: LayoutDashboard },
    { key: 'ops', label: '运营大屏', icon: MonitorPlay },
  ] },
  { group: '资源', items: [
    { key: 'stations', label: '站点管理', icon: MapPin },
    { key: 'devices', label: '设备管理', icon: Cpu },
  ] },
  { group: '调度', items: [
    { key: 'tasks', label: '任务管理', icon: ListChecks },
    { key: 'routes', label: '路线模板', icon: Route },
  ] },
  { group: '事件与报告', items: [
    { key: 'alarms', label: '预警中心', icon: BellRing },
    { key: 'events', label: '事件中心', icon: Radio },
    { key: 'reports', label: '巡检报告', icon: FileText },
  ] },
  { group: '能源与低空', items: [
    { key: 'energy', label: '能源与补能', icon: Zap },
    { key: 'lowaltitude', label: '低空统飞', icon: Plane },
  ] },
  { group: '移动端', items: [
    { key: 'miniprogram', label: '小程序预览', icon: Smartphone },
  ] },
  { group: '系统', items: [
    { key: 'settings', label: '系统设置', icon: Settings },
  ] },
]

const TITLES = {
  dashboard: '首页', ops: '运营大屏', stations: '站点管理', devices: '设备管理', tasks: '任务管理', routes: '路线模板',
  alarms: '预警中心', events: '事件中心', reports: '巡检报告', energy: '能源与补能', lowaltitude: '低空统飞',
  miniprogram: '小程序预览', settings: '系统设置',
}

const AUTH_KEY = 'rm_platform_auth_v1'
const AUTH_TTL = 7 * 24 * 3600 * 1000

function readAuth() {
  try {
    for (const store of [window.localStorage, window.sessionStorage]) {
      const raw = store.getItem(AUTH_KEY)
      if (!raw) continue
      const data = JSON.parse(raw)
      if (data && data.account && data.ts && Date.now() - data.ts < AUTH_TTL) return data
      store.removeItem(AUTH_KEY)
    }
  } catch (e) { /* 存储不可用时按未登录处理 */ }
  return null
}

export default function App() {
  const [user, setUser] = useState(readAuth)
  const [menuOpen, setMenuOpen] = useState(false)
  const [view, setView] = useState('dashboard')
  const [device, setDevice] = useState(null)
  const [station, setStation] = useState(null)
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [alarms, setAlarms] = useState(ALARMS)
  const [tenant, setTenant] = useState(TENANTS[0])
  const timerRef = useRef(null)
  const contentRef = useRef(null)
  const openCount = useMemo(() => alarms.filter(a => a.status === 'pending' || a.status === 'processing').length, [alarms])

  const showToast = (text) => {
    setToast(text)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setToast(''), 2400)
  }
  const navigate = (key) => {
    setView(key)
    setDevice(null)
    setStation(null)
    if (contentRef.current) contentRef.current.scrollTop = 0
  }
  useEffect(() => () => clearTimeout(timerRef.current), [])

  const cycleTenant = () => {
    const i = TENANTS.findIndex(t => t.id === tenant.id)
    const next = TENANTS[(i + 1) % TENANTS.length]
    setTenant(next)
    showToast(`已切换园区视图：${next.name}（演示）`)
  }

  const handleLogin = (u, remember) => {
    const data = { ...u, ts: Date.now() }
    try {
      const target = remember ? window.localStorage : window.sessionStorage
      const other = remember ? window.sessionStorage : window.localStorage
      target.setItem(AUTH_KEY, JSON.stringify(data))
      other.removeItem(AUTH_KEY)
    } catch (e) { /* 存储不可用时仅本次会话有效 */ }
    setUser(data)
    setView('dashboard')
  }

  const handleLogout = () => {
    try {
      window.localStorage.removeItem(AUTH_KEY)
      window.sessionStorage.removeItem(AUTH_KEY)
    } catch (e) { /* 忽略 */ }
    setMenuOpen(false)
    setUser(null)
    setView('dashboard')
    setDevice(null)
    setStation(null)
    setAssistantOpen(false)
  }

  if (!user) return <Login onLogin={handleLogin} />

  const renderView = () => {
    switch (view) {
      case 'dashboard': return <Dashboard onSelectDevice={setDevice} onSelectStation={setStation} onNavigate={navigate} showToast={showToast} />
      case 'ops': return <OpsScreen onSelectStation={setStation} onSelectDevice={setDevice} />
      case 'devices': return <DevicesView selectedDevice={device} setSelectedDevice={setDevice} showToast={showToast} />
      case 'stations': return <StationsView selectedStation={station} setSelectedStation={setStation} showToast={showToast} />
      case 'tasks': return <TasksView initialTab="plan" showToast={showToast} onNavigate={navigate} />
      case 'routes': return <TasksView initialTab="routes" showToast={showToast} onNavigate={navigate} />
      case 'alarms': return <AlarmsView alarms={alarms} setAlarms={setAlarms} initialTab="alarm" showToast={showToast} />
      case 'events': return <AlarmsView alarms={alarms} setAlarms={setAlarms} initialTab="event" showToast={showToast} />
      case 'reports': return <ReportsView showToast={showToast} />
      case 'energy': return <EnergyView showToast={showToast} />
      case 'lowaltitude': return <LowAltitudeView showToast={showToast} />
      case 'miniprogram': return <MiniProgramView showToast={showToast} />
      case 'settings': return <SettingsView showToast={showToast} />
      default: return null
    }
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <img className="brand-lockup" src="/assets/logo-light.png" alt="润铭科技 Runming" />
          <img className="brand-mark" src="/assets/logo-mark.png" alt="润铭科技" />
          <div className="brand-plat">城市智能体调度平台</div>
        </div>
        <nav className="nav">
          {MENU.map(g => (
            <React.Fragment key={g.group}>
              <div className="nav-group-title">{g.group}</div>
              {g.items.map(it => (
                <button key={it.key} className={`nav-item ${view === it.key ? 'active' : ''}`} onClick={() => navigate(it.key)} title={it.label}>
                  <it.icon />
                  <span>{it.label}</span>
                  {it.key === 'alarms' && openCount > 0 && <span className="nav-count">{openCount}</span>}
                </button>
              ))}
            </React.Fragment>
          ))}
        </nav>
        <div className="side-foot">
          <b>厦门市润铭网络科技有限公司</b>
          南太湖CBD智能体枢纽 · 演示环境
          <div><span className="version-chip">v1.0.0-demo</span></div>
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <div className="crumb">
            <span>{BRAND.project}</span>
            <ChevronRight size={13} />
            <b>{TITLES[view]}</b>
          </div>
          <div className="topbar-search">
            <Search size={13} />
            <input placeholder="全局搜索设备 / 站点 / 任务 / 告警…" onKeyDown={e => {
              if (e.key === 'Enter' && e.target.value.trim()) {
                if (e.target.value.includes('告警')) navigate('alarms')
                else if (e.target.value.includes('任务')) navigate('tasks')
                else navigate('devices')
                showToast(`已检索「${e.target.value}」（演示）`)
              }
            }} />
          </div>
          <div className="top-right">
            <button className="weather-chip" onClick={cycleTenant} title="切换园区视图" style={{ cursor: 'pointer' }}>
              <MapPin size={13} style={{ color: '#7fdcff' }} />{tenant.name}<small>▾</small>
            </button>
            <span className="weather-chip"><CloudSun />6℃ 晴<small>· 夜间作业窗口 22:00</small></span>
            <span className="live-dot" style={{ margin: '0 4px' }}><i />LIVE</span>
            <button className="icon-btn" title="预警中心" onClick={() => navigate('alarms')}>
              <BellRing size={15} />
              {openCount > 0 && <span className="badge">{openCount}</span>}
            </button>
            <button className="icon-btn" title="润铭助手" onClick={() => setAssistantOpen(true)}><Sparkles size={15} /></button>
            <div className="user-wrap">
              <button className="user-chip" onClick={() => setMenuOpen(v => !v)} title="账号与退出">
                <div className="avatar">{user.initial}</div>
                <span>{user.name} · {user.role}</span>
                <ChevronRight size={12} className={`user-caret ${menuOpen ? 'open' : ''}`} />
              </button>
              {menuOpen && (
                <>
                  <div className="user-mask" onClick={() => setMenuOpen(false)} />
                  <div className="user-menu">
                    <div className="user-menu-head">
                      <div className="avatar">{user.initial}</div>
                      <div>
                        <b>{user.name}</b>
                        <small>{user.role} · 账号 {user.account}</small>
                      </div>
                    </div>
                    <div className="user-menu-role"><ShieldCheck size={13} />当前为方案演示环境，权限为展示级</div>
                    <button className="user-menu-item" onClick={() => { setMenuOpen(false); navigate('settings') }}>
                      <Settings size={14} />账号与权限设置
                    </button>
                    <button className="user-menu-item danger" onClick={handleLogout}>
                      <LogOut size={14} />退出登录
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        <main className="content" ref={contentRef}>
          {renderView()}
        </main>
      </div>

      <DeviceDrawerHost device={device} setDevice={setDevice} showToast={showToast} />
      <StationDrawerHost station={station} setStation={setStation} showToast={showToast} />

      <Assistant open={assistantOpen} onOpen={() => setAssistantOpen(true)} onClose={() => setAssistantOpen(false)} />
      <Toast text={toast} />
    </div>
  )
}
