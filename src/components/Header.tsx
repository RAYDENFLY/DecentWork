import React from 'react';
import { Briefcase, User, MessageSquare, BarChart3, Home, Wallet } from 'lucide-react';
import type { Page } from '../App';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  userType: 'employer' | 'worker';
  setUserType: (type: 'employer' | 'worker') => void;
}

export function Header({ currentPage, setCurrentPage, userType, setUserType }: HeaderProps) {
  const navItems = [
    { id: 'dashboard' as Page, icon: Home, label: 'Dashboard' },
    { id: 'jobs' as Page, icon: Briefcase, label: 'Jobs' },
    { id: 'profile' as Page, icon: User, label: 'Profile' },
    { id: 'chat' as Page, icon: MessageSquare, label: 'AI Chat' },
    { id: 'analytics' as Page, icon: BarChart3, label: 'Analytics' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-800/95 backdrop-blur-sm border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">DecentWork</span>
            </div>
            
            <nav className="hidden md:flex space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                    currentPage === item.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-gray-700'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-gray-700 rounded-lg p-1">
              <button
                onClick={() => setUserType('worker')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-200 ${
                  userType === 'worker'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                Worker
              </button>
              <button
                onClick={() => setUserType('employer')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-200 ${
                  userType === 'employer'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                Employer
              </button>
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-gray-300">
              <Wallet className="w-4 h-4" />
              <span className="hidden sm:inline">1.25 ICP</span>
            </div>
            
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
          </div>
        </div>
      </div>
    </header>
  );
}