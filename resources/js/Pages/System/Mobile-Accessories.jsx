import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function MobileAccessories() {
    return (
        <AuthenticatedLayout headerTitle="Mobile Accessories">
            <Head title="Mobile Accessories Catalog" />

            {/* Header Section */}
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className="text-3xl font-extrabold text-primary tracking-tight font-manrope">Mobile Accessories Catalog</h2>
                    <p className="text-secondary mt-1 font-medium">Inventory management for mobile peripherals and power solutions.</p>
                </div>
                <div className="bg-secondary-container text-on-secondary-container px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">calendar_today</span>
                    Updated Oct 24, 2023
                </div>
            </div>

            {/* Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <MetricCard title="Total Accessories" value="245" icon="inventory_2" />
                <MetricCard title="Available Stock" value="182" icon="check_circle" />
                <MetricCard title="Items Assigned" value="63" icon="person" />
                <MetricCard title="Low Stock Alert" value="12" icon="warning" isAlert />
            </div>

            {/* Data Table Section */}
            <div className="bg-white rounded-xl overflow-hidden border border-outline-variant/20 shadow-sm mb-8">
                <div className="p-6 border-b border-surface-container flex justify-between items-center">
                    <h3 className="font-bold text-primary flex items-center gap-2">
                        <span className="material-symbols-outlined text-xl">list_alt</span>
                        Accessory Listing
                    </h3>
                    <div className="flex gap-4">
                        <TableButton icon="filter_list">Filter</TableButton>
                        <TableButton icon="download">Export</TableButton>
                    </div>
                </div>
                <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-6 py-4 text-[10px] font-bold text-secondary uppercase tracking-wider">Accessory Name</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-secondary uppercase tracking-wider">Model</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-secondary uppercase tracking-wider">Category</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-secondary uppercase tracking-wider text-center">Stock</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-secondary uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-secondary uppercase tracking-wider text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        <TableRow 
                            name="USB-C Fast Charger" 
                            model="PD-30W-S1" 
                            category="Power" 
                            stock="84" 
                            status="Available" 
                            img="https://lh3.googleusercontent.com/aida-public/AB6AXuBHkiKynAf2Vm-2XpzkxvVXgIV9FAHsmtcyzBXSRGx3p-cd9rwD5yMjca1ceUBDOV84IwgRi8KMpzu9WNc4ewc9ol8RHaKp3J300Ber-2PwB67wqe3I84sGI3B2L46QEd1xgpjr2EFgoA5XUm1bqjSizSy_w5_aiOTEkE2nxHAO07dLe_8V96-iS2DecfBMqKRm5N0Ck0Ss-kxieRpGnZ7ZZ_2MP6cEMJjgCE-dtjbD1hhxQUUgfIAbwijIiKYJg0oYWzxd-fMyUcxq"
                        />
                        <TableRow 
                            name="Bluetooth Mouse" 
                            model="MX-ANY-3" 
                            category="Peripherals" 
                            stock="5" 
                            status="Low Stock" 
                            img="https://lh3.googleusercontent.com/aida-public/AB6AXuDUZf0Y6QB_B-6X7Sw32OdR_jGGPvJY1MWiKRqlG-6WhBz-FN_oPCPYcgxYgPEc2-neIiZw1pqy7qOh-HMEwg9tMgf90iBDfbXbi0EFAGL2UW1lU1oEnkP-wl6hrI_ufz_8x4Xj5GNQDah-hjPahj5WGdtZpxjSiIgxQN7z5iaplsrM_bPCbfCDEAZKVp265PZiDM1Bgzt3msxbKehxomnu3FNL9AlGjWvSQZG5wEtDMKh56Mqh3-9D9XsIJY8VZv0-NNpyMNiSuUJz"
                        />
                        <TableRow 
                            name="Noise Cancelling Buds" 
                            model="AIR-PRO-02" 
                            category="Audio" 
                            stock="0" 
                            status="Out of Stock" 
                            img="https://lh3.googleusercontent.com/aida-public/AB6AXuDlg90-n_ogkOmG6TEBCUENfbkX67j3ZsYs4dv4ZkptQ3A3wSvhtRH8uuy5CuNjkf9unJQ6h7N6KMlLc1AVHW9kh6XcJ9ltH8QlqplQIuDe7uUpj2qJhoJcLDXICLI6oFSiz2RSUbhnzc3Ix3W5cS_g9Y7HXMqbArP1TXmuILnU37Ow3AUSu2stXkuerEJT86iEfvEL5wFDhZKepqZWcPBZVsdD70IVgDpTiwwsCKr895fUfPee5UFhaCyZ41sFVNg7XyFAwuMtBnuS"
                        />
                    </tbody>
                </table>
            </div>

            {/* Insights Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white p-8 rounded-xl border border-outline-variant/20 shadow-sm">
                    <h3 className="text-xl font-extrabold text-primary tracking-tight mb-10">Accessory Distribution</h3>
                    <div className="flex items-end justify-between h-48 gap-4 px-4">
                        <Bar label="Power" height="65%" />
                        <Bar label="Audio" height="45%" />
                        <Bar label="Case" height="85%" />
                        <Bar label="Cable" height="30%" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-primary to-primary-container p-8 rounded-xl text-white shadow-xl flex flex-col justify-between">
                    <div>
                        <div className="bg-white/20 backdrop-blur-sm w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                            <span className="material-symbols-outlined text-white text-2xl">lightbulb</span>
                        </div>
                        <h3 className="text-xl font-bold mb-3">Optimization Tip</h3>
                        <p className="text-blue-100 text-sm leading-relaxed">
                            Increase stock for <span className="font-bold text-white">USB-C Fast Chargers</span> by 20% before the upcoming Q4 rollout.
                        </p>
                    </div>
                    <button className="mt-8 bg-white text-primary font-extrabold text-xs uppercase tracking-widest py-3 px-4 rounded-lg hover:bg-blue-50 transition-colors">
                        Apply Strategy
                    </button>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

/* --- Internal Sub-Components for Cleanliness --- */

function MetricCard({ title, value, icon, isAlert = false }) {
    return (
        <div className="bg-white p-6 rounded-xl border border-outline-variant/20 flex flex-col justify-between h-32 relative overflow-hidden shadow-sm">
            <div className="z-10">
                <p className={`text-xs font-bold uppercase tracking-widest ${isAlert ? 'text-orange-600' : 'text-secondary'}`}>{title}</p>
                <h3 className={`text-3xl font-extrabold mt-2 ${isAlert ? 'text-orange-700' : 'text-primary'}`}>{value}</h3>
            </div>
            <span className={`material-symbols-outlined absolute -right-2 -bottom-2 text-6xl select-none opacity-5 ${isAlert ? 'text-orange-700' : 'text-primary'}`}>
                {icon}
            </span>
        </div>
    );
}

function TableRow({ name, model, category, stock, status, img }) {
    const statusColor = {
        'Available': 'text-emerald-700 bg-emerald-500',
        'Low Stock': 'text-orange-600 bg-orange-500',
        'Out of Stock': 'text-red-600 bg-red-500'
    };

    return (
        <tr className="hover:bg-slate-50 transition-colors">
            <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                    <img src={img} className="w-10 h-10 rounded-lg object-cover" alt={name} />
                    <span className="font-semibold text-sm text-slate-900">{name}</span>
                </div>
            </td>
            <td className="px-6 py-4 text-sm text-slate-500">{model}</td>
            <td className="px-6 py-4">
                <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase">{category}</span>
            </td>
            <td className="px-6 py-4 text-center text-sm font-semibold text-primary">{stock}</td>
            <td className="px-6 py-4">
                <div className={`flex items-center gap-1.5 text-xs font-bold ${statusColor[status].split(' ')[0]}`}>
                    <span className={`w-2 h-2 rounded-full ${statusColor[status].split(' ')[1]}`}></span>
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