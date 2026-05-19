import React, { useState } from 'react';
import { Job, JobApplication } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { X, Upload, CheckCircle, Send, User, Calendar, MapPin, Briefcase, Mail, Phone, MessageSquare, Award, FileText, Loader2 } from 'lucide-react';
import { db, storage } from '../services/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { useAuth } from './AuthContext';
import { translations } from '../services/i18n';

interface ApplicationFormProps {
  job: Job;
  onClose: () => void;
  onSuccess: () => void;
}

export const ApplicationForm: React.FC<ApplicationFormProps> = ({ job, onClose, onSuccess }) => {
  const { user, language } = useAuth();
  const t = translations[language];
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    fullName: user?.displayName || '',
    email: user?.email || '',
    mobile: '',
    whatsapp: '',
    dob: '',
    address: '',
    education: '',
    experienceDetails: '',
    skills: ''
  });

  const uploadFile = async (file: File, path: string): Promise<string> => {
    const storageRef = ref(storage, `${path}/${user?.uid}_${Date.now()}_${file.name}`);
    const snapshot = await uploadBytes(storageRef, file);
    return await getDownloadURL(snapshot.ref);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setIsSubmitting(true);
    try {
      let resumeUrl = '';
      let photoUrl = '';

      if (resumeFile) {
        resumeUrl = await uploadFile(resumeFile, 'resumes');
      }
      if (photoFile) {
        photoUrl = await uploadFile(photoFile, 'photos');
      }

      const application: Partial<JobApplication> = {
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        candidateUid: user.uid,
        ...formData,
        resumeUrl,
        status: 'pending',
      };

      // 1. Store in Firestore
      await addDoc(collection(db, 'applications'), {
        ...application,
        submittedAt: serverTimestamp()
      });

      // 2. "Send" Email via API (Mocking server action)
      try {
        await fetch('/api/apply', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...application, photoUrl })
        });
      } catch (e) {
        console.warn("Server notification failed, but application saved locally.");
      }

      onSuccess();
    } catch (e) {
      console.error(e);
      alert("Failed to submit application. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-sm"
    >
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="bg-white dark:bg-dark-bg w-full max-w-lg rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
      >
        <div className="p-6 border-b dark:border-slate-800 flex items-center justify-between bg-brand-600 text-white">
          <div>
            <h2 className="text-xl font-bold">{t.apply_now}</h2>
            <p className="text-xs opacity-80">{job.title} @ {job.company}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors font-bold">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          {step === 1 && (
            <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Full Name</label>
                <div className="flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-800 focus-within:ring-2 focus-within:ring-brand-500 transition-all">
                  <User size={18} className="text-slate-400" />
                  <input 
                    required 
                    value={formData.fullName}
                    onChange={e => setFormData({...formData, fullName: e.target.value})}
                    placeholder="Enter your full name" 
                    className="bg-transparent outline-none flex-1 text-sm dark:text-white" 
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Date of Birth</label>
                  <input 
                    type="date"
                    required
                    value={formData.dob}
                    onChange={e => setFormData({...formData, dob: e.target.value})}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-800 text-sm dark:text-white outline-none focus:ring-2 focus:ring-brand-500" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Mobile</label>
                  <input 
                    type="tel"
                    required
                    value={formData.mobile}
                    onChange={e => setFormData({...formData, mobile: e.target.value})}
                    placeholder="+91"
                    className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-800 text-sm dark:text-white outline-none focus:ring-2 focus:ring-brand-500" 
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Email Address</label>
                <div className="flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-800 focus-within:ring-2 focus-within:ring-brand-500 transition-all">
                  <Mail size={18} className="text-slate-400" />
                  <input 
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    placeholder="example@mail.com" 
                    className="bg-transparent outline-none flex-1 text-sm dark:text-white" 
                  />
                </div>
              </div>
              <button 
                type="button" 
                onClick={() => setStep(2)}
                className="w-full bg-brand-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-brand-100 dark:shadow-none hover:bg-brand-700 transition-colors"
              >
                Next Step
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-4">
               <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Highest Qualification</label>
                <input 
                  required
                  value={formData.education}
                  onChange={e => setFormData({...formData, education: e.target.value})}
                  placeholder="e.g. B.Tech in CSE" 
                  className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-800 text-sm dark:text-white outline-none focus:ring-2 focus:ring-brand-500" 
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Experience Details</label>
                <textarea 
                  required
                  value={formData.experienceDetails}
                  onChange={e => setFormData({...formData, experienceDetails: e.target.value})}
                  rows={3}
                  placeholder="Summary of your work experience..." 
                  className="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-800 text-sm dark:text-white resize-none outline-none focus:ring-2 focus:ring-brand-500" 
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                 <div className="relative group border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col items-center justify-center text-center hover:border-brand-400 hover:bg-brand-50/50 dark:hover:bg-brand-900/10 transition-colors cursor-pointer">
                    <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept=".pdf,.doc,.docx" onChange={e => e.target.files && setResumeFile(e.target.files[0])} />
                    <Upload size={24} className={resumeFile ? "text-green-500" : "text-slate-400"} />
                    <span className="text-[10px] font-bold text-slate-500 mt-2 uppercase">{resumeFile ? resumeFile.name.substring(0, 10) + '...' : 'RESUME'}</span>
                 </div>
                 <div className="relative group border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col items-center justify-center text-center hover:border-brand-400 hover:bg-brand-50/50 dark:hover:bg-brand-900/10 transition-colors cursor-pointer">
                    <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" onChange={e => e.target.files && setPhotoFile(e.target.files[0])} />
                    <Upload size={24} className={photoFile ? "text-green-500" : "text-slate-400"} />
                    <span className="text-[10px] font-bold text-slate-500 mt-2 uppercase">{photoFile ? 'Photo Added' : 'PASSPORT PHOTO'}</span>
                 </div>
              </div>

              <div className="flex gap-4">
                <button 
                    type="button" 
                    onClick={() => setStep(1)}
                    className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold py-4 rounded-2xl"
                >
                    Back
                </button>
                <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="flex-2 bg-green-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-green-100 dark:shadow-none hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                >
                    {isSubmitting ? <Loader2 size={24} className="animate-spin" /> : <><Send size={18} /> {t.apply_now}</>}
                </button>
              </div>
            </motion.div>
          )}
        </form>
      </motion.div>
    </motion.div>
  );
};
