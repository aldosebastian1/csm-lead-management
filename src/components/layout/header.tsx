'use client'

import { Search, Plus, Phone, FileText, X } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import { createClient } from '@/backend/supabase/client'
import { useRouter, usePathname } from 'next/navigation'

interface SearchResult {
  type:  'contact' | 'deal'
  id:    string
  label: string
  sub:   string
  color?: string
  href:  string
}

interface HeaderProps {
  title:         string
  showAddButton?: boolean
  onAddClick?:   () => void
}

function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])
  return debounced
}

export default function Header({ title, showAddButton = false, onAddClick }: HeaderProps) {
  const router   = useRouter()
  const supabase = createClient()

  const [query,   setQuery]   = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [focused, setFocused] = useState(false)
  const [loading, setLoading] = useState(false)
  const [selIdx,  setSelIdx]  = useState(-1)
  const pathname = usePathname()

  const inputRef    = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const debounced   = useDebounce(query, 280)

  // Keyboard shortcut: ⌘K / Ctrl+K
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
      }
      if (e.key === 'Escape') {
        inputRef.current?.blur()
        setQuery('')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Click outside to close
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setFocused(false)
      }
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

useEffect(() => {
    let cancelled = false
    async function run() {
      if (!debounced.trim() || debounced.length < 2) { setResults([]); return }
      setLoading(true)
      const [contactsRes, dealsRes] = await Promise.all([
        supabase.from('contacts').select('id, nama, phone').or(`nama.ilike.%${debounced}%,phone.ilike.%${debounced}%`).limit(4),
        supabase.from('deals_full').select('id, title, contact_nama, pipeline_name, pipeline_color, stage_name').or(`title.ilike.%${debounced}%,contact_nama.ilike.%${debounced}%`).is('is_won', null).limit(4),
      ])
      if (cancelled) return
      const out: SearchResult[] = []
      for (const c of (contactsRes.data ?? [])) out.push({ type: 'contact', id: c.id, label: c.nama, sub: c.phone, href: '/contacts' })
      for (const d of (dealsRes.data ?? [])) out.push({ type: 'deal', id: d.id, label: d.title, sub: `${d.pipeline_name} · ${d.stage_name}`, color: d.pipeline_color, href: `/pipeline/${d.pipeline_name.toLowerCase().includes('otomotif') ? 'otomotif' : 'agensi'}` })
      setResults(out)
      setLoading(false)
      setSelIdx(-1)
    }
    run()
    return () => { cancelled = true }
  }, [debounced]) // eslint-disable-line react-hooks/exhaustive-deps

  function handleKey(e: React.KeyboardEvent) {
    if (!results.length) return
    if (e.key === 'ArrowDown') { e.preventDefault(); setSelIdx(i => Math.min(i + 1, results.length - 1)) }
    if (e.key === 'ArrowUp')   { e.preventDefault(); setSelIdx(i => Math.max(i - 1, -1)) }
    if (e.key === 'Enter' && selIdx >= 0) {
      router.push(results[selIdx].href)
      setQuery('')
      setFocused(false)
    }
  }

  const showDropdown = focused && query.length >= 2

  return (
    <header
      className="h-[52px] flex items-center px-6 gap-4 flex-shrink-0"
      style={{ backgroundColor: 'var(--bg-root)', borderBottom: '1px solid var(--border-card)' }}
    >
      {/* Page title */}
      <h1 className="text-[13px] font-semibold flex-shrink-0" style={{ color: 'var(--text-primary)' }}>
        {title}
      </h1>

      <div className="w-px h-4 flex-shrink-0" style={{ backgroundColor: 'var(--border-card)' }} />

      {/* Search box */}
      <div className="relative flex-1 max-w-[320px]" ref={containerRef}>
        <div
          className="flex items-center gap-2 h-[28px] px-2.5 rounded transition-colors"
          style={{
            backgroundColor: focused ? 'var(--bg-card)' : 'var(--bg-sidebar)',
            border: `1px solid ${focused ? 'var(--border-focus)' : 'var(--border-card)'}`,
          }}
        >
          <Search size={11} style={{ color: 'var(--text-inactive)', flexShrink: 0 }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onKeyDown={handleKey}
            placeholder="Cari lead, kontak..."
            className="flex-1 text-[12px] bg-transparent outline-none"
            style={{ color: 'var(--text-primary)' }}
          />
          {query ? (
            <button onClick={() => { setQuery(''); setResults([]) }}>
              <X size={11} style={{ color: 'var(--text-inactive)' }} />
            </button>
          ) : (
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
          )}
        </div>

        {/* Dropdown */}
        {showDropdown && (
          <div
            className="absolute top-[34px] left-0 right-0 rounded-md overflow-hidden shadow-2xl z-50"
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-input)',
            }}
          >
            {loading ? (
              <div className="px-4 py-3 flex items-center gap-2">
                <div className="w-4 h-4 rounded-full border-2 border-t-transparent animate-spin" style={{ borderColor: 'var(--text-muted)', borderTopColor: 'transparent' }} />
                <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>Mencari...</span>
              </div>
            ) : results.length === 0 ? (
              <div className="px-4 py-3 text-[12px]" style={{ color: 'var(--text-muted)' }}>
                Tidak ada hasil untuk &ldquo;{query}&rdquo;
              </div>
            ) : (
              <>
                {/* Group: Contacts */}
                {results.some(r => r.type === 'contact') && (
                  <>
                    <div className="px-3 pt-2 pb-1">
                      <span className="label-section flex items-center gap-1.5">
                        <Phone size={9} /> KONTAK
                      </span>
                    </div>
                    {results.filter(r => r.type === 'contact').map((r, i) => (
                      <button
                        key={r.id}
                        className="w-full flex items-center gap-3 px-3 py-2 text-left transition-colors"
                        style={{
                          backgroundColor: selIdx === i ? 'var(--bg-hover)' : 'transparent',
                        }}
                        onMouseEnter={() => setSelIdx(i)}
                        onClick={() => { router.push(r.href); setQuery(''); setFocused(false) }}
                      >
                        <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-medium flex-shrink-0 uppercase" style={{ backgroundColor: 'var(--bg-hover)', color: 'var(--text-secondary)' }}>
                          {r.label.charAt(0)}
                        </div>
                        <div>
                          <p className="text-[12px]" style={{ color: 'var(--text-primary)' }}>{r.label}</p>
                          <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{r.sub}</p>
                        </div>
                      </button>
                    ))}
                  </>
                )}

                {/* Group: Deals */}
                {results.some(r => r.type === 'deal') && (
                  <>
                    <div className="px-3 pt-2 pb-1" style={{ borderTop: results.some(r => r.type === 'contact') ? '1px solid var(--border-card)' : undefined }}>
                      <span className="label-section flex items-center gap-1.5">
                        <FileText size={9} /> LEAD AKTIF
                      </span>
                    </div>
                    {results.filter(r => r.type === 'deal').map((r, i) => {
                      const globalIdx = results.filter(x => x.type === 'contact').length + i
                      return (
                        <button
                          key={r.id}
                          className="w-full flex items-center gap-3 px-3 py-2 text-left transition-colors"
                          style={{
                            backgroundColor: selIdx === globalIdx ? 'var(--bg-hover)' : 'transparent',
                          }}
                          onMouseEnter={() => setSelIdx(globalIdx)}
                          onClick={() => { router.push(r.href); setQuery(''); setFocused(false) }}
                        >
                          <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1" style={{ backgroundColor: r.color }} />
                          <div>
                            <p className="text-[12px]" style={{ color: 'var(--text-primary)' }}>{r.label}</p>
                            <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{r.sub}</p>
                          </div>
                        </button>
                      )
                    })}
                  </>
                )}

                <div className="px-3 py-2" style={{ borderTop: '1px solid var(--border-card)' }}>
                  <span className="text-[10px]" style={{ color: 'var(--text-faint)' }}>
                    ↑↓ navigasi · Enter untuk buka · Esc tutup
                  </span>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <div className="flex-1" />

      {/* Add button */}
      {showAddButton && (
        <button
          onClick={() => {
            if (onAddClick) onAddClick()
            else if (pathname === '/dashboard') router.push('/pipeline/otomotif')
            else window.dispatchEvent(new CustomEvent('open-add-lead-modal'))
          }}
          className="flex items-center gap-1.5 h-[28px] px-3 rounded text-[12px] font-medium transition-colors"
          style={{ backgroundColor: 'var(--text-primary)', color: 'var(--text-inverted)' }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = '#E5E5E5' }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--text-primary)' }}
        >
          <Plus size={12} strokeWidth={2} />
          Tambah Lead
        </button>
      )}
    </header>
  )
}
