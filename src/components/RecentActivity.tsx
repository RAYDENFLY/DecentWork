import React from 'react';
import { MessageSquare, Briefcase, Star, DollarSign } from 'lucide-react';

interface RecentActivityProps {
  userType: 'employer' | 'worker';
}

export function RecentActivity({ userType }: RecentActivityProps) {
  const workerActivities = [
    {
      icon: Briefcase,
      title: 'New job match found',
      description: 'Senior React Developer at CryptoCorp',
      time: '2 minutes ago',
      color: 'blue',
    },
    {
      icon: MessageSquare,
      title: 'Message from employer',
      description: 'TechStart wants to schedule an interview',
      time: '1 hour ago',
      color: 'green',
    },
    {
      icon: DollarSign,
      title: 'Payment received',
      description: '5.2 ICP for Frontend Development project',
      time: '3 hours ago',
      color: 'purple',
    },
    {
      icon: Star,
      title: 'Reputation updated',
      description: 'Received 5-star rating from WebTech Inc.',
      time: '1 day ago',
      color: 'yellow',
    },
  ];

  const employerActivities = [
    {
      icon: Briefcase,
      title: 'New candidate match',
      description: 'AI found 3 perfect matches for your React position',
      time: '5 minutes ago',
      color: 'blue',
    },
    {
      icon: MessageSquare,
      title: 'Application received',
      description: 'Sarah Chen applied for Full-stack Developer role',
      time: '30 minutes ago',
      color: 'green',
    },
    {
      icon: DollarSign,
      title: 'Payment processed',
      description: 'Escrow released for completed project',
      time: '2 hours ago',
      color: 'purple',
    },
    {
      icon: Star,
      title: 'Review submitted',
      description: 'Rated Alex Thompson 5 stars',
      time: '1 day ago',
      color: 'yellow',
    },
  ];

  const activities = userType === 'worker' ? workerActivities : employerActivities;

  const colorClasses = {
    blue: 'bg-blue-500/20 text-blue-400',
    green: 'bg-green-500/20 text-green-400',
    purple: 'bg-purple-500/20 text-purple-400',
    yellow: 'bg-yellow-500/20 text-yellow-400',
  };

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <h3 className="text-xl font-semibold text-white mb-6">Recent Activity</h3>
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-700/50 transition-colors duration-200">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorClasses[activity.color]}`}>
              <activity.icon className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="text-white font-medium mb-1">{activity.title}</div>
              <div className="text-gray-400 text-sm mb-1">{activity.description}</div>
              <div className="text-gray-500 text-xs">{activity.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}