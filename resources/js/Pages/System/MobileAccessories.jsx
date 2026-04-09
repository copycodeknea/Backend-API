import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function MobileAccessories({ accessories = [], stats = {}, stockHistory = [] }) {
    const today = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    const [showAddModal, setShowAddModal] = useState(false);
    const [checkoutItem, setCheckoutItem] = useState(null);
    const [editItem, setEditItem] = useState(null);
    const [deleteItem, setDeleteItem] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const { flash } = usePage().props;
    const [toast, setToast] = useState(null);
    const [showFilter, setShowFilter] = useState(false);
    const [filters, setFilters] = useState({ brand: '', status: '', minPrice: '', maxPrice: '', minStock: '', maxStock: '' });

    useEffect(() => {
        if (flash?.success) {
            setToast(flash.success);
            const timer = setTimeout(() => setToast(null), 4000);
            return () => clearTimeout(timer);
        }
    }, [flash?.success]);

    // Group by brand for chart
    const brandCounts = accessories.reduce((acc, a) => {
        const brand = a.brand || 'Unknown';
        acc[brand] = (acc[brand] || 0) + 1;
        return acc;
    }, {});
    const maxBrandCount = Math.max(...Object.values(brandCounts), 1);
    const brandColors = ['from-blue-400 to-blue-600', 'from-violet-400 to-violet-600', 'from-emerald-400 to-emerald-600', 'from-amber-400 to-amber-600', 'from-rose-400 to-rose-600', 'from-cyan-400 to-cyan-600'];

    // Filter accessories by search + filters
    const filteredAccessories = accessories.filter(a => {
        // Text search
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            const matchesSearch = (a.title || '').toLowerCase().includes(q)
                || (a.brand || '').toLowerCase().includes(q)
                || (a.sku || '').toLowerCase().includes(q)
                || (a.availability_status || '').toLowerCase().includes(q)
                || String(a.price).includes(q);
            if (!matchesSearch) return false;
        }
        // Brand filter
        if (filters.brand && (a.brand || '').toLowerCase() !== filters.brand.toLowerCase()) return false;
        // Status filter
        if (filters.status && (a.availability_status || '') !== filters.status) return false;
        // Price range
        if (filters.minPrice && Number(a.price) < Number(filters.minPrice)) return false;
        if (filters.maxPrice && Number(a.price) > Number(filters.maxPrice)) return false;
        // Stock range
        if (filters.minStock && Number(a.stock) < Number(filters.minStock)) return false;
        if (filters.maxStock && Number(a.stock) > Number(filters.maxStock)) return false;
        return true;
    });

    const activeFilterCount = Object.values(filters).filter(v => v !== '').length;
    const uniqueBrands = [...new Set(accessories.map(a => a.brand).filter(Boolean))].sort();
    const uniqueStatuses = [...new Set(accessories.map(a => a.availability_status).filter(Boolean))].sort();
    const clearFilters = () => setFilters({ brand: '', status: '', minPrice: '', maxPrice: '', minStock: '', maxStock: '' });

    return (
        <AuthenticatedLayout headerTitle="Accessories" onSearch={setSearchQuery}>
            <Head title="Mobile Accessories Catalog" />

            {/* Success Toast */}
            {toast && (
                <div className="fixed top-6 right-6 z-[100] animate-slide-in">
                    <div className="flex items-center gap-3 px-5 py-3.5 bg-emerald-500 text-white rounded-xl shadow-lg shadow-emerald-500/20">
                        <span className="material-symbols-outlined text-lg">check_circle</span>
                        <span className="text-sm font-semibold">{toast}</span>
                        <button onClick={() => setToast(null)} className="ml-2 hover:bg-white/20 rounded-lg p-0.5 transition-colors">
                            <span className="material-symbols-outlined text-sm">close</span>
                        </button>
                    </div>
                </div>
            )}

            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-8">
                <div>
                    <h2 className="text-2xl font-extrabold text-gray-800 dark:text-gray-100 tracking-tight font-manrope">Mobile Accessories</h2>
                    <p className="text-gray-400 dark:text-gray-500 mt-1 text-sm font-medium">Inventory for mobile peripherals and power solutions.</p>
                </div>
                <div className="bg-white dark:bg-[#1c1e2a] border border-gray-100 dark:border-gray-800 text-gray-500 dark:text-gray-400 px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-gray-400 dark:text-gray-500">calendar_today</span>
                    Updated {today}
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mb-8">
                <button
                    onClick={() => setShowAddModal(true)}
                    className="flex items-center gap-2 px-5 py-2.5 bg-[#003461] dark:bg-blue-600 text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-blue-900 dark:hover:bg-blue-700 transition-colors"
                >
                    <span className="material-symbols-outlined text-sm">add_circle</span>
                    Buy In / Add Item
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <MetricCard title="Total Accessories" value={stats.total ?? 0} icon="inventory_2" color="blue" />
                <MetricCard title="In Stock" value={stats.inStock ?? 0} icon="check_circle" color="emerald" />
                <MetricCard title="Low Stock" value={stats.lowStock ?? 0} icon="warning" color="amber" />
                <MetricCard title="Avg Rating" value={`${stats.avgRating ?? 0} ★`} icon="star" color="violet" />
            </div>

            {/* Table */}
            <div className="bg-white dark:bg-[#1c1e2a] rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 mb-8">
                <div className="p-5 border-b border-gray-50 dark:border-gray-800 flex justify-between items-center">
                    <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200 flex items-center gap-2">
                        <span className="material-symbols-outlined text-lg text-gray-400 dark:text-gray-500">list_alt</span>
                        Accessory Listing
                    </h3>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setShowFilter(!showFilter)}
                            className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl border transition-all ${
                                showFilter || activeFilterCount > 0
                                    ? 'text-[#003461] dark:text-blue-400 border-[#003461]/20 dark:border-blue-500/30 bg-blue-50/50 dark:bg-blue-500/5'
                                    : 'text-gray-500 dark:text-gray-400 border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-gray-200 dark:hover:border-gray-600'
                            }`}
                        >
                            <span className="material-symbols-outlined text-sm">filter_list</span>
                            Filter
                            {activeFilterCount > 0 && (
                                <span className="bg-[#003461] dark:bg-blue-600 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">{activeFilterCount}</span>
                            )}
                        </button>
                        <a
                            href={route('export.accessories')}
                            className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400 px-3 py-2 rounded-xl border border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-gray-200 dark:hover:border-gray-600 transition-all"
                        >
                            <span className="material-symbols-outlined text-sm">download</span>
                            Export
                        </a>
                    </div>
                </div>

                {/* Filter Panel */}
                {showFilter && (
                    <div className="px-5 pb-5 border-b border-gray-50 dark:border-gray-800">
                        <div className="bg-gray-50/50 dark:bg-gray-800/30 rounded-xl p-4">
                            <div className="flex items-center justify-between mb-3">
                                <h4 className="text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Filters</h4>
                                {activeFilterCount > 0 && (
                                    <button onClick={clearFilters} className="text-[10px] font-semibold text-red-500 hover:text-red-600 transition-colors">
                                        Clear All
                                    </button>
                                )}
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                                <FilterSelect label="Brand" value={filters.brand} onChange={v => setFilters({...filters, brand: v})} options={uniqueBrands} />
                                <FilterSelect label="Status" value={filters.status} onChange={v => setFilters({...filters, status: v})} options={uniqueStatuses} />
                                <FilterInput label="Min Price" value={filters.minPrice} onChange={v => setFilters({...filters, minPrice: v})} type="number" placeholder="0" />
                                <FilterInput label="Max Price" value={filters.maxPrice} onChange={v => setFilters({...filters, maxPrice: v})} type="number" placeholder="99999" />
                                <FilterInput label="Min Stock" value={filters.minStock} onChange={v => setFilters({...filters, minStock: v})} type="number" placeholder="0" />
                                <FilterInput label="Max Stock" value={filters.maxStock} onChange={v => setFilters({...filters, maxStock: v})} type="number" placeholder="999" />
                            </div>
                            {activeFilterCount > 0 && (
                                <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-3 font-medium">
                                    Showing {filteredAccessories.length} of {accessories.length} accessories
                                </p>
                            )}
                        </div>
                    </div>
                )}
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-50 dark:border-gray-800">
                                <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Accessory</th>
                                <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Brand</th>
                                <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">SKU</th>
                                <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider text-center">Stock</th>
                                <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Price</th>
                                <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Rating</th>
                                <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-5 py-3.5 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                            {filteredAccessories.length > 0 ? filteredAccessories.map((item) => (
                                <TableRow
                                    key={item.id}
                                    item={item}
                                    onEdit={() => setEditItem(item)}
                                    onCheckout={() => setCheckoutItem(item)}
                                    onArchive={() => router.post(route('archive.accessory', item.id))}
                                    onDelete={() => setDeleteItem(item)}
                                />
                            )) : (
                                <tr>
                                    <td colSpan="8" className="px-5 py-12 text-center text-gray-400 dark:text-gray-500 text-sm">
                                        {searchQuery ? `No accessories matching "${searchQuery}"` : 'No accessories found. Run the seeder to import data.'}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Insights */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="lg:col-span-2 bg-white dark:bg-[#1c1e2a] p-6 rounded-2xl border border-gray-100 dark:border-gray-800">
                    <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-8">Brand Distribution</h3>
                    <div className="flex items-end justify-between h-44 gap-3 px-2">
                        {Object.entries(brandCounts).map(([brand, count], i) => (
                            <Bar
                                key={brand}
                                label={brand}
                                height={`${Math.round((count / maxBrandCount) * 100)}%`}
                                color={brandColors[i % brandColors.length]}
                            />
                        ))}
                    </div>
                </div>

                <div className="bg-gradient-to-br from-[#003461] to-[#0066cc] p-6 rounded-2xl text-white flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
                    <div className="relative z-10">
                        <div className="bg-white/15 backdrop-blur-sm w-11 h-11 rounded-xl flex items-center justify-center mb-5">
                            <span className="material-symbols-outlined text-white text-xl">inventory_2</span>
                        </div>
                        <h3 className="text-lg font-bold mb-2">Stock Summary</h3>
                        <p className="text-blue-200 text-sm leading-relaxed">
                            Total of <span className="font-bold text-white">{accessories.reduce((sum, a) => sum + a.stock, 0)} units</span> across {accessories.length} accessory products in inventory.
                        </p>
                    </div>
                    <button className="relative z-10 mt-6 bg-white text-[#003461] font-bold text-xs uppercase tracking-wider py-2.5 px-4 rounded-xl hover:bg-blue-50 transition-colors">
                        View Full Report
                    </button>
                </div>
            </div>

            {/* Buy In Modal */}
            {showAddModal && (
                <AddItemModal onClose={() => setShowAddModal(false)} routeName="accessory.store" />
            )}

            {/* Edit Modal */}
            {editItem && (
                <EditItemModal item={editItem} onClose={() => setEditItem(null)} routeName="accessory.update" />
            )}

            {/* Checkout Modal */}
            {checkoutItem && (
                <CheckoutModal
                    item={checkoutItem}
                    onClose={() => setCheckoutItem(null)}
                    routeName="accessory.checkout"
                />
            )}

            {/* Delete Confirmation Modal */}
            {deleteItem && (
                <DeleteModal
                    item={deleteItem}
                    onClose={() => setDeleteItem(null)}
                    routeName="accessory.destroy"
                />
            )}

            {/* Stock Timeline */}
            {stockHistory.length > 0 && (
                <div className="bg-white dark:bg-[#1c1e2a] rounded-2xl border border-gray-100 dark:border-gray-800 mt-8">
                    <div className="p-5 border-b border-gray-50 dark:border-gray-800">
                        <h3 className="text-base font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
                            <span className="material-symbols-outlined text-blue-500 text-lg">timeline</span>
                            Stock Activity Timeline
                        </h3>
                    </div>
                    <div className="p-5">
                        <StockTimeline history={stockHistory} />
                    </div>
                </div>
            )}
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

function TableRow({ item, onEdit, onCheckout, onArchive, onDelete }) {
    const { title: name, brand, sku, stock, price, rating, availability_status: status, thumbnail } = item;
    const [showMenu, setShowMenu] = useState(false);
    const statusStyles = {
        'In Stock': { text: 'text-emerald-700 dark:text-emerald-400', bg: 'bg-emerald-500', pill: 'bg-emerald-50 dark:bg-emerald-500/10' },
        'Low Stock': { text: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-500', pill: 'bg-amber-50 dark:bg-amber-500/10' },
        'Out of Stock': { text: 'text-red-600 dark:text-red-400', bg: 'bg-red-500', pill: 'bg-red-50 dark:bg-red-500/10' },
    };
    const s = statusStyles[status] || { text: 'text-gray-500', bg: 'bg-gray-400', pill: 'bg-gray-50 dark:bg-gray-800' };

    return (
        <tr className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
            <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                    {thumbnail ? (
                        <img src={thumbnail} alt={name} className="w-9 h-9 rounded-xl object-cover flex-shrink-0" />
                    ) : (
                        <div className="w-9 h-9 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center flex-shrink-0">
                            <span className="material-symbols-outlined text-gray-400 dark:text-gray-500 text-lg">headphones</span>
                        </div>
                    )}
                    <span className="font-semibold text-sm text-gray-800 dark:text-gray-200">{name}</span>
                </div>
            </td>
            <td className="px-5 py-4 text-sm text-gray-500 dark:text-gray-400">{brand}</td>
            <td className="px-5 py-4">
                <span className="bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-tight font-mono">{sku}</span>
            </td>
            <td className="px-5 py-4 text-center text-sm font-semibold text-gray-700 dark:text-gray-300">{stock}</td>
            <td className="px-5 py-4 text-sm font-semibold text-gray-700 dark:text-gray-300">${Number(price).toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
            <td className="px-5 py-4">
                <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-amber-400 text-sm">star</span>
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{rating}</span>
                </div>
            </td>
            <td className="px-5 py-4">
                <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-lg ${s.pill} ${s.text}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${s.bg}`}></span>
                    {status}
                </span>
            </td>
            <td className="px-5 py-4 text-right">
                <div className="relative inline-block">
                    <button
                        onClick={() => setShowMenu(!showMenu)}
                        className="w-8 h-8 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 inline-flex items-center justify-center transition-colors"
                    >
                        <span className="material-symbols-outlined text-gray-400 dark:text-gray-500 text-lg">more_vert</span>
                    </button>
                    {showMenu && (
                        <div className="absolute right-0 top-full mt-1 w-44 bg-white dark:bg-[#1c1e2a] border border-gray-100 dark:border-gray-800 rounded-xl shadow-lg dark:shadow-black/30 z-20 py-1.5 overflow-hidden">
                            <button
                                onClick={() => { setShowMenu(false); onEdit(); }}
                                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                            >
                                <span className="material-symbols-outlined text-base text-blue-500">edit</span>
                                Edit Information
                            </button>
                            <button
                                onClick={() => { setShowMenu(false); onCheckout(); }}
                                disabled={stock <= 0}
                                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                <span className="material-symbols-outlined text-base text-amber-500">shopping_cart_checkout</span>
                                Check Out / Sell
                            </button>
                            <div className="my-1 border-t border-gray-100 dark:border-gray-800"></div>
                            <button
                                onClick={() => { setShowMenu(false); onArchive(); }}
                                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                            >
                                <span className="material-symbols-outlined text-base text-gray-400">inventory_2</span>
                                Archive Item
                            </button>
                            <button
                                onClick={() => { setShowMenu(false); onDelete(); }}
                                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                            >
                                <span className="material-symbols-outlined text-base">delete</span>
                                Remove Item
                            </button>
                        </div>
                    )}
                </div>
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

function FilterSelect({ label, value, onChange, options }) {
    return (
        <div>
            <label className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1 block">{label}</label>
            <select
                value={value}
                onChange={e => onChange(e.target.value)}
                className="w-full text-xs font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-[#1c1e2a] border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 focus:ring-1 focus:ring-[#003461]/30 dark:focus:ring-blue-500/30 focus:border-[#003461]/30 dark:focus:border-blue-500/30 transition-all"
            >
                <option value="">All</option>
                {options.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
        </div>
    );
}

function FilterInput({ label, value, onChange, type = 'text', placeholder = '' }) {
    return (
        <div>
            <label className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1 block">{label}</label>
            <input
                type={type}
                value={value}
                onChange={e => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full text-xs font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-[#1c1e2a] border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 placeholder-gray-300 dark:placeholder-gray-600 focus:ring-1 focus:ring-[#003461]/30 dark:focus:ring-blue-500/30 focus:border-[#003461]/30 dark:focus:border-blue-500/30 transition-all"
            />
        </div>
    );
}

function AddItemModal({ onClose, routeName }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        title: '', brand: '', sku: '', price: '', stock: '', description: '', thumbnail: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route(routeName), { onSuccess: () => { reset(); onClose(); } });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}></div>
            <div className="relative bg-white dark:bg-[#1c1e2a] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
                <div className="p-6 border-b border-gray-50 dark:border-gray-800 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
                        <span className="material-symbols-outlined text-blue-500">add_circle</span>
                        Buy In / Add New Item
                    </h3>
                    <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center">
                        <span className="material-symbols-outlined text-gray-400 text-lg">close</span>
                    </button>
                </div>
                <form onSubmit={submit} className="p-6 space-y-4">
                    <ModalInput label="Product Name" value={data.title} onChange={v => setData('title', v)} error={errors.title} required />
                    <div className="grid grid-cols-2 gap-4">
                        <ModalInput label="Brand" value={data.brand} onChange={v => setData('brand', v)} error={errors.brand} />
                        <ModalInput label="SKU" value={data.sku} onChange={v => setData('sku', v)} error={errors.sku} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <ModalInput label="Price ($)" type="number" step="0.01" value={data.price} onChange={v => setData('price', v)} error={errors.price} required />
                        <ModalInput label="Stock Quantity" type="number" value={data.stock} onChange={v => setData('stock', v)} error={errors.stock} required />
                    </div>
                    <div>
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-1.5 block">Description</label>
                        <textarea
                            value={data.description}
                            onChange={e => setData('description', e.target.value)}
                            rows={3}
                            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                        />
                    </div>
                    <div>
                        <ModalInput label="Image URL (paste link)" type="url" value={data.thumbnail} onChange={v => setData('thumbnail', v)} error={errors.thumbnail} placeholder="https://example.com/image.jpg" />
                        {data.thumbnail && (
                            <div className="mt-2 flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                                <img
                                    src={data.thumbnail}
                                    alt="Preview"
                                    className="w-14 h-14 rounded-lg object-cover border border-gray-200 dark:border-gray-700"
                                    onError={e => { e.target.style.display = 'none'; }}
                                />
                                <span className="text-xs text-gray-400 dark:text-gray-500 truncate flex-1">{data.thumbnail}</span>
                            </div>
                        )}
                    </div>
                    <div className="flex gap-3 pt-2">
                        <button type="button" onClick={onClose} className="flex-1 py-3 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                            Cancel
                        </button>
                        <button type="submit" disabled={processing} className="flex-1 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#003461] dark:bg-blue-600 rounded-xl hover:bg-blue-900 dark:hover:bg-blue-700 transition-colors disabled:opacity-50">
                            {processing ? 'Adding...' : 'Add to Inventory'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function CheckoutModal({ item, onClose, routeName }) {
    const { data, setData, post, processing, errors } = useForm({ quantity: 1 });

    const submit = (e) => {
        e.preventDefault();
        post(route(routeName, item.id), { onSuccess: onClose });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}></div>
            <div className="relative bg-white dark:bg-[#1c1e2a] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-2xl w-full max-w-md">
                <div className="p-6 border-b border-gray-50 dark:border-gray-800 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
                        <span className="material-symbols-outlined text-amber-500">shopping_cart_checkout</span>
                        Check Out / Sell
                    </h3>
                    <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center">
                        <span className="material-symbols-outlined text-gray-400 text-lg">close</span>
                    </button>
                </div>
                <form onSubmit={submit} className="p-6 space-y-5">
                    <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                        {item.thumbnail ? (
                            <img src={item.thumbnail} alt={item.title} className="w-12 h-12 rounded-xl object-cover" />
                        ) : (
                            <div className="w-12 h-12 rounded-xl bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                                <span className="material-symbols-outlined text-gray-400">inventory_2</span>
                            </div>
                        )}
                        <div>
                            <p className="font-bold text-sm text-gray-800 dark:text-gray-200">{item.title}</p>
                            <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">Current stock: <span className="font-bold text-gray-600 dark:text-gray-300">{item.stock}</span> units</p>
                        </div>
                    </div>
                    <ModalInput
                        label={`Quantity to sell (max ${item.stock})`}
                        type="number"
                        min={1}
                        max={item.stock}
                        value={data.quantity}
                        onChange={v => setData('quantity', v)}
                        error={errors.quantity}
                        required
                    />
                    <div className="p-4 bg-amber-50 dark:bg-amber-500/10 rounded-xl">
                        <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                            After checkout: <span className="font-bold">{Math.max(0, item.stock - (data.quantity || 0))}</span> units remaining
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <button type="button" onClick={onClose} className="flex-1 py-3 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                            Cancel
                        </button>
                        <button type="submit" disabled={processing} className="flex-1 py-3 text-xs font-bold uppercase tracking-wider text-white bg-amber-600 dark:bg-amber-500 rounded-xl hover:bg-amber-700 dark:hover:bg-amber-600 transition-colors disabled:opacity-50">
                            {processing ? 'Processing...' : 'Confirm Checkout'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function ModalInput({ label, error, onChange, ...props }) {
    return (
        <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-1.5 block">{label}</label>
            <input
                {...props}
                onChange={e => onChange(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {error && <p className="text-red-500 text-[10px] mt-1 font-semibold">{error}</p>}
        </div>
    );
}

function EditItemModal({ item, onClose, routeName }) {
    const { data, setData, put, processing, errors } = useForm({
        title: item.title || '', brand: item.brand || '', sku: item.sku || '',
        price: item.price || '', stock: item.stock || '', description: item.description || '',
        thumbnail: item.thumbnail || '',
    });

    const submit = (e) => {
        e.preventDefault();
        put(route(routeName, item.id), { onSuccess: onClose });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}></div>
            <div className="relative bg-white dark:bg-[#1c1e2a] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
                <div className="p-6 border-b border-gray-50 dark:border-gray-800 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
                        <span className="material-symbols-outlined text-blue-500">edit</span>
                        Edit Item Information
                    </h3>
                    <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center">
                        <span className="material-symbols-outlined text-gray-400 text-lg">close</span>
                    </button>
                </div>
                <form onSubmit={submit} className="p-6 space-y-4">
                    <ModalInput label="Product Name" value={data.title} onChange={v => setData('title', v)} error={errors.title} required />
                    <div className="grid grid-cols-2 gap-4">
                        <ModalInput label="Brand" value={data.brand} onChange={v => setData('brand', v)} error={errors.brand} />
                        <ModalInput label="SKU" value={data.sku} onChange={v => setData('sku', v)} error={errors.sku} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <ModalInput label="Price ($)" type="number" step="0.01" value={data.price} onChange={v => setData('price', v)} error={errors.price} required />
                        <ModalInput label="Stock Quantity" type="number" value={data.stock} onChange={v => setData('stock', v)} error={errors.stock} required />
                    </div>
                    <div>
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-1.5 block">Description</label>
                        <textarea
                            value={data.description}
                            onChange={e => setData('description', e.target.value)}
                            rows={3}
                            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                        />
                    </div>
                    <div>
                        <ModalInput label="Image URL" type="url" value={data.thumbnail} onChange={v => setData('thumbnail', v)} error={errors.thumbnail} placeholder="https://example.com/image.jpg" />
                        {data.thumbnail && (
                            <div className="mt-2 flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                                <img src={data.thumbnail} alt="Preview" className="w-14 h-14 rounded-lg object-cover border border-gray-200 dark:border-gray-700" onError={e => { e.target.style.display = 'none'; }} />
                                <span className="text-xs text-gray-400 dark:text-gray-500 truncate flex-1">{data.thumbnail}</span>
                            </div>
                        )}
                    </div>
                    <div className="p-3 bg-blue-50 dark:bg-blue-500/10 rounded-xl">
                        <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                            <span className="material-symbols-outlined text-sm align-middle mr-1">info</span>
                            Changing stock will be logged in the timeline. Current: <span className="font-bold">{item.stock}</span> → New: <span className="font-bold">{data.stock || 0}</span>
                        </p>
                    </div>
                    <div className="flex gap-3 pt-2">
                        <button type="button" onClick={onClose} className="flex-1 py-3 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                            Cancel
                        </button>
                        <button type="submit" disabled={processing} className="flex-1 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#003461] dark:bg-blue-600 rounded-xl hover:bg-blue-900 dark:hover:bg-blue-700 transition-colors disabled:opacity-50">
                            {processing ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function DeleteModal({ item, onClose, routeName }) {
    const [processing, setProcessing] = useState(false);

    const handleDelete = () => {
        setProcessing(true);
        router.delete(route(routeName, item.id), { onFinish: () => setProcessing(false) });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}></div>
            <div className="relative bg-white dark:bg-[#1c1e2a] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-2xl w-full max-w-sm">
                <div className="p-6 text-center">
                    <div className="w-14 h-14 mx-auto rounded-full bg-red-50 dark:bg-red-500/10 flex items-center justify-center mb-4">
                        <span className="material-symbols-outlined text-red-500 text-2xl">delete_forever</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-2">Delete Item</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        Are you sure you want to remove <span className="font-bold text-gray-700 dark:text-gray-200">"{item.title}"</span> from inventory? This action cannot be undone.
                    </p>
                    {item.stock > 0 && (
                        <div className="mt-3 p-3 bg-amber-50 dark:bg-amber-500/10 rounded-xl">
                            <p className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                                Warning: This item still has <span className="font-bold">{item.stock}</span> unit(s) in stock.
                            </p>
                        </div>
                    )}
                </div>
                <div className="flex gap-3 p-6 pt-0">
                    <button onClick={onClose} className="flex-1 py-3 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                        Cancel
                    </button>
                    <button onClick={handleDelete} disabled={processing} className="flex-1 py-3 text-xs font-bold uppercase tracking-wider text-white bg-red-600 dark:bg-red-500 rounded-xl hover:bg-red-700 dark:hover:bg-red-600 transition-colors disabled:opacity-50">
                        {processing ? 'Deleting...' : 'Delete'}
                    </button>
                </div>
            </div>
        </div>
    );
}

function StockTimeline({ history }) {
    const actionConfig = {
        added: { icon: 'add_circle', color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-500/10', label: 'Added' },
        checkout: { icon: 'shopping_cart_checkout', color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-500/10', label: 'Sold' },
        updated: { icon: 'edit', color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-500/10', label: 'Updated' },
        deleted: { icon: 'delete', color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-500/10', label: 'Removed' },
    };

    const grouped = history.reduce((acc, entry) => {
        const month = entry.month;
        if (!acc[month]) acc[month] = [];
        acc[month].push(entry);
        return acc;
    }, {});

    return (
        <div className="space-y-6">
            {Object.entries(grouped).map(([month, entries]) => (
                <div key={month}>
                    <div className="flex items-center gap-2 mb-4">
                        <span className="material-symbols-outlined text-sm text-gray-400 dark:text-gray-500">calendar_month</span>
                        <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">{month}</h4>
                        <div className="flex-1 h-px bg-gray-100 dark:bg-gray-800"></div>
                    </div>
                    <div className="space-y-3 ml-2">
                        {entries.map((entry) => {
                            const cfg = actionConfig[entry.action] || actionConfig.updated;
                            return (
                                <div key={entry.id} className="flex items-start gap-3 relative">
                                    <div className="absolute left-[15px] top-10 bottom-0 w-px bg-gray-100 dark:bg-gray-800 -z-10"></div>
                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${cfg.bg}`}>
                                        <span className={`material-symbols-outlined text-base ${cfg.color}`}>{cfg.icon}</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">{entry.note}</p>
                                        <div className="flex items-center gap-3 mt-1">
                                            <span className="text-[10px] text-gray-400 dark:text-gray-500 font-medium">{entry.date} · {entry.time}</span>
                                            {entry.quantity_change !== 0 && (
                                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${entry.quantity_change > 0 ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10' : 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10'}`}>
                                                    {entry.quantity_change > 0 ? '+' : ''}{entry.quantity_change}
                                                </span>
                                            )}
                                            <span className="text-[10px] text-gray-400 dark:text-gray-500">Stock: {entry.stock_after}</span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>
    );
}