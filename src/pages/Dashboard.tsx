import React from 'react';
import { TrendingUp, Users, Briefcase, DollarSign, Star, Clock } from 'lucide-react';
import { StatCard } from '../components/StatCard';
import { RecentActivity } from '../components/RecentActivity';
import { MatchingPreview } from '../components/MatchingPreview';
import { ReputationScore } from '../components/ReputationScore';

interface DashboardProps {
  userType: 'employer' | 'worker';
}

export function Dashboard({ userType }: DashboardProps) {
  const workerStats = [
    { title: 'Profile Views', value: '1,234', change: '+12%', icon: Users, color: 'blue' },
    { title: 'Job Matches', value: '23', change: '+8%', icon: Briefcase, color: 'green' },
    { title: 'Earnings (ICP)', value: '45.2', change: '+23%', icon: DollarSign, color: 'purple' },
    { title: 'Reputation Score', value: '4.8', change: '+0.2', icon: Star, color: 'yellow' },
  ];

  const employerStats = [
    { title: 'Active Jobs', value: '8', change: '+2%', icon: Briefcase, color: 'blue' },
    { title: 'Applications', value: '156', change: '+34%', icon: Users, color: 'green' },
    { title: 'Avg. Response Time', value: '2.4h', change: '-15%', icon: Clock, color: 'purple' },
    { title: 'Success Rate', value: '89%', change: '+5%', icon: TrendingUp, color: 'yellow' },
  ];

  const stats = userType === 'worker' ? workerStats : employerStats;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">
          Welcome back, {userType === 'worker' ? 'Alex' : 'TechCorp'}! 👋
        </h1>
        <p className="text-gray-400">
          {userType === 'worker' 
            ? 'Here\'s your decentralized career overview' 
            : 'Manage your talent pipeline with AI-powered matching'
          }
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2">
          <RecentActivity userType={userType} />
        </div>
        <div>
          <ReputationScore userType={userType} />
        </div>
      </div>

      <MatchingPreview userType={userType} />
    </div>
  );
}