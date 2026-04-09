import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Analytics({
    summaryStats = {},
    monthlyRevenue = [],
    stockTrends = [],
    categoryPerformance = [],
    topSelling = [],
    stockHealth = [],
    brandDistribution = [],
}) {
    const maxRevenue = Math.max(...monthlyRevenue.map(m => m.revenue), 1);
    const maxTrend = Math.max(...stockTrends.map(m => Math.max(m.added, m.sold, m.restocked)), 1);
    const maxBrandValue = Math.max(...brandDistribution.map(b => b.value), 1);

    return (
        <AuthenticatedLayout headerTitle="Analytics">
            <Head title="Analytics" />

            {/* Page Header */}
            <div className="relative mb-8 bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-700 rounded-2xl p-8 overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute -right-10 -top-10 w-60 h-60 bg-white rounded-full blur-3xl"></div>
                    <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
                </div>
                <div className="relative z-10">
                    <h2 className="text-2xl font-extrabold text-white tracking-tight font-manrope">Business Analytics</h2>
                    <p className="text-purple-200 mt-1.5 text-sm font-medium">
                        Revenue, stock trends, and product performance insights across your inventory.
                    </p>
                </div>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
                <MiniStat label="Total Revenue" value={`$${Number(summaryStats.totalRevenue || 0).toLocaleString('en-US', { maximumFractionDigits: 0 })}`} icon="payments" color="emerald" />
                <MiniStat label="Units Sold" value={summaryStats.totalUnitsSold || 0} icon="shopping_cart_checkout" color="amber" />
                <MiniStat label="Units Added" value={summaryStats.totalUnitsAdded || 0} icon="add_circle" color="blue" />
                <MiniStat label="Avg. Order Value" value={`$${Number(summaryStats.avgOrderValue || 0).toFixed(2)}`} icon="trending_up" color="violet" />
                <MiniStat label="Products" value={summaryStats.totalProducts || 0} icon="inventory_2" color="cyan" />
                <MiniStat label="Brands" value={summaryStats.totalBrands || 0} icon="storefront" color="rose" />
            </div>

            {/* Revenue Chart + Category Performance */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
                {/* Revenue Chart */}
                <div className="lg:col-span-2 bg-white dark:bg-[#1c1e2a] rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
                    <h3 className="text-base font-bold text-gray-800 dark:text-gray-200 mb-1">Revenue Overview</h3>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mb-6">Monthly revenue from checkouts (last 6 months)</p>

                    {monthlyRevenue.some(m => m.revenue > 0) ? (
                        <div className="flex items-end gap-3 h-48">
                            {monthlyRevenue.map((m) => (
                                <div key={m.month} className="flex-1 flex flex-col items-center gap-1.5">
                                    <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400">
                                        ${m.revenue >= 1000 ? `${(m.revenue / 1000).toFixed(1)}k` : m.revenue.toFixed(0)}
                                    </span>
                                    <div className="w-full bg-gray-50 dark:bg-gray-800/50 rounded-lg relative overflow-hidden h-36">
                                        <div
                                            className="absolute bottom-0 w-full bg-gradient-to-t from-violet-500 to-purple-400 rounded-lg transition-all duration-700"
                                            style={{ height: `${(m.revenue / maxRevenue) * 100}%`, minHeight: m.revenue > 0 ? '4px' : '0' }}
                                        ></div>
                                    </div>
                                    <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase">{m.month}</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="h-48 flex items-center justify-center">
                            <p className="text-sm text-gray-400 dark:text-gray-500">No revenue data yet.</p>
                        </div>
                    )}
                </div>

                {/* Category Performance */}
                <div className="bg-white dark:bg-[#1c1e2a] rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
                    <h3 className="text-base font-bold text-gray-800 dark:text-gray-200 mb-1">Category Performance</h3>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mb-5">Revenue & units by category</p>

                    <div className="space-y-5">
                        {categoryPerformance.map((cat) => {
                            const totalRev = categoryPerformance.reduce((s, c) => s + c.revenue, 0) || 1;
                            const pct = Math.round((cat.revenue / totalRev) * 100);
                            return (
                                <div key={cat.name} className="space-y-2">
                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center gap-2">
                                            <span className={`material-symbols-outlined text-sm ${cat.name === 'Laptops' ? 'text-blue-500' : 'text-violet-500'}`}>
                                                {cat.name === 'Laptops' ? 'laptop_mac' : 'headphones'}
                                            </span>
                                            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{cat.name}</span>
                                        </div>
                                        <span className="text-xs font-bold text-gray-500 dark:text-gray-400">{pct}%</span>
                                    </div>
                                    <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full transition-all duration-500 ${cat.name === 'Laptops' ? 'bg-blue-500' : 'bg-violet-500'}`}
                                            style={{ width: `${pct}%` }}
                                        ></div>
                                    </div>
                                    <div className="grid grid-cols-3 gap-2">
                                        <div>
                                            <p className="text-[10px] text-gray-400 dark:text-gray-500">Revenue</p>
                                            <p className="text-xs font-bold text-gray-700 dark:text-gray-300">${Number(cat.revenue).toLocaleString('en-US', { maximumFractionDigits: 0 })}</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-gray-400 dark:text-gray-500">Sold</p>
                                            <p className="text-xs font-bold text-gray-700 dark:text-gray-300">{cat.unitsSold}</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-gray-400 dark:text-gray-500">Avg Price</p>
                                            <p className="text-xs font-bold text-gray-700 dark:text-gray-300">${Number(cat.avgPrice).toFixed(0)}</p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Stock Trends + Stock Health */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
                {/* Stock Trends */}
                <div className="lg:col-span-2 bg-white dark:bg-[#1c1e2a] rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
                    <h3 className="text-base font-bold text-gray-800 dark:text-gray-200 mb-1">Stock Trends</h3>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mb-6">Added vs sold vs restocked (last 6 months)</p>

                    {stockTrends.some(m => m.added > 0 || m.sold > 0 || m.restocked > 0) ? (
                        <>
                            <div className="flex items-end gap-3 h-44">
                                {stockTrends.map((m) => (
                                    <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                                        <div className="w-full flex gap-0.5 items-end h-36">
                                            <div className="flex-1 bg-gray-50 dark:bg-gray-800/50 rounded-md relative overflow-hidden">
                                                <div
                                                    className="absolute bottom-0 w-full bg-gradient-to-t from-emerald-400 to-emerald-500 rounded-md transition-all duration-500"
                                                    style={{ height: `${(m.added / maxTrend) * 100}%`, minHeight: m.added > 0 ? '3px' : '0' }}
                                                ></div>
                                            </div>
                                            <div className="flex-1 bg-gray-50 dark:bg-gray-800/50 rounded-md relative overflow-hidden">
                                                <div
                                                    className="absolute bottom-0 w-full bg-gradient-to-t from-amber-400 to-amber-500 rounded-md transition-all duration-500"
                                                    style={{ height: `${(m.sold / maxTrend) * 100}%`, minHeight: m.sold > 0 ? '3px' : '0' }}
                                                ></div>
                                            </div>
                                            <div className="flex-1 bg-gray-50 dark:bg-gray-800/50 rounded-md relative overflow-hidden">
                                                <div
                                                    className="absolute bottom-0 w-full bg-gradient-to-t from-blue-400 to-blue-500 rounded-md transition-all duration-500"
                                                    style={{ height: `${(m.restocked / maxTrend) * 100}%`, minHeight: m.restocked > 0 ? '3px' : '0' }}
                                                ></div>
                                            </div>
                                        </div>
                                        <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase">{m.month}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="flex items-center gap-6 mt-4 pt-4 border-t border-gray-50 dark:border-gray-800">
                                <Legend color="emerald" label="Added" />
                                <Legend color="amber" label="Sold" />
                                <Legend color="blue" label="Restocked" />
                            </div>
                        </>
                    ) : (
                        <div className="h-44 flex items-center justify-center">
                            <p className="text-sm text-gray-400 dark:text-gray-500">No stock trend data yet.</p>
                        </div>
                    )}
                </div>

                {/* Stock Health */}
                <div className="bg-white dark:bg-[#1c1e2a] rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
                    <h3 className="text-base font-bold text-gray-800 dark:text-gray-200 mb-1">Inventory Health</h3>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mb-6">Current stock distribution</p>

                    <div className="flex justify-center mb-6">
                        <div className="relative w-36 h-36">
                            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                                {stockHealth.reduce((acc, item, idx) => {
                                    const colors = ['#10b981', '#f59e0b', '#ef4444'];
                                    const offset = acc.offset;
                                    const dash = item.pct * 0.01 * 100;
                                    acc.elements.push(
                                        <circle
                                            key={idx}
                                            cx="18" cy="18" r="15.9155"
                                            fill="transparent"
                                            stroke={colors[idx]}
                                            strokeWidth="3"
                                            strokeDasharray={`${dash} ${100 - dash}`}
                                            strokeDashoffset={-offset}
                                            className="transition-all duration-700"
                                        />
                                    );
                                    acc.offset += dash;
                                    return acc;
                                }, { offset: 0, elements: [] }).elements}
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-2xl font-extrabold text-gray-800 dark:text-gray-100">{stockHealth.reduce((s, h) => s + h.count, 0)}</span>
                                <span className="text-[10px] text-gray-400 dark:text-gray-500 font-medium">Products</span>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-3">
                        {stockHealth.map((h, idx) => {
                            const colors = ['text-emerald-500', 'text-amber-500', 'text-red-500'];
                            const bgColors = ['bg-emerald-50 dark:bg-emerald-500/10', 'bg-amber-50 dark:bg-amber-500/10', 'bg-red-50 dark:bg-red-500/10'];
                            return (
                                <div key={h.label} className={`flex items-center justify-between p-3 rounded-xl ${bgColors[idx]}`}>
                                    <div className="flex items-center gap-2">
                                        <div className={`w-2.5 h-2.5 rounded-full ${colors[idx].replace('text-', 'bg-')}`}></div>
                                        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{h.label}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-sm font-bold text-gray-800 dark:text-gray-200">{h.count}</span>
                                        <span className={`text-xs font-bold ${colors[idx]}`}>{h.pct}%</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Top Selling + Brand Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {/* Top Selling Products */}
                <div className="lg:col-span-2 bg-white dark:bg-[#1c1e2a] rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
                    <h3 className="text-base font-bold text-gray-800 dark:text-gray-200 mb-1">Top Selling Products</h3>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mb-5">By units sold</p>

                    {topSelling.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-gray-100 dark:border-gray-800">
                                        <th className="text-left text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 pb-3 pr-4">#</th>
                                        <th className="text-left text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 pb-3 pr-4">Product</th>
                                        <th className="text-left text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 pb-3 pr-4">Type</th>
                                        <th className="text-right text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 pb-3 pr-4">Sold</th>
                                        <th className="text-right text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 pb-3 pr-4">Revenue</th>
                                        <th className="text-right text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 pb-3">Stock Left</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50 dark:divide-gray-800/50">
                                    {topSelling.map((item, idx) => (
                                        <tr key={item.id + item.type} className="group hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
                                            <td className="py-3 pr-4">
                                                <span className="text-xs font-bold text-gray-300 dark:text-gray-600">{idx + 1}</span>
                                            </td>
                                            <td className="py-3 pr-4">
                                                <div className="flex items-center gap-3">
                                                    {item.thumbnail ? (
                                                        <img src={item.thumbnail} alt={item.title} className="w-8 h-8 rounded-lg object-cover flex-shrink-0" />
                                                    ) : (
                                                        <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center flex-shrink-0">
                                                            <span className="material-symbols-outlined text-gray-400 text-sm">{item.type === 'laptop' ? 'laptop_mac' : 'headphones'}</span>
                                                        </div>
                                                    )}
                                                    <div>
                                                        <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 truncate max-w-[200px]">{item.title}</p>
                                                        <p className="text-[10px] text-gray-400 dark:text-gray-500">{item.brand}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3 pr-4">
                                                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md ${
                                                    item.type === 'laptop'
                                                        ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10'
                                                        : 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-500/10'
                                                }`}>{item.type}</span>
                                            </td>
                                            <td className="py-3 pr-4 text-right">
                                                <span className="text-sm font-bold text-gray-800 dark:text-gray-200">{item.unitsSold}</span>
                                            </td>
                                            <td className="py-3 pr-4 text-right">
                                                <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">${Number(item.revenue).toLocaleString('en-US', { maximumFractionDigits: 0 })}</span>
                                            </td>
                                            <td className="py-3 text-right">
                                                <span className={`text-sm font-bold ${item.currentStock > 10 ? 'text-gray-700 dark:text-gray-300' : item.currentStock > 0 ? 'text-amber-500' : 'text-red-500'}`}>
                                                    {item.currentStock}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <span className="material-symbols-outlined text-4xl text-gray-200 dark:text-gray-700 mb-2">analytics</span>
                            <p className="text-sm text-gray-400 dark:text-gray-500">No sales data yet. Checkout items to see top sellers.</p>
                        </div>
                    )}
                </div>

                {/* Brand Distribution */}
                <div className="bg-white dark:bg-[#1c1e2a] rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
                    <h3 className="text-base font-bold text-gray-800 dark:text-gray-200 mb-1">Brand Distribution</h3>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mb-5">By inventory value</p>

                    {brandDistribution.length > 0 ? (
                        <div className="space-y-3">
                            {brandDistribution.map((brand, idx) => {
                                const hues = ['bg-blue-500', 'bg-violet-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500', 'bg-cyan-500', 'bg-indigo-500', 'bg-teal-500'];
                                return (
                                    <div key={brand.brand}>
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{brand.brand}</span>
                                            <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500">
                                                ${Number(brand.value).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                                            </span>
                                        </div>
                                        <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full ${hues[idx % hues.length]} transition-all duration-500`}
                                                style={{ width: `${(brand.value / maxBrandValue) * 100}%` }}
                                            ></div>
                                        </div>
                                        <div className="flex gap-4 mt-1">
                                            <span className="text-[10px] text-gray-400 dark:text-gray-500">{brand.products} products</span>
                                            <span className="text-[10px] text-gray-400 dark:text-gray-500">{brand.stock} units</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <span className="material-symbols-outlined text-4xl text-gray-200 dark:text-gray-700 mb-2">storefront</span>
                            <p className="text-sm text-gray-400 dark:text-gray-500">No brand data available.</p>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

function MiniStat({ label, value, icon, color }) {
    const colors = {
        blue: 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400',
        emerald: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
        amber: 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400',
        violet: 'bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400',
        cyan: 'bg-cyan-50 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
        rose: 'bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400',
    };
    return (
        <div className="bg-white dark:bg-[#1c1e2a] rounded-2xl border border-gray-100 dark:border-gray-800 p-4 hover:shadow-md hover:shadow-gray-100/50 dark:hover:shadow-black/20 transition-all">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${colors[color]}`}>
                <span className="material-symbols-outlined text-lg">{icon}</span>
            </div>
            <h4 className="text-lg font-extrabold text-gray-800 dark:text-gray-100 tracking-tight">{value}</h4>
            <p className="text-[10px] font-medium text-gray-400 dark:text-gray-500 mt-0.5">{label}</p>
        </div>
    );
}

function Legend({ color, label }) {
    const bg = {
        emerald: 'from-emerald-400 to-emerald-500',
        amber: 'from-amber-400 to-amber-500',
        blue: 'from-blue-400 to-blue-500',
    };
    return (
        <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-sm bg-gradient-to-r ${bg[color]}`}></div>
            <span className="text-[11px] font-semibold text-gray-400 dark:text-gray-500">{label}</span>
        </div>
    );
}
