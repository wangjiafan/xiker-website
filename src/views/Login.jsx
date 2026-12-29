import React, { useEffect, useRef, useState } from 'react'
import {
  Eye, EyeOff, Lock, UserRound, ArrowRight, ShieldCheck, Loader2, AlertCircle,
  MapPin, Check,
} from 'lucide-react'
import { BRAND, DEVICES, STATIONS, ROUTES, DOMAINS } from '../data.js'

export const ACCOUNTS = [
  { account: 'runming', password: 'runming6688', name: '润铭运营', role: '平台管理员', initial: '润', scope: '全平台 13 个模块' },
  { account: 'dispatch', password: 'runming6688', name: '值班调度', role: '调度员', initial: '调', scope: '调度 / 告警 / 巡检' },
  { account: 'guest', password: 'runming6688', name: '园区访客', role: '访客（浏览）', initial: '访', scope: '浏览全部页面' },
]

const STATS = [
  { k: '设备资产', v: `${DEVICES.length} 台`, s: '四类场景机器人' },
  { k: '服务驿站', v: `${STATIONS.length} 站`, s: 'P1–P5 点位网络' },
  { k: '巡检路线', v: `${ROUTES.length} 条`, s: '跨场景路线模板' },
  { k: '场景赛道', v: `${DOMAINS.length} 类`, s: '静态交通 / 园区 / 公服 / 低空' },
]

export default function Login({ onLogin }) {
  const [account, setAccount] = useState('')
  const [password, setPassword] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const timerRef = useRef(null)
  const accountRef = useRef(null)

  useEffect(() => {
    accountRef.current && accountRef.current.focus()
    return () => clearTimeout(timerRef.current)
  }, [])

  const submit = (e) => {
    if (e) e.preventDefault()
    if (loading) return
    const acc = account.trim()
    if (!acc || !password) {
      setError('请输入账号和密码')
      return
    }
    const hit = ACCOUNTS.find(a => a.account.toLowerCase() === acc.toLowerCase() && a.password === password)
    if (!hit) {
      setError('账号或密码不正确，请重试')
      return
    }
    setError('')
    setLoading(true)
    timerRef.current = setTimeout(() => {
      onLogin({ account: hit.account, name: hit.name, role: hit.role, initial: hit.initial }, remember)
    }, 600)
  }

  return (
    <div className="login-page">
      <div className="login-bg" aria-hidden="true">
        <div className="login-grid" />
        <div className="login-glow a" />
        <div className="login-glow b" />
      </div>

      <section className="login-visual">
        <div className="login-hero" style={{ backgroundImage: "url('/assets/cbd-hero.png')" }} />
        <div className="login-hero-mask" />
        <div className="login-visual-inner">
          <div className="login-brand">
            <img className="login-logo" src="/assets/logo-light.png" alt="润铭科技 Runming" />
            <div className="login-logo-sub">城市智能体调度平台 · UNIFIED CITY AGENT DISPATCH</div>
          </div>

          <div className="login-copy">
            <div className="login-kicker"><span className="pulse-dot" />南太湖CBD 机器人场景落地方案 · 调度中枢</div>
            <h1>一个平台，<br />调度整座园区的智能体</h1>
            <p>
              以「一脑 · 三站 · 多节点 · 两张网」为底座，把静态交通、园区室内外、公共服务节点与低空末端物流四类场景，
              收进同一套设备、任务、告警与能源视图。
            </p>
            <div className="login-stats">
              {STATS.map(s => (
                <div className="login-stat" key={s.k}>
                  <b>{s.v}</b>
                  <span>{s.k}</span>
                  <small>{s.s}</small>
                </div>
              ))}
            </div>
          </div>

          <div className="login-visual-foot">
            <span><MapPin size={12} />{BRAND.city} · 170 万㎡ 复合园区</span>
            <span>{BRAND.company}</span>
          </div>
        </div>
      </section>

      <section className="login-panel">
        <form className="login-card" onSubmit={submit} noValidate>
          <div className="login-card-head">
            <div className="login-badge"><ShieldCheck size={14} />统一身份认证 · 演示环境</div>
            <h2>登录调度平台</h2>
            <p>请使用平台分配的账号登录。本环境为方案演示，数据为模拟数据。</p>
          </div>

          <label className="login-field">
            <span>账号</span>
            <div className={`login-input ${error ? 'has-error' : ''}`}>
              <UserRound size={15} />
              <input
                ref={accountRef}
                value={account}
                onChange={e => { setAccount(e.target.value); setError('') }}
                placeholder="请输入账号"
                autoComplete="username"
                spellCheck={false}
              />
            </div>
          </label>

          <label className="login-field">
            <span>密码</span>
            <div className={`login-input ${error ? 'has-error' : ''}`}>
              <Lock size={15} />
              <input
                type={showPwd ? 'text' : 'password'}
                value={password}
                onChange={e => { setPassword(e.target.value); setError('') }}
                placeholder="请输入密码"
                autoComplete="current-password"
              />
              <button type="button" className="pwd-eye" onClick={() => setShowPwd(v => !v)} tabIndex={-1} title={showPwd ? '隐藏密码' : '显示密码'}>
                {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </label>

          <div className="login-row">
            <button type="button" className={`check ${remember ? 'on' : ''}`} onClick={() => setRemember(v => !v)}>
              <i>{remember && <Check size={11} />}</i>记住登录状态（7 天）
            </button>
            <button type="button" className="link-btn" onClick={() => setError('演示环境不提供自助找回密码，请联系平台管理员重置')}>忘记密码？</button>
          </div>

          {error && (
            <div className="login-error" role="alert"><AlertCircle size={14} /><span>{error}</span></div>
          )}

          <button type="submit" className={`login-submit ${loading ? 'loading' : ''}`} disabled={loading}>
            {loading ? <><Loader2 size={15} className="spin" />正在校验身份…</> : <>登录<ArrowRight size={15} /></>}
          </button>

        </form>

        <div className="login-foot">
          <span>© 2026 {BRAND.company}</span>
          <span>v1.0.0-demo · 方案演示环境</span>
        </div>
      </section>
    </div>
  )
}
