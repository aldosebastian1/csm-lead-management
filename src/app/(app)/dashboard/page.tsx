import { Suspense } from 'react'
import { getDashboardMetrics, getPipelineSummaries, getRecentLeads } from '@/backend/data/dashboard'
import Header from '@/frontend/components/layout/header'

// ─── Formatters ──────────────────────────────────────────────
function formatIDR(value: number): string {
  if (value === 0) return 'Rp 0'
  if (value >= 1_000_000_000) return `Rp ${(value / 1_000_000_000).toFixed(1)}M`
  if (value >= 1_000_000) return `Rp ${(value / 1_000_000).toFixed(0)}jt`
  return `Rp ${(value / 1_000).toFixed(0)}rb`
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime()
  const hours = Math.floor(diff / 3600000)
  if (hours < 1) return 'baru saja'
  if (hours < 24) return `${hours}j lalu`
  const days = Math.floor(hours / 24)
  if (days < 7) return `${days}h lalu`
  return `${Math.floor(days / 7)}mg lalu`
}

// ─── Skeleton Loaders ─────────────────────────────────────────
function MetricsSkeleton() {
  return (
    <div className="flex gap-10">
      {[1, 2, 3, 4].map(i => (
        <div key={i} className="animate-pulse">
          <div className="h-10 w-16 rounded mb-2" style={{ backgroundColor: 'var(--bg-hover)' }} />
          <div className="h-3 w-20 rounded" style={{ backgroundColor: 'var(--bg-hover)' }} />
        </div>
      ))}
    </div>
  )
}

function PipelineSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {[1, 2].map(i => (
        <div key={i} className="rounded-md p-5 animate-pulse" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-card)' }}>
          <div className="h-4 w-24 rounded mb-4" style={{ backgroundColor: 'var(--bg-hover)' }} />
          <div className="space-y-3">
            {[1, 2, 3, 4].map(j => (
              <div key={j} className="flex justify-between">
                <div className="h-3 w-20 rounded" style={{ backgroundColor: 'var(--bg-hover)' }} />
                <div className="h-3 w-6 rounded" style={{ backgroundColor: 'var(--bg-hover)' }} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

// ─── Metric Cards ─────────────────────────────────────────────
async function MetricsSection() {
  const metrics = await getDashboardMetrics()

  const cards = [
    {
      value: metrics.totalLeads.toString(),
      label: 'TOTAL LEAD',
      sub: `${metrics.activeLeads} aktif`,
      accent: 'var(--text-primary)',
    },
    {
      value: `${metrics.winRate}%`,
      label: 'WIN RATE',
      sub: `${metrics.wonDeals} closed won`,
      accent: metrics.winRate >= 50 ? 'var(--success)' : 'var(--text-primary)',
    },
    {
      value: formatIDR(metrics.totalValue),
      label: 'TOTAL REVENUE',
      sub: 'dari closed won',
      accent: 'var(--gold)',
    },
    {
      value: metrics.slaBreached.toString(),
      label: 'SLA BREACH',
      sub: 'perlu follow-up',
      accent: metrics.slaBreached > 0 ? 'var(--danger)' : 'var(--text-primary)',
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
      {cards.map((card, idx) => (
        <div 
          key={card.label}
          className={`flex flex-col ${idx > 0 ? 'lg:border-l lg:border-[var(--border-card)] lg:pl-10' : ''}`}
        >
          <span className="label-section mb-2">{card.label}</span>
          <div className="flex items-baseline gap-3 flex-wrap">
            <span
              className="text-[40px] font-bold leading-[1.2] tracking-tight"
              style={{ color: card.accent }}
            >
              {card.value}
            </span>
            <span className="text-[12px] flex items-center" style={{ color: 'var(--text-muted)' }}>
              {card.sub}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

// ─── Pipeline Summary ─────────────────────────────────────────
async function PipelineSection() {
  const pipelines = await getPipelineSummaries()

  if (pipelines.length === 0) {
    return (
      <div
        className="rounded-md p-8 text-center"
        style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-card)' }}
      >
        <p className="text-[13px]" style={{ color: 'var(--text-muted)' }}>
          Belum ada pipeline. Seed data belum dijalankan?
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-4">
      {pipelines.map(pipeline => (
        <div
          key={pipeline.id}
          className="rounded-md p-5"
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-card)',
          }}
        >
          {/* Pipeline header */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[16px]">{pipeline.icon}</span>
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="text-[13px] font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {pipeline.name}
                </span>
                <span
                  className="text-[10px] px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor: `${pipeline.color}18`,
                    color: pipeline.color,
                    border: `1px solid ${pipeline.color}44`,
                  }}
                >
                  {pipeline.totalDeals} lead
                </span>
              </div>
              <div className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                {pipeline.totalDeals === 0 ? 'Belum ada data' : formatIDR(pipeline.totalValue) + ' total value'}
              </div>
            </div>
          </div>

          {/* Stages */}
          <div className="space-y-2">
            {pipeline.stages.map((stage, idx) => {
              const maxCount = Math.max(...pipeline.stages.map(s => s.count), 1)
              const barWidth = stage.count > 0 ? (stage.count / maxCount) * 100 : 0
              const isLast = idx === pipeline.stages.length - 1

              return (
                <div key={stage.id}>
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className="text-[12px]"
                      style={{ color: isLast ? pipeline.color : 'var(--text-secondary)' }}
                    >
                      {stage.name}
                    </span>
                    <span
                      className="text-[12px] font-medium mono"
                      style={{ color: stage.count > 0 ? 'var(--text-primary)' : 'var(--text-faint)' }}
                    >
                      {stage.count}
                    </span>
                  </div>
                  {/* Progress bar */}
                  <div
                    className="h-[3px] rounded-full overflow-hidden"
                    style={{ backgroundColor: 'var(--bg-hover)' }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${barWidth}%`,
                        backgroundColor: isLast ? pipeline.color : 'var(--border-focus)',
                      }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

// ─── Recent Leads ─────────────────────────────────────────────
async function RecentLeadsSection() {
  const leads = await getRecentLeads(5)

  return (
    <div
      className="rounded-md overflow-hidden"
      style={{ border: '1px solid var(--border-card)' }}
    >
      <div
        className="px-5 py-3 flex items-center justify-between"
        style={{ borderBottom: '1px solid var(--border-card)', backgroundColor: 'var(--bg-card)' }}
      >
        <span className="label-section">LEAD TERBARU</span>
        <a
          href="/contacts"
          className="text-[11px] transition-colors text-[var(--text-inactive)] hover:text-[var(--text-secondary)]"
        >
          Lihat semua →
        </a>
      </div>

      {leads.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-16 text-center"
          style={{ backgroundColor: 'var(--bg-card)' }}
        >
          {/* Progress dots */}
          <div className="flex flex-col items-center mb-6">
            <div className="flex gap-[5px] justify-center items-center mb-3">
              <div className="w-[5px] h-[5px] rounded-full" style={{ backgroundColor: 'var(--gold)' }}></div>
              <div className="w-[5px] h-[5px] rounded-full border" style={{ borderColor: 'var(--border-focus)' }}></div>
              <div className="w-[5px] h-[5px] rounded-full border" style={{ borderColor: 'var(--border-focus)' }}></div>
              <div className="w-[5px] h-[5px] rounded-full border" style={{ borderColor: 'var(--border-focus)' }}></div>
              <div className="w-[5px] h-[5px] rounded-full border" style={{ borderColor: 'var(--border-focus)' }}></div>
            </div>
            <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Pipeline siap.</span>
          </div>

          <h3 className="text-[20px] font-bold tracking-tight mb-2" style={{ color: 'var(--text-primary)' }}>
            Belum ada lead.
          </h3>
          <p className="text-[13px] max-w-[300px] leading-[1.6]" style={{ color: 'var(--text-muted)' }}>
            Tambahkan prospek ke salah satu pipeline. Lacak setiap tahap dari pertama kontak hingga closing deal.
          </p>
        </div>
      ) : (
        <div style={{ backgroundColor: 'var(--bg-card)' }}>
          {leads.map((lead, idx) => (
            <div
              key={lead.id}
              className="px-5 h-[44px] flex items-center gap-4 transition-colors cursor-pointer hover:bg-[var(--bg-hover)]"
              style={{
                borderTop: idx > 0 ? '1px solid var(--border-card)' : undefined,
              }}
            >
              {/* Pipeline dot */}
              <div
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: lead.pipeline_color }}
              />

              {/* Contact + title */}
              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                  {lead.contact_nama}
                </div>
                <div className="text-[11px] truncate mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {lead.title}
                </div>
              </div>

              {/* Stage badge */}
              <span className="badge-stage flex-shrink-0">{lead.stage_name}</span>

              {/* Value */}
              <span
                className="text-[12px] mono flex-shrink-0 w-20 text-right"
                style={{ color: lead.value > 0 ? 'var(--text-secondary)' : 'var(--text-faint)' }}
              >
                {lead.value > 0 ? formatIDR(lead.value) : '—'}
              </span>

              {/* Time */}
              <span
                className="text-[11px] flex-shrink-0 w-16 text-right"
                style={{ color: 'var(--text-muted)' }}
              >
                {timeAgo(lead.created_at)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────
export default function DashboardPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Dashboard" showAddButton />

      <div className="flex-1 px-4 md:px-8 py-5 md:py-8 space-y-6 md:space-y-8 max-w-[1200px] w-full mx-auto">
        {/* Metrics */}
        <section>
          <Suspense fallback={<MetricsSkeleton />}>
            <MetricsSection />
          </Suspense>
        </section>

        {/* Divider */}
        <div style={{ height: '1px', backgroundColor: 'var(--border-card)' }} />

        {/* Pipeline breakdown */}
        <section>
          <h2 className="label-section mb-4">PIPELINE OVERVIEW</h2>
          <Suspense fallback={<PipelineSkeleton />}>
            <PipelineSection />
          </Suspense>
        </section>

        {/* Recent leads */}
        <section>
          <Suspense fallback={
            <div className="h-40 rounded-md animate-pulse" style={{ backgroundColor: 'var(--bg-card)' }} />
          }>
            <RecentLeadsSection />
          </Suspense>
        </section>
      </div>
    </div>
  )
}
