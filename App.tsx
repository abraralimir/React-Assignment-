
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from './store/store';

import Navbar from './components/Navbar';
import ProfilePage from './pages/ProfilePage';
import ProfileFormPage from './pages/ProfileFormPage';
import NotFoundPage from './pages/NotFoundPage';

const App: React.FC = () => {
  const profile = useSelector((state: RootState) => state.profile.profile);
  const fullName = profile ? `${profile.name}` : 'Guest';

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
        <Navbar userName={fullName} />
        <main className="flex-grow container mx-auto p-4 md:p-8">
          <Routes>
            <Route path="/" element={<Navigate to="/profile" replace />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/profile-form" element={<ProfileFormPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;
