'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import {
    LogIn,
    UserPlus,
    Mail,
    Lock,
    ChevronRight,
    ShieldCheck,
    Zap,
    Layout
} from 'lucide-react';

export default function Home() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login, register } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const result = isLogin
            ? await login({ email, password })
            : await register({ email, password });

        if (!result.success) {
            setError(result.error);
            setLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row items-center justify-between gap-16 min-h-[80vh]">
            {/* Hero Section */}
            <div className="flex-1 space-y-8 animate-fade-in">
                <div className="space-y-4">
                    <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900">
                        Organize your <br />
                        <span className="text-indigo-600">Digital Life</span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-lg leading-relaxed">
                        A minimalist, powerful hub for all your personal notes and web bookmarks.
                        Stay organized, stay focused.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {[
                        { icon: ShieldCheck, title: 'Private', color: 'bg-blue-50 text-blue-600' },
                        { icon: Zap, title: 'Fast', color: 'bg-amber-50 text-amber-600' },
                        { icon: Layout, title: 'Clean', color: 'bg-emerald-50 text-emerald-600' }
                    ].map((feature, i) => (
                        <div key={i} className="flex flex-col items-center gap-2 p-4 glass-card rounded-2xl">
                            <div className={`p-3 rounded-xl ${feature.color}`}>
                                <feature.icon size={24} />
                            </div>
                            <span className="font-semibold text-slate-700">{feature.title}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Auth Section */}
            <div className="w-full max-w-md animate-fade-in" style={{ animationDelay: '0.1s' }}>
                <div className="glass-card bg-white p-8 rounded-3xl shadow-2xl border border-slate-100">
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-slate-800">
                            {isLogin ? 'Welcome back' : 'Create account'}
                        </h2>
                        <p className="text-slate-500 mt-1">
                            {isLogin ? 'Enter your details to sign in' : 'Start organizing today'}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700 ml-1">Email Address</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                                    <Mail size={18} />
                                </div>
                                <input
                                    type="email"
                                    required
                                    className="input-field pl-10"
                                    placeholder="name@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700 ml-1">Password</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                                    <Lock size={18} />
                                </div>
                                <input
                                    type="password"
                                    required
                                    className="input-field pl-10"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        {error && (
                            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm font-medium animate-shake">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full py-3 flex items-center justify-center gap-2 disabled:opacity-70"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            ) : (
                                <>
                                    {isLogin ? 'Sign In' : 'Sign Up'}
                                    <ChevronRight size={18} />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                        <button
                            onClick={() => {
                                setIsLogin(!isLogin);
                                setError('');
                            }}
                            className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
                        >
                            {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
