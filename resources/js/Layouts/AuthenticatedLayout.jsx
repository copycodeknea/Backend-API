import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';

export default function AuthenticatedLayout({ children, headerTitle = "Dashboard" }) {
    const { auth } = usePage().props; // Get user data from Laravel
    const [isSearchFocused, setIsSearchFocused] = useState(false);

    return (
        <div className="bg-surface text-on-surface flex min-h-screen font-body">
            {/* --- SideNavBar --- */}
            <aside className="fixed left-0 top-0 h-screen w-64 z-40 bg-[#edeeef] dark:bg-slate-950 flex flex-col py-10 px-4 gap-2 font-inter text-sm font-medium border-r border-outline-variant border-opacity-10">
                <div className="px-4 mb-10">
                    <h1 className="text-xl font-black text-[#003461] dark:text-blue-400 tracking-tighter">The Curator</h1>
                    <p className="text-xs text-secondary opacity-70">Catalog Management</p>
                </div>

                <nav className="flex flex-col gap-1">
                    <NavLink href={route('dashboard')} active={route().current('dashboard')} icon="explore">Explore</NavLink>
                    <NavLink href="#" icon="insights">Insights</NavLink>
                    <NavLink href="#" icon="archive">Archive</NavLink>
                    
                    <div className="my-4 h-px bg-outline-variant opacity-10 mx-4" />
                    
                    <NavLink href="#" icon="laptop_mac">Laptops</NavLink>
                    <NavLink href="#" icon="phone_iphone">Mobile Accessories</NavLink>
                </nav>

                {/* User Profile Section */}
                <div className="mt-auto p-4 flex items-center gap-3 bg-white/50 dark:bg-slate-900/50 rounded-xl">
                    <div className="w-10 h-10 rounded-full bg-secondary-container overflow-hidden border border-[#003461]/10">
                        {/* <img src={`https://ui-avatars.com/api/?name=${auth.user.name}&background=d4e4f6&color=003461`} alt="Profile" /> */}
                    </div>
                    <div className="flex flex-col overflow-hidden">
                        <span className="text-xs font-bold text-primary truncate">{auth.user.name}</span>
                        <span className="text-[10px] uppercase tracking-wider text-secondary">Verified</span>
                    </div>
                </div>
            </aside>

            {/* --- Main Content Area --- */}
            <main className="flex-1 ml-64 min-h-screen flex flex-col">
                
                {/* Top Navigation */}
                <header className="fixed top-0 right-0 left-64 z-30 bg-[#f8f9fa]/80 dark:bg-slate-900/80 backdrop-blur-md flex justify-between items-center px-8 py-4 border-b border-outline-variant border-opacity-10">
                    <div className="flex items-center gap-8 font-manrope font-semibold text-[#003461] dark:text-blue-400">
                        <span className="text-lg">{headerTitle}</span>
                        <div className="hidden md:flex items-center gap-6 text-sm">
                            <Link href={route('dashboard')} className="border-b-2 border-[#003461] pb-1">Overview</Link>
                            <a href="#" className="text-[#51606f] hover:text-[#004b87] transition-colors">Reports</a>
                            <a href="#" className="text-[#51606f] hover:text-[#004b87] transition-colors">Settings</a>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className={`relative bg-[#edeeef] dark:bg-slate-800 rounded-full px-4 py-1.5 flex items-center gap-2 transition-all ${isSearchFocused ? 'ring-2 ring-primary' : ''}`}>
                            <span className="material-symbols-outlined text-sm opacity-50">search</span>
                            <input 
                                type="text" 
                                placeholder="Search catalog..." 
                                className="bg-transparent border-none text-xs focus:ring-0 w-48"
                                onFocus={() => setIsSearchFocused(true)}
                                onBlur={() => setIsSearchFocused(false)}
                            />
                        </div>
                        <Link 
                            method="post" 
                            href={route('logout')} 
                            as="button"
                            className="bg-primary text-white px-5 py-2 rounded-lg text-sm font-bold shadow-lg hover:opacity-90 transition-opacity"
                        >
                            Sign Out
                        </Link>
                    </div>
                </header>

                {/* Page Content Injection Slot */}
                <div className="flex-1 pt-24 px-8 pb-12">
                    {children}
                </div>
            </main>
        </div>
    );
}

// Helper component for Navigation Links
function NavLink({ href, icon, children, active = false }) {
    return (
        <Link 
            href={href} 
            className={`flex items-center gap-3 px-4 py-3 transition-all rounded-lg ${
                active 
                ? 'bg-white dark:bg-slate-900 text-[#003461] dark:text-blue-300 font-bold shadow-sm translate-x-1' 
                : 'text-[#51606f] dark:text-slate-400 hover:bg-[#f8f9fa] dark:hover:bg-slate-800'
            }`}
        >
            <span className="material-symbols-outlined">{icon}</span>
            <span>{children}</span>
        </Link>
    );
}