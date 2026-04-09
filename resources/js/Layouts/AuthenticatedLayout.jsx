import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { useTheme } from '@/Context/ThemeContext';

export default function AuthenticatedLayout({ children, headerTitle = "Dashboard", onSearch }) {
    const { auth } = usePage().props;
    const { dark, toggleTheme } = useTheme();
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [isSearchFocused, setIsSearchFocused] = useState(false);

    const sidebarWidth = sidebarCollapsed ? 'w-20' : 'w-72';
    const mainMargin = sidebarCollapsed ? 'ml-20' : 'ml-72';
    const headerLeft = sidebarCollapsed ? 'left-20' : 'left-72';

    return (
        <div className="bg-[#f4f6f9] dark:bg-[#0f1117] text-on-surface dark:text-gray-200 flex min-h-screen font-body antialiased transition-colors duration-300">

            {/* --- Sidebar --- */}
            <aside className={`fixed left-0 top-0 h-screen ${sidebarWidth} z-40 bg-white dark:bg-[#161821] flex flex-col py-6 px-3 border-r border-gray-100 dark:border-gray-800 transition-all duration-300 ease-in-out`}>
                
                {/* Logo & Toggle */}
                <div className={`flex items-center ${sidebarCollapsed ? 'justify-center' : 'justify-between'} px-3 mb-8`}>
                    {!sidebarCollapsed && (
                        <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 bg-gradient-to-br from-[#003461] to-[#0066cc] rounded-xl flex items-center justify-center shadow-md shadow-blue-200/50 dark:shadow-blue-900/30">
                                <span className="material-symbols-outlined text-white text-lg">auto_awesome</span>
                            </div>
                            <div>
                                <h1 className="text-base font-extrabold text-[#003461] dark:text-blue-400 tracking-tight leading-none">The Curator</h1>
                                <p className="text-[10px] text-gray-400 dark:text-gray-500 font-medium tracking-wide">CATALOG SYSTEM</p>
                            </div>
                        </div>
                    )}
                    {sidebarCollapsed && (
                        <div className="w-10 h-10 bg-gradient-to-br from-[#003461] to-[#0066cc] rounded-xl flex items-center justify-center shadow-md shadow-blue-200/50 dark:shadow-blue-900/30">
                            <span className="material-symbols-outlined text-white text-lg">auto_awesome</span>
                        </div>
                    )}
                    <button 
                        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                        className={`${sidebarCollapsed ? 'hidden' : ''} w-7 h-7 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center transition-colors`}
                    >
                        <span className="material-symbols-outlined text-gray-400 text-lg">menu_open</span>
                    </button>
                </div>

                {/* Expand button when collapsed */}
                {sidebarCollapsed && (
                    <button 
                        onClick={() => setSidebarCollapsed(false)}
                        className="mx-auto mb-4 w-10 h-8 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center transition-colors"
                    >
                        <span className="material-symbols-outlined text-gray-400 text-lg">menu</span>
                    </button>
                )}

                {/* Navigation */}
                {!sidebarCollapsed && (
                    <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-300 dark:text-gray-600 px-4 mb-2">Main</p>
                )}
                <nav className="flex flex-col gap-0.5">
                    <NavLink href={route('dashboard')} active={route().current('dashboard')} icon="space_dashboard" collapsed={sidebarCollapsed}>Dashboard</NavLink>
                    <NavLink href={route('analytics')} active={route().current('analytics')} icon="query_stats" collapsed={sidebarCollapsed}>Analytics</NavLink>
                    <NavLink href={route('archive')} active={route().current('archive')} icon="inventory_2" collapsed={sidebarCollapsed}>Archive</NavLink>
                </nav>

                <div className="my-4 h-px bg-gray-100 dark:bg-gray-800 mx-3" />

                {!sidebarCollapsed && (
                    <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-300 dark:text-gray-600 px-4 mb-2">Catalog</p>
                )}
                <nav className="flex flex-col gap-0.5">
                    <NavLink href={route('laptop')} active={route().current('laptop')} icon="laptop_mac" collapsed={sidebarCollapsed}>Laptops</NavLink>
                    <NavLink href={route('mobileaccessories')} active={route().current('mobileaccessories')} icon="smartphone" collapsed={sidebarCollapsed}>Accessories</NavLink>
                </nav>

                {/* User Profile */}
                <div className="mt-auto">
                    <div className="my-3 h-px bg-gray-100 dark:bg-gray-800 mx-3" />
                    <div className={`flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors cursor-pointer ${sidebarCollapsed ? 'justify-center' : ''}`}>
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shadow-md shadow-violet-200/50 dark:shadow-violet-900/30 flex-shrink-0">
                            {auth.user?.name?.charAt(0)?.toUpperCase() || 'U'}
                        </div>
                        {!sidebarCollapsed && (
                            <div className="flex flex-col overflow-hidden flex-1">
                                <span className="text-sm font-semibold text-gray-800 dark:text-gray-200 truncate">{auth.user?.name}</span>
                                <span className="text-[10px] text-gray-400 dark:text-gray-500 font-medium">Administrator</span>
                            </div>
                        )}
                        {!sidebarCollapsed && (
                            <Link method="post" href={route('logout')} as="button" className="w-8 h-8 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center justify-center transition-colors group">
                                <span className="material-symbols-outlined text-gray-300 dark:text-gray-600 group-hover:text-red-500 text-lg transition-colors">logout</span>
                            </Link>
                        )}
                    </div>
                </div>
            </aside>

            {/* --- Main Content --- */}
            <main className={`flex-1 ${mainMargin} min-h-screen flex flex-col transition-all duration-300 ease-in-out`}>
                
                {/* Top Bar */}
                <header className={`fixed top-0 right-0 ${headerLeft} z-30 bg-white/70 dark:bg-[#161821]/80 backdrop-blur-xl flex justify-between items-center px-8 py-3.5 border-b border-gray-100 dark:border-gray-800 transition-all duration-300 ease-in-out`}>
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-gray-300 dark:text-gray-600 text-sm">home</span>
                            <span className="text-gray-300 dark:text-gray-600 text-xs">/</span>
                            <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">{headerTitle}</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className={`relative bg-gray-50 dark:bg-gray-800/50 rounded-xl px-4 py-2.5 flex items-center gap-2.5 transition-all border ${isSearchFocused ? 'border-[#003461]/30 dark:border-blue-500/30 bg-white dark:bg-gray-800 shadow-sm' : 'border-transparent'}`}>
                            <span className="material-symbols-outlined text-gray-400 dark:text-gray-500 text-lg">search</span>
                            <input 
                                type="text" 
                                placeholder="Search..." 
                                className="bg-transparent border-none text-sm focus:ring-0 w-56 placeholder-gray-300 dark:placeholder-gray-600 text-gray-700 dark:text-gray-300 p-0"
                                onFocus={() => setIsSearchFocused(true)}
                                onBlur={() => setIsSearchFocused(false)}
                                onChange={e => onSearch && onSearch(e.target.value)}
                            />
                            <kbd className="hidden sm:inline-flex text-[10px] text-gray-300 dark:text-gray-600 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-md px-1.5 py-0.5 font-mono">⌘K</kbd>
                        </div>

                        {/* Theme Toggle */}
                        <button 
                            onClick={toggleTheme}
                            className="w-10 h-10 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 flex items-center justify-center transition-colors"
                            title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
                        >
                            <span className="material-symbols-outlined text-gray-500 dark:text-gray-400 text-xl">
                                {dark ? 'light_mode' : 'dark_mode'}
                            </span>
                        </button>

                        <button className="relative w-10 h-10 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 flex items-center justify-center transition-colors">
                            <span className="material-symbols-outlined text-gray-500 dark:text-gray-400 text-xl">notifications</span>
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white dark:ring-[#161821]"></span>
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <div className="flex-1 pt-20 px-8 pb-12">
                    {children}
                </div>
            </main>
        </div>
    );
}

function NavLink({ href, icon, children, active = false, collapsed = false }) {
    return (
        <Link 
            href={href} 
            className={`flex items-center gap-3 px-3 py-2.5 transition-all duration-200 rounded-xl group relative ${
                collapsed ? 'justify-center' : ''
            } ${
                active 
                ? 'bg-[#003461] text-white shadow-md shadow-blue-900/20' 
                : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:text-gray-800 dark:hover:text-gray-200'
            }`}
        >
            <span className={`material-symbols-outlined text-xl ${active ? 'text-white' : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300'}`}>{icon}</span>
            {!collapsed && <span className="text-[13px] font-semibold">{children}</span>}
            {collapsed && (
                <span className="absolute left-full ml-3 px-2.5 py-1 bg-gray-800 dark:bg-gray-700 text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap shadow-lg z-50">
                    {children}
                </span>
            )}
        </Link>
    );
}