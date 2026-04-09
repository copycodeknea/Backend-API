import AuthLayout from '@/Layouts/GuestLayout';
import { useForm, Link } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        terms: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('register'));
    };

    return (
        <AuthLayout title="Step into your curated legacy." subtitle="Join a secure ecosystem for archival knowledge.">
            <header className="mb-10">
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Create your profile</h2>
                <p className="text-slate-500 mt-2 text-sm">Welcome to the sanctuary of shared knowledge.</p>
            </header>

            <form onSubmit={submit} className="space-y-5">
                <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Full Name</label>
                    <input 
                        type="text" 
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        className="w-full mt-1 p-4 bg-slate-50 border-slate-200 rounded-lg focus:ring-2 focus:ring-[#003461]" 
                    />
                    {errors.name && <div className="text-red-500 text-xs mt-1">{errors.name}</div>}
                </div>

                <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Email Address</label>
                    <input 
                        type="email" 
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        className="w-full mt-1 p-4 bg-slate-50 border-slate-200 rounded-lg focus:ring-2 focus:ring-[#003461]" 
                    />
                    {errors.email && <div className="text-red-500 text-xs mt-1">{errors.email}</div>}
                </div>

                <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Password</label>
                    <input 
                        type="password" 
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        className="w-full mt-1 p-4 bg-slate-50 border-slate-200 rounded-lg focus:ring-2 focus:ring-[#003461]" 
                    />
                </div>

                <button 
                    disabled={processing}
                    className="w-full py-4 bg-[#003461] text-white font-bold rounded-lg hover:bg-blue-900 transition-all"
                >
                    Sign Up
                </button>
            </form>

            <footer className="mt-8 text-center">
                <p className="text-sm text-slate-500">
                    Already have an account? <Link href={route('login')} className="text-[#003461] font-bold">Sign In</Link>
                </p>
            </footer>
        </AuthLayout>
    );
}