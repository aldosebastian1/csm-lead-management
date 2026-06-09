import { notFound } from 'next/navigation'
import { getKanbanData } from '@/lib/data/kanban'
import KanbanBoard from '@/components/kanban/board'
import Header from '@/components/layout/header'

interface PageProps {
  params: Promise<{ pipeline: string }>
}

export default async function PipelinePage({ params }: PageProps) {
  const { pipeline: slug } = await params
  const data = await getKanbanData(slug)

  if (!data) notFound()

  const totalActive = Object.values(data.dealsByStage).flat().length

  return (
    <div className="flex flex-col min-h-screen">
      <Header
        title={`${data.pipeline.icon}  ${data.pipeline.name}`}
        showAddButton
      />

      {/* Pipeline stats bar */}
      <div
        className="flex items-center gap-6 px-6 py-2.5"
        style={{ borderBottom: '1px solid var(--border-card)', backgroundColor: 'var(--bg-root)' }}
      >
        <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
          <span className="mono" style={{ color: 'var(--text-primary)' }}>{totalActive}</span>
          {' '}lead aktif
        </span>
        {data.stages.map((stage, idx) => {
          const count = data.dealsByStage[stage.id]?.length ?? 0
          return (
            <div key={stage.id} className="flex items-center gap-1.5">
              <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                {stage.name}
              </span>
              <span
                className="text-[11px] mono font-medium"
                style={{ color: count > 0 ? data.pipeline.color : 'var(--text-faint)' }}
              >
                {count}
              </span>
              {idx < data.stages.length - 1 && (
                <span style={{ color: 'var(--border-input)' }}>·</span>
              )}
            </div>
          )
        })}
      </div>

      {/* Kanban board */}
      <div className="flex-1 overflow-auto p-6">
        <KanbanBoard data={data} pipelineSlug={slug} />
      </div>
    </div>
  )
}

export async function generateStaticParams() {
  return [
    { pipeline: 'otomotif' },
    { pipeline: 'agensi' },
  ]
}
