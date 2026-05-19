import React, { useState, useEffect } from 'react';
import { collection, query, getDocs, addDoc, serverTimestamp, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../services/firebase';
import { Job, JobApplication } from '../types';
import { Plus, Trash2, Users, FileText, Download, Briefcase, Search, X, ChevronRight, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from './AuthContext';
import { translations } from '../services/i18n';

export const AdminPanel: React.FC = () => {
    const { language } = useAuth();
    const t = translations[language];
    const [view, setView] = useState<'jobs' | 'applicants'>('jobs');
    const [jobs, setJobs] = useState<Job[]>([]);
    const [applicants, setApplicants] = useState<JobApplication[]>([]);
    const [loading, setLoading] = useState(true);
    const [isAddingJob, setIsAddingJob] = useState(false);
    const [newJob, setNewJob] = useState({
        title: '',
        company: '',
        location: '',
        salary: '',
        category: 'IT' as const,
        description: '',
    });

    useEffect(() => {
        loadData();
    }, [view]);

    const loadData = async () => {
        setLoading(true);
        if (view === 'jobs') {
            const snap = await getDocs(collection(db, 'jobs'));
            setJobs(snap.docs.map(d => ({ id: d.id, ...d.data() })) as Job[]);
        } else {
            const snap = await getDocs(collection(db, 'applications'));
            setApplicants(snap.docs.map(d => ({ id: d.id, ...d.data() })) as JobApplication[]);
        }
        setLoading(false);
    };

    const handleDeleteJob = async (id: string) => {
        if (confirm('Are you sure you want to delete this job?')) {
            await deleteDoc(doc(db, 'jobs', id));
            loadData();
        }
    };

    const handleAddJob = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        await addDoc(collection(db, 'jobs'), {
            ...newJob,
            experience: '0-5 Years',
            skills: ['General'],
            qualification: 'Any Graduate',
            contact: 'admin@neverends.com',
            createdAt: new Date().toISOString()
        });
        setIsAddingJob(false);
        loadData();
    };

    return (
        <div className="flex-1 flex flex-col bg-slate-50 dark:bg-dark-bg overflow-hidden relative">
            <div className="p-4 bg-white dark:bg-dark-surface border-b dark:border-slate-800 flex gap-2">
                <button 
                    onClick={() => setView('jobs')}
                    className={`flex-1 py-2 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${view === 'jobs' ? 'bg-brand-600 text-white shadow-lg shadow-brand-100 dark:shadow-none' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'}`}
                >
                    <Briefcase size={16} /> Manage Jobs
                </button>
                <button 
                    onClick={() => setView('applicants')}
                    className={`flex-1 py-2 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${view === 'applicants' ? 'bg-brand-600 text-white shadow-lg shadow-brand-100 dark:shadow-none' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'}`}
                >
                    <Users size={16} /> Applicants
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {view === 'jobs' ? (
                    <>
                        <button 
                            onClick={() => setIsAddingJob(true)}
                            className="w-full py-4 bg-white dark:bg-dark-surface border-2 border-dashed border-brand-200 dark:border-brand-900/30 text-brand-600 dark:text-brand-400 font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-brand-50 dark:hover:bg-brand-900/10 transition-colors"
                        >
                            <Plus size={20} /> Post New Job
                        </button>
                        {loading ? (
                            <div className="animate-pulse space-y-4">
                                {[1, 2, 3].map(i => <div key={i} className="h-24 bg-slate-200 dark:bg-slate-800 rounded-2xl" />)}
                            </div>
                        ) : (
                            jobs.map(job => (
                                <div key={job.id} className="bg-white dark:bg-dark-surface p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                                    <div>
                                        <h4 className="font-bold text-slate-800 dark:text-slate-200">{job.title}</h4>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">{job.company} • {job.category}</p>
                                    </div>
                                    <button onClick={() => handleDeleteJob(job.id)} className="p-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-colors">
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            ))
                        )}
                    </>
                ) : (
                    <>
                        {loading ? (
                             <div className="animate-pulse space-y-4">
                                {[1, 2, 3].map(i => <div key={i} className="h-32 bg-slate-200 dark:bg-slate-800 rounded-2xl" />)}
                             </div>
                        ) : applicants.length > 0 ? (
                            applicants.map(app => (
                                <div key={app.id} className="bg-white dark:bg-dark-surface p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center font-bold text-slate-500">
                                                {app.fullName.charAt(0)}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-slate-800 dark:text-slate-200">{app.fullName}</h4>
                                                <p className="text-[10px] text-slate-400 font-bold uppercase truncate max-w-[150px]">Job: {app.jobTitle || app.jobId}</p>
                                            </div>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${app.status === 'pending' ? 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600' : 'bg-green-50 dark:bg-green-900/20 text-green-600'}`}>
                                            {app.status}
                                        </span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                        <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-[10px] font-medium truncate dark:text-slate-300">📧 {app.email}</div>
                                        <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-[10px] font-medium dark:text-slate-300">📱 {app.mobile}</div>
                                    </div>
                                    <div className="flex gap-2 pt-2">
                                        <button 
                                            onClick={() => app.resumeUrl && window.open(app.resumeUrl, '_blank')}
                                            disabled={!app.resumeUrl}
                                            className="flex-1 py-3 bg-brand-600 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 disabled:opacity-50"
                                        >
                                            <Download size={14} /> Resume
                                        </button>
                                        <button className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-xl text-xs font-bold flex items-center justify-center gap-2">
                                            <FileText size={14} /> Details
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-12 opacity-50">
                                <Users size={48} className="mx-auto mb-4" />
                                <p className="font-bold">No applications yet.</p>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Add Job Modal */}
            <AnimatePresence>
                {isAddingJob && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                        <motion.div 
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white dark:bg-dark-bg w-full max-w-sm rounded-[2rem] p-6 shadow-2xl"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-extrabold">Post Job</h3>
                                <button onClick={() => setIsAddingJob(false)} className="p-2 bg-slate-50 dark:bg-slate-800 rounded-xl"><X size={20}/></button>
                            </div>
                            <form onSubmit={handleAddJob} className="space-y-4">
                                <input placeholder="Title" required className="w-full p-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-sm border-none outline-none" onChange={e => setNewJob({...newJob, title: e.target.value})} />
                                <input placeholder="Company" required className="w-full p-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-sm border-none outline-none" onChange={e => setNewJob({...newJob, company: e.target.value})} />
                                <input placeholder="Location" required className="w-full p-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-sm border-none outline-none" onChange={e => setNewJob({...newJob, location: e.target.value})} />
                                <input placeholder="Salary" className="w-full p-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-sm border-none outline-none" onChange={e => setNewJob({...newJob, salary: e.target.value})} />
                                <select className="w-full p-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-sm border-none outline-none" onChange={e => setNewJob({...newJob, category: e.target.value as any})}>
                                    <option value="IT">IT</option>
                                    <option value="Government">Government</option>
                                    <option value="Private">Private</option>
                                    <option value="WFH">WFH</option>
                                </select>
                                <button className="w-full py-4 bg-brand-600 text-white rounded-xl font-bold shadow-lg shadow-brand-100 dark:shadow-none hover:bg-brand-700 transition-colors">Create Posting</button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};
