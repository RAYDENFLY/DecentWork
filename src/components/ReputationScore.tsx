import React from 'react';
import { Star, TrendingUp, Shield, Award } from 'lucide-react';

interface ReputationScoreProps {
  userType: 'employer' | 'worker';
}

export function ReputationScore({ userType }: ReputationScoreProps) {
  const workerData = {
    score: 4.8,
    maxScore: 5.0,
    totalReviews: 47,
    badges: [
      { icon: Shield, label: 'Verified Identity', color: 'blue' },
      { icon: Award, label: 'Top Performer', color: 'yellow' },
      { icon: TrendingUp, label: 'Rising Talent', color: 'green' },
    ],
  };

  const employerData = {
    score: 4.6,
    maxScore: 5.0,
    totalReviews: 23,
    badges: [
      { icon: Shield, label: 'Verified Company', color: 'blue' },
      { icon: Award, label: 'Fair Employer', color: 'yellow' },
      { icon: TrendingUp, label: 'Quick Payer', color: 'green' },
    ],
  };

  const data = userType === 'worker' ? workerData : employerData;
  const percentage = (data.score / data.maxScore) * 100;

  const colorClasses = {
    blue: 'bg-blue-500/20 text-blue-400',
    yellow: 'bg-yellow-500/20 text-yellow-400',
    green: 'bg-green-500/20 text-green-400',
  };

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <h3 className="text-xl font-semibold text-white mb-6">Reputation Score</h3>
      
      <div className="text-center mb-6">
        <div className="relative w-24 h-24 mx-auto mb-4">
          <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 36 36">
            <path
              className="text-gray-700"
              stroke="currentColor"
              strokeWidth="3"
              fill="transparent"
              d="m18,2.0845 a 15.9155,15.9155 0 0,1 0,31.831 a 15.9155,15.9155 0 0,1 0,-31.831"
            />
            <path
              className="text-blue-500"
              stroke="currentColor"
              strokeWidth="3"
              fill="transparent"
              strokeDasharray={`${percentage}, 100`}
              d="m18,2.0845 a 15.9155,15.9155 0 0,1 0,31.831 a 15.9155,15.9155 0 0,1 0,-31.831"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-bold text-white">{data.score}</span>
          </div>
        </div>
        <div className="flex items-center justify-center space-x-1 text-yellow-400 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${i < Math.floor(data.score) ? 'fill-current' : ''}`}
            />
          ))}
        </div>
        <div className="text-gray-400 text-sm">
          Based on {data.totalReviews} reviews
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="text-white font-medium mb-3">Earned Badges</h4>
        {data.badges.map((badge, index) => (
          <div key={index} className="flex items-center space-x-3 p-2 rounded-lg bg-gray-700/50">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${colorClasses[badge.color]}`}>
              <badge.icon className="w-4 h-4" />
            </div>
            <span className="text-white text-sm font-medium">{badge.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}