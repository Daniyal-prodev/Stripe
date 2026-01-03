"use client"

import { usePayments } from "@/context/payment-context"

export default function PaymentsPage() {
    const { payments } = usePayments()

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900">Payments</h2>
                    <p className="text-sm text-slate-500">View and manage your payments.</p>
                </div>
                <div className="flex space-x-2">
                    <button className="bg-white border text-slate-700 hover:bg-slate-50 px-4 py-2 rounded-md text-sm font-medium">Export</button>
                    <button className="bg-[#635bff] text-white hover:bg-[#7a73ff] px-4 py-2 rounded-md text-sm font-medium">Create payment</button>
                </div>
            </div>

            <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
                <div className="border-b border-slate-200 bg-slate-50/50 px-6 py-3">
                    <div className="flex space-x-4 text-sm font-medium text-slate-600">
                        <span className="text-[#635bff] border-b-2 border-[#635bff] pb-3 -mb-3.5">All</span>
                        <span className="hover:text-slate-900 cursor-pointer">Succeeded</span>
                        <span className="hover:text-slate-900 cursor-pointer">Refunded</span>
                        <span className="hover:text-slate-900 cursor-pointer">Uncaptured</span>
                    </div>
                </div>

                {/* Filters Bar */}
                <div className="border-b border-slate-100 p-4 bg-white flex items-center space-x-2">
                    <button className="text-xs font-medium border rounded px-3 py-1.5 flex items-center bg-slate-50">Filter</button>
                    <input type="text" placeholder="Search payments..." className="text-xs border rounded px-3 py-1.5 w-64 focus:outline-none focus:border-[#635bff]" />
                </div>

                <div className="relative w-full overflow-auto">
                    <table className="w-full caption-bottom text-sm text-left">
                        <thead className="[&_tr]:border-b">
                            <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <th className="h-10 px-4 align-middle font-medium text-slate-500 text-xs uppercase w-[100px]">Amount</th>
                                <th className="h-10 px-4 align-middle font-medium text-slate-500 text-xs uppercase w-[100px]">Status</th>
                                <th className="h-10 px-4 align-middle font-medium text-slate-500 text-xs uppercase">Calculated details</th>
                                <th className="h-10 px-4 align-middle font-medium text-slate-500 text-xs uppercase">Date</th>
                            </tr>
                        </thead>
                        <tbody className="[&_tr:last-child]:border-0">
                            {payments.map((payment) => (
                                <tr key={payment.id} className="border-b transition-colors hover:bg-slate-50/50">
                                    <td className="p-4 align-middle font-medium text-slate-900">${payment.amount} <span className="text-slate-400 font-normal">USD</span></td>
                                    <td className="p-4 align-middle">
                                        <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${payment.status === "Succeeded"
                                            ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
                                            : "bg-red-50 text-red-700 ring-red-600/20"
                                            }`}>
                                            {payment.status === "Succeeded" ? "Succeeded" : "Failed"}
                                        </span>
                                    </td>
                                    <td className="p-4 align-middle text-slate-600">
                                        <div className="flex flex-col">
                                            <span>{payment.email}</span>
                                            <span className="text-xs text-slate-400">{payment.id}</span>
                                        </div>
                                    </td>
                                    <td className="p-4 align-middle text-slate-600">{payment.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="border-t border-slate-200 p-4 flex items-center justify-between text-xs text-slate-500">
                    <span>Viewing 1-15 of 1,234 results</span>
                    <div className="flex space-x-2">
                        <button className="border rounded px-2 py-1 disabled:opacity-50" disabled>Previous</button>
                        <button className="border rounded px-2 py-1 hover:bg-slate-50">Next</button>
                    </div>
                </div>
            </div>
        </div>
    )
}
