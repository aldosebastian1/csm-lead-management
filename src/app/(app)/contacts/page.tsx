import { getAllContacts } from '@/features/contacts/data'
import ContactsTable from '@/features/contacts/components/contacts-table'
import ContactDialog from '@/features/contacts/components/contact-dialog'
import Header from '@/components/layout/header'

export const metadata = {
  title: 'Semua Kontak — NexLead',
  description: 'Kelola semua kontak dan lead CRM Anda.',
}

export default async function ContactsPage() {
  const contacts = await getAllContacts()

  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Semua Kontak" showAddButton />
      <ContactDialog />

      {/* Stats bar */}
      <div
        className="flex items-center gap-6 px-6 py-2.5"
        style={{ borderBottom: '1px solid var(--border-card)', backgroundColor: 'var(--bg-root)' }}
      >
        <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
          <span className="mono" style={{ color: 'var(--text-primary)' }}>{contacts.length}</span> total kontak
        </span>
        <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
          <span className="mono" style={{ color: 'var(--text-primary)' }}>
            {contacts.filter(c => c.active_deals > 0).length}
          </span> memiliki lead aktif
        </span>
        <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
          <span className="mono" style={{ color: 'var(--success)' }}>
            {contacts.filter(c => c.deals.some(d => d.is_won === true)).length}
          </span> closed won
        </span>
      </div>

      {/* Table */}
      <div className="flex-1 px-8 py-6">
        <ContactsTable contacts={contacts} />
      </div>
    </div>
  )
}
