export default function BalancesPage() {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">Balances</h2>
                <p className="text-sm text-slate-500">View your current balance and payouts.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <div className="bg-white p-6 rounded-xl border shadow-sm">
                    <h3 className="text-sm font-medium text-slate-500 mb-2">Available for payout</h3>
                    <div className="text-3xl font-bold text-slate-900">$12,450.00 <span className="text-lg font-normal text-slate-400">USD</span></div>
                    <p className="text-xs text-slate-500 mt-4">Payouts are scheduled daily.</p>
                </div>
                <div className="bg-white p-6 rounded-xl border shadow-sm">
                    <h3 className="text-sm font-medium text-slate-500 mb-2">Pending</h3>
                    <div className="text-3xl font-bold text-slate-900">$2,340.50 <span className="text-lg font-normal text-slate-400">USD</span></div>
                    <p className="text-xs text-slate-500 mt-4">7 day rolling window.</p>
                </div>
            </div>

            <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
                <div className="p-4 border-b bg-slate-50/50">
                    <h3 className="font-medium text-sm">Recent payouts</h3>
                </div>
                <div className="p-8 text-center text-slate-500 text-sm">
                    No payouts yet.
                </div>
            </div>
        </div>
    )
}
