"use client"

import { DashboardChart } from "@/components/dashboard-chart"
import { ArrowUpRight, ArrowDownRight, MoreHorizontal } from "lucide-react"

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            {/* Greeting and Date range */}
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">Today</h2>
                <div className="flex items-center space-x-2">
                    <button className="text-sm font-medium text-slate-500 hover:text-slate-900">Last 7 days</button>
                </div>
            </div>

            {/* Metrics Row */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {/* Metric 1 */}
                <div className="rounded-xl border bg-white p-6 shadow-sm">
                    <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <h3 className="tracking-tight text-sm font-medium text-slate-500">Gross volume</h3>
                        <MoreHorizontal className="h-4 w-4 text-slate-400" />
                    </div>
                    <div className="mt-2">
                        <div className="text-2xl font-bold">$45,231.89</div>
                        <p className="text-xs text-slate-500 mt-1 flex items-center">
                            <span className="text-emerald-600 flex items-center font-medium">
                                <ArrowUpRight className="h-3 w-3 mr-1" />
                                +20.1%
                            </span>
                            <span className="ml-1">from last month</span>
                        </p>
                    </div>
                </div>

                {/* Metric 2 */}
                <div className="rounded-xl border bg-white p-6 shadow-sm">
                    <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <h3 className="tracking-tight text-sm font-medium text-slate-500">Net volume</h3>
                        <MoreHorizontal className="h-4 w-4 text-slate-400" />
                    </div>
                    <div className="mt-2">
                        <div className="text-2xl font-bold">$38,450.00</div>
                        <p className="text-xs text-slate-500 mt-1 flex items-center">
                            <span className="text-emerald-600 flex items-center font-medium">
                                <ArrowUpRight className="h-3 w-3 mr-1" />
                                +15.2%
                            </span>
                            <span className="ml-1">from last month</span>
                        </p>
                    </div>
                </div>

                {/* Metric 3 */}
                <div className="rounded-xl border bg-white p-6 shadow-sm">
                    <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <h3 className="tracking-tight text-sm font-medium text-slate-500">New customers</h3>
                        <MoreHorizontal className="h-4 w-4 text-slate-400" />
                    </div>
                    <div className="mt-2">
                        <div className="text-2xl font-bold">482</div>
                        <p className="text-xs text-slate-500 mt-1 flex items-center">
                            <span className="text-rose-500 flex items-center font-medium">
                                <ArrowDownRight className="h-3 w-3 mr-1" />
                                -4.1%
                            </span>
                            <span className="ml-1">from last month</span>
                        </p>
                    </div>
                </div>
            </div>

            {/* Chart Section */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <div className="col-span-4 rounded-xl border bg-white shadow-sm">
                    <div className="p-6">
                        <h3 className="text-base font-medium leading-6 text-slate-900 mb-4">Gross volume (Last 7 days)</h3>
                        <div className="h-[350px]">
                            <DashboardChart />
                        </div>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="col-span-3 rounded-xl border bg-white shadow-sm p-0">
                    <div className="p-6 border-b border-slate-100">
                        <h3 className="text-base font-medium leading-6 text-slate-900">Recent payments</h3>
                    </div>
                    <div className="p-0">
                        <ul role="list" className="divide-y divide-slate-100">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <li key={i} className="flex justify-between gap-x-6 py-4 px-6 hover:bg-slate-50 transition-colors cursor-pointer">
                                    <div className="flex min-w-0 gap-x-4">
                                        <div className="min-w-0 flex-auto">
                                            <p className="text-sm font-semibold leading-6 text-slate-900">$120.00 USD</p>
                                            <p className="mt-1 truncate text-xs leading-5 text-slate-500">succeeded • user_{i}@example.com</p>
                                        </div>
                                    </div>
                                    <div className="hidden shrink-0 sm:flex sm:flex-col sm:items-end">
                                        <p className="text-sm leading-6 text-slate-900">Nov 2{i}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}
