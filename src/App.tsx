/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AuthProvider } from './components/AuthContext';
import { MainLayout } from './components/MainLayout';
import { useEffect } from 'react';
import { seedJobs } from './services/jobService';

export default function App() {
  useEffect(() => {
     // Seed jobs lazily after mount
     const timer = setTimeout(() => {
        seedJobs().catch(console.error);
     }, 2000);
     return () => clearTimeout(timer);
  }, []);

  return (
    <AuthProvider>
      <MainLayout />
    </AuthProvider>
  );
}
