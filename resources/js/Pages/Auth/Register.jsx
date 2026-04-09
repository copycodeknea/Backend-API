import AuthLayout from '@/Layouts/GuestLayout';
import { useForm, Link } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('register'));
    };

    return (
        <AuthLayout title="Step into your curated legacy." subtitle="Join a secure ecosystem for archival knowledge.">
            <header className="mb-10">
                <h2 className="text-3xl font-extrabold text-slate-900 dark:text-gray-100 tracking-tight">Create your profile</h2>
                <p className="text-slate-500 dark:text-gray-400 mt-2 text-sm">Welcome to the sanctuary of shared knowledge.</p>
            </header>

            <form onSubmit={submit} className="space-y-5">
                <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-gray-400">Full Name</label>
                    <input 
                        type="text" 
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        className="w-full mt-1 p-4 bg-slate-50 dark:bg-gray-800 border-slate-200 dark:border-gray-700 dark:text-gray-200 rounded-lg focus:ring-2 focus:ring-[#003461] dark:focus:ring-blue-500" 
                    />
                    {errors.name && <div className="text-red-500 text-xs mt-1">{errors.name}</div>}
                </div>

                <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-gray-400">Email Address</label>
                    <input 
                        type="email" 
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        className="w-full mt-1 p-4 bg-slate-50 dark:bg-gray-800 border-slate-200 dark:border-gray-700 dark:text-gray-200 rounded-lg focus:ring-2 focus:ring-[#003461] dark:focus:ring-blue-500" 
                    />
                    {errors.email && <div className="text-red-500 text-xs mt-1">{errors.email}</div>}
                </div>

                <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-gray-400">Password</label>
                    <input 
                        type="password" 
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        className="w-full mt-1 p-4 bg-slate-50 dark:bg-gray-800 border-slate-200 dark:border-gray-700 dark:text-gray-200 rounded-lg focus:ring-2 focus:ring-[#003461] dark:focus:ring-blue-500" 
                    />
                    {errors.password && <div className="text-red-500 text-xs mt-1">{errors.password}</div>}
                </div>

                <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-gray-400">Confirm Password</label>
                    <input 
                        type="password" 
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        className="w-full mt-1 p-4 bg-slate-50 dark:bg-gray-800 border-slate-200 dark:border-gray-700 dark:text-gray-200 rounded-lg focus:ring-2 focus:ring-[#003461] dark:focus:ring-blue-500" 
                    />
                    {errors.password_confirmation && <div className="text-red-500 text-xs mt-1">{errors.password_confirmation}</div>}
                </div>

                <button 
                    disabled={processing}
                    className="w-full py-4 bg-[#003461] dark:bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-900 dark:hover:bg-blue-700 transition-all"
                >
                    Sign Up
                </button>
            </form>

            <footer className="mt-8 text-center">
                <p className="text-sm text-slate-500 dark:text-gray-400">
                    Already have an account? <Link href={route('login')} className="text-[#003461] dark:text-blue-400 font-bold">Sign In</Link>
                </p>
            </footer>
        </AuthLayout>
    );
}