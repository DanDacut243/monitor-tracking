import { getDocuments, getClients, getDocumentTypes } from '@/lib/api'
import DocumentsClient from './DocumentsClient'

export const revalidate = 0

export default async function DocumentsPage(props: { searchParams: Promise<{ new?: string }> }) {
  const [documents, clients, documentTypes] = await Promise.all([
    getDocuments(),
    getClients(),
    getDocumentTypes()
  ])

  return (
    <div className="animate-in fade-in duration-500">
      <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold font-headline tracking-tight text-primary dark:text-blue-400">Document Inventory</h2>
          <p className="text-on-secondary-container dark:text-slate-400 mt-2 font-body">Complete vault of all synced financial assets.</p>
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

      <DocumentsClient 
        initialDocuments={documents || []} 
        clients={clients || []} 
        documentTypes={documentTypes || []} 
      />
    </div>
  )
}
