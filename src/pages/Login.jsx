import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, Github, Chrome } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        const result = await login(email, password);

        if (result.success) {
            toast.success('Welcome back to Zest!');
            // Check the role from the result or current user state
            const currentUser = JSON.parse(localStorage.getItem('zest_user'));
            if (currentUser?.role === 'ADMIN') {
                navigate('/admin');
            } else {
                navigate('/');
            }
        } else {
            toast.error(result.message);
        }
        setIsLoading(false);
    };

    return (
        <div className="min-h-screen flex items-stretch bg-white">
            {/* Left Side: Visuals */}
            <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-secondary">
                <img
                    src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80"
                    alt="Event background"
                    className="absolute inset-0 w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/60 to-transparent" />

                <div className="relative z-10 p-20 flex flex-col justify-between h-full">
                    <Link to="/" className="flex items-center gap-3">
                        <span className="text-2xl font-playfair font-bold text-white">ZEST<span className="text-primary">.</span></span>
                    </Link>

                    <div>
                        <div className="flex items-center gap-2 mb-6">
                            <span className="w-12 h-0.5 bg-primary" />
                            <span className="text-primary font-dm font-semibold tracking-[0.3em] uppercase text-xs">Member Login</span>
                        </div>
                        <h2 className="font-playfair text-6xl font-bold text-white leading-[1.05] mb-8">
                            Welcome<br />
                            <span className="text-primary">Back</span>.
                        </h2>
                        <p className="text-white/50 text-lg max-w-sm mb-12 font-dm">
                            Access your exclusive dashboard and manage your extraordinary event rentals with ease.
                        </p>
                    </div>

                    <div className="flex items-center gap-4 text-white/30 text-xs font-dm font-medium uppercase tracking-widest">
                        <span>© 2026 Zest Events Rental</span>
                        <span className="w-1 h-1 rounded-full bg-white/20" />
                        <span>Premium Experience</span>
                    </div>
                </div>
            </div>

            {/* Right Side: Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-20 relative bg-cream">
                <div className="absolute top-1/4 right-0 w-64 h-64 bg-primary/5 blur-[100px] rounded-full" />
                <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-accent/5 blur-[100px] rounded-full" />

                <div className="w-full max-w-md">
                    <div className="mb-12">
                        <h3 className="font-playfair text-4xl font-bold text-secondary mb-2">Welcome Back</h3>
                        <p className="text-gray-500 font-dm">Enter your credentials to continue your journey.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-dm font-bold text-gray-400 uppercase tracking-widest ml-4">Email Address</label>
                            <div className="relative group/input">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within/input:text-primary transition-colors" />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-white border border-gray-200 rounded-xl py-4 pl-12 pr-4 text-secondary outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-dm"
                                    placeholder="name@example.com"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center px-4">
                                <label className="text-[10px] font-dm font-bold text-gray-400 uppercase tracking-widest">Password</label>
                                <a href="#" className="text-[10px] font-dm font-bold text-primary uppercase tracking-widest hover:underline">Forgot?</a>
                            </div>
                            <div className="relative group/input">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within/input:text-primary transition-colors" />
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-white border border-gray-200 rounded-xl py-4 pl-12 pr-4 text-secondary outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-dm"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full btn-primary py-5 rounded-xl flex items-center justify-center gap-3 group"
                        >
                            {isLoading ? 'Authenticating...' : 'Sign In'}
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <div className="mt-12 text-center">
                        <p className="text-gray-400 text-sm font-dm mb-6">Or continue with</p>
                        <div className="grid grid-cols-2 gap-4">
                            <button className="flex items-center justify-center gap-3 py-4 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition-colors text-xs font-dm font-bold uppercase tracking-widest text-secondary">
                                <Chrome className="w-4 h-4" /> Google
                            </button>
                            <button className="flex items-center justify-center gap-3 py-4 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition-colors text-xs font-dm font-bold uppercase tracking-widest text-secondary">
                                <Github className="w-4 h-4" /> GitHub
                            </button>
                        </div>
                    </div>

                    <p className="mt-12 text-center text-gray-500 text-sm font-dm">
                        New to Zest?{' '}
                        <Link to="/register" className="text-primary font-bold hover:underline">
                            Create Account
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
