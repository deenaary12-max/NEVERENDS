import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../services/firebase';
import { UserAccount } from '../types';

import { Language } from '../services/i18n';

interface AuthContextType {
  user: User | null;
  account: UserAccount | null;
  loading: boolean;
  language: Language;
  setLanguage: (lang: Language) => void;
  refreshAccount: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [account, setAccount] = useState<UserAccount | null>(null);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState<Language>('en');

  const fetchAccount = async (uid: string) => {
    const docRef = doc(db, 'users', uid);
    try {
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setAccount(docSnap.data() as UserAccount);
      } else {
        const defaultAccount: UserAccount = {
          uid,
          email: auth.currentUser?.email || '',
          displayName: auth.currentUser?.displayName || 'Job Seeker',
          role: auth.currentUser?.email === 'deenaary12@gmail.com' ? 'admin' : 'user',
          savedJobs: [],
        };
        await setDoc(docRef, defaultAccount);
        setAccount(defaultAccount);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `users/${uid}`);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      setUser(fbUser);
      if (fbUser) {
        fetchAccount(fbUser.uid); // Don't await here, let it fetch in background
      } else {
        setAccount(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const refreshAccount = async () => {
    if (user) await fetchAccount(user.uid);
  };

  return (
    <AuthContext.Provider value={{ user, account, loading, language, setLanguage, refreshAccount }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
