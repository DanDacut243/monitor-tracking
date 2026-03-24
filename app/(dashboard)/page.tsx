import { getStats, getRecentDocuments, getRecentActivity } from '@/lib/api'
import DashboardClient from './DashboardClient'

export const revalidate = 0

export default async function DashboardPage() {
  const [stats, documents, activity] = await Promise.all([
    getStats(),
    getRecentDocuments(5),
    getRecentActivity(5)
  ])

  return (
    <div className="animate-in fade-in duration-500 space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-semibold font-headline text-primary dark:text-blue-400 tracking-tight">Executive Overview</h2>
          <p className="text-sm font-body text-secondary mt-1">Real-time financial document auditing and vault status.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-surface-container-highest dark:bg-slate-800 text-on-surface dark:text-slate-200 text-sm font-semibold px-4 py-2 rounded-lg transition-colors hover:bg-surface-container-high dark:hover:bg-slate-700">
            Download Report
          </button>
          <button className="premium-gradient text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-sm">
            Export All
          </button>
        </div>
      </div>

      <DashboardClient 
        initialStats={stats} 
        initialDocuments={documents || []} 
        initialActivity={activity || []} 
      />
    </div>
  )
}
