import React, { useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { Login } from './Login';
import { JobBoard } from './JobBoard';
import { AdminPanel } from './AdminPanel';
import { AndroidModal } from './AndroidModal';
import { Briefcase, Search, User as UserIcon, Home, Bell, Bookmark, Settings, LogOut, LayoutDashboard, Moon, Sun, Globe, Smartphone } from 'lucide-react';
import { cn } from '../lib/utils';
import { signOut } from '../services/firebase';
import { translations } from '../services/i18n';

export const MainLayout: React.FC = () => {
    const { user, account, loading, language, setLanguage } = useAuth();
    const t = translations[language];
    const [activeTab, setActiveTab] = useState<'home' | 'applications' | 'saved' | 'profile' | 'admin'>('home');
    const [isDark, setIsDark] = useState(false);
    const [isAndroidModalOpen, setIsAndroidModalOpen] = useState(false);

    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);

    const requestNotificationPermission = () => {
        if ("Notification" in window) {
            Notification.requestPermission().then(permission => {
                if (permission === "granted") {
                    console.log("Notification permission granted.");
                    alert("Push Notifications enabled for NEVERENDS!");
                }
            });
        } else {
            alert("This browser does not support desktop notifications.");
        }
    };

    const ProfileContent = () => (
        <div className="p-6 space-y-8 h-full bg-slate-50 dark:bg-dark-bg">
            <div className="flex flex-col items-center text-center space-y-2">
                    <div className="relative">
                    <img src={user?.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.uid}`} className="w-24 h-24 rounded-3xl border-4 border-white dark:border-slate-800 shadow-xl" alt="Avatar" />
                    <div className="absolute -bottom-2 -right-2 bg-green-500 w-8 h-8 rounded-full border-4 border-white dark:border-slate-800" />
                    </div>
                    <h3 className="text-xl font-extrabold">{user?.displayName}</h3>
                    <p className="text-slate-500 font-medium">{user?.email}</p>
                    <button className="text-xs font-bold px-4 py-1.5 bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 rounded-full uppercase tracking-wider">Candidate Profile</button>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <button 
                    onClick={() => setIsDark(!isDark)}
                    className="flex flex-col items-center gap-2 p-4 bg-white dark:bg-dark-surface rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800"
                >
                    {isDark ? <Sun className="text-yellow-500" /> : <Moon className="text-slate-400" />}
                    <span className="text-[10px] font-bold uppercase tracking-widest">{isDark ? 'Light' : 'Dark'} Mode</span>
                </button>
                <div className="flex flex-col items-center gap-2 p-4 bg-white dark:bg-dark-surface rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 relative group">
                    <Globe size={24} className="text-brand-500" />
                    <select 
                        value={language}
                        onChange={(e) => setLanguage(e.target.value as any)}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                    >
                        <option value="en">English</option>
                        <option value="ta">Tamil</option>
                        <option value="hi">Hindi</option>
                    </select>
                    <span className="text-[10px] font-bold uppercase tracking-widest">{language === 'en' ? 'English' : language === 'ta' ? 'Tamil' : 'Hindi'}</span>
                </div>
            </div>

            <div className="space-y-4">
                <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest px-2">Menu</h4>
                <div className="bg-white dark:bg-dark-surface rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 divide-y dark:divide-slate-800">
                    <div className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer rounded-t-3xl">
                        <div className="flex items-center gap-3">
                            <Settings className="text-slate-400" size={20} />
                            <span className="font-bold text-slate-700 dark:text-slate-200">Account Settings</span>
                        </div>
                    </div>
                    <div className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer" onClick={() => setIsAndroidModalOpen(true)}>
                        <div className="flex items-center gap-3">
                            <Smartphone className="text-slate-400" size={20} />
                            <span className="font-bold text-slate-700 dark:text-slate-200">Android App</span>
                        </div>
                    </div>
                    <div className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer" onClick={requestNotificationPermission}>
                        <div className="flex items-center gap-3">
                            <Bell className="text-slate-400" size={20} />
                            <span className="font-bold text-slate-700 dark:text-slate-200">Enable Notifications</span>
                        </div>
                    </div>
                    <div className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer">
                        <Bookmark className="text-slate-400" size={20} />
                        <span className="font-bold text-slate-700 dark:text-slate-200">{t.saved}</span>
                    </div>
                    {account?.role === 'admin' && (
                            <div onClick={() => setActiveTab('admin')} className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer text-brand-600">
                            <div className="flex items-center gap-3">
                                <LayoutDashboard size={20} />
                                <span className="font-bold">Admin Dashboard</span>
                            </div>
                        </div>
                    )}
                    <div onClick={() => signOut()} className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer text-red-500 rounded-b-3xl">
                        <div className="flex items-center gap-3">
                            <LogOut size={20} />
                            <span className="font-bold">{t.sign_out}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    if (loading) {
        return (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center space-y-4">
                <div className="w-16 h-16 bg-brand-600 rounded-3xl flex items-center justify-center animate-bounce shadow-xl shadow-brand-100 text-white">
                    <Briefcase size={32} />
                </div>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Loading NEVERENDS...</p>
            </div>
        );
    }

    if (!user) {
        return <Login />;
    }

    return (
        <div className="min-h-screen bg-slate-100 dark:bg-dark-bg flex flex-col max-w-md mx-auto shadow-2xl relative overflow-hidden bg-white font-sans">
            {/* Professional Header */}
            <header className="p-4 flex items-center justify-between z-10 border-b border-slate-100 dark:border-slate-800 bg-white/80 dark:bg-dark-surface/80 backdrop-blur-md sticky top-0">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-100">
                        <Briefcase size={20} />
                    </div>
                    <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">NEVERENDS</h1>
                </div>
                <div className="flex items-center gap-3">
                    <button className="relative p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full">
                        <Bell size={22} />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-800" />
                    </button>
                    <button onClick={() => setActiveTab('profile')} className="w-10 h-10 rounded-full border-2 border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm active:scale-95 transition-transform">
                        <img src={user.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.uid}`} alt="Profile" />
                    </button>
                </div>
            </header>

            {/* Content Area */}
            <main className="flex-1 flex flex-col min-h-0 bg-transparent overflow-hidden">
                {activeTab === 'home' && <JobBoard />}
                {activeTab === 'applications' && (
                    <div className="flex-1 flex flex-col items-center justify-center p-12 text-center space-y-4 bg-slate-50 dark:bg-dark-bg">
                         <div className="w-20 h-20 bg-white dark:bg-dark-surface rounded-3xl flex items-center justify-center shadow-xl shadow-slate-100 dark:shadow-none text-slate-300 dark:text-slate-600">
                            <Briefcase size={32} />
                         </div>
                         <h2 className="text-xl font-bold">No Applications</h2>
                         <p className="text-sm text-slate-500">Your submitted job applications will appear here once you apply.</p>
                         <button onClick={() => setActiveTab('home')} className="px-6 py-2 bg-brand-600 text-white rounded-xl font-bold">Find Jobs</button>
                    </div>
                )}
                {activeTab === 'profile' && <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-dark-bg">
                    <ProfileContent />
                </div>}
                {activeTab === 'admin' && <AdminPanel />}
            </main>

            {/* Professional Navigation Bar */}
            <nav className="h-20 bg-white/90 dark:bg-dark-surface/90 backdrop-blur-md border-t border-slate-100 dark:border-slate-800 flex items-center justify-around z-20 sticky bottom-0 px-2">
                <NavButton 
                    active={activeTab === 'home'} 
                    onClick={() => setActiveTab('home')}
                    icon={<Home />}
                    label={t.home}
                />
                <NavButton 
                    active={activeTab === 'applications'} 
                    onClick={() => setActiveTab('applications')}
                    icon={<Briefcase />}
                    label={t.applies}
                />
                <NavButton 
                    active={activeTab === 'saved'} 
                    onClick={() => setActiveTab('saved')}
                    icon={<Bookmark />}
                    label={t.saved}
                />
                <NavButton 
                    active={activeTab === 'profile'} 
                    onClick={() => setActiveTab('profile')}
                    icon={<UserIcon />}
                    label={t.profile}
                />
            </nav>

            <AndroidModal isOpen={isAndroidModalOpen} onClose={() => setIsAndroidModalOpen(false)} />
        </div>
    );
};

interface NavButtonProps {
    active: boolean;
    onClick: () => void;
    icon: React.ReactNode;
    label: string;
}

const NavButton: React.FC<NavButtonProps> = ({ active, onClick, icon, label }) => (
    <button 
        onClick={onClick}
        className={cn(
            "flex flex-col items-center gap-1.5 transition-all p-2 rounded-2xl",
            active ? "text-brand-600 bg-brand-50/50" : "text-slate-400 hover:text-brand-400"
        )}
    >
        {React.cloneElement(icon as React.ReactElement, { 
            className: cn("w-6 h-6", active && "fill-brand-600/10") 
        })}
        <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
    </button>
);
