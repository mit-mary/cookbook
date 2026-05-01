"use client"

import { FormEvent, useMemo, useState } from "react"

const packages = [
  {
    name: "Starter",
    price: "¥399",
    cadence: "/ 月",
    audience: "个人创业者和 1-3 人小团队",
    features: ["每月 30 条商机", "AI 冷启动话术", "合规模板库", "邮件支持"],
    highlighted: false,
  },
  {
    name: "Growth",
    price: "¥1,299",
    cadence: "/ 月",
    audience: "需要稳定获客的本地服务商",
    features: ["每月 180 条商机", "行业专属内容日历", "ROI 仪表盘", "每周策略复盘"],
    highlighted: true,
  },
  {
    name: "Studio",
    price: "¥4,999",
    cadence: "/ 月",
    audience: "代理商和咨询工作室",
    features: ["白标客户工作区", "多品牌素材生成", "CRM 导出", "专属上线顾问"],
    highlighted: false,
  },
]

const workflows = [
  "采集公开且允许商业联系的需求信号",
  "按行业、地区、预算和紧急程度给商机评分",
  "生成可审核的邮件、私信和电话提纲",
  "把回复、成交和节省工时汇总成收益报表",
]

const guardrails = [
  "只处理公开信息、客户主动提交信息或已获授权数据",
  "默认加入退订、身份说明和人工审核步骤",
  "拒绝生成虚假承诺、金融医疗法律建议和欺诈内容",
  "保留操作日志，便于客户按本地法规审计",
]

const metrics = [
  { label: "目标首月 MRR", value: "¥12,990", detail: "10 个 Growth 客户即可达成" },
  { label: "预计回本周期", value: "21 天", detail: "按 1 个成交项目 ¥8,000 估算" },
  { label: "合规检查点", value: "4 层", detail: "数据来源、授权、内容、退订" },
]

const examples = [
  {
    role: "装修工作室",
    result: "每周获得 40 条本地装修咨询线索，并自动生成初访清单。",
  },
  {
    role: "B2B 软件代理商",
    result: "把公开招标、招聘和技术栈变化整理成可跟进账户列表。",
  },
  {
    role: "职业培训机构",
    result: "用合规内容日历持续发布课程案例，捕获试听报名。",
  },
]

export default function Home() {
  const [leadCount, setLeadCount] = useState(60)
  const [closeRate, setCloseRate] = useState(8)
  const [dealValue, setDealValue] = useState(8000)
  const [submitted, setSubmitted] = useState(false)

  const forecast = useMemo(() => {
    const monthlyDeals = Math.round(leadCount * (closeRate / 100))
    const revenue = monthlyDeals * dealValue
    const subscription = 1299
    const roi = subscription > 0 ? Math.max(0, Math.round(revenue / subscription)) : 0

    return {
      monthlyDeals,
      revenue,
      roi,
    }
  }, [closeRate, dealValue, leadCount])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="min-h-screen bg-[#07110d] text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#2ee59d33,transparent_32%),radial-gradient(circle_at_80%_20%,#66a6ff22,transparent_28%)]" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-14 px-6 py-8 sm:px-10 lg:px-12">
          <nav className="flex flex-col gap-4 rounded-full border border-white/10 bg-white/5 px-5 py-4 backdrop-blur md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-full bg-emerald-300 text-lg font-black text-emerald-950">
                A
              </div>
              <div>
                <p className="text-sm font-semibold tracking-[0.3em] text-emerald-200">
                  AI REVENUE DESK
                </p>
                <p className="text-xs text-white/55">合法 AI 获客与内容增长平台</p>
              </div>
            </div>
            <a
              href="#lead"
              className="rounded-full bg-emerald-300 px-5 py-2 text-center text-sm font-bold text-emerald-950 transition hover:bg-emerald-200"
            >
              预约试用
            </a>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-8">
              <div className="inline-flex rounded-full border border-emerald-300/30 bg-emerald-300/10 px-4 py-2 text-sm text-emerald-100">
                面向可付费客户的 SaaS MVP：商机发现 + AI 跟进 + 收益看板
              </div>
              <div className="space-y-5">
                <h1 className="max-w-4xl text-5xl font-black tracking-tight text-balance sm:text-6xl lg:text-7xl">
                  帮本地服务商把公开需求变成可成交客户。
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-white/70">
                  AI Revenue Desk 为装修、培训、软件代理等行业整理合法商机，
                  生成可人工审核的跟进内容，并用 ROI 报表证明每月订阅价值。
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="#pricing"
                  className="rounded-full bg-white px-6 py-3 text-center font-bold text-emerald-950 transition hover:bg-emerald-100"
                >
                  查看定价
                </a>
                <a
                  href="#compliance"
                  className="rounded-full border border-white/15 px-6 py-3 text-center font-bold text-white transition hover:bg-white/10"
                >
                  查看合法边界
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/10 p-4 shadow-2xl shadow-emerald-950/60 backdrop-blur">
              <div className="rounded-[1.5rem] bg-[#0b1711] p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white/50">本周收益预测</p>
                    <p className="text-4xl font-black text-emerald-200">¥36,800</p>
                  </div>
                  <span className="rounded-full bg-emerald-300 px-3 py-1 text-xs font-bold text-emerald-950">
                    +28%
                  </span>
                </div>
                <div className="space-y-3">
                  {[
                    ["高意向商机", "68", "来自公开招标、社媒求助、企业动态"],
                    ["AI 跟进草稿", "112", "全部带人工审核与退订说明"],
                    ["预计节省工时", "24h", "按销售助理整理时间估算"],
                  ].map(([label, value, detail]) => (
                    <div
                      className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                      key={label}
                    >
                      <div className="flex items-center justify-between">
                        <p className="font-semibold">{label}</p>
                        <p className="text-2xl font-black text-emerald-200">{value}</p>
                      </div>
                      <p className="mt-1 text-sm text-white/50">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-6 py-10 sm:px-10 md:grid-cols-3 lg:px-12">
        {metrics.map((metric) => (
          <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6" key={metric.label}>
            <p className="text-sm text-white/50">{metric.label}</p>
            <p className="mt-2 text-3xl font-black text-emerald-200">{metric.value}</p>
            <p className="mt-2 text-sm text-white/60">{metric.detail}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-12 sm:px-10 lg:grid-cols-2 lg:px-12">
        <div className="rounded-[2rem] bg-white p-8 text-emerald-950">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
            How it earns
          </p>
          <h2 className="mt-4 text-4xl font-black">用订阅费、白标费和成交增值服务变现。</h2>
          <div className="mt-8 space-y-4">
            {workflows.map((step, index) => (
              <div className="flex gap-4" key={step}>
                <div className="grid size-9 shrink-0 place-items-center rounded-full bg-emerald-100 font-black text-emerald-700">
                  {index + 1}
                </div>
                <p className="pt-1.5 text-lg font-medium text-emerald-950/80">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          {examples.map((example) => (
            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6" key={example.role}>
              <p className="text-lg font-bold text-emerald-100">{example.role}</p>
              <p className="mt-2 text-white/65">{example.result}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-10 lg:px-12">
        <div className="grid gap-6 rounded-[2rem] border border-emerald-300/20 bg-emerald-300/10 p-6 lg:grid-cols-[0.9fr_1.1fr] lg:p-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-200">
              ROI calculator
            </p>
            <h2 className="mt-3 text-4xl font-black">让客户先看到订阅为什么划算。</h2>
            <p className="mt-4 text-white/60">
              销售页内置收益测算器，方便销售人员在演示时把平台费用和新增收入挂钩。
            </p>
          </div>
          <div className="grid gap-4 rounded-[1.5rem] bg-[#08130e] p-5">
            <label className="grid gap-2 text-sm font-bold">
              每月可跟进商机数：{leadCount}
              <input
                max="300"
                min="10"
                onChange={(event) => setLeadCount(Number(event.target.value))}
                type="range"
                value={leadCount}
              />
            </label>
            <label className="grid gap-2 text-sm font-bold">
              预计成交率：{closeRate}%
              <input
                max="30"
                min="1"
                onChange={(event) => setCloseRate(Number(event.target.value))}
                type="range"
                value={closeRate}
              />
            </label>
            <label className="grid gap-2 text-sm font-bold">
              单个客户平均成交额
              <input
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-emerald-300"
                min="1000"
                onChange={(event) => setDealValue(Number(event.target.value))}
                type="number"
                value={dealValue}
              />
            </label>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-white p-4 text-emerald-950">
                <p className="text-xs font-bold opacity-60">预计成交</p>
                <p className="mt-1 text-3xl font-black">{forecast.monthlyDeals} 单</p>
              </div>
              <div className="rounded-2xl bg-white p-4 text-emerald-950">
                <p className="text-xs font-bold opacity-60">月新增收入</p>
                <p className="mt-1 text-3xl font-black">¥{forecast.revenue.toLocaleString()}</p>
              </div>
              <div className="rounded-2xl bg-emerald-300 p-4 text-emerald-950">
                <p className="text-xs font-bold opacity-60">订阅回报</p>
                <p className="mt-1 text-3xl font-black">{forecast.roi}x</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-10 lg:px-12" id="pricing">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-200">Pricing</p>
            <h2 className="mt-3 text-4xl font-black">三档套餐直接开始收费。</h2>
          </div>
          <p className="max-w-xl text-white/60">
            价格锚定客户的新增收入和节省工时，MVP 阶段优先人工辅助交付，后续逐步自动化。
          </p>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {packages.map((plan) => (
            <div
              className={`rounded-[2rem] border p-6 ${
                plan.highlighted
                  ? "border-emerald-300 bg-emerald-300 text-emerald-950"
                  : "border-white/10 bg-white/[0.06]"
              }`}
              key={plan.name}
            >
              <p className="text-2xl font-black">{plan.name}</p>
              <p className="mt-2 text-sm opacity-70">{plan.audience}</p>
              <div className="mt-6 flex items-end gap-1">
                <span className="text-5xl font-black">{plan.price}</span>
                <span className="pb-2 text-sm opacity-70">{plan.cadence}</span>
              </div>
              <ul className="mt-6 space-y-3 text-sm">
                {plan.features.map((feature) => (
                  <li className="flex gap-2" key={feature}>
                    <span aria-hidden="true">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section
        className="mx-auto grid max-w-7xl gap-8 px-6 py-12 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:px-12"
        id="compliance"
      >
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-200">
            Legal first
          </p>
          <h2 className="mt-3 text-4xl font-black">从产品文案到工作流都强调合法边界。</h2>
          <p className="mt-4 text-white/60">
            平台只承诺效率、线索整理和内容辅助，不承诺保本收益、不伪造身份、不绕过授权。
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {guardrails.map((guardrail) => (
            <div className="rounded-3xl border border-emerald-300/20 bg-emerald-300/10 p-5" key={guardrail}>
              <p className="text-emerald-50">{guardrail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-10 lg:px-12" id="lead">
        <div className="grid overflow-hidden rounded-[2rem] bg-white text-emerald-950 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="p-8 sm:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
              Launch offer
            </p>
            <h2 className="mt-3 text-4xl font-black">先卖 20 个创始客户席位。</h2>
            <p className="mt-4 text-emerald-950/65">
              首批客户获得 14 天试用、人工搭建行业关键词库和一次合规流程审核。
            </p>
          </div>
          <form className="grid gap-4 bg-emerald-50 p-8 sm:p-10" onSubmit={handleSubmit}>
            <label className="grid gap-2 text-sm font-bold">
              公司或项目名称
              <input
                className="rounded-2xl border border-emerald-200 bg-white px-4 py-3 outline-none focus:border-emerald-600"
                placeholder="例如：北城装修设计"
                type="text"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold">
              联系邮箱
              <input
                className="rounded-2xl border border-emerald-200 bg-white px-4 py-3 outline-none focus:border-emerald-600"
                placeholder="founder@example.com"
                type="email"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold">
              希望获客的行业
              <select className="rounded-2xl border border-emerald-200 bg-white px-4 py-3 outline-none focus:border-emerald-600">
                <option>本地生活服务</option>
                <option>B2B 软件或代理商</option>
                <option>教育培训</option>
                <option>咨询或自由职业</option>
              </select>
            </label>
            <button
              className="mt-2 rounded-full bg-emerald-700 px-5 py-3 font-black text-white transition hover:bg-emerald-800"
              type="submit"
            >
              提交试用申请
            </button>
            {submitted ? (
              <p className="rounded-2xl bg-emerald-100 px-4 py-3 text-sm font-bold text-emerald-800">
                已收到申请。下一步可以接入支付链接、CRM Webhook 或企业微信通知。
              </p>
            ) : null}
            <p className="text-xs leading-5 text-emerald-950/55">
              MVP 当前为静态线索表单，可接入 Stripe、Lemon Squeezy 或企业微信表单完成真实收款与通知。
            </p>
          </form>
        </div>
      </section>
    </main>
  )
}
