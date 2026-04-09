import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard({ stats = {}, recentActivity = [], topItems = [], monthlyData = [], categories = [] }) {
    const maxMonthly = Math.max(...monthlyData.map(m => Math.max(m.added, m.sold)), 1);

    return (
        <AuthenticatedLayout headerTitle="Dashboard">
            <Head title="Dashboard" />

            {/* Welcome Banner */}
            <div className="relative mb-8 bg-gradient-to-r from-[#003461] via-[#004b87] to-[#0066cc] rounded-2xl p-8 overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute -right-10 -top-10 w-60 h-60 bg-white rounded-full blur-3xl"></div>
                    <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
                </div>
                <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-extrabold text-white tracking-tight font-manrope">Welcome back!</h2>
                        <p className="text-blue-200 mt-1.5 text-sm font-medium max-w-lg">
                            You have <span className="text-white font-bold">{stats.totalStock || 0}</span> total units across <span className="text-white font-bold">{stats.totalDevices || 0}</span> products worth <span className="text-white font-bold">${Number(stats.totalValue || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>.
                        </p>
                    </div>
                    {(stats.lowStock > 0 || stats.outOfStock > 0) && (
                        <div className="flex gap-3">
                            {stats.lowStock > 0 && (
                                <div className="bg-amber-500/20 backdrop-blur-sm border border-amber-400/30 px-4 py-2 rounded-xl">
                                    <span className="text-amber-200 text-xs font-bold">{stats.lowStock} Low Stock</span>
                                </div>
                            )}
                            {stats.outOfStock > 0 && (
                                <div className="bg-red-500/20 backdrop-blur-sm border border-red-400/30 px-4 py-2 rounded-xl">
                                    <span className="text-red-200 text-xs font-bold">{stats.outOfStock} Out of Stock</span>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                <StatCard label="Total Products" value={stats.totalDevices || 0} icon="inventory_2" color="blue" />
                <StatCard label="Total Units" value={stats.totalStock || 0} icon="package_2" color="emerald" />
                <StatCard label="Inventory Value" value={`$${Number(stats.totalValue || 0).toLocaleString('en-US', { maximumFractionDigits: 0 })}`} icon="payments" color="violet" />
                <StatCard label="Stock Alerts" value={(stats.lowStock || 0) + (stats.outOfStock || 0)} icon="warning" color="amber" />
            </div>

            {/* Category Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
                {categories.map((cat) => (
                    <div key={cat.name} className="bg-white dark:bg-[#1c1e2a] rounded-2xl border border-gray-100 dark:border-gray-800 p-5 flex items-center gap-4 hover:shadow-md hover:shadow-gray-100/50 dark:hover:shadow-black/20 transition-all">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${cat.name === 'Laptops' ? 'bg-blue-50 dark:bg-blue-500/10' : 'bg-violet-50 dark:bg-violet-500/10'}`}>
                            <span className={`material-symbols-outlined text-xl ${cat.name === 'Laptops' ? 'text-blue-600 dark:text-blue-400' : 'text-violet-600 dark:text-violet-400'}`}>
                                {cat.name === 'Laptops' ? 'laptop_mac' : 'headphones'}
                            </span>
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center justify-between">
                                <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200">{cat.name}</h4>
                                <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">{cat.count} products</span>
                            </div>
                            <div className="flex items-center gap-4 mt-1">
                                <span className="text-xs text-gray-400 dark:text-gray-500">{cat.stock} units</span>
                                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">${Number(cat.value).toLocaleString('en-US', { maximumFractionDigits: 0 })}</span>
                            </div>
                        </div>
                        <Link href={route(cat.name === 'Laptops' ? 'laptop' : 'mobileaccessories')} className="w-8 h-8 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 flex items-center justify-center transition-colors">
                            <span className="material-symbols-outlined text-gray-400 dark:text-gray-500 text-lg">arrow_forward</span>
                        </Link>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
                {/* Monthly Stock Movement Chart */}
                <div className="lg:col-span-2 bg-white dark:bg-[#1c1e2a] rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
                    <h3 className="text-base font-bold text-gray-800 dark:text-gray-200 mb-1">Stock Movement</h3>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mb-6">Units added vs sold over the last 6 months</p>

                    {monthlyData.some(m => m.added > 0 || m.sold > 0) ? (
                        <div className="flex items-end gap-3 h-44">
                            {monthlyData.map((m) => (
                                <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                                    <div className="w-full flex gap-1 items-end h-36">
                                        <div className="flex-1 bg-gray-50 dark:bg-gray-800/50 rounded-lg relative overflow-hidden">
                                            <div
                                                className="absolute bottom-0 w-full bg-gradient-to-t from-emerald-400 to-emerald-500 rounded-lg transition-all duration-500"
                                                style={{ height: `${(m.added / maxMonthly) * 100}%`, minHeight: m.added > 0 ? '4px' : '0px' }}
                                            ></div>
                                        </div>
                                        <div className="flex-1 bg-gray-50 dark:bg-gray-800/50 rounded-lg relative overflow-hidden">
                                            <div
                                                className="absolute bottom-0 w-full bg-gradient-to-t from-amber-400 to-amber-500 rounded-lg transition-all duration-500"
                                                style={{ height: `${(m.sold / maxMonthly) * 100}%`, minHeight: m.sold > 0 ? '4px' : '0px' }}
                                            ></div>
                                        </div>
                                    </div>
                                    <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase">{m.month}</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="h-44 flex items-center justify-center">
                            <p className="text-sm text-gray-400 dark:text-gray-500">No stock movement yet. Add or sell items to see data here.</p>
                        </div>
                    )}

                    <div className="flex items-center gap-6 mt-4 pt-4 border-t border-gray-50 dark:border-gray-800">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-sm bg-gradient-to-r from-emerald-400 to-emerald-500"></div>
                            <span className="text-[11px] font-semibold text-gray-400 dark:text-gray-500">Added</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-sm bg-gradient-to-r from-amber-400 to-amber-500"></div>
                            <span className="text-[11px] font-semibold text-gray-400 dark:text-gray-500">Sold</span>
                        </div>
                    </div>
                </div>

                {/* Top Items by Value */}
                <div className="bg-white dark:bg-[#1c1e2a] rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
                    <h3 className="text-base font-bold text-gray-800 dark:text-gray-200 mb-1">Top Items</h3>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mb-5">By inventory value</p>
                    <div className="space-y-3">
                        {topItems.length > 0 ? topItems.map((item, idx) => (
                            <div key={item.id + item.type} className="flex items-center gap-3">
                                <span className="text-[10px] font-bold text-gray-300 dark:text-gray-600 w-4">{idx + 1}</span>
                                {item.thumbnail ? (
                                    <img src={item.thumbnail} alt={item.title} className="w-8 h-8 rounded-lg object-cover flex-shrink-0" />
                                ) : (
                                    <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center flex-shrink-0">
                                        <span className="material-symbols-outlined text-gray-400 text-sm">{item.type === 'laptop' ? 'laptop_mac' : 'headphones'}</span>
                                    </div>
                                )}
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 truncate">{item.title}</p>
                                    <p className="text-[10px] text-gray-400 dark:text-gray-500">{item.stock} × ${Number(item.price).toFixed(2)}</p>
                                </div>
                                <span className="text-xs font-bold text-gray-700 dark:text-gray-300">${Number(item.value).toLocaleString('en-US', { maximumFractionDigits: 0 })}</span>
                            </div>
                        )) : (
                            <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-6">No items yet</p>
                        )}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {/* Recent Activity */}
                <div className="lg:col-span-2 bg-white dark:bg-[#1c1e2a] rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-base font-bold text-gray-800 dark:text-gray-200">Recent Activity</h3>
                    </div>
                    {recentActivity.length > 0 ? (
                        <div className="space-y-3">
                            {recentActivity.map((entry) => {
                                const config = {
                                    added: { icon: 'add_circle', color: 'emerald' },
                                    checkout: { icon: 'shopping_cart_checkout', color: 'amber' },
                                    updated: { icon: 'edit', color: 'blue' },
                                    deleted: { icon: 'delete', color: 'red' },
                                };
                                const cfg = config[entry.action] || config.updated;
                                return (
                                    <ActivityItem key={entry.id} icon={cfg.icon} title={entry.note} time={entry.time} color={cfg.color} badge={entry.product_type} />
                                );
                            })}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <span className="material-symbols-outlined text-4xl text-gray-200 dark:text-gray-700 mb-2">history</span>
                            <p className="text-sm text-gray-400 dark:text-gray-500">No activity yet. Add, edit, or sell items to see history here.</p>
                        </div>
                    )}
                </div>

                {/* Quick Actions */}
                <div className="bg-white dark:bg-[#1c1e2a] rounded-2xl border border-gray-100 dark:border-gray-800 p-6 flex flex-col">
                    <h3 className="text-base font-bold text-gray-800 dark:text-gray-200 mb-6">Quick Actions</h3>
                    <div className="space-y-2.5 flex-1">
                        <QuickAction icon="laptop_mac" label="Go to Laptops" href={route('laptop')} />
                        <QuickAction icon="headphones" label="Go to Accessories" href={route('mobileaccessories')} />
                        <QuickAction icon="person" label="Edit Profile" href={route('profile.edit')} />
                    </div>

                    {/* Inventory Health */}
                    <div className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-800">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-3">Inventory Health</h4>
                        <div className="space-y-2.5">
                            <HealthBar label="In Stock" value={stats.totalDevices - (stats.lowStock || 0) - (stats.outOfStock || 0)} total={stats.totalDevices || 1} color="emerald" />
                            <HealthBar label="Low Stock" value={stats.lowStock || 0} total={stats.totalDevices || 1} color="amber" />
                            <HealthBar label="Out of Stock" value={stats.outOfStock || 0} total={stats.totalDevices || 1} color="red" />
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

function StatCard({ label, value, icon, color = 'blue' }) {
    const colors = {
        blue: 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400',
        emerald: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
        amber: 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400',
        violet: 'bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400',
    };
    return (
        <div className="bg-white dark:bg-[#1c1e2a] rounded-2xl border border-gray-100 dark:border-gray-800 p-5 flex flex-col gap-3 group hover:shadow-md hover:shadow-gray-100/50 dark:hover:shadow-black/20 transition-all">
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

function ActivityItem({ icon, title, time, color = 'blue', badge }) {
    const colors = {
        blue: 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400',
        amber: 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400',
        emerald: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
        red: 'bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400',
        violet: 'bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400',
    };
    return (
        <div className="flex items-center gap-3.5 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${colors[color]}`}>
                <span className="material-symbols-outlined text-lg">{icon}</span>
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">{title}</p>
                <div className="flex items-center gap-2 mt-0.5">
                    <p className="text-[11px] text-gray-400 dark:text-gray-500">{time}</p>
                    {badge && (
                        <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-600 bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded">{badge}</span>
                    )}
                </div>
            </div>
        </div>
    );
}

function QuickAction({ icon, label, href }) {
    return (
        <Link href={href} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-[#003461]/20 dark:hover:border-blue-500/20 hover:bg-[#003461]/[0.02] dark:hover:bg-blue-500/5 transition-all text-left group">
            <span className="material-symbols-outlined text-gray-400 dark:text-gray-500 group-hover:text-[#003461] dark:group-hover:text-blue-400 text-xl transition-colors">{icon}</span>
            <span className="text-sm font-semibold text-gray-600 dark:text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors">{label}</span>
        </Link>
    );
}

function HealthBar({ label, value, total, color }) {
    const pct = total > 0 ? Math.round((value / total) * 100) : 0;
    const barColors = {
        emerald: 'bg-emerald-500',
        amber: 'bg-amber-500',
        red: 'bg-red-500',
    };
    return (
        <div>
            <div className="flex justify-between mb-1">
                <span className="text-[11px] font-semibold text-gray-500 dark:text-gray-400">{label}</span>
                <span className="text-[11px] font-bold text-gray-600 dark:text-gray-300">{value} ({pct}%)</span>
            </div>
            <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${barColors[color]} transition-all duration-500`} style={{ width: `${pct}%` }}></div>
            </div>
        </div>
    );
}
