import React, { useState } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './pages/Dashboard';
import { JobBoard } from './pages/JobBoard';
import { Profile } from './pages/Profile';
import { Chat } from './pages/Chat';
import { Analytics } from './pages/Analytics';

export type Page = 'dashboard' | 'jobs' | 'profile' | 'chat' | 'analytics';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [userType, setUserType] = useState<'employer' | 'worker'>('worker');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard userType={userType} />;
      case 'jobs':
        return <JobBoard userType={userType} />;
      case 'profile':
        return <Profile userType={userType} />;
      case 'chat':
        return <Chat />;
      case 'analytics':
        return <Analytics />;
      default:
        return <Dashboard userType={userType} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Header 
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        userType={userType}
        setUserType={setUserType}
      />
      <main className="pt-16">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;