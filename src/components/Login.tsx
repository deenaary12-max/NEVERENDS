import React from 'react';
import { Briefcase, Mail, Phone, Lock, Sparkles, ChevronRight, Github } from 'lucide-react';
import { signInWithGoogle } from '../services/firebase';
import { motion } from 'motion/react';
import { useAuth } from './AuthContext';
import { translations } from '../services/i18n';
import { cn } from '../lib/utils';

export const Login: React.FC = () => {
    const { language, setLanguage } = useAuth();
    const t = translations[language];

    const handleEmailLogin = (e: React.FormEvent) => {
        e.preventDefault();
        signInWithGoogle();
    };

    return (
        <div className="min-h-screen bg-white dark:bg-dark-bg flex flex-col font-sans max-w-md mx-auto shadow-2xl relative overflow-hidden transition-colors">
            {/* Background Decorative Circles */}
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-brand-50 dark:bg-brand-900/10 rounded-full opacity-50 blur-3xl z-0" />
            <div className="absolute top-1/2 -right-20 w-96 h-96 bg-brand-100 dark:bg-brand-900/20 rounded-full opacity-30 blur-3xl z-0" />

            {/* Language Switcher on Login */}
            <div className="absolute top-6 right-6 z-20 flex gap-2">
                <button onClick={() => setLanguage('en')} className={cn("px-2 py-1 text-[10px] font-bold rounded-lg border", language === 'en' ? "bg-brand-600 text-white border-brand-600" : "bg-white text-slate-400 border-slate-100")}>EN</button>
                <button onClick={() => setLanguage('ta')} className={cn("px-2 py-1 text-[10px] font-bold rounded-lg border", language === 'ta' ? "bg-brand-600 text-white border-brand-600" : "bg-white text-slate-400 border-slate-100")}>தமிழ்</button>
                <button onClick={() => setLanguage('hi')} className={cn("px-2 py-1 text-[10px] font-bold rounded-lg border", language === 'hi' ? "bg-brand-600 text-white border-brand-600" : "bg-white text-slate-400 border-slate-100")}>हिन्दी</button>
            </div>

            <div className="flex-1 flex flex-col p-8 pt-20 z-10">
                <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="mb-12"
                >
                    <div className="w-16 h-16 bg-brand-600 rounded-3xl flex items-center justify-center shadow-xl shadow-brand-200 mb-6">
                        <Briefcase className="text-white" size={32} />
                    </div>
                    <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-2">
                        NEVERENDS
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium">{t.welcome}</p>
                </motion.div>

                {/* Login Tabs Simulation */}
                <div className="bg-slate-50 dark:bg-slate-800 p-1 rounded-2xl flex mb-8 border dark:border-slate-700">
                    <button className="flex-1 py-3 text-sm font-bold bg-white dark:bg-dark-surface text-brand-600 rounded-xl shadow-sm">Email/Mobile</button>
                    <button className="flex-1 py-3 text-sm font-bold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">Enterprise</button>
                </div>

                <form onSubmit={handleEmailLogin} className="space-y-4">
                    <div className="space-y-1">
                        <label className="text-xs font-extrabold text-slate-600 dark:text-slate-400 uppercase tracking-widest pl-1">Email or Mobile</label>
                        <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl focus-within:bg-white dark:focus-within:bg-dark-surface focus-within:ring-2 focus-within:ring-brand-500 transition-all">
                             <Mail size={20} className="text-slate-400" />
                             <input type="text" placeholder="name@company.com" className="bg-transparent outline-none flex-1 text-sm font-medium dark:text-white" />
                        </div>
                    </div>
                    
                    <div className="space-y-1">
                        <div className="flex justify-between items-center px-1">
                            <label className="text-xs font-extrabold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Password</label>
                            <button type="button" className="text-xs font-bold text-brand-600 dark:text-brand-400">Forgot?</button>
                        </div>
                        <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl focus-within:bg-white dark:focus-within:bg-dark-surface focus-within:ring-2 focus-within:ring-brand-500 transition-all">
                             <Lock size={20} className="text-slate-400" />
                             <input type="password" placeholder="••••••••" className="bg-transparent outline-none flex-1 text-sm font-medium dark:text-white" />
                        </div>
                    </div>

                    <button className="w-full bg-brand-600 text-white font-bold py-4 rounded-2xl shadow-xl shadow-brand-200 dark:shadow-none mt-4 hover:bg-brand-700 transition-colors flex items-center justify-center gap-2 group">
                        Sign In <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>

                <div className="my-8 flex items-center gap-4">
                    <div className="flex-1 h-px bg-slate-100 dark:bg-slate-800" />
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Or login with</span>
                    <div className="flex-1 h-px bg-slate-100 dark:bg-slate-800" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <button 
                        onClick={signInWithGoogle}
                        className="flex items-center justify-center gap-2 p-4 bg-white dark:bg-dark-surface border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors font-bold text-sm dark:text-white"
                    >
                         <img src="https://www.google.com/favicon.ico" alt="Google" className="w-4 h-4" /> Google
                    </button>
                    <button 
                        className="flex items-center justify-center gap-2 p-4 bg-white dark:bg-dark-surface border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors font-bold text-sm dark:text-white"
                    >
                         <Phone size={18} className="text-green-600" /> Mobile OTP
                    </button>
                </div>
            </div>

            <div className="p-8 text-center bg-slate-50 dark:bg-dark-surface/50 border-t border-slate-100 dark:border-slate-800">
                <p className="text-sm text-slate-500 font-medium">New to NEVERENDS? <button className="text-brand-600 dark:text-brand-400 font-bold">Register Now</button></p>
            </div>
        </div>
    );
};
