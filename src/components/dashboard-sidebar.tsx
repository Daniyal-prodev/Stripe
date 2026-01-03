"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BarChart3, CreditCard, Home, Settings, Users, ArrowRightLeft } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
    { name: "Overview", href: "/dashboard", icon: Home },
    { name: "Payments", href: "/dashboard/payments", icon: CreditCard },
    { name: "Balances", href: "/dashboard/balances", icon: ArrowRightLeft },
    { name: "Customers", href: "/dashboard/customers", icon: Users },
    { name: "Reports", href: "/dashboard/reports", icon: BarChart3 },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
]

export function DashboardSidebar() {
    const pathname = usePathname()

    return (
        <nav className="fixed left-0 top-0 h-full w-64 border-r bg-white px-4 py-6 hidden md:block">
            <Link href="/dashboard" className="flex items-center space-x-2 px-2 mb-8 text-[#635bff] font-bold text-xl">
                STRIPE
            </Link>

            <div className="space-y-1">
                {navItems.map((item) => {
                    const isActive = pathname === item.href
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center space-x-3 rounded-md px-2 py-2 text-[14px] font-medium transition-colors",
                                isActive
                                    ? "bg-slate-100 text-[#635bff]"
                                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                            )}
                        >
                            <item.icon className={cn("h-4 w-4", isActive ? "text-[#635bff]" : "text-slate-500")} />
                            <span>{item.name}</span>
                        </Link>
                    )
                })}
            </div>

            <div className="absolute bottom-6 left-0 w-full px-4">
                <div className="rounded-md bg-slate-50 p-3">
                    <p className="text-xs font-medium text-slate-500 mb-2">Test mode</p>
                    <div className="flex items-center space-x-2">
                        <div className="h-2 w-2 rounded-full bg-orange-400"></div>
                        <span className="text-xs text-slate-700">Developers</span>
                    </div>
                </div>
            </div>
        </nav>
    )
}
