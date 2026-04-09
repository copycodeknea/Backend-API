import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Laptops() {
    return (
        <AuthenticatedLayout headerTitle="Laptops">
            <Head title="Laptops Catalog" />

            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-8">
                <div>
                    <h2 className="text-2xl font-extrabold text-gray-800 dark:text-gray-100 tracking-tight font-manrope">Laptops Catalog</h2>
                    <p className="text-gray-400 dark:text-gray-500 mt-1 text-sm font-medium">Manage workstation inventory, specs, and deployment.</p>
                </div>
                <div className="bg-white dark:bg-[#1c1e2a] border border-gray-100 dark:border-gray-800 text-gray-500 dark:text-gray-400 px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-gray-400 dark:text-gray-500">calendar_today</span>
                    Updated April 9, 2026
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <MetricCard title="Total Laptops" value="112" icon="laptop_mac" color="blue" />
                <MetricCard title="In Service" value="98" icon="verified_user" color="emerald" />
                <MetricCard title="Maintenance" value="14" icon="build" color="amber" />
                <MetricCard title="Available" value="5" icon="check_circle" color="violet" />
            </div>

            {/* Table */}
            <div className="bg-white dark:bg-[#1c1e2a] rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 mb-8">
                <div className="p-5 border-b border-gray-50 dark:border-gray-800 flex justify-between items-center">
                    <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200 flex items-center gap-2">
                        <span className="material-symbols-outlined text-lg text-gray-400 dark:text-gray-500">devices</span>
                        Device Listing
                    </h3>
                    <div className="flex gap-2">
                        <TableButton icon="filter_list">Filter</TableButton>
                        <TableButton icon="download">Export</TableButton>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-50 dark:border-gray-800">
                                <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Device Model</th>
                                <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Specs</th>
                                <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Serial</th>
                                <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider text-center">Assigned To</th>
                                <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Condition</th>
                                <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                            <TableRow name="MacBook Pro M3" specs="16GB / 512GB" serial="MBP-2024-X99" assigned="Tech Lead" status="Excellent" />
                            <TableRow name="Dell XPS 15" specs="32GB / 1TB" serial="DL-XPS-4421" assigned="Design Dept" status="Good" />
                            <TableRow name="ThinkPad X1" specs="16GB / 256GB" serial="TP-X1-8821" assigned="Unassigned" status="Maintenance" />
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Insights */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="lg:col-span-2 bg-white dark:bg-[#1c1e2a] p-6 rounded-2xl border border-gray-100 dark:border-gray-800">
                    <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-8">Brand Distribution</h3>
                    <div className="flex items-end justify-between h-44 gap-3 px-2">
                        <Bar label="Apple" height="40%" color="from-blue-400 to-blue-600" />
                        <Bar label="Dell" height="75%" color="from-violet-400 to-violet-600" />
                        <Bar label="Lenovo" height="90%" color="from-emerald-400 to-emerald-600" />
                        <Bar label="HP" height="25%" color="from-amber-400 to-amber-600" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-[#003461] to-[#0066cc] p-6 rounded-2xl text-white flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
                    <div className="relative z-10">
                        <div className="bg-white/15 backdrop-blur-sm w-11 h-11 rounded-xl flex items-center justify-center mb-5">
                            <span className="material-symbols-outlined text-white text-xl">speed</span>
                        </div>
                        <h3 className="text-lg font-bold mb-2">Upgrade Alert</h3>
                        <p className="text-blue-200 text-sm leading-relaxed">
                            8 devices running <span className="font-bold text-white">8GB RAM</span>. Upgrade recommended for dev environments.
                        </p>
                    </div>
                    <button className="relative z-10 mt-6 bg-white text-[#003461] font-bold text-xs uppercase tracking-wider py-2.5 px-4 rounded-xl hover:bg-blue-50 transition-colors">
                        View Upgrade List
                    </button>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

function MetricCard({ title, value, icon, color = 'blue' }) {
    const colors = {
        blue: 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400',
        emerald: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
        amber: 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400',
        violet: 'bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400',
    };
    return (
        <div className="bg-white dark:bg-[#1c1e2a] p-5 rounded-2xl border border-gray-100 dark:border-gray-800 flex flex-col gap-3 hover:shadow-md hover:shadow-gray-100/50 dark:hover:shadow-black/20 transition-all">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colors[color]}`}>
                <span className="material-symbols-outlined text-xl">{icon}</span>
            </div>
            <div>
                <h3 className="text-2xl font-extrabold text-gray-800 dark:text-gray-100 tracking-tight">{value}</h3>
                <p className="text-xs font-medium text-gray-400 dark:text-gray-500 mt-0.5">{title}</p>
            </div>
        </div>
    );
}

function TableRow({ name, specs, serial, assigned, status }) {
    const statusStyles = {
        'Excellent': { text: 'text-emerald-700 dark:text-emerald-400', bg: 'bg-emerald-500', pill: 'bg-emerald-50 dark:bg-emerald-500/10' },
        'Good': { text: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-500', pill: 'bg-blue-50 dark:bg-blue-500/10' },
        'Maintenance': { text: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-500', pill: 'bg-amber-50 dark:bg-amber-500/10' },
    };
    const s = statusStyles[status] || { text: 'text-gray-500', bg: 'bg-gray-400', pill: 'bg-gray-50 dark:bg-gray-800' };

    return (
        <tr className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
            <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center flex-shrink-0">
                        <span className="material-symbols-outlined text-gray-400 dark:text-gray-500 text-lg">laptop_mac</span>
                    </div>
                    <span className="font-semibold text-sm text-gray-800 dark:text-gray-200">{name}</span>
                </div>
            </td>
            <td className="px-5 py-4 text-sm text-gray-500 dark:text-gray-400 font-mono text-xs">{specs}</td>
            <td className="px-5 py-4">
                <span className="bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-tight">{serial}</span>
            </td>
            <td className="px-5 py-4 text-center text-sm font-semibold text-gray-700 dark:text-gray-300">{assigned}</td>
            <td className="px-5 py-4">
                <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-lg ${s.pill} ${s.text}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${s.bg}`}></span>
                    {status}
                </span>
            </td>
            <td className="px-5 py-4 text-right">
                <button className="w-8 h-8 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 inline-flex items-center justify-center transition-colors">
                    <span className="material-symbols-outlined text-gray-400 dark:text-gray-500 text-lg">more_vert</span>
                </button>
            </td>
        </tr>
    );
}

function Bar({ label, height, color = 'from-blue-400 to-blue-600' }) {
    return (
        <div className="w-full flex flex-col items-center gap-2.5 group">
            <div className="w-full bg-gray-50 dark:bg-gray-800/50 rounded-xl relative h-36 overflow-hidden">
                <div className={`absolute bottom-0 w-full bg-gradient-to-t ${color} rounded-xl transition-all duration-500 group-hover:opacity-90`} style={{ height }}></div>
            </div>
            <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">{label}</span>
        </div>
    );
}

function TableButton({ icon, children }) {
    return (
        <button className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400 px-3 py-2 rounded-xl border border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-gray-200 dark:hover:border-gray-600 transition-all">
            <span className="material-symbols-outlined text-sm">{icon}</span>
            {children}
        </button>
    );
}