import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard() {
    return (
        <AuthenticatedLayout headerTitle="Dashboard">
            <Head title="Dashboard" />

            {/* Welcome Banner */}
            <div className="relative mb-8 bg-gradient-to-r from-[#003461] via-[#004b87] to-[#0066cc] rounded-2xl p-8 overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute -right-10 -top-10 w-60 h-60 bg-white rounded-full blur-3xl"></div>
                    <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
                </div>
                <div className="relative z-10">
                    <h2 className="text-2xl font-extrabold text-white tracking-tight font-manrope">Welcome back!</h2>
                    <p className="text-blue-200 mt-1.5 text-sm font-medium max-w-lg">Here's a snapshot of your catalog. Manage devices, accessories, and keep your inventory up to date.</p>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                <StatCard label="Total Devices" value="112" icon="devices" change="+4" positive />
                <StatCard label="Active Users" value="47" icon="group" change="+2" positive />
                <StatCard label="Pending Repairs" value="14" icon="build_circle" change="+3" />
                <StatCard label="Stock Alerts" value="8" icon="warning" change="-2" positive />
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="lg:col-span-2 bg-white dark:bg-[#1c1e2a] rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-base font-bold text-gray-800 dark:text-gray-200">Recent Activity</h3>
                        <button className="text-xs font-semibold text-[#003461] dark:text-blue-400 hover:underline">View all</button>
                    </div>
                    <div className="space-y-4">
                        <ActivityItem icon="laptop_mac" title='MacBook Pro M3 assigned to "Tech Lead"' time="2 hours ago" color="blue" />
                        <ActivityItem icon="build" title="ThinkPad X1 sent for maintenance" time="5 hours ago" color="amber" />
                        <ActivityItem icon="add_circle" title="12 USB-C Chargers added to inventory" time="1 day ago" color="emerald" />
                        <ActivityItem icon="swap_horiz" title="Dell XPS 15 reassigned to Design Dept" time="2 days ago" color="violet" />
                    </div>
                </div>

                <div className="bg-white dark:bg-[#1c1e2a] rounded-2xl border border-gray-100 dark:border-gray-800 p-6 flex flex-col">
                    <h3 className="text-base font-bold text-gray-800 dark:text-gray-200 mb-6">Quick Actions</h3>
                    <div className="space-y-2.5 flex-1">
                        <QuickAction icon="add_circle" label="Register New Device" />
                        <QuickAction icon="assignment" label="Generate Report" />
                        <QuickAction icon="upload_file" label="Import CSV Data" />
                        <QuickAction icon="settings" label="System Settings" />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

function StatCard({ label, value, icon, change, positive = false }) {
    return (
        <div className="bg-white dark:bg-[#1c1e2a] rounded-2xl border border-gray-100 dark:border-gray-800 p-5 flex flex-col gap-3 group hover:shadow-md hover:shadow-gray-100/50 dark:hover:shadow-black/20 transition-all">
            <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#003461]/5 dark:bg-blue-500/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[#003461] dark:text-blue-400 text-xl">{icon}</span>
                </div>
                {change && (
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${positive ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400'}`}>
                        {change}
                    </span>
                )}
            </div>
            <div>
                <h4 className="text-2xl font-extrabold text-gray-800 dark:text-gray-100 tracking-tight">{value}</h4>
                <p className="text-xs font-medium text-gray-400 dark:text-gray-500 mt-0.5">{label}</p>
            </div>
        </div>
    );
}

function ActivityItem({ icon, title, time, color = 'blue' }) {
    const colors = {
        blue: 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400',
        amber: 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400',
        emerald: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
        violet: 'bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400',
    };
    return (
        <div className="flex items-center gap-3.5 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${colors[color]}`}>
                <span className="material-symbols-outlined text-lg">{icon}</span>
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">{title}</p>
                <p className="text-[11px] text-gray-400 dark:text-gray-500">{time}</p>
            </div>
        </div>
    );
}

function QuickAction({ icon, label }) {
    return (
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-[#003461]/20 dark:hover:border-blue-500/20 hover:bg-[#003461]/[0.02] dark:hover:bg-blue-500/5 transition-all text-left group">
            <span className="material-symbols-outlined text-gray-400 dark:text-gray-500 group-hover:text-[#003461] dark:group-hover:text-blue-400 text-xl transition-colors">{icon}</span>
            <span className="text-sm font-semibold text-gray-600 dark:text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors">{label}</span>
        </button>
    );
}
