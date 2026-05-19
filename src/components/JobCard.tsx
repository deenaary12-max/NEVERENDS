import React from 'react';
import { Job } from '../types';
import { motion } from 'motion/react';
import { MapPin, Briefcase, IndianRupee, Clock, ChevronRight } from 'lucide-react';

interface JobCardProps {
  job: Job;
  onClick: (job: Job) => void;
}

export const JobCard: React.FC<JobCardProps> = ({ job, onClick }) => {
  return (
    <motion.div
      whileHover={{ y: -4, shadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
      className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm cursor-pointer group transition-all"
      onClick={() => onClick(job)}
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-bold text-slate-800 group-hover:text-brand-600 transition-colors">{job.title}</h3>
          <p className="text-sm font-medium text-slate-500">{job.company}</p>
        </div>
        <span className="px-3 py-1 bg-brand-50 text-brand-600 text-[10px] font-bold uppercase rounded-full tracking-wider">
          {job.category}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-y-2 mt-4">
        <div className="flex items-center gap-2 text-slate-500">
          <MapPin size={14} className="text-slate-400" />
          <span className="text-xs">{job.location}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-500">
          <IndianRupee size={14} className="text-slate-400" />
          <span className="text-xs truncate">{job.salary}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-500">
          <Briefcase size={14} className="text-slate-400" />
          <span className="text-xs">{job.experience}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-500">
          <Clock size={14} className="text-slate-400" />
          <span className="text-xs">Just now</span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between">
        <div className="flex -space-x-2">
            {[1, 2, 3].map(i => (
                <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${job.id}${i}`} alt="Avatar" />
                </div>
            ))}
            <span className="pl-4 text-[10px] text-slate-400 font-medium">+12 applicants</span>
        </div>
        <button className="flex items-center gap-1 text-brand-600 text-xs font-bold">
            View Details <ChevronRight size={14} />
        </button>
      </div>
    </motion.div>
  );
};
