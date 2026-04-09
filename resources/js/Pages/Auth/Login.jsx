import AuthLayout from '@/Layouts/GuestLayout';
import { useForm, Link } from '@inertiajs/react';

export default function Login() {
    // Only need email, password, and optional remember for Login
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        // Points to the login store method in AuthenticatedSessionController
        post(route('login'));
    };

    return (
        <AuthLayout 
            title="Welcome back, Curator." 
            subtitle="Access your secure vault of archival insights."
        >
            <header className="mb-10">
                <h2 className="text-3xl font-extrabold text-slate-900 dark:text-gray-100 tracking-tight">Sign in to your vault</h2>
                <p className="text-slate-500 dark:text-gray-400 mt-2 text-sm">Please enter your credentials to continue.</p>
            </header>

            <form onSubmit={submit} className="space-y-5">
                {/* Email Field */}
                <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-gray-400">Email Address</label>
                    <input 
                        type="email" 
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        className="w-full mt-1 p-4 bg-slate-50 dark:bg-gray-800 border-slate-200 dark:border-gray-700 dark:text-gray-200 rounded-lg focus:ring-2 focus:ring-[#003461] dark:focus:ring-blue-500" 
                        placeholder="name@organization.com"
                    />
                    {errors.email && <div className="text-red-500 text-xs mt-1">{errors.email}</div>}
                </div>

                {/* Password Field */}
                <div>
                    <div className="flex justify-between items-center">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-gray-400">Password</label>
                        <Link href={route('password.request')} className="text-[10px] uppercase font-bold text-[#003461] dark:text-blue-400 hover:underline">
                            Forgot?
                        </Link>
                    </div>
                    <input 
                        type="password" 
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        className="w-full mt-1 p-4 bg-slate-50 dark:bg-gray-800 border-slate-200 dark:border-gray-700 dark:text-gray-200 rounded-lg focus:ring-2 focus:ring-[#003461] dark:focus:ring-blue-500" 
                        placeholder="••••••••"
                    />
                    {errors.password && <div className="text-red-500 text-xs mt-1">{errors.password}</div>}
                </div>

                {/* Submit Button */}
                <button 
                    disabled={processing}
                    className="w-full py-4 bg-[#003461] dark:bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-900 dark:hover:bg-blue-700 transition-all flex justify-center items-center gap-2"
                >
                    Sign In
                </button>
            </form>

            <footer className="mt-8 text-center">
                <p className="text-sm text-slate-500 dark:text-gray-400">
                    New here? <Link href={route('register')} className="text-[#003461] dark:text-blue-400 font-bold">Create Profile</Link>
                </p>
            </footer>
        </AuthLayout>
    );
}