'use client'

import { useState } from 'react'
import { createDocumentType, deleteDocumentType } from '@/app/actions'
import { useRouter } from 'next/navigation'
import { useRealtimeDocumentTypes } from '@/lib/hooks'

export default function SettingsClient({ initialTypes }: any) {
  const router = useRouter()
  useRealtimeDocumentTypes()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleCreateType = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    const formData = new FormData(e.currentTarget)
    try {
      await createDocumentType(formData)
      e.currentTarget.reset()
      router.refresh()
    } catch (error) {
      console.error(error)
      alert("Failed to create document type")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDeleteType = async (id: string) => {
    if (!confirm("Are you sure? Any documents with this type will become uncategorized.")) return
    try {
      await deleteDocumentType(id)
      router.refresh()
    } catch (error) {
      console.error(error)
      alert("Failed to delete document type")
    }
  }

  return (
    <div className="space-y-8">
      {/* Taxonomy Config */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary dark:text-blue-400 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">category</span>
            <div>
              <h3 className="text-lg font-semibold font-headline text-slate-900 dark:text-slate-100">Document Taxonomy</h3>
              <p className="text-sm text-slate-500">Define the global classification categories for assets across all clients.</p>
            </div>
          </div>
        </div>
        
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <h4 className="text-sm font-bold font-label text-slate-400 uppercase tracking-widest">Active Categories</h4>
            <div className="space-y-2">
              {initialTypes.length === 0 ? (
                <p className="text-sm text-slate-500 italic p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">No custom types defined.</p>
              ) : (
                initialTypes.map((t: any) => (
                  <div key={t.id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg group">
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{t.name}</span>
                    <button 
                      onClick={() => handleDeleteType(t.id)}
                      className="text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <span className="material-symbols-outlined text-sm">delete</span>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/20 p-6 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
            <h4 className="text-sm font-bold font-label text-slate-500 uppercase tracking-widest mb-4">Register New Category</h4>
            <form onSubmit={handleCreateType} className="space-y-4">
              <div>
                <input 
                  required 
                  name="name" 
                  className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500/20 text-slate-900 dark:text-slate-100 outline-none" 
                  type="text" 
                  placeholder="e.g. Identity Documents, Board Minutes..." 
                />
              </div>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primary-container text-white px-4 py-3 rounded-lg font-bold shadow-sm transition-colors disabled:opacity-50 text-sm flex justify-center items-center gap-2"
              >
                <span className="material-symbols-outlined text-sm">add</span>
                {isSubmitting ? 'Registering...' : 'Add Category'}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Access Control (UI Only Placeholder) */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden opacity-60 pointer-events-none">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-slate-500 p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">security</span>
            <div>
              <h3 className="text-lg font-semibold font-headline text-slate-900 dark:text-slate-100">Access Policies (Enterprise Only)</h3>
              <p className="text-sm text-slate-500">Row-level security and role-based access control mappings.</p>
            </div>
          </div>
        </div>
        <div className="p-6">
          <div className="h-24 flex items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
             <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Feature Locked</p>
          </div>
        </div>
      </div>
    </div>
  )
}
