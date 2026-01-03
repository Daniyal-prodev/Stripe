export default function CustomersPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900">Customers</h2>
                    <p className="text-sm text-slate-500">Manage your customer base.</p>
                </div>
                <button className="bg-[#635bff] text-white hover:bg-[#7a73ff] px-4 py-2 rounded-md text-sm font-medium">Add customer</button>
            </div>

            <div className="rounded-xl border bg-white shadow-sm flex flex-col items-center justify-center p-20 text-center">
                <div className="bg-slate-100 p-4 rounded-full mb-4">
                    <svg className="h-8 w-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                </div>
                <h3 className="text-lg font-medium text-slate-900">No customers found</h3>
                <p className="text-slate-500 max-w-sm mt-2">You haven&apos;t added any customers yet. Add a customer to start processing payments.</p>
                <button className="mt-6 text-[#635bff] font-medium hover:underline">Add your first customer</button>
            </div>
        </div>
    )
}
