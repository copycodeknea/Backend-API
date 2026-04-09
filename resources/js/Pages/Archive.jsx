import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Archive({ archivedItems = [], stats = {} }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [filterType, setFilterType] = useState('all');
    const [confirmRestore, setConfirmRestore] = useState(null);
    const [confirmDelete, setConfirmDelete] = useState(null);
    const [toast, setToast] = useState(null);

    // Flash message handling
    const flash = typeof usePage !== 'undefined' ? {} : {};

    const filtered = archivedItems.filter(item => {
        const matchesSearch = !searchQuery ||
            item.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.brand?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.sku?.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesType = filterType === 'all' || item.type === filterType;
        return matchesSearch && matchesType;
    });

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    const handleRestore = (item) => {
        const url = item.type === 'laptop'
            ? route('archive.laptop.restore', item.id)
            : route('archive.accessory.restore', item.id);
        router.post(url, {}, {
            onSuccess: () => {
                setConfirmRestore(null);
                showToast(`${item.title} restored successfully.`);
            },
        });
    };

    const handlePermanentDelete = (item) => {
        const url = item.type === 'laptop'
            ? route('archive.laptop.destroy', item.id)
            : route('archive.accessory.destroy', item.id);
        router.delete(url, {
            onSuccess: () => {
                setConfirmDelete(null);
                showToast(`${item.title} permanently deleted.`);
            },
        });
    };

    return (
        <AuthenticatedLayout headerTitle="Archive" onSearch={setSearchQuery}>
            <Head title="Archive" />

            {/* Toast */}
            {toast && (
                <div className="fixed top-6 right-6 z-50 animate-[slide-in_0.3s_ease-out]">
                    <div className={`flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-lg border ${
                        toast.type === 'success'
                            ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20'
                            : 'bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/20'
                    }`}>
                        <span className={`material-symbols-outlined text-lg ${toast.type === 'success' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                            {toast.type === 'success' ? 'check_circle' : 'error'}
                        </span>
                        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{toast.message}</span>
                    </div>
                </div>
            )}

            {/* Page Header */}
            <div className="relative mb-8 bg-gradient-to-r from-gray-700 via-gray-600 to-gray-500 rounded-2xl p-8 overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute -right-10 -top-10 w-60 h-60 bg-white rounded-full blur-3xl"></div>
                    <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
                </div>
                <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-extrabold text-white tracking-tight font-manrope">Archive</h2>
                        <p className="text-gray-300 mt-1.5 text-sm font-medium">
                            {stats.totalArchived || 0} archived items with total value of <span className="text-white font-bold">${Number(stats.archivedValue || 0).toLocaleString('en-US', { maximumFractionDigits: 0 })}</span>
                        </p>
                    </div>
                    <div className="flex gap-3">
                        {stats.archivedLaptops > 0 && (
                            <div className="bg-blue-500/20 backdrop-blur-sm border border-blue-400/30 px-4 py-2 rounded-xl">
                                <span className="text-blue-200 text-xs font-bold">{stats.archivedLaptops} Laptops</span>
                            </div>
                        )}
                        {stats.archivedAccessories > 0 && (
                            <div className="bg-violet-500/20 backdrop-blur-sm border border-violet-400/30 px-4 py-2 rounded-xl">
                                <span className="text-violet-200 text-xs font-bold">{stats.archivedAccessories} Accessories</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <StatCard label="Total Archived" value={stats.totalArchived || 0} icon="inventory_2" color="gray" />
                <StatCard label="Archived Laptops" value={stats.archivedLaptops || 0} icon="laptop_mac" color="blue" />
                <StatCard label="Archived Accessories" value={stats.archivedAccessories || 0} icon="headphones" color="violet" />
                <StatCard label="Archived Value" value={`$${Number(stats.archivedValue || 0).toLocaleString('en-US', { maximumFractionDigits: 0 })}`} icon="payments" color="amber" />
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 mb-6">
                {['all', 'laptop', 'accessory'].map((type) => (
                    <button
                        key={type}
                        onClick={() => setFilterType(type)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wide transition-all ${
                            filterType === type
                                ? 'bg-[#003461] text-white shadow-md shadow-blue-900/20'
                                : 'bg-white dark:bg-[#1c1e2a] text-gray-500 dark:text-gray-400 border border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50'
                        }`}
                    >
                        {type === 'all' ? 'All' : type === 'laptop' ? 'Laptops' : 'Accessories'}
                    </button>
                ))}
            </div>

            {/* Archived Items */}
            {filtered.length > 0 ? (
                <div className="bg-white dark:bg-[#1c1e2a] rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-50/50 dark:bg-gray-800/30 border-b border-gray-100 dark:border-gray-800">
                                <th className="text-left text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 px-6 py-3">Product</th>
                                <th className="text-left text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 px-4 py-3">Type</th>
                                <th className="text-left text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 px-4 py-3">Brand</th>
                                <th className="text-right text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 px-4 py-3">Price</th>
                                <th className="text-right text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 px-4 py-3">Stock</th>
                                <th className="text-left text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 px-4 py-3">Archived</th>
                                <th className="text-right text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 px-6 py-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50 dark:divide-gray-800/50">
                            {filtered.map((item) => (
                                <tr key={`${item.type}-${item.id}`} className="group hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            {item.thumbnail ? (
                                                <img src={item.thumbnail} alt={item.title} className="w-10 h-10 rounded-xl object-cover opacity-60 flex-shrink-0" />
                                            ) : (
                                                <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center opacity-60 flex-shrink-0">
                                                    <span className="material-symbols-outlined text-gray-400 text-lg">{item.type === 'laptop' ? 'laptop_mac' : 'headphones'}</span>
                                                </div>
                                            )}
                                            <div>
                                                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 truncate max-w-[220px]">{item.title}</p>
                                                {item.sku && <p className="text-[10px] text-gray-400 dark:text-gray-600 font-mono">SKU: {item.sku}</p>}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4">
                                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md ${
                                            item.type === 'laptop'
                                                ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10'
                                                : 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-500/10'
                                        }`}>{item.type}</span>
                                    </td>
                                    <td className="px-4 py-4">
                                        <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">{item.brand || '—'}</span>
                                    </td>
                                    <td className="px-4 py-4 text-right">
                                        <span className="text-sm font-bold text-gray-600 dark:text-gray-400">${Number(item.price).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                                    </td>
                                    <td className="px-4 py-4 text-right">
                                        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{item.stock}</span>
                                    </td>
                                    <td className="px-4 py-4">
                                        <div>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">{item.archived_ago}</p>
                                            <p className="text-[10px] text-gray-400 dark:text-gray-600">{item.archived_at}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => setConfirmRestore(item)}
                                                className="w-8 h-8 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-500/10 flex items-center justify-center transition-colors"
                                                title="Restore"
                                            >
                                                <span className="material-symbols-outlined text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 text-lg transition-colors">restore</span>
                                            </button>
                                            <button
                                                onClick={() => setConfirmDelete(item)}
                                                className="w-8 h-8 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 flex items-center justify-center transition-colors"
                                                title="Delete permanently"
                                            >
                                                <span className="material-symbols-outlined text-gray-400 hover:text-red-600 dark:hover:text-red-400 text-lg transition-colors">delete_forever</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="bg-white dark:bg-[#1c1e2a] rounded-2xl border border-gray-100 dark:border-gray-800 p-16 text-center">
                    <span className="material-symbols-outlined text-6xl text-gray-200 dark:text-gray-700 mb-4">inventory_2</span>
                    <h3 className="text-lg font-bold text-gray-400 dark:text-gray-500 mb-2">
                        {searchQuery || filterType !== 'all' ? 'No matching archived items' : 'No archived items'}
                    </h3>
                    <p className="text-sm text-gray-400 dark:text-gray-600">
                        {searchQuery || filterType !== 'all'
                            ? 'Try adjusting your search or filter.'
                            : 'Items you archive from the catalog will appear here. You can restore or permanently delete them.'}
                    </p>
                </div>
            )}

            {/* Restore Confirmation Modal */}
            {confirmRestore && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setConfirmRestore(null)} />
                    <div className="relative bg-white dark:bg-[#1c1e2a] rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 p-8 max-w-md w-full mx-4">
                        <div className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center mx-auto mb-5">
                            <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400 text-3xl">restore</span>
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200 text-center mb-2">Restore Item?</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-1">
                            This will restore <span className="font-bold text-gray-700 dark:text-gray-300">{confirmRestore.title}</span> back to the active catalog.
                        </p>
                        <p className="text-xs text-gray-400 dark:text-gray-500 text-center mb-6">
                            The item will be available for checkout and editing again.
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setConfirmRestore(null)}
                                className="flex-1 px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-semibold text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => handleRestore(confirmRestore)}
                                className="flex-1 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-md shadow-emerald-600/20 transition-colors"
                            >
                                Restore
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Permanent Delete Confirmation Modal */}
            {confirmDelete && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setConfirmDelete(null)} />
                    <div className="relative bg-white dark:bg-[#1c1e2a] rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 p-8 max-w-md w-full mx-4">
                        <div className="w-14 h-14 rounded-2xl bg-red-50 dark:bg-red-500/10 flex items-center justify-center mx-auto mb-5">
                            <span className="material-symbols-outlined text-red-600 dark:text-red-400 text-3xl">delete_forever</span>
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200 text-center mb-2">Delete Permanently?</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-1">
                            This will permanently delete <span className="font-bold text-red-600 dark:text-red-400">{confirmDelete.title}</span>.
                        </p>
                        <p className="text-xs text-red-500 dark:text-red-400 text-center mb-6 font-medium">
                            This action cannot be undone. All data for this item will be lost forever.
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setConfirmDelete(null)}
                                className="flex-1 px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-semibold text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => handlePermanentDelete(confirmDelete)}
                                className="flex-1 px-4 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold shadow-md shadow-red-600/20 transition-colors"
                            >
                                Delete Forever
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}

function StatCard({ label, value, icon, color }) {
    const colors = {
        gray: 'bg-gray-100 dark:bg-gray-500/10 text-gray-600 dark:text-gray-400',
        blue: 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400',
        violet: 'bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400',
        amber: 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400',
    };
    return (
        <div className="bg-white dark:bg-[#1c1e2a] rounded-2xl border border-gray-100 dark:border-gray-800 p-5 flex flex-col gap-3 hover:shadow-md hover:shadow-gray-100/50 dark:hover:shadow-black/20 transition-all">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colors[color]}`}>
                <span className="material-symbols-outlined text-xl">{icon}</span>
            </div>
            <div>
                <h4 className="text-2xl font-extrabold text-gray-800 dark:text-gray-100 tracking-tight">{value}</h4>
                <p className="text-xs font-medium text-gray-400 dark:text-gray-500 mt-0.5">{label}</p>
            </div>
        </div>
    );
}
