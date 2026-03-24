import { getClients, getDocumentCountsByClient } from '@/lib/api'
import ClientsClient from './ClientsClient'

export const revalidate = 0

export default async function ClientsPage() {
  const [clients, documentCounts] = await Promise.all([
    getClients(),
    getDocumentCountsByClient()
  ])

  // Map counts to clients
  const countsMap = documentCounts?.reduce((acc: any, curr: any) => {
    acc[curr.client_id] = curr.count
    return acc
  }, {})

  const clientsWithCounts = clients?.map((client: any) => ({
    ...client,
    documentCount: countsMap?.[client.id] || 0
  }))

  return (
    <div className="animate-in fade-in duration-500">
      <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold font-headline tracking-tight text-primary dark:text-blue-400">Client Directory</h2>
          <p className="text-on-secondary-container dark:text-slate-400 mt-2 font-body">Manage entities, vendors, and their associated documentation.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">filter_list</span>
            <button className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-sm font-semibold pl-10 pr-4 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              Filter Views
            </button>
          </div>
        </div>
      </header>

      <ClientsClient initialClients={clientsWithCounts || []} />
    </div>
  )
}
