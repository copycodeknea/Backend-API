import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Laptops() {
    return (
        <AuthenticatedLayout headerTitle="Laptops">
            <Head title="Laptops Catalog" />

            {/* Header Section */}
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className="text-3xl font-extrabold text-primary tracking-tight font-manrope">Laptops Catalog</h2>
                    <p className="text-secondary mt-1 font-medium">Manage workstation inventory, specifications, and deployment status.</p>
                </div>
                <div className="bg-secondary-container text-on-secondary-container px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">calendar_today</span>
                    Updated April 9, 2026
                </div>
            </div>

            {/* Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <MetricCard title="Total Laptops" value="112" icon="laptop_mac" />
                <MetricCard title="In Service" value="98" icon="verified_user" />
                <MetricCard title="In Maintenance" value="14" icon="build" isAlert />
                <MetricCard title="Available" value="5" icon="check_circle" />
            </div>

            {/* Data Table Section */}
            <div className="bg-white rounded-xl overflow-hidden border border-outline-variant/20 shadow-sm mb-8">
                <div className="p-6 border-b border-surface-container flex justify-between items-center">
                    <h3 className="font-bold text-primary flex items-center gap-2">
                        <span className="material-symbols-outlined text-xl">devices</span>
                        Device Listing
                    </h3>
                    <div className="flex gap-4">
                        <TableButton icon="filter_list">Filter Specs</TableButton>
                        <TableButton icon="download">Export CSV</TableButton>
                    </div>
                </div>
                <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-6 py-4 text-[10px] font-bold text-secondary uppercase tracking-wider">Device Model</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-secondary uppercase tracking-wider">Specs (RAM/SSD)</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-secondary uppercase tracking-wider">Serial Number</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-secondary uppercase tracking-wider text-center">User</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-secondary uppercase tracking-wider">Condition</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-secondary uppercase tracking-wider text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        <TableRow 
                            name="MacBook Pro M3" 
                            specs="16GB / 512GB" 
                            serial="MBP-2024-X99" 
                            assigned="Tech Lead" 
                            status="Excellent" 
                            img="https://images.unsplash.com/photo-1517336714460-d550de01994e?w=100&h=100&fit=crop"
                        />
                        <TableRow 
                            name="Dell XPS 15" 
                            specs="32GB / 1TB" 
                            serial="DL-XPS-4421" 
                            assigned="Design Dept" 
                            status="Good" 
                            img="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=100&h=100&fit=crop"
                        />
                        <TableRow 
                            name="ThinkPad X1" 
                            specs="16GB / 256GB" 
                            serial="TP-X1-8821" 
                            assigned="Unassigned" 
                            status="Maintenance" 
                            img="https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=100&h=100&fit=crop"
                        />
                    </tbody>
                </table>
            </div>

            {/* Insights Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white p-8 rounded-xl border border-outline-variant/20 shadow-sm">
                    <h3 className="text-xl font-extrabold text-primary tracking-tight mb-10">Brand Distribution</h3>
                    <div className="flex items-end justify-between h-48 gap-4 px-4">
                        <Bar label="Apple" height="40%" />
                        <Bar label="Dell" height="75%" />
                        <Bar label="Lenovo" height="90%" />
                        <Bar label="HP" height="25%" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-primary to-primary-container p-8 rounded-xl text-white shadow-xl flex flex-col justify-between">
                    <div>
                        <div className="bg-white/20 backdrop-blur-sm w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                            <span className="material-symbols-outlined text-white text-2xl">speed</span>
                        </div>
                        <h3 className="text-xl font-bold mb-3">Upgrade Alert</h3>
                        <p className="text-blue-100 text-sm leading-relaxed">
                            8 devices are currently running with <span className="font-bold text-white">8GB RAM</span>. Consider upgrading to 16GB for better performance in dev environments.
                        </p>
                    </div>
                    <button className="mt-8 bg-white text-primary font-extrabold text-xs uppercase tracking-widest py-3 px-4 rounded-lg hover:bg-blue-50 transition-colors">
                        View Upgrade List
                    </button>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

/* --- Internal Sub-Components --- */

function MetricCard({ title, value, icon, isAlert = false }) {
    return (
        <div className="bg-white p-6 rounded-xl border border-outline-variant/20 flex flex-col justify-between h-32 relative overflow-hidden shadow-sm">
            <div className="z-10">
                <p className={`text-xs font-bold uppercase tracking-widest ${isAlert ? 'text-red-600' : 'text-secondary'}`}>{title}</p>
                <h3 className={`text-3xl font-extrabold mt-2 ${isAlert ? 'text-red-700' : 'text-primary'}`}>{value}</h3>
            </div>
            <span className={`material-symbols-outlined absolute -right-2 -bottom-2 text-6xl select-none opacity-5 ${isAlert ? 'text-red-700' : 'text-primary'}`}>
                {icon}
            </span>
        </div>
    );
}

function TableRow({ name, specs, serial, assigned, status, img }) {
    const statusColor = {
        'Excellent': 'text-emerald-700 bg-emerald-500',
        'Good': 'text-blue-600 bg-blue-500',
        'Maintenance': 'text-red-600 bg-red-500'
    };

    return (
        <tr className="hover:bg-slate-50 transition-colors">
            <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                    <img src={img} className="w-10 h-10 rounded-lg object-cover bg-slate-100" alt={name} />
                    <span className="font-semibold text-sm text-slate-900">{name}</span>
                </div>
            </td>
            <td className="px-6 py-4 text-sm text-slate-500 font-mono">{specs}</td>
            <td className="px-6 py-4">
                <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight">{serial}</span>
            </td>
            <td className="px-6 py-4 text-center text-sm font-semibold text-primary">{assigned}</td>
            <td className="px-6 py-4">
                <div className={`flex items-center gap-1.5 text-xs font-bold ${statusColor[status]?.split(' ')[0] || 'text-slate-500'}`}>
                    <span className={`w-2 h-2 rounded-full ${statusColor[status]?.split(' ')[1] || 'bg-slate-400'}`}></span>
                    {status}
                </div>
            </td>
            <td className="px-6 py-4 text-right">
                <button className="material-symbols-outlined text-slate-400 hover:text-primary transition-colors">more_vert</button>
            </td>
        </tr>
    );
}

function Bar({ label, height }) {
    return (
        <div className="w-full flex flex-col items-center gap-3 group">
            <div className="w-full bg-slate-100 rounded-t-lg relative h-32 group-hover:bg-slate-200 transition-all">
                <div className="absolute bottom-0 w-full bg-primary rounded-t-lg transition-all" style={{ height: height }}></div>
            </div>
            <span className="text-[10px] font-bold text-secondary uppercase">{label}</span>
        </div>
    );
}

function TableButton({ icon, children }) {
    return (
        <button className="flex items-center gap-2 text-xs font-bold text-secondary px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors">
            <span className="material-symbols-outlined text-sm">{icon}</span>
            {children}
        </button>
    );
}