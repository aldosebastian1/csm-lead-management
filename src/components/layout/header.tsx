'use client'

import { Search, Plus } from 'lucide-react'
import { useState } from 'react'

interface HeaderProps {
  title: string
  showAddButton?: boolean
  onAddClick?: () => void
}

export default function Header({ title, showAddButton = false, onAddClick }: HeaderProps) {
  const [searchFocused, setSearchFocused] = useState(false)

  return (
    <header
      className="h-[52px] flex items-center px-6 gap-4 flex-shrink-0"
      style={{
        backgroundColor: 'var(--bg-root)',
        borderBottom: '1px solid var(--border-card)',
      }}
    >
      {/* Page title */}
      <h1
        className="text-[13px] font-semibold flex-shrink-0"
        style={{ color: 'var(--text-primary)' }}
      >
        {title}
      </h1>

      {/* Divider */}
      <div
        className="w-px h-4 flex-shrink-0"
        style={{ backgroundColor: 'var(--border-card)' }}
      />

      {/* Search */}
      <div className="flex-1 max-w-[280px]">
        <div
          className="flex items-center gap-2 h-[28px] px-2.5 rounded transition-colors"
          style={{
            backgroundColor: searchFocused ? 'var(--bg-card)' : 'var(--bg-sidebar)',
            border: `1px solid ${searchFocused ? 'var(--border-focus)' : 'var(--border-card)'}`,
          }}
        >
          <Search size={11} style={{ color: 'var(--text-inactive)', flexShrink: 0 }} />
          <input
            type="text"
            placeholder="Cari lead, kontak..."
            className="flex-1 text-[12px] bg-transparent outline-none"
            style={{
              color: 'var(--text-primary)',
            }}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
          <kbd
            className="text-[9px] px-1 rounded flex-shrink-0"
            style={{
              color: 'var(--text-inactive)',
              backgroundColor: 'var(--bg-hover)',
              border: '1px solid var(--border-card)',
              fontFamily: 'var(--font-geist-mono)',
            }}
          >
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Add button */}
      {showAddButton && (
        <button
          onClick={onAddClick}
          className="flex items-center gap-1.5 h-[28px] px-3 rounded text-[12px] font-medium transition-colors"
          style={{
            backgroundColor: 'var(--text-primary)',
            color: 'var(--text-inverted)',
          }}
          onMouseEnter={e => {
            ;(e.currentTarget as HTMLElement).style.backgroundColor = '#E5E5E5'
          }}
          onMouseLeave={e => {
            ;(e.currentTarget as HTMLElement).style.backgroundColor = 'var(--text-primary)'
          }}
        >
          <Plus size={12} strokeWidth={2} />
          Tambah Lead
        </button>
      )}
    </header>
  )
}
