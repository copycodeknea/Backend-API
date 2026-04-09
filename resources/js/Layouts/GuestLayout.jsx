import React from 'react';
import { Link } from '@inertiajs/react';
import { useTheme } from '@/Context/ThemeContext';

export default function AuthLayout({ children, title, subtitle }) {
    const { theme, toggleTheme } = useTheme();
    return (
        <div className="bg-surface dark:bg-[#0f1117] font-body text-on-surface dark:text-gray-200 min-h-screen flex flex-col">
            <main className="flex-grow flex items-stretch min-h-screen">
                {/* Visual Sidebar (Left Column) */}
                <section className="hidden lg:flex w-1/2 relative flex-col justify-between p-12 overflow-hidden bg-[#003461]">
                    <div className="relative z-10">
                        <span className="text-3xl font-headline font-black text-white tracking-tighter">The Curator</span>
                        <div className="mt-24 max-w-md">
                            <h1 className="text-5xl font-headline font-black text-white leading-tight tracking-tight">
                                {title}
                            </h1>
                            <p className="mt-6 text-[#a3c9ff] text-lg leading-relaxed">
                                {subtitle}
                            </p>
                        </div>
                    </div>

                    {/* Aesthetic Layering */}
                    <div className="absolute inset-0 z-0 opacity-20">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-[#004b87] rounded-full blur-[120px]"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#572500] rounded-full blur-[100px]"></div>
                    </div>

                    <div className="relative z-10 mt-auto">
                        <div className="bg-white/5 backdrop-blur-md p-6 rounded-xl border border-white/10 max-w-sm">
                            <p className="text-white text-sm italic">"Precision in information is the cornerstone of progress. The Curator offers the most secure environment for our institutional memory."</p>
                            <div className="mt-4 flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-[#d4e4f6] flex items-center justify-center text-[#003461] font-bold text-xs">AM</div>
                                <div>
                                    <p className="text-white text-xs font-bold">Adrian Sterling</p>
                                    <p className="text-white/60 text-[10px] uppercase tracking-widest">Director of Digital Strategy</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Right Column (Form Area) */}
                <section className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 bg-[#f8f9fa] dark:bg-[#161821] relative">
                    <button
                        onClick={toggleTheme}
                        className="absolute top-6 right-6 w-10 h-10 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                        title="Toggle theme"
                    >
                        {theme === 'dark' ? '☀️' : '🌙'}
                    </button>
                    <div className="w-full max-w-[440px] flex flex-col">
                        <div className="lg:hidden mb-12 flex justify-center">
                            <span className="text-2xl font-headline font-black text-[#003461] dark:text-blue-400 tracking-tighter">The Curator</span>
                        </div>
                        {children}
                    </div>
                </section>
            </main>

            {/* Global Footer */}
            <footer className="bg-[#edeeef] dark:bg-[#161821] dark:border-t dark:border-gray-800 w-full py-8 mt-auto flex flex-col md:flex-row justify-between items-center px-12 gap-4">
                <p className="font-inter text-xs uppercase tracking-widest text-[#51606f] dark:text-gray-500">© 2026 The Digital Curator. All rights reserved.</p>
                <nav className="flex gap-6">
                    <a className="font-inter text-xs uppercase tracking-widest text-[#51606f] dark:text-gray-500 hover:underline" href="#">Terms</a>
                    <a className="font-inter text-xs uppercase tracking-widest text-[#51606f] dark:text-gray-500 hover:underline" href="#">Privacy</a>
                </nav>
            </footer>
        </div>
    );
}