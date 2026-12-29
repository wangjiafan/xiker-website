import React, { useState } from 'react'
import {
  Layers, Building2, MapPin, ShieldCheck, Clock, Download, Share2, ArrowRight, ArrowDown, CheckCircle2,
  Cpu, Boxes, Coffee, Plane, Route, Zap, Smartphone, QrCode, BellRing, Camera, ScanLine, Wifi,
  Settings, User, Users, KeyRound, Database, Globe2, FileText, Info, ChevronRight, Send, Home,
  ListChecks, BatteryCharging, Eye, Lock, SlidersHorizontal, RefreshCw, Radio, Server, Link2, Activity,
} from 'lucide-react'
import { Panel, Tag, Progress } from '../components.jsx'
import { PROJECT, DOMAINS, LAYERS, PHASES, CHECKS, RECOGNITION, BRAND, STATIONS, DEVICES, TASKS, ALARMS, TENANTS } from '../data.js'

/* ================= Solution ================= */
export function SolutionView({ showToast, onNavigate }) {
  const [openDomain, setOpenDomain] = useState('01')
  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-title"><Layers />方案底座 · 南太湖CBD智能体枢纽</div>
          <div className="page-desc">以一个平台覆盖四大场景域：静态交通空间、园区室内外空间、公共服务节点、低空与末端物流；场景域可整体调整、能力可跨场景复用，设备仅作参考，按场景组合配置。</div>
        </div>
        <div className="page-actions">
          <button className="btn" onClick={() => showToast('已打开方案原文：南太湖CBD机器人场景落地方案.pdf')}><FileText size={13} />方案原文</button>
          <button className="btn primary" onClick={() => showToast('已生成方案一页纸摘要（演示）')}><Download size={13} />导出方案摘要</button>
        </div>
      </div>

      <div className="grid g4" style={{ marginBottom: 12 }}>
        {[
          { l: PROJECT.investLabel, v: PROJECT.invest, s: '湖州城市集团投资' },
          { l: PROJECT.areaLabel, v: PROJECT.area, s: '复合园区 · 多业态' },
          { l: PROJECT.landmarkLabel, v: PROJECT.landmark, s: 'LEED CS 金级预认证' },
          { l: PROJECT.rateLabel, v: PROJECT.rate, s: '去化面积 32.86 万㎡' },
        ].map((k, i) => (
          <div className="kpi-card" key={i} style={{ '--glow': ['rgba(51,204,255,.24)', 'rgba(85,121,255,.24)', 'rgba(245,166,35,.24)', 'rgba(52,223,160,.24)'][i] }}>
            <div className="kpi-label">{k.l}</div>
            <div className="kpi-value" style={{ fontSize: 24 }}>{k.v}</div>
            <div className="kpi-foot">{k.s}</div>
          </div>
        ))}
      </div>

      <div className="grid g21" style={{ marginBottom: 12 }}>
        <Panel title="一脑 · 三站 · 多节点 · 两张网" icon={Layers} sub="四层架构分工">
          <div className="arch-stack">
            {LAYERS.map((l, i) => (
              <React.Fragment key={l.key}>
                <div className="arch-layer" style={{ '--ac': ['#33ccff', '#f5a623', '#34dfa0', '#9b70ff'][i] }}>
                  <div className="lt">{l.title}</div>
                  <div className="ld">{l.desc}</div>
                  <div className="chips">{l.tags.map(t => <Tag key={t} tone="neutral">{t}</Tag>)}</div>
                </div>
                {i < LAYERS.length - 1 && <div style={{ textAlign: 'center', color: '#4a5c80', margin: '-2px 0' }}><ArrowDown size={13} /></div>}
              </React.Fragment>
            ))}
          </div>
        </Panel>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Panel title="项目背景" icon={Building2} sub="170 万㎡ 复合园区">
            {PROJECT.buildings.map(b => (
              <div className="task-mini" key={b.name}>
                <div className="task-mini-top"><span className="strong">{b.name}</span><span className="mono tiny" style={{ color: '#7fdcff' }}>{b.tag}</span></div>
                <div className="tiny muted" style={{ marginTop: 3, lineHeight: 1.6 }}>{b.desc}</div>
              </div>
            ))}
          </Panel>
          <Panel title="平台能力" icon={Cpu} sub="不新建机房 · 只做业务接入与经营层">
            <div className="chips" style={{ marginBottom: 8 }}>
              {['城市智能体调度平台', '智慧停充管理', '低空统管调度'].map(t => <Tag key={t} tone="cyan">{t}</Tag>)}
            </div>
            <div className="chips">
              {['车辆管理', '车场管理', '决策支撑', '人员管理', '财务管理', '权限管理'].map(t => <Tag key={t} tone="neutral">{t}</Tag>)}
            </div>
            <div className="tiny muted" style={{ marginTop: 9, lineHeight: 1.7 }}>部署于园区现有运营中心，统一多机任务调度、事件闭环派单、电池与能耗管理、经营数据中台及安防权限。</div>
          </Panel>
        </div>
      </div>

      <div className="section-label">四大场景域 · 按需增减</div>
      <div className="grid g2" style={{ marginBottom: 12 }}>
        {DOMAINS.map(d => (
          <Panel key={d.id} title={`${d.id} ${d.name}`} icon={{ '01': Zap, '02': Building2, '03': Coffee, '04': Plane }[d.id]} sub={d.short}
            style={{ borderColor: openDomain === d.id ? `${d.color}66` : undefined }}>
            <div className="tiny" style={{ color: 'var(--text-2)', lineHeight: 1.7, marginBottom: 8 }}>{d.desc}</div>
            {d.items.map(it => (
              <div key={it.name} style={{ display: 'flex', gap: 9, padding: '7px 0', borderBottom: '1px dashed rgba(133,166,255,.1)' }}>
                <span style={{ width: 4, borderRadius: 4, background: d.color, boxShadow: `0 0 8px ${d.color}88`, flex: '0 0 4px', margin: '3px 0' }} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                    <span className="strong" style={{ fontSize: 12.5 }}>{it.name}</span>
                    <Tag tone="neutral">{it.device}</Tag>
                  </div>
                  <div className="tiny muted" style={{ marginTop: 3, lineHeight: 1.6 }}>{it.note}</div>
                </div>
              </div>
            ))}
          </Panel>
        ))}
      </div>

      <div className="grid g2" style={{ marginBottom: 12 }}>
        <Panel title="三期推进节奏" icon={Clock} sub="先内场后空域 · 先轻资产验证">
          <div className="timeline-h" style={{ gridTemplateColumns: '1fr' }}>
            {PHASES.map((p, i) => (
              <div className="phase" key={p.id} style={{ marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="range">{p.range}</span>
                  <span className="nm" style={{ margin: 0 }}>{p.name}</span>
                  <Tag tone={p.status === '进行中' ? 'green' : p.status === '待启动' ? 'amber' : 'neutral'} style={{ marginLeft: 'auto' }}>{p.status}</Tag>
                </div>
                <div className="ds" style={{ marginTop: 4 }}>{p.desc}</div>
                <div className="chips" style={{ marginTop: 7 }}>{p.work.map(w => <Tag key={w} tone="neutral">{w}</Tag>)}</div>
                <div className="phase-bar"><i style={{ width: `${[45, 12, 0][i]}%` }} /></div>
              </div>
            ))}
          </div>
        </Panel>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Panel title="落地前三项核查" icon={ShieldCheck} sub="以园区确认的空间条件为准">
            <div className="grid g3">
              {CHECKS.map(c => (
                <div className="check-card" key={c.title}>
                  <h4>{c.title}</h4>
                  <div className="chips">{c.items.map(i => <span className="chip" key={i}>{i}</span>)}</div>
                </div>
              ))}
            </div>
            <div className="tiny muted" style={{ marginTop: 9, lineHeight: 1.7 }}>园区已有低空平台时优先接入，不重复建设；空域协调、飞行安全与数据授权由牵头单位统一落实。</div>
          </Panel>
          <Panel title="AI 识别算法 · 按点位启用、支持云端升级" icon={Eye} sub="识别结果自动截图、定位点位并生成工单">
            {RECOGNITION.map(g => (
              <div key={g.group} style={{ display: 'flex', gap: 9, alignItems: 'flex-start', padding: '6px 0', borderBottom: '1px dashed rgba(133,166,255,.08)' }}>
                <span className="tiny muted" style={{ width: 62, flex: '0 0 62px', paddingTop: 2 }}>{g.group}</span>
                <div className="chips" style={{ flex: 1 }}>{g.items.map(i => <Tag key={i} tone="cyan">{i}</Tag>)}</div>
              </div>
            ))}
          </Panel>
        </div>
      </div>

      <div className="panel" style={{ padding: '12px 16px' }}>
        <div className="tiny muted" style={{ lineHeight: 1.8 }}>
          <Info size={12} style={{ verticalAlign: -2, marginRight: 5, color: 'var(--cyan)' }} />
          口径说明：本平台按《南太湖CBD机器人场景落地方案》构建，设备型号与参数摘自方案原文，运行数据为演示样例；方案中设备仅作参考，可整体调整、能力可跨场景复用，以项目落地实际需求为准，按场景组合配置。
        </div>
      </div>
    </div>
  )
}

/* ================= Mini Program ================= */
export function MiniProgramView({ showToast }) {
  const [tab, setTab] = useState('home')
  const role = '润铭运营'
  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-title"><Smartphone />移动端 · 润铭机器人助手</div>
          <div className="page-desc">面向园区值守、运维与物业人员的移动触手：告警推送与处置、扫码控制设备、巡检打卡、视频回传与远程接管；与 PC 平台共用同一账号、权限与数据底座。</div>
        </div>
        <div className="page-actions">
          <button className="btn" onClick={() => showToast('已生成小程序体验码（演示）')}><QrCode size={13} />生成体验码</button>
          <button className="btn primary" onClick={() => showToast('已同步当前 PC 平台菜单与权限到小程序（演示）')}><RefreshCw size={13} />同步菜单权限</button>
        </div>
      </div>

      <div className="mp-stage">
        <div className="phone">
          <div className="phone-notch" />
          <div className="phone-screen">
            <div className="phone-status"><span>16:06</span><span style={{ display: 'flex', gap: 5, alignItems: 'center' }}><Wifi size={11} /> 5G <span style={{ display: 'inline-block', width: 18, height: 9, border: '1px solid #cfe0ff', borderRadius: 2, padding: 1 }}><i style={{ display: 'block', width: '70%', height: '100%', background: '#cfe0ff' }} /></span></span></div>
            <div className="mp-head">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div className="mp-title"><Smartphone size={16} />润铭机器人助手</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '3px 8px', borderRadius: 14, border: '1px solid rgba(133,166,255,.25)', background: 'rgba(10,18,36,.6)', fontSize: 11 }}><b>···</b><span style={{ width: 1, height: 10, background: 'rgba(133,166,255,.3)' }} /><span style={{ width: 11, height: 11, borderRadius: '50%', border: '1.5px solid #cfe0ff', display: 'inline-block' }} /></div>
              </div>
              <div className="mp-sub">南太湖CBD 智能体枢纽 · {role}</div>
            </div>

            <div className="mp-body">
              {tab === 'home' && (
                <>
                  <div className="mp-kpis">
                    <div className="mp-kpi"><b>34</b><span>在线设备</span></div>
                    <div className="mp-kpi"><b style={{ color: '#ff9b9b' }}>5</b><span>待处置告警</span></div>
                    <div className="mp-kpi"><b style={{ color: '#7fdcff' }}>46</b><span>今日任务</span></div>
                  </div>
                  <div className="mp-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <span className="strong" style={{ fontSize: 12 }}>快捷操作</span>
                      <span className="tiny muted">全部</span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, textAlign: 'center' }}>
                      {[{ I: ScanLine, l: '扫码控制' }, { I: BellRing, l: '告警处置' }, { I: MapPin, l: '巡检打卡' }, { I: BatteryCharging, l: '召唤回充' }].map(x => (
                        <div key={x.l} onClick={() => showToast(`小程序：已打开「${x.l}」（演示）`)} style={{ cursor: 'pointer' }}>
                          <div style={{ width: 38, height: 38, margin: '0 auto 4px', borderRadius: 12, display: 'grid', placeItems: 'center', background: 'rgba(51,204,255,.12)', color: '#7fdcff' }}><x.I size={17} /></div>
                          <div style={{ fontSize: 9.5, color: 'var(--text-2)' }}>{x.l}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mp-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                      <span className="strong" style={{ fontSize: 12 }}>实时告警</span>
                      <span className="tiny" style={{ color: '#7fdcff' }}>查看全部</span>
                    </div>
                    {ALARMS.filter(a => a.status !== 'resolved' && a.status !== 'ignored').slice(0, 3).map(a => (
                      <div className="mp-task" key={a.id}>
                        <div className="ic" style={{ background: 'rgba(255,107,107,.14)', color: '#ff9b9b' }}><BellRing size={13} /></div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div className="tt ellipsis">{a.title}</div>
                          <div className="mm ellipsis">{a.time} · {a.location}</div>
                        </div>
                        <Tag tone={a.severity === 'major' ? 'red' : a.severity === 'minor' ? 'amber' : 'cyan'}>{a.status === 'pending' ? '待处理' : '处理中'}</Tag>
                      </div>
                    ))}
                  </div>
                  <div className="mp-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <span className="strong" style={{ fontSize: 12 }}>进行中任务</span>
                      <span className="tiny" style={{ color: '#7fdcff' }}>任务中心</span>
                    </div>
                    {TASKS.filter(t => t.status === 'running').slice(0, 3).map(t => (
                      <div key={t.id} style={{ padding: '6px 0', borderBottom: '1px dashed rgba(133,166,255,.08)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}><span>{t.name}</span><span className="mono tiny" style={{ color: '#7fdcff' }}>{t.progress}%</span></div>
                        <Progress value={t.progress} style={{ marginTop: 5 }} />
                        <div className="mm" style={{ fontSize: 9, color: 'var(--muted)', marginTop: 4 }}>{t.window} · {t.route}</div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {tab === 'tasks' && (
                <>
                  <div className="mp-card" style={{ display: 'flex', gap: 6 }}>
                    {['执行中 8', '待执行 7', '已完成 31'].map((x, i) => (
                      <div key={x} style={{ flex: 1, textAlign: 'center', padding: '6px 0', borderRadius: 9, fontSize: 10.5, background: i === 0 ? 'rgba(51,204,255,.15)' : 'rgba(133,166,255,.07)', color: i === 0 ? '#b8eeff' : 'var(--muted)', border: i === 0 ? '1px solid rgba(51,204,255,.35)' : '1px solid transparent' }}>{x}</div>
                    ))}
                  </div>
                  {TASKS.filter(t => t.status === 'running' || t.status === 'pending').slice(0, 8).map(t => (
                    <div className="mp-card" key={t.id} onClick={() => showToast(`小程序：查看任务 ${t.id}`)} style={{ cursor: 'pointer' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span className="strong" style={{ fontSize: 12, flex: 1 }}>{t.name}</span>
                        <Tag tone={t.status === 'running' ? 'cyan' : 'amber'}>{t.status === 'running' ? '执行中' : '待执行'}</Tag>
                      </div>
                      <div className="mm" style={{ fontSize: 9.5, color: 'var(--muted)', marginTop: 4 }}>{t.id} · {t.window} · {t.freq} · {t.station}</div>
                      <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
                        {t.devices.slice(0, 3).map(d => <Tag key={d} tone="neutral" style={{ fontSize: 9 }}>{d}</Tag>)}
                      </div>
                      {t.status === 'running' && <Progress value={t.progress} style={{ marginTop: 7 }} />}
                    </div>
                  ))}
                </>
              )}

              {tab === 'devices' && (
                <>
                  <div className="mp-card" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <ScanLine size={16} style={{ color: '#7fdcff' }} />
                    <span style={{ fontSize: 11.5, color: 'var(--text-2)' }}>扫描设备铭牌二维码，快速绑定与控制</span>
                  </div>
                  {DEVICES.filter(d => ['RM-DOG-01', 'RM-SCR-01', 'RM-UAV-01', 'RM-EMR-01', 'RM-LGV-01', 'RM-WEL-01'].includes(d.id)).map(d => (
                    <div className="mp-card" key={d.id} onClick={() => showToast(`小程序：打开 ${d.id} 设备控制`)} style={{ cursor: 'pointer' }}>
                      <div style={{ display: 'flex', gap: 9, alignItems: 'center' }}>
                        <img src={`/assets/${d.image}`} alt="" style={{ width: 44, height: 38, objectFit: 'contain', borderRadius: 8, background: 'rgba(255,255,255,.04)' }} />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 12 }} className="strong">{d.name}</div>
                          <div className="mm" style={{ fontSize: 9.5, color: 'var(--muted)', marginTop: 2 }}>{d.id} · {d.location}</div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <Tag tone={d.status === 'busy' ? 'cyan' : d.status === 'charging' ? 'amber' : 'green'}>{d.status === 'busy' ? '作业中' : d.status === 'charging' ? '回充中' : '待命'}</Tag>
                          <div className="tiny mono muted" style={{ marginTop: 3 }}>{d.battery ?? '—'}%</div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                        <button className="btn sm" style={{ flex: 1, height: 24, fontSize: 10 }} onClick={(e) => { e.stopPropagation(); showToast(`小程序：已下发 ${d.id} 回充指令`) }}>回充</button>
                        <button className="btn sm" style={{ flex: 1, height: 24, fontSize: 10 }} onClick={(e) => { e.stopPropagation(); showToast(`小程序：已调用 ${d.id} 实时视频`) }}>视频</button>
                        <button className="btn sm primary" style={{ flex: 1, height: 24, fontSize: 10 }} onClick={(e) => { e.stopPropagation(); showToast(`小程序：已下发 ${d.id} 立即执行`) }}>执行</button>
                      </div>
                    </div>
                  ))}
                </>
              )}

              {tab === 'me' && (
                <>
                  <div className="mp-card" style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <div className="avatar" style={{ width: 42, height: 42, fontSize: 16 }}>润</div>
                    <div style={{ flex: 1 }}>
                      <div className="strong" style={{ fontSize: 13 }}>{role}</div>
                      <div className="mm" style={{ fontSize: 10, color: 'var(--muted)', marginTop: 2 }}>平台管理员 · 南太湖CBD</div>
                    </div>
                    <ChevronRight size={15} style={{ color: 'var(--muted)' }} />
                  </div>
                  <div className="mp-kpis">
                    <div className="mp-kpi"><b>8</b><span>我的工单</span></div>
                    <div className="mp-kpi"><b>12</b><span>巡检打卡</span></div>
                    <div className="mp-kpi"><b>96%</b><span>处置及时率</span></div>
                  </div>
                  {[{ I: BellRing, l: '消息通知', d: '告警推送 / 工单提醒' }, { I: Users, l: '团队与权限', d: '园区运营 / 运维工程师 / 物业值守' }, { I: Camera, l: '视频回传与远程接管', d: '实时影像 / 喊话 / 急停' }, { I: Settings, l: '设置', d: '字体、通知与缓存' }].map(x => (
                    <div className="mp-card" key={x.l} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                      <div style={{ width: 30, height: 30, borderRadius: 9, display: 'grid', placeItems: 'center', background: 'rgba(51,204,255,.1)', color: '#7fdcff' }}><x.I size={15} /></div>
                      <div style={{ flex: 1 }}><div style={{ fontSize: 12 }}>{x.l}</div><div className="mm" style={{ fontSize: 9.5, color: 'var(--muted)', marginTop: 2 }}>{x.d}</div></div>
                      <ChevronRight size={14} style={{ color: 'var(--muted)' }} />
                    </div>
                  ))}
                </>
              )}
            </div>

            <div className="mp-tabbar">
              {[{ k: 'home', l: '首页', I: Home }, { k: 'tasks', l: '任务', I: ListChecks }, { k: 'devices', l: '设备', I: Cpu }, { k: 'me', l: '我的', I: User }].map(t => (
                <button key={t.k} className={`mp-tab ${tab === t.k ? 'active' : ''}`} onClick={() => setTab(t.k)}><t.I /><span>{t.l}</span></button>
              ))}
            </div>
          </div>
        </div>

        <div className="mp-feature-list">
          <Panel title="移动端能力" icon={Smartphone} sub="与 PC 平台同源 · 权限实时校验">
            <div className="grid g2">
              {[
                { I: BellRing, t: '告警推送与处置', d: '告警按等级推送至责任人，支持现场拍照、转派、复核与一键归档。' },
                { I: ScanLine, t: '扫码绑定与控制', d: '扫描设备铭牌二维码，查看参数、下发执行 / 回充 / 暂停与实时视频。' },
                { I: MapPin, t: '巡检打卡与轨迹', d: '按路线点位打卡，自动记录轨迹、影像与异常，支持离线暂存后补传。' },
                { I: Camera, t: '视频回传与远程接管', d: '实时查看机器狗 / 无人机 / 设备画面，支持喊话与远程急停。' },
                { I: ListChecks, t: '任务与排班', d: '查看个人与编队任务，接收临时派单，处理完成后上传结果。' },
                { I: Activity, t: '移动数据看板', d: '在线率、任务进度、告警闭环与能源数据随时查看。' },
              ].map(x => (
                <div className="mp-feature" key={x.t}>
                  <div className="ic"><x.I size={18} /></div>
                  <div><h4>{x.t}</h4><p>{x.d}</p></div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="与平台的关系" icon={Link2} sub="一个账号 · 一套数据 · 两端协同">
            <div className="grid g4">
              {[
                { n: '01', t: '统一账号', d: '企业微信 / 手机号登录，PC 与小程序共用租户与场景权限。' },
                { n: '02', t: '统一数据', d: '告警、任务、设备状态实时同步，处置结果回写平台工单。' },
                { n: '03', t: '统一调度', d: '移动端可发起派单、改派与应急调度，规则与平台一致。' },
                { n: '04', t: '统一留痕', d: '移动端操作进入操作记录与审计日志，可追溯到人。' },
              ].map(x => (
                <div className="kv" key={x.n}>
                  <div className="k mono" style={{ color: '#7fdcff' }}>{x.n}</div>
                  <div className="v strong" style={{ marginTop: 3 }}>{x.t}</div>
                  <div className="tiny muted" style={{ marginTop: 4, lineHeight: 1.6 }}>{x.d}</div>
                </div>
              ))}
            </div>
            <div className="tiny muted" style={{ marginTop: 10, lineHeight: 1.8 }}>
              <Info size={12} style={{ verticalAlign: -2, marginRight: 5, color: 'var(--cyan)' }} />
              当前页面为小程序界面演示；正式上线需在微信公众平台完成小程序注册、类目与备案，并配置服务器域名（request / uploadFile / socket）。
            </div>
          </Panel>

          <Panel title="典型场景 · 告警处置闭环" icon={BellRing} sub="以「地库 B1 照明异常」为例">
            <div className="grid g4">
              {[
                { n: '01', t: '推送', d: '16:02 机器狗识别照明异常，服务通知推送至值守小程序，附带点位与截图。' },
                { n: '02', t: '接单', d: '值守查看现场图与 AI 标签，点击接单；平台告警状态同步变为「处理中」。' },
                { n: '03', t: '处置', d: '现场更换灯具，小程序拍照上传，填写处置结果并置为「待复核」。' },
                { n: '04', t: '复核', d: '平台复核通过，告警归档，处置记录进入巡检日报与复查档案。' },
              ].map(x => (
                <div className="kv" key={x.n}>
                  <div className="k mono" style={{ color: '#7fdcff' }}>{x.n}</div>
                  <div className="v strong" style={{ marginTop: 3 }}>{x.t}</div>
                  <div className="tiny muted" style={{ marginTop: 4, lineHeight: 1.65 }}>{x.d}</div>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </div>
  )
}

/* ================= Settings ================= */
export function SettingsView({ showToast }) {
  const [tab, setTab] = useState('park')
  const [tenant, setTenant] = useState('nantaihu')
  const [toggles, setToggles] = useState({
    'MQTT 设备接入': true, 'OCPP 1.6J 充电桩': true, 'GB28181 视频监控': true, 'RTK / UWB 定位': true,
    '属地低空调度平台': true, '跨部门影像共享': true, '告警短信通知': true, '夜间值守模式': true,
    '影像脱敏处理': false, '操作审计日志': true,
  })
  const [sync, setSync] = useState('3 秒')
  const [retention, setRetention] = useState('180')
  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-title"><Settings />系统设置 · 租户与接入</div>
          <div className="page-desc">园区租户、账号角色、设备接入协议、告警与数据授权统一配置；所有操作进入审计日志。</div>
        </div>
        <div className="page-actions">
          <button className="btn" onClick={() => showToast('已恢复默认配置（演示）')}><RefreshCw size={13} />恢复默认</button>
          <button className="btn primary" onClick={() => showToast('配置已保存（演示）')}><CheckCircle2 size={13} />保存配置</button>
        </div>
      </div>

      <div className="tabs">
        {[{ k: 'park', l: '园区与租户' }, { k: 'user', l: '账号与权限' }, { k: 'access', l: '设备接入' }, { k: 'data', l: '告警与数据授权' }, { k: 'about', l: '关于平台' }].map(t => (
          <button key={t.k} className={`tab ${tab === t.k ? 'active' : ''}`} onClick={() => setTab(t.k)}>{t.l}</button>
        ))}
      </div>

      {tab === 'park' && (
        <div className="grid g2">
          <Panel title="园区与租户" icon={Building2} sub="当前切换：南太湖CBD">
            {TENANTS.map(t => (
              <div key={t.id} className="set-row" style={{ cursor: 'pointer' }} onClick={() => { setTenant(t.id); showToast(`已切换至 ${t.name}（演示）`) }}>
                <div><div className="set-k">{t.name}</div><div className="set-d">{t.sub}</div></div>
                <Tag tone={tenant === t.id ? 'cyan' : 'neutral'} dot={tenant === t.id}>{tenant === t.id ? '当前' : '切换'}</Tag>
              </div>
            ))}
          </Panel>
          <Panel title="项目档案" icon={FileText}>
            {[
              ['项目名称', '南太湖CBD智能体枢纽'],
              ['投资主体', '湖州城市集团 · 150 亿元'],
              ['总建筑面积', '170 万㎡'],
              ['主地标', '「湖笔」318 米 · 66 层 · 约 14.5 万㎡'],
              ['累计招商去化率', '33.1%（32.86 万㎡）'],
              ['平台运营', '厦门市润铭网络科技有限公司'],
              ['场景域', '01 停车与车行 / 02 园区室内外 / 03 公共服务节点 / 04 低空与末端物流'],
              ['驿站节点', 'P1–P5 · 一脑三站多节点两张网'],
            ].map(([k, v]) => (
              <div className="set-row" key={k}><div className="set-k">{k}</div><div className="tiny" style={{ color: 'var(--text-2)', textAlign: 'right', maxWidth: '62%' }}>{v}</div></div>
            ))}
          </Panel>
        </div>
      )}

      {tab === 'park' && (
        <Panel title="运行环境与接入状态" icon={Server} sub="演示环境实时状态" style={{ marginTop: 12 }}>
          <div className="grid g4">
            {[
              { l: '平台版本', v: 'v1.0.0-demo', d: '构建 2026.12.29' },
              { l: '设备接入', v: `${DEVICES.length} 项`, d: `在线 ${DEVICES.filter(x => x.online).length} 项 · 在线率 ${(DEVICES.filter(x => x.online).length / DEVICES.length * 100).toFixed(1)}%` },
              { l: '驿站节点', v: `${STATIONS.length} 处`, d: 'A ×2 · B ×2 · C ×1' },
              { l: '数据同步', v: sync, d: 'MQTT / OCPP 1.6J 正常' },
            ].map(x => (
              <div className="kv" key={x.l}>
                <div className="k">{x.l}</div>
                <div className="v mono" style={{ fontSize: 17, fontWeight: 700, color: '#7fdcff' }}>{x.v}</div>
                <div className="tiny muted" style={{ marginTop: 3 }}>{x.d}</div>
              </div>
            ))}
          </div>
        </Panel>
      )}

      {tab === 'user' && (
        <div className="grid g21">
          <Panel title="账号列表" icon={Users} sub="演示账号">
            <div className="table-wrap">
              <table className="tbl">
                <thead><tr><th>姓名</th><th>账号</th><th>角色</th><th>数据范围</th><th>状态</th></tr></thead>
                <tbody>
                  {[
                    { n: '润铭运营', a: 'runming_ops', r: '平台管理员', s: '全平台 · 4 场景域', on: true },
                    { n: '园区运营', a: 'park_ops', r: '园区运营', s: '南太湖CBD', on: true },
                    { n: '运维工程师', a: 'eng_chen', r: '运维工程师', s: '设备与任务', on: true },
                    { n: '物业值守', a: 'property_wang', r: '物业值守', s: '告警处置', on: true },
                    { n: '只读访客', a: 'guest_view', r: '只读访客', s: '报表与看板', on: false },
                  ].map(u => (
                    <tr key={u.a}>
                      <td className="strong">{u.n}</td><td className="mono tiny">{u.a}</td><td><Tag tone="cyan">{u.r}</Tag></td>
                      <td className="tiny">{u.s}</td><td><Tag tone={u.on ? 'green' : 'neutral'} dot>{u.on ? '启用' : '停用'}</Tag></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
          <Panel title="权限矩阵" icon={KeyRound} sub="角色 · 模块">
            <div className="table-wrap">
              <table className="tbl">
                <thead><tr><th>模块</th><th>管理员</th><th>园区运营</th><th>运维</th><th>值守</th></tr></thead>
                <tbody>
                  {[
                    ['仪表盘 / 运营大屏', '读写', '读写', '只读', '只读'],
                    ['站点管理', '读写', '读写', '只读', '—'],
                    ['设备管理 / 控制', '读写', '读写', '读写', '控制'],
                    ['任务 / 路线', '读写', '读写', '读写', '—'],
                    ['告警 / 事件', '读写', '读写', '读写', '处置'],
                    ['巡检报告', '读写', '读写', '只读', '—'],
                    ['系统设置', '读写', '只读', '—', '—'],
                  ].map(r => (
                    <tr key={r[0]}>
                      <td className="strong">{r[0]}</td>
                      {r.slice(1).map((c, i) => <td key={i} className="tiny" style={{ color: c === '—' ? '#5a6a8a' : c === '读写' ? '#7fdcff' : 'var(--text-2)' }}>{c}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>
      )}

      {tab === 'access' && (
        <div className="grid g2">
          <Panel title="设备接入协议" icon={Link2} sub="按设备类型启用">
            {Object.entries(toggles).slice(0, 5).map(([k, v]) => (
              <div className="set-row" key={k}>
                <div><div className="set-k">{k}</div><div className="set-d">{{ 'MQTT 设备接入': '机器人、清洁设备、灯杆、驿站终端状态上报与指令下发', 'OCPP 1.6J 充电桩': '充电桩计量、订单与远程启动停止', 'GB28181 视频监控': '道闸、视频监控与巡检影像接入', 'RTK / UWB 定位': '室内外定位切换与轨迹回传', '属地低空调度平台': '无人机、机巢与空域数据对接' }[k]}</div></div>
                <button className={`switch ${v ? 'on' : ''}`} onClick={() => { setToggles(t => ({ ...t, [k]: !t[k] })); showToast(`${k} 已${v ? '关闭' : '开启'}（演示）`) }} />
              </div>
            ))}
          </Panel>
          <Panel title="数据同步" icon={Server}>
            <div className="set-row">
              <div><div className="set-k">实时状态同步频率</div><div className="set-d">设备遥测、位置与任务进度刷新周期</div></div>
              <select className="input" value={sync} onChange={e => setSync(e.target.value)}>
                {['1 秒', '3 秒', '5 秒', '10 秒'].map(x => <option key={x}>{x}</option>)}
              </select>
            </div>
            <div className="set-row">
              <div><div className="set-k">影像与告警留存天数</div><div className="set-d">到期自动归档，可按合规要求延长</div></div>
              <input className="input" style={{ width: 86 }} value={retention} onChange={e => setRetention(e.target.value)} />
            </div>
            <div className="set-row">
              <div><div className="set-k">设备接入总数</div><div className="set-d">含设备群组（如充电桩群按群组计）</div></div>
              <span className="mono" style={{ color: '#7fdcff' }}>{DEVICES.length} 项</span>
            </div>
            <div className="set-row">
              <div><div className="set-k">驿站节点</div><div className="set-d">P1–P5 一脑三站</div></div>
              <span className="mono" style={{ color: '#7fdcff' }}>{STATIONS.length} 处</span>
            </div>
          </Panel>
        </div>
      )}

      {tab === 'data' && (
        <div className="grid g2">
          <Panel title="告警与通知" icon={BellRing}>
            {Object.entries(toggles).slice(5, 8).map(([k, v]) => (
              <div className="set-row" key={k}>
                <div><div className="set-k">{k}</div><div className="set-d">{{ '跨部门影像共享': '低空影像按权限分发水利、生态环境、城管、交通、应急', '告警短信通知': '严重及以上告警同步短信通知责任人', '夜间值守模式': '22:00–06:00 告警升级与值班交接' }[k]}</div></div>
                <button className={`switch ${v ? 'on' : ''}`} onClick={() => { setToggles(t => ({ ...t, [k]: !t[k] })); showToast(`${k} 已${v ? '关闭' : '开启'}（演示）`) }} />
              </div>
            ))}
          </Panel>
          <Panel title="数据安全与合规" icon={ShieldCheck}>
            {Object.entries(toggles).slice(8).map(([k, v]) => (
              <div className="set-row" key={k}>
                <div><div className="set-k">{k}</div><div className="set-d">{{ '影像脱敏处理': '对外分享时对车牌、人脸等个人信息脱敏', '操作审计日志': '所有控制指令、派单与配置修改留痕' }[k]}</div></div>
                <button className={`switch ${v ? 'on' : ''}`} onClick={() => { setToggles(t => ({ ...t, [k]: !t[k] })); showToast(`${k} 已${v ? '关闭' : '开启'}（演示）`) }} />
              </div>
            ))}
            <div className="tiny muted" style={{ marginTop: 8, lineHeight: 1.8 }}>空间点位数据、巡检影像与运行数据按园区数据授权口径管理；涉及个人信息的采集与共享遵循《个人信息保护法》。</div>
          </Panel>
        </div>
      )}

      {tab === 'about' && (
        <div className="grid g2">
          <Panel title="关于平台" icon={Info}>
            <div className="set-row"><div className="set-k">平台名称</div><div className="tiny" style={{ color: 'var(--text-2)' }}>{BRAND.cn} · {BRAND.platform}</div></div>
            <div className="set-row"><div className="set-k">英文副标题</div><div className="tiny mono muted">{BRAND.subtitle}</div></div>
            <div className="set-row"><div className="set-k">平台运营</div><div className="tiny" style={{ color: 'var(--text-2)' }}>{BRAND.company}</div></div>
            <div className="set-row"><div className="set-k">项目</div><div className="tiny" style={{ color: 'var(--text-2)' }}>{BRAND.project} · {BRAND.city}</div></div>
            <div className="set-row"><div className="set-k">版本</div><div className="tiny mono" style={{ color: '#7fdcff' }}>v1.0.0-demo · build 2026.12.29</div></div>
          </Panel>
          <Panel title="演示说明" icon={Info}>
            <div className="tiny muted" style={{ lineHeight: 1.9 }}>
              · 本平台界面与数据结构参考「具身智能调度平台」的调度 / 资源 / 事件 / 报告体系，结合《南太湖CBD机器人场景落地方案》重构场景与业务口径。<br />
              · 设备参数与项目指标摘自方案原文；设备在线状态、任务进度、告警与能源数据为演示样例，不接入真实硬件。<br />
              · 设备仅作参考，可按场景组合配置；方案域可整体调整、能力可跨场景复用。<br />
              · 园区图为功能分区示意图，非地理地图，不作为测绘或导航依据。
            </div>
          </Panel>
        </div>
      )}
    </div>
  )
}
