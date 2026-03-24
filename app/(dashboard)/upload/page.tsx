import { supabase } from '@/lib/supabase'
import UploadClient from './UploadClient'

export const revalidate = 0

export default async function UploadPage() {
  const [{ data: clients }, { data: documentTypes }] = await Promise.all([
    supabase.from('clients').select('id, name'),
    supabase.from('document_types').select('id, name')
  ])

  return (
    <div className="animate-in fade-in duration-500">
      <header className="mb-10">
        <h2 className="text-3xl font-extrabold font-headline tracking-tight text-primary dark:text-blue-400">Upload & Classification</h2>
        <p className="text-on-secondary-container dark:text-slate-400 mt-2 font-body">Ingest new financial assets into the secure vault with automatic metadata tagging.</p>
      </header>

      <UploadClient 
        clients={clients || []} 
        documentTypes={documentTypes || []} 
      />
    </div>
  )
}
