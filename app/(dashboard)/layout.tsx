import { Sidebar } from '../components/Sidebar'
import { TopNavBar } from '../components/TopNavBar'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen bg-[#f7f9fb] dark:bg-slate-950 w-full">
      <Sidebar />
      <main className="ml-64 min-h-screen flex-[1] flex flex-col w-full">
        <TopNavBar />
        <div className="p-8 max-w-7xl mx-auto w-full flex-[1]">
          {children}
        </div>
      </main>
    </div>
  )
}
