'use client'

import { createSupabaseBrowser } from '@/lib/supabase-browser'
import { useEffect, useState } from 'react'

export function TopNavBar() {
  const supabase = createSupabaseBrowser()
  const [user, setUser] = useState<any>(null)
  const [recentLogCount, setRecentLogCount] = useState(0)

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)

      // Count audit logs from last 24h for notification badge
      const since = new Date()
      since.setDate(since.getDate() - 1)
      const { count } = await supabase
        .from('audit_logs')
        .select('id', { count: 'exact', head: true })
        .gte('created_at', since.toISOString())
      setRecentLogCount(count || 0)
    }
    load()

    // Subscribe to new audit logs for live notification updates
    const channel = supabase
      .channel('topnav_notifications')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'audit_logs' }, () => {
        setRecentLogCount(prev => prev + 1)
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [supabase])

  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'U'
  const initials = displayName.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)

  return (
    <header className="w-full h-16 sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 shadow-sm dark:shadow-none flex items-center justify-between px-8">
      <div className="flex items-center gap-4 w-1/3">
        <div className="relative w-full max-w-md">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">search</span>
          <input 
            className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-2 ring-blue-500/20 placeholder-slate-400 transition-all text-slate-900 dark:text-slate-100 outline-none" 
            placeholder="Search documents, IDs, or vendors..." 
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-6">
        <button className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors relative">
          <span className="material-symbols-outlined">notifications</span>
          {recentLogCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-red-600 rounded-full border-2 border-white dark:border-slate-900 text-white text-[9px] font-bold flex items-center justify-center px-1">
              {recentLogCount > 99 ? '99+' : recentLogCount}
            </span>
          )}
        </button>
        <button className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors">
          <span className="material-symbols-outlined">help_outline</span>
        </button>
        <div className="h-6 w-px bg-slate-200 dark:bg-slate-700"></div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-[10px] font-bold text-blue-800 dark:text-blue-200 border border-blue-200 dark:border-blue-800">
            {initials}
          </div>
        </div>
      </div>
    </header>
  )
}
