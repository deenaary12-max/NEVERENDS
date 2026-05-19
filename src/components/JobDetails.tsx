import React, { useState } from 'react';
import { Job } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, Briefcase, IndianRupee, Clock, ChevronRight, Share2, Heart, ShieldCheck, Mail, Phone, Info, MessageSquare, PhoneCall } from 'lucide-react';
import { ApplicationForm } from './ApplicationForm';
import { useAuth } from './AuthContext';
import { translations } from '../services/i18n';

interface JobDetailsProps {
    job: Job;
    onClose: () => void;
}

export const JobDetails: React.FC<JobDetailsProps> = ({ job, onClose }) => {
    const { language } = useAuth();
    const t = translations[language];
    const [isApplying, setIsApplying] = useState(false);
    const [applied, setApplied] = useState(false);

    const handleWhatsApp = () => {
        const text = encodeURIComponent(`Hi, I'm interested in the ${job.title} position at ${job.company} posted on NEVERENDS.`);
        window.open(`https://wa.me/919000000000?text=${text}`, '_blank');
    };

    return (
        <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-40 bg-white dark:bg-dark-bg flex flex-col"
        >
            {/* Header */}
            <div className="p-4 flex items-center justify-between border-b dark:border-slate-800 bg-white dark:bg-dark-surface sticky top-0 z-10">
                <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                    <ChevronRight className="rotate-180" size={24} />
                </button>
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">{t.job_details}</h2>
                <div className="flex gap-2">
                    <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                        <Share2 size={20} className="text-slate-500" />
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto">
                {/* Hero Section */}
                <div className="bg-slate-50 dark:bg-slate-900 p-6 pb-12 rounded-b-[3rem]">
                    <div className="w-16 h-16 bg-white dark:bg-dark-surface rounded-2xl shadow-sm flex items-center justify-center mb-4 overflow-hidden border dark:border-slate-700">
                         <img src={`https://logo.clearbit.com/${job.company.toLowerCase().replace(/\s+/g, '')}.com?size=64`} 
                              onError={(e) => { (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${job.company}` }}
                              alt={job.company} 
                         />
                    </div>
                    <h2 className="text-2xl font-bold mb-1">{job.title}</h2>
                    <p className="text-brand-600 dark:text-brand-400 font-bold mb-6">{job.company}</p>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white dark:bg-dark-surface p-3 rounded-2xl flex items-center gap-3 shadow-sm border border-slate-100 dark:border-slate-800">
                             <div className="bg-brand-100 dark:bg-brand-900/30 p-2 rounded-xl text-brand-600 dark:text-brand-400">
                                <IndianRupee size={16} />
                             </div>
                             <div>
                                <p className="text-[10px] text-slate-400 font-bold uppercase">{t.salary}</p>
                                <p className="text-xs font-bold truncate">{job.salary}</p>
                             </div>
                        </div>
                        <div className="bg-white dark:bg-dark-surface p-3 rounded-2xl flex items-center gap-3 shadow-sm border border-slate-100 dark:border-slate-800">
                             <div className="bg-slate-100 dark:bg-slate-800 p-2 rounded-xl text-slate-600 dark:text-slate-400">
                                <MapPin size={16} />
                             </div>
                             <div>
                                <p className="text-[10px] text-slate-400 font-bold uppercase">{t.location}</p>
                                <p className="text-xs font-bold truncate">{job.location}</p>
                             </div>
                        </div>
                   </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-8 -mt-6">
                    <section className="space-y-3">
                        <h3 className="font-bold flex items-center gap-2">
                            <Info className="text-brand-500" size={18} />
                            {t.about_company}
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                            {job.description}
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h3 className="font-bold flex items-center gap-2">
                            <Briefcase className="text-brand-500" size={18} />
                            {t.requirements}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {job.skills.map(skill => (
                                <span key={skill} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-medium rounded-full">
                                    {skill}
                                </span>
                            ))}
                        </div>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                            <strong>Qualification:</strong> {job.qualification}
                        </p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            <strong>{t.experience}:</strong> {job.experience}
                        </p>
                    </section>

                    <section className="space-y-3">
                        <h3 className="font-bold flex items-center gap-2">
                            <Mail className="text-brand-500" size={18} />
                            {t.contact_us}
                        </h3>
                        <div className="bg-brand-50 dark:bg-brand-900/10 p-4 rounded-2xl border border-brand-100 dark:border-brand-900/30 space-y-3">
                            <p className="text-sm text-brand-600 dark:text-brand-400 flex items-center gap-2">
                                <Mail size={14} /> {job.contact}
                            </p>
                             <p className="text-sm text-brand-600 dark:text-brand-400 flex items-center gap-2">
                                <Phone size={14} /> +91 90000 00000
                            </p>
                            <button 
                                onClick={handleWhatsApp}
                                className="w-full bg-green-500 text-white py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-green-100 dark:shadow-none"
                            >
                                <MessageSquare size={14} /> WhatsApp HR Directly
                            </button>
                        </div>
                    </section>
                </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-6 border-t dark:border-slate-800 bg-white dark:bg-dark-surface flex gap-4">
                <button className="p-4 bg-slate-100 dark:bg-slate-800 rounded-2xl">
                    <Heart size={24} className="text-slate-400" />
                </button>
                {applied ? (
                    <div className="flex-1 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-2xl flex items-center justify-center font-bold">
                        Sent!
                    </div>
                ) : (
                    <button 
                        onClick={() => setIsApplying(true)}
                        className="flex-1 bg-brand-600 text-white rounded-2xl font-bold text-lg hover:bg-brand-700 transition-colors shadow-lg shadow-brand-200"
                    >
                        {t.apply_now}
                    </button>
                )}
            </div>

            <AnimatePresence>
                {isApplying && (
                    <ApplicationForm 
                        job={job} 
                        onClose={() => setIsApplying(false)} 
                        onSuccess={() => {
                            setIsApplying(false);
                            setApplied(true);
                        }}
                    />
                )}
            </AnimatePresence>
        </motion.div>
    );
};
