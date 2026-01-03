import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { UserNav } from "@/components/user-nav" // Will create this next or inline
import { Bell, Search } from "lucide-react"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen bg-slate-50/50">
            <DashboardSidebar />
            <div className="md:pl-64">
                {/* Top Header */}
                <header className="sticky top-0 z-30 flex h-16 items-center border-b bg-white px-6 shadow-sm">
                    <div className="flex items-center w-full max-w-xl">
                        <Search className="h-4 w-4 text-slate-400 mr-2" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                        />
                    </div>
                    <div className="ml-auto flex items-center space-x-4">
                        <button className="text-slate-500 hover:text-slate-700">
                            <Bell className="h-4 w-4" />
                        </button>
                        <div className="h-8 w-8 rounded-full bg-[#635bff] flex items-center justify-center text-white text-xs font-bold">
                            J
                        </div>
                    </div>
                </header>

                <main className="p-6 md:p-8 max-w-6xl mx-auto">
                    {children}
                </main>
            </div>
        </div>
    )
}
