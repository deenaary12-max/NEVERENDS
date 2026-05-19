import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Smartphone, Download, Shield, Settings, Info, CheckCircle, Code } from 'lucide-react';

interface AndroidModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const AndroidModal: React.FC<AndroidModalProps> = ({ isOpen, onClose }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <motion.div 
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        className="bg-white dark:bg-dark-bg w-full max-w-sm rounded-[2.5rem] p-6 shadow-2xl overflow-y-auto max-h-[85vh] relative"
                    >
                        <button 
                            onClick={onClose}
                            className="absolute top-6 right-6 p-2 bg-slate-100 dark:bg-slate-800 rounded-2xl hover:bg-slate-200 transition-colors"
                        >
                            <X size={20} />
                        </button>

                        <div className="flex flex-col items-center text-center space-y-4 pt-4">
                            <div className="w-16 h-16 bg-brand-600 rounded-3xl flex items-center justify-center text-white shadow-xl shadow-brand-100 dark:shadow-none mb-2">
                                <Smartphone size={32} />
                            </div>
                            <h2 className="text-2xl font-black tracking-tight">Android App</h2>
                            <p className="text-slate-500 text-sm font-medium">NEVERENDS is now ready for your Android device via Capacitor.</p>
                        </div>

                        <div className="mt-8 space-y-6">
                            <section className="space-y-3">
                                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                    <Download size={14} className="text-brand-500" /> Professional Setup
                                </h3>
                                <div className="space-y-2">
                                    <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                                        <div className="flex items-center gap-3 mb-2">
                                            <Code className="text-brand-500" size={18} />
                                            <span className="font-bold text-sm">Download Source Code</span>
                                        </div>
                                        <p className="text-xs text-slate-500 leading-relaxed">Download the project ZIP from AI Studio Settings. The Android project folder is already included and configured.</p>
                                    </div>
                                    <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                                        <div className="flex items-center gap-3 mb-2">
                                            <Settings className="text-purple-500" size={18} />
                                            <span className="font-bold text-sm">Build Locally</span>
                                        </div>
                                        <p className="text-xs text-slate-500 leading-relaxed">Open the <code className="bg-slate-200 dark:bg-slate-700 px-1 rounded">android</code> folder in Android Studio. Build the signed APK using the Build menu.</p>
                                    </div>
                                </div>
                            </section>

                            <section className="space-y-3">
                                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                    <Shield size={14} className="text-green-500" /> Included Features
                                </h3>
                                <ul className="grid grid-cols-2 gap-2">
                                    <li className="flex items-center gap-2 p-2 bg-green-50 dark:bg-green-900/10 rounded-xl">
                                        <CheckCircle size={14} className="text-green-600" />
                                        <span className="text-[10px] font-bold text-green-700 dark:text-green-400">Push Notifs</span>
                                    </li>
                                    <li className="flex items-center gap-2 p-2 bg-green-50 dark:bg-green-900/10 rounded-xl">
                                        <CheckCircle size={14} className="text-green-600" />
                                        <span className="text-[10px] font-bold text-green-700 dark:text-green-400">Camera Access</span>
                                    </li>
                                    <li className="flex items-center gap-2 p-2 bg-green-50 dark:bg-green-900/10 rounded-xl">
                                        <CheckCircle size={14} className="text-green-600" />
                                        <span className="text-[10px] font-bold text-green-700 dark:text-green-400">Storage API</span>
                                    </li>
                                    <li className="flex items-center gap-2 p-2 bg-green-50 dark:bg-green-900/10 rounded-xl">
                                        <CheckCircle size={14} className="text-green-600" />
                                        <span className="text-[10px] font-bold text-green-700 dark:text-green-400">Vibrate API</span>
                                    </li>
                                </ul>
                            </section>

                            <div className="p-4 bg-brand-600 text-white rounded-3xl text-center space-y-2">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Quick Build Command</p>
                                <code className="block bg-brand-700/50 p-3 rounded-xl text-xs font-mono break-all">
                                    npm run cap:build:android
                                </code>
                            </div>
                        </div>

                        <div className="mt-8 flex gap-3">
                            <button 
                                onClick={onClose}
                                className="w-full py-4 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-[1.5rem] font-bold hover:bg-slate-200 transition-colors"
                            >
                                Close
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
