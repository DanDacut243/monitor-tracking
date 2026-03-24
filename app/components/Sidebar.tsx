'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createSupabaseBrowser } from '@/lib/supabase-browser'
import { useEffect, useState } from 'react'

const navItems = [
  { href: '/', label: 'Dashboard', icon: 'dashboard' },
  { href: '/documents', label: 'Inventory', icon: 'inventory' },
  { href: '/upload', label: 'Upload', icon: 'cloud_upload' },
  { href: '/clients', label: 'Clients', icon: 'group' },
  { href: '/audit-logs', label: 'Audit Logs', icon: 'history' },
  { href: '/settings', label: 'Settings', icon: 'settings' },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createSupabaseBrowser()
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)

  useEffect(() => {
    async function getUser() {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
      if (user) {
        const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single()
        setProfile(data)
      }
    }
    getUser()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser(session.user)
      } else {
        setUser(null)
        setProfile(null)
      }
    })

    return () => subscription.unsubscribe()
  }, [supabase])

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  const displayName = profile?.full_name || user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User'
  const displayRole = profile?.role || 'viewer'
  const initials = displayName.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)

  const roleLabels: Record<string, string> = {
    admin: 'Administrator',
    accountant: 'Accountant',
    viewer: 'Viewer'
  }

  return (
    <nav className="fixed left-0 top-0 h-full flex flex-col bg-slate-50 dark:bg-slate-900 w-64 border-r-0 z-50">
      <div className="p-8">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 premium-gradient rounded-xl flex items-center justify-center text-white">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance_wallet</span>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-blue-900 dark:text-blue-100 font-headline">The Ledger</h1>
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Financial Vault</p>
          </div>
        </div>
        
        <Link 
          href="/upload" 
          className="w-full premium-gradient text-white py-3 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 mb-8 shadow-lg shadow-primary/20 hover:opacity-90 transition-all active:scale-[0.95]"
        >
          <span className="material-symbols-outlined text-sm">add</span>
          New Document
        </Link>
        
        <div className="space-y-1">
          {navItems.map((item) => {
            const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                  isActive 
                    ? 'text-blue-700 dark:text-blue-300 font-bold bg-blue-50 dark:bg-blue-900/20'
                    : 'text-slate-500 dark:text-slate-400 font-medium hover:text-blue-600 dark:hover:text-blue-300 hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
                }`}
              >
                <span className="material-symbols-outlined" style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}>
                  {item.icon}
                </span>
                <span className="text-sm">{item.label}</span>
              </Link>
            )
          })}
        </div>
      </div>
      
      <div className="mt-auto p-6 border-t border-slate-200/50 dark:border-slate-800/50">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 overflow-hidden flex items-center justify-center text-blue-700 dark:text-blue-400 font-bold border border-blue-200 dark:border-blue-800 text-sm">
            {initials}
          </div>
          <div className="overflow-hidden flex-1">
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">{displayName}</p>
            <p className="text-[10px] text-slate-400 truncate capitalize">{roleLabels[displayRole] || displayRole}</p>
          </div>
        </div>
        <button 
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-colors"
        >
          <span className="material-symbols-outlined text-sm">logout</span>
          Sign Out
        </button>
      </div>
    </nav>
  )
}
