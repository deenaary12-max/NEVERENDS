import React, { useState, useEffect } from 'react';
import { Job, JobCategory } from '../types';
import { fetchJobsByCategory } from '../services/jobService';
import { JobCard } from './JobCard';
import { JobDetails } from './JobDetails';
import { Search, Filter, Briefcase, Globe, Landmark, Clock, UserCheck, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { useAuth } from './AuthContext';
import { translations } from '../services/i18n';

export const JobBoard: React.FC = () => {
    const { language } = useAuth();
    const t = translations[language];
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState<JobCategory | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);

    const categories: { label: JobCategory; icon: React.ReactNode }[] = [
        { label: 'IT', icon: <Globe size={18} /> },
        { label: 'Government', icon: <Landmark size={18} /> },
        { label: 'Private', icon: <Briefcase size={18} /> },
        { label: 'WFH', icon: <Star size={18} /> },
        { label: 'Part Time', icon: <Clock size={18} /> },
        { label: 'Fresher', icon: <UserCheck size={18} /> },
    ];

    useEffect(() => {
        loadJobs();
    }, [activeCategory]);

    const loadJobs = async () => {
        setLoading(true);
        const data = await fetchJobsByCategory(activeCategory);
        setJobs(data);
        setLoading(false);
    };

    const filteredJobs = jobs.filter(j => 
        j.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        j.company.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex-1 flex flex-col min-h-0 bg-slate-50 dark:bg-dark-bg">
            {/* Search Section */}
            <div className="bg-white dark:bg-dark-surface p-4 border-b border-slate-100 dark:border-slate-800 shadow-sm z-10">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                        type="text"
                        placeholder={t.search_placeholder}
                        className="w-full pl-10 pr-10 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-brand-500 dark:text-white transition-all outline-none"
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                    />
                    <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                        <Filter size={18} />
                    </button>
                </div>
            </div>

            {/* Categories Scroll */}
            <div className="p-4 bg-white dark:bg-dark-surface border-b border-slate-100 dark:border-slate-800">
                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                    <button 
                        onClick={() => setActiveCategory(null)}
                        className={cn(
                            "flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all",
                            activeCategory === null ? "bg-brand-600 text-white shadow-md shadow-brand-100" : "bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100"
                        )}
                    >
                        {t.all_jobs}
                    </button>
                    {categories.map(cat => (
                        <button 
                            key={cat.label}
                            onClick={() => setActiveCategory(cat.label)}
                            className={cn(
                                "flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all",
                                activeCategory === cat.label ? "bg-brand-600 text-white shadow-md shadow-brand-100" : "bg-slate-50 text-slate-500 hover:bg-slate-100"
                            )}
                        >
                            {cat.icon}
                            {cat.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Job List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {loading ? (
                    <div className="space-y-4">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="h-40 bg-slate-200 animate-pulse rounded-2xl" />
                        ))}
                    </div>
                ) : filteredJobs.length > 0 ? (
                    filteredJobs.map((job) => (
                        <JobCard key={job.id} job={job} onClick={setSelectedJob} />
                    ))
                ) : (
                    <div className="flex flex-col items-center justify-center p-12 text-center opacity-50">
                        <Search size={48} className="mb-4" />
                        <h3 className="font-bold">No jobs found</h3>
                        <p className="text-sm">Try adjusting your filters or search query.</p>
                    </div>
                )}
            </div>

            <AnimatePresence>
                {selectedJob && (
                    <JobDetails 
                        job={selectedJob} 
                        onClose={() => setSelectedJob(null)} 
                    />
                )}
            </AnimatePresence>
        </div>
    );
};
