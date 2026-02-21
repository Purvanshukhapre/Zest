import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Ghost, Home, ArrowLeft } from 'lucide-react';

const NotFound = () => {
    return (
        <div className="min-h-[80vh] flex items-center justify-center px-6 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-500/10 blur-[120px] rounded-full" />

            <div className="text-center relative z-10 max-w-2xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", damping: 10 }}
                    className="mb-8"
                >
                    <Ghost className="w-32 h-32 text-pink-500 mx-auto mb-6 animate-bounce" />
                    <h1 className="text-[12rem] font-black text-white leading-none tracking-tighter italic select-none opacity-10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10">
                        404
                    </h1>
                </motion.div>

                <h2 className="text-5xl md:text-6xl font-black text-white uppercase italic tracking-tighter mb-6 leading-tight">
                    Lost in <span className="text-gradient">Paradise?</span>
                </h2>

                <p className="text-slate-400 text-lg md:text-xl font-medium mb-12 max-w-md mx-auto italic">
                    The page you are looking for seems to have vanished into the extraordinary void. Let's get you back to safety.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                    <Link to="/" className="btn-primary flex items-center gap-3 px-10 py-5 rounded-2xl group w-full sm:w-auto">
                        <Home className="w-5 h-5" />
                        <span className="font-black uppercase tracking-widest text-sm">Back to Home</span>
                    </Link>
                    <button
                        onClick={() => window.history.back()}
                        className="btn-secondary flex items-center gap-3 px-10 py-5 rounded-2xl group w-full sm:w-auto"
                    >
                        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        <span className="font-black uppercase tracking-widest text-sm text-white">Previous Page</span>
                    </button>
                </div>
            </div>

            {/* Decorative Grid */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-20"
                style={{
                    backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)',
                    backgroundSize: '40px 40px'
                }}
            />
        </div>
    );
};

export default NotFound;
