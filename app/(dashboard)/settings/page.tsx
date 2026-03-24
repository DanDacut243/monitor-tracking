import { getDocumentTypes } from '@/lib/api'
import SettingsClient from './SettingsClient'

export const revalidate = 0

export default async function SettingsPage() {
  const documentTypes = await getDocumentTypes()

  return (
    <div className="animate-in fade-in duration-500 max-w-4xl mx-auto">
      <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold font-headline tracking-tight text-primary dark:text-blue-400">System Configuration</h2>
          <p className="text-on-secondary-container dark:text-slate-400 mt-2 font-body">Manage vault taxonomies, retention rules, and access policies.</p>
        </div>
      </header>

      <SettingsClient initialTypes={documentTypes || []} />
    </div>
  )
}
