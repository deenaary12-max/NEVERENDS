import { collection, addDoc, getDocs, limit, query, where, doc, getDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import { Job } from '../types';

const MOCK_JOBS: Partial<Job>[] = [
  {
    title: "Senior React Developer",
    company: "TechNova Solutions",
    location: "Bangalore, Karnataka",
    salary: "₹18,00,000 - ₹25,00,000 PA",
    experience: "5-8 Years",
    category: "IT",
    description: "Build high-scale user interfaces for our fintech platform.",
    skills: ["React", "TypeScript", "Tailwind"],
    qualification: "B.Tech Computer Science",
    contact: "careers@technova.com"
  },
  {
    title: "Project Manager",
    company: "Larsen & Toubro",
    location: "Chennai, Tamil Nadu",
    salary: "₹12,00,000 - ₹18,00,000 PA",
    experience: "8-12 Years",
    category: "Private",
    description: "Oversee large scale infrastructure projects in South India.",
    skills: ["Management", "Civil Engineering", "Leadership"],
    qualification: "B.E. Civil + MBA",
    contact: "hr.chennai@lt.com"
  },
  {
    title: "Software Engineer Fresher",
    company: "Zoho Corporation",
    location: "Tenkasi, Tamil Nadu",
    salary: "₹6,00,000 - ₹9,00,000 PA",
    experience: "0-1 Years",
    category: "Fresher",
    description: "Join our rural development initiative and build global software.",
    skills: ["Java", "C++", "Problem Solving"],
    qualification: "Any Degree in Science/Engineering",
    contact: "freshers@zoho.com"
  },
  {
    title: "Data Entry Operator",
    company: "Govt of Tamil Nadu",
    location: "Madurai, Tamil Nadu",
    salary: "₹25,000 - ₹35,000 PM",
    experience: "Freshers Welcome",
    category: "Government",
    description: "Support digital governance initiatives in municipal offices.",
    skills: ["Typing", "MS Office", "Tamil Typing"],
    qualification: "HSC Pass + Diploma in Computer",
    contact: "mdu.collector@tn.gov.in"
  },
  {
    title: "Remote Customer Support",
    company: "Amazon India",
    location: "Work From Home",
    salary: "₹3,50,000 - ₹5,00,000 PA",
    experience: "1-3 Years",
    category: "WFH",
    description: "Help customers across India from the comfort of your home.",
    skills: ["Customer Service", "Communication", "English/Tamil"],
    qualification: "Any Graduate",
    contact: "amazon.remote@amazon.in"
  },
  {
    title: "Trainee Accountant",
    company: "TVS Motor Company",
    location: "Hosur, Tamil Nadu",
    salary: "₹4,00,000 - ₹6,00,000 PA",
    experience: "0-2 Years",
    category: "Private",
    description: "Support the finance team in auditing and inventory management.",
    skills: ["Tally", "Accounting", "Excel"],
    qualification: "B.Com / M.Com",
    contact: "hr@tvsmotor.com"
  }
];

export const seedJobs = async () => {
    try {
        const q = query(collection(db, 'jobs'), limit(1));
        const snap = await getDocs(q);
        if (snap.empty) {
            console.log("Seeding jobs database...");
            for (const j of MOCK_JOBS) {
                await addDoc(collection(db, 'jobs'), {
                    ...j,
                    createdAt: new Date().toISOString()
                });
            }
        }
    } catch (error) {
        handleFirestoreError(error, OperationType.GET, 'jobs');
    }
};

export const fetchJobsByCategory = async (category: string | null) => {
    const jobsRef = collection(db, 'jobs');
    let q = category 
        ? query(jobsRef, where('category', '==', category))
        : query(jobsRef, limit(20));
        
    try {
        const snap = await getDocs(q);
        return snap.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Job[];
    } catch (error) {
        handleFirestoreError(error, OperationType.LIST, 'jobs');
        return [];
    }
};

export const getJobById = async (id: string) => {
    const docRef = doc(db, 'jobs', id);
    try {
        const snap = await getDoc(docRef);
        if (snap.exists()) return { id: snap.id, ...snap.data() } as Job;
        return null;
    } catch (error) {
        handleFirestoreError(error, OperationType.GET, `jobs/${id}`);
        return null;
    }
};
