export default function ContactsLoading() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header skeleton */}
      <div
        className="h-[52px] flex items-center px-6"
        style={{ backgroundColor: 'var(--bg-root)', borderBottom: '1px solid var(--border-card)' }}
      >
        <div className="h-4 w-32 rounded animate-pulse" style={{ backgroundColor: 'var(--bg-hover)' }} />
      </div>

      <div className="flex-1 px-8 py-8 space-y-4">
        {/* Filter bar skeleton */}
        <div className="flex gap-3 animate-pulse">
          <div className="h-[30px] w-52 rounded" style={{ backgroundColor: 'var(--bg-hover)' }} />
          <div className="h-[30px] w-36 rounded" style={{ backgroundColor: 'var(--bg-hover)' }} />
          <div className="h-[30px] w-32 rounded" style={{ backgroundColor: 'var(--bg-hover)' }} />
        </div>

        {/* Table skeleton */}
        <div className="rounded-md overflow-hidden animate-pulse" style={{ border: '1px solid var(--border-card)' }}>
          {/* Header */}
          <div
            className="flex gap-4 px-4 py-2.5"
            style={{ backgroundColor: 'var(--bg-card)', borderBottom: '1px solid var(--border-card)' }}
          >
            {[200, 120, 140, 100, 100, 60].map((w, i) => (
              <div key={i} className="h-3 rounded" style={{ width: `${w}px`, backgroundColor: 'var(--bg-hover)' }} />
            ))}
          </div>
          {/* Rows */}
          {[1, 2, 3, 4, 5, 6, 7].map(i => (
            <div
              key={i}
              className="flex gap-4 px-4 py-3"
              style={{ backgroundColor: 'var(--bg-card)', borderTop: '1px solid var(--border-card)' }}
            >
              <div>
                <div className="h-3.5 w-36 rounded mb-1.5" style={{ backgroundColor: 'var(--bg-hover)' }} />
                <div className="h-2.5 w-28 rounded" style={{ backgroundColor: 'var(--bg-card)' }} />
              </div>
              <div className="h-3 w-28 rounded self-center" style={{ backgroundColor: 'var(--bg-hover)' }} />
              <div className="h-5 w-24 rounded-full self-center" style={{ backgroundColor: 'var(--bg-hover)' }} />
              <div className="h-3 w-16 rounded self-center" style={{ backgroundColor: 'var(--bg-hover)' }} />
              <div className="h-3 w-14 rounded self-center" style={{ backgroundColor: 'var(--bg-hover)' }} />
              <div className="h-7 w-7 rounded self-center" style={{ backgroundColor: 'var(--bg-hover)' }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
