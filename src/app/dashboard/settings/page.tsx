export default function SettingsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">Settings</h2>
                <p className="text-sm text-slate-500">Manage your account settings and preferences.</p>
            </div>

            <div className="bg-white rounded-xl border shadow-sm divide-y divide-slate-100">
                <div className="p-6 flex items-center justify-between">
                    <div>
                        <h3 className="font-medium text-slate-900">Public Profile</h3>
                        <p className="text-sm text-slate-500">This will be displayed on your public profile.</p>
                    </div>
                    <button className="border px-3 py-1.5 rounded-md text-sm hover:bg-slate-50">Edit</button>
                </div>
                <div className="p-6 flex items-center justify-between">
                    <div>
                        <h3 className="font-medium text-slate-900">Account Security</h3>
                        <p className="text-sm text-slate-500">Manage your password and 2FA settings.</p>
                    </div>
                    <button className="border px-3 py-1.5 rounded-md text-sm hover:bg-slate-50">Manage</button>
                </div>
                <div className="p-6 flex items-center justify-between">
                    <div>
                        <h3 className="font-medium text-slate-900">Notifications</h3>
                        <p className="text-sm text-slate-500">Choose what you want to be notified about.</p>
                    </div>
                    <button className="border px-3 py-1.5 rounded-md text-sm hover:bg-slate-50">Configure</button>
                </div>
                <div className="p-6 flex items-center justify-between">
                    <div>
                        <h3 className="font-medium text-slate-900">Team Members</h3>
                        <p className="text-sm text-slate-500">Invite and manage team members.</p>
                    </div>
                    <button className="border px-3 py-1.5 rounded-md text-sm hover:bg-slate-50">View Team</button>
                </div>
            </div>
        </div>
    )
}
