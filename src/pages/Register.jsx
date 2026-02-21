import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Building, UserCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('USER');
    const [isLoading, setIsLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        const result = await register(name, email, password, role);

        if (result.success) {
            toast.success(`Success! Welcome to Zest, ${name}`);
            navigate('/');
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
                    src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80"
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
                            <span className="text-primary font-dm font-semibold tracking-[0.3em] uppercase text-xs">Join Today</span>
                        </div>
                        <h2 className="font-playfair text-6xl font-bold text-white leading-[1.05] mb-8">
                            Become a<br />
                            <span className="text-primary">Partner</span>.
                        </h2>
                        <p className="text-white/50 text-lg max-w-sm mb-12 font-dm">
                            Join thousands of clients and organizers choosing Zest for their premium event experiences.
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

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="w-full max-w-md pb-12"
                >
                    <div className="mb-12">
                        <h3 className="font-playfair text-4xl font-bold text-secondary mb-2">Join Zest</h3>
                        <p className="text-gray-500 font-dm">Create your account to start managing events.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Role Selection */}
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <button
                                type="button"
                                onClick={() => setRole('USER')}
                                className={`flex items-center gap-3 p-4 rounded-xl border transition-all font-dm ${role === 'USER'
                                    ? 'border-primary bg-primary/10 text-secondary'
                                    : 'border-gray-200 bg-white text-gray-400'
                                    }`}
                            >
                                <UserCircle className="w-5 h-5" />
                                <span className="text-[10px] font-bold uppercase tracking-widest">Client</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setRole('ORGANIZER')}
                                className={`flex items-center gap-3 p-4 rounded-xl border transition-all font-dm ${role === 'ORGANIZER'
                                    ? 'border-primary bg-primary/10 text-secondary'
                                    : 'border-gray-200 bg-white text-gray-400'
                                    }`}
                            >
                                <Building className="w-5 h-5" />
                                <span className="text-[10px] font-bold uppercase tracking-widest">Organizer</span>
                            </button>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-dm font-bold text-gray-400 uppercase tracking-widest ml-4">Full Name</label>
                            <div className="relative group/input">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within/input:text-primary transition-colors" />
                                <input
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full bg-white border border-gray-200 rounded-xl py-4 pl-12 pr-4 text-secondary outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-dm"
                                    placeholder="John Doe"
                                />
                            </div>
                        </div>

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
                            <label className="text-[10px] font-dm font-bold text-gray-400 uppercase tracking-widest ml-4">Secure Password</label>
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
                            className="w-full btn-primary py-5 rounded-xl flex items-center justify-center gap-3 group mt-4"
                        >
                            {isLoading ? 'Creating Account...' : 'Get Started Now'}
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <p className="mt-12 text-center text-gray-500 text-sm font-dm">
                        Already have an account?{' '}
                        <Link to="/login" className="text-primary font-bold hover:underline">
                            Sign In
                        </Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default Register;
