export default function ReportsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">Reports</h2>
                <p className="text-sm text-slate-500">Financial reports an analytics.</p>
            </div>

            <div className="bg-white rounded-xl border shadow-sm p-12 text-center">
                <div className="mx-auto h-12 w-12 text-slate-300 mb-4 bg-slate-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                </div>
                <h3 className="text-lg font-medium text-slate-900">Generate Report</h3>
                <p className="text-slate-500 max-w-md mx-auto mt-2 mb-6">Create custom reports for your financial data. Select a date range and report type below.</p>
                <button className="bg-[#635bff] text-white px-4 py-2 rounded-md hover:bg-[#7a73ff] font-medium">New Report</button>
            </div>
        </div>
    )
}
