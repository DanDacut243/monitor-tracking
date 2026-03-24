'use client'

import { useState } from 'react'
import { createDocument } from '@/app/actions'
import { useRouter } from 'next/navigation'
import { format } from 'date-fns'

export default function UploadClient({ clients, documentTypes }: any) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  // Dummy data to match the design's "Batch History"
  const batchHistory = [
    { name: 'Tax_Report_v2.pdf', time: 'Today, 09:15 AM', status: 'done' },
    { name: 'Receipt_A883.png', time: 'Today, 08:42 AM', status: 'done' },
    { name: 'Ledger_Extract.xlsx', time: 'Yesterday', status: 'pending' },
  ]

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)
    const formData = new FormData(e.currentTarget)
    try {
      await createDocument(formData)
      alert("Document uploaded successfully!")
      e.currentTarget.reset()
      router.refresh()
    } catch (error) {
      console.error(error)
      alert("Failed to upload document")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      {/* File Upload Section (7/12) */}
      <div className="lg:col-span-7 h-full">
        <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-xl h-[560px] flex flex-col justify-center items-center border-2 border-dashed border-slate-300 dark:border-slate-800 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 transition-all duration-300 group">
          <div className="w-24 h-24 bg-white dark:bg-slate-950 rounded-full flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-4xl text-primary dark:text-blue-400">cloud_upload</span>
          </div>
          <h3 className="text-xl font-semibold font-headline text-primary dark:text-blue-400 mb-2">Drop document to vault</h3>
          <p className="text-slate-500 text-center max-w-xs mb-8">Support for PDF, XLXS, and HEIC up to 50MB. Drag and drop or browse local storage.</p>
          <button className="bg-slate-200 dark:bg-slate-800 px-8 py-3 rounded-lg font-semibold text-primary dark:text-blue-400 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors flex items-center gap-2">
            <span className="material-symbols-outlined">folder_open</span>
            Browse Files
          </button>
          
          <div className="mt-12 w-full grid grid-cols-3 gap-4">
            <div className="bg-white dark:bg-slate-950 p-4 rounded-lg flex items-center gap-3">
              <span className="material-symbols-outlined text-amber-500">verified_user</span>
              <span className="text-[10px] font-bold font-label uppercase text-slate-500">Encrypted</span>
            </div>
            <div className="bg-white dark:bg-slate-950 p-4 rounded-lg flex items-center gap-3">
              <span className="material-symbols-outlined text-blue-500">analytics</span>
              <span className="text-[10px] font-bold font-label uppercase text-slate-500">Auto-OCR</span>
            </div>
            <div className="bg-white dark:bg-slate-950 p-4 rounded-lg flex items-center gap-3">
              <span className="material-symbols-outlined text-emerald-500">inventory_2</span>
              <span className="text-[10px] font-bold font-label uppercase text-slate-500">Archival</span>
            </div>
          </div>
        </div>

        {/* Recent Activity (Asymmetric Detail) */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <h4 className="text-sm font-bold font-label text-slate-400 uppercase tracking-widest mb-4">Queue Status</h4>
            <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-xl border-l-4 border-primary dark:border-blue-500">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold text-primary dark:text-blue-400">OCR Processing</span>
                <span className="text-xs font-bold text-slate-900 dark:text-slate-100">84%</span>
              </div>
              <div className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="w-[84%] h-full bg-primary dark:bg-blue-500"></div>
              </div>
              <p className="text-[11px] mt-4 text-slate-500">Optimizing 4 images for vector extraction.</p>
            </div>
          </div>
          
          <div className="md:col-span-2">
            <h4 className="text-sm font-bold font-label text-slate-400 uppercase tracking-widest mb-4">Batch History</h4>
            <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
              {batchHistory.map((item, idx) => (
                <div key={idx} className={`min-w-[200px] bg-white dark:bg-slate-950 p-4 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 ${item.status === 'pending' ? 'opacity-50' : ''}`}>
                  <span className={`material-symbols-outlined text-sm ${item.status === 'done' ? 'text-emerald-500' : 'text-slate-400'}`} style={item.status === 'done' ? { fontVariationSettings: "'FILL' 1" } : {}}>
                    {item.status === 'done' ? 'check_circle' : 'history'}
                  </span>
                  <p className="text-xs font-bold mt-2 truncate text-slate-900 dark:text-slate-100">{item.name}</p>
                  <p className="text-[10px] text-slate-500">{item.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Metadata Form Section (5/12) */}
      <div className="lg:col-span-5 bg-white dark:bg-slate-900 p-8 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
        <h3 className="text-lg font-semibold font-headline mb-6 flex items-center gap-2 text-slate-900 dark:text-slate-100">
          <span className="material-symbols-outlined text-primary dark:text-blue-400">edit_note</span>
          Asset Classification
        </h3>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-[11px] font-bold font-label text-slate-500 uppercase tracking-wider block mb-2">Document Title</label>
            <input required name="title" className="w-full bg-slate-50 dark:bg-slate-950 border-none rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500/20 transition-shadow text-slate-900 dark:text-slate-100 outline-none" placeholder="e.g. Q3 Tax Reconciliation" type="text"/>
          </div>
          
          <div>
            <label className="text-[11px] font-bold font-label text-slate-500 uppercase tracking-wider block mb-2">Description</label>
            <textarea name="description" className="w-full bg-slate-50 dark:bg-slate-950 border-none rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500/20 transition-shadow text-slate-900 dark:text-slate-100 outline-none" placeholder="Summary of contents..." rows={3}></textarea>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-bold font-label text-slate-500 uppercase tracking-wider block mb-2">Document Type</label>
              <div className="relative">
                <select name="type_id" className="w-full bg-slate-50 dark:bg-slate-950 border-none rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500/20 appearance-none text-slate-900 dark:text-slate-100 outline-none">
                  <option value="">Uncategorized</option>
                  {documentTypes.map((t: any) => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">expand_more</span>
              </div>
            </div>
            <div>
              <label className="text-[11px] font-bold font-label text-slate-500 uppercase tracking-wider block mb-2">Year</label>
              <div className="relative">
                <input required name="year" type="number" defaultValue={new Date().getFullYear()} className="w-full bg-slate-50 dark:bg-slate-950 border-none rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500/20 appearance-none text-slate-900 dark:text-slate-100 outline-none"/>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">calendar_today</span>
              </div>
            </div>
          </div>
          
          <div>
            <label className="text-[11px] font-bold font-label text-slate-500 uppercase tracking-wider block mb-2">Client Reference</label>
            <div className="relative">
              <select name="client_id" className="w-full bg-slate-50 dark:bg-slate-950 border-none rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500/20 appearance-none text-slate-900 dark:text-slate-100 outline-none">
                <option value="">No Client (Internal)</option>
                {clients.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">group</span>
            </div>
          </div>
          
          <div>
            <label className="text-[11px] font-bold font-label text-slate-500 uppercase tracking-wider block mb-2">Total Amount (USD)</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">$</span>
              <input name="amount" type="number" step="0.01" className="w-full bg-slate-50 dark:bg-slate-950 border-none rounded-lg pl-8 pr-4 py-3 text-sm focus:ring-2 focus:ring-blue-500/20 font-mono text-slate-900 dark:text-slate-100 outline-none" placeholder="0.00" />
            </div>
          </div>
          
          <div className="pt-6">
            <button disabled={isSubmitting} type="submit" className="w-full premium-gradient text-white py-4 rounded-xl font-bold text-base shadow-lg shadow-primary/20 hover:scale-[1.01] transition-transform active:scale-[0.99] flex items-center justify-center gap-3 disabled:opacity-50">
              {isSubmitting ? 'Uploading...' : 'Submit Document'}
              <span className="material-symbols-outlined">send</span>
            </button>
            <p className="text-[10px] text-center text-slate-500 mt-4 uppercase font-bold tracking-widest opacity-60">
              Authorized submission will be logged in audit trail
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}
