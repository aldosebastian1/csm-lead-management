export default function DashboardLoading() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header skeleton */}
      <div
        className="h-[52px] flex items-center px-6"
        style={{ backgroundColor: 'var(--bg-root)', borderBottom: '1px solid var(--border-card)' }}
      >
        <div className="h-4 w-24 rounded animate-pulse" style={{ backgroundColor: 'var(--bg-hover)' }} />
      </div>

      <div className="flex-1 px-8 py-8 space-y-8 max-w-[1200px]">
        {/* Metrics skeleton */}
        <div className="flex gap-10">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="animate-pulse">
              <div className="h-10 w-16 rounded mb-2" style={{ backgroundColor: 'var(--bg-hover)' }} />
              <div className="h-3 w-20 rounded mb-1.5" style={{ backgroundColor: 'var(--bg-hover)' }} />
              <div className="h-3 w-14 rounded" style={{ backgroundColor: 'var(--bg-card)' }} />
            </div>
          ))}
        </div>

        <div style={{ height: '1px', backgroundColor: 'var(--border-card)' }} />

        {/* Pipeline skeleton */}
        <div>
          <div className="h-3 w-28 rounded mb-4 animate-pulse" style={{ backgroundColor: 'var(--bg-hover)' }} />
          <div className="grid grid-cols-2 gap-4">
            {[1, 2].map(i => (
              <div
                key={i}
                className="rounded-md p-5 animate-pulse"
                style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-card)' }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-6 w-6 rounded" style={{ backgroundColor: 'var(--bg-hover)' }} />
                  <div className="h-4 w-24 rounded" style={{ backgroundColor: 'var(--bg-hover)' }} />
                </div>
                <div className="space-y-3">
                  {[1, 2, 3, 4].map(j => (
                    <div key={j}>
                      <div className="flex justify-between mb-1">
                        <div className="h-3 w-20 rounded" style={{ backgroundColor: 'var(--bg-hover)' }} />
                        <div className="h-3 w-4 rounded" style={{ backgroundColor: 'var(--bg-hover)' }} />
                      </div>
                      <div className="h-[3px] rounded-full" style={{ backgroundColor: 'var(--bg-hover)' }} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent leads skeleton */}
        <div
          className="rounded-md overflow-hidden animate-pulse"
          style={{ border: '1px solid var(--border-card)' }}
        >
          <div
            className="px-5 py-3"
            style={{ borderBottom: '1px solid var(--border-card)', backgroundColor: 'var(--bg-card)' }}
          >
            <div className="h-3 w-24 rounded" style={{ backgroundColor: 'var(--bg-hover)' }} />
          </div>
          {[1, 2, 3].map(i => (
            <div
              key={i}
              className="px-5 py-3 flex items-center gap-4"
              style={{ borderTop: i > 1 ? '1px solid var(--border-card)' : undefined, backgroundColor: 'var(--bg-card)' }}
            >
              <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: 'var(--bg-hover)' }} />
              <div className="flex-1">
                <div className="h-3 w-32 rounded mb-1.5" style={{ backgroundColor: 'var(--bg-hover)' }} />
                <div className="h-2.5 w-48 rounded" style={{ backgroundColor: 'var(--bg-card)' }} />
              </div>
              <div className="h-4 w-16 rounded-full" style={{ backgroundColor: 'var(--bg-hover)' }} />
              <div className="h-3 w-16 rounded" style={{ backgroundColor: 'var(--bg-hover)' }} />
              <div className="h-3 w-12 rounded" style={{ backgroundColor: 'var(--bg-hover)' }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
