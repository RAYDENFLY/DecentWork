import React from 'react';
import { Brain, Zap, Target, Users } from 'lucide-react';

interface MatchingPreviewProps {
  userType: 'employer' | 'worker';
}

export function MatchingPreview({ userType }: MatchingPreviewProps) {
  const workerMatches = [
    {
      title: 'Senior React Developer',
      company: 'CryptoCorp',
      match: 95,
      salary: '8.5 ICP/month',
      skills: ['React', 'TypeScript', 'Web3'],
      remote: true,
    },
    {
      title: 'Frontend Engineer',
      company: 'DeFi Solutions',
      match: 87,
      salary: '7.2 ICP/month',
      skills: ['Vue.js', 'JavaScript', 'DeFi'],
      remote: true,
    },
    {
      title: 'Full-stack Developer',
      company: 'TechStart Inc',
      match: 82,
      salary: '9.1 ICP/month',
      skills: ['React', 'Node.js', 'MongoDB'],
      remote: false,
    },
  ];

  const employerMatches = [
    {
      name: 'Alex Thompson',
      title: 'Senior React Developer',
      match: 96,
      rate: '0.8 ICP/hour',
      skills: ['React', 'TypeScript', 'Web3', 'Motoko'],
      rating: 4.9,
    },
    {
      name: 'Sarah Chen',
      title: 'Frontend Specialist',
      match: 91,
      rate: '0.7 ICP/hour',
      skills: ['Vue.js', 'JavaScript', 'UI/UX'],
      rating: 4.8,
    },
    {
      name: 'David Kim',
      title: 'Full-stack Engineer',
      match: 88,
      rate: '0.9 ICP/hour',
      skills: ['React', 'Node.js', 'Python'],
      rating: 4.7,
    },
  ];

  const matches = userType === 'worker' ? workerMatches : employerMatches;

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-white">
          AI-Powered {userType === 'worker' ? 'Job' : 'Candidate'} Matches
        </h3>
        <div className="flex items-center space-x-2 text-blue-400">
          <Brain className="w-5 h-5" />
          <span className="text-sm font-medium">Powered by ICP + Fetch.ai</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {matches.map((match, index) => (
          <div key={index} className="bg-gray-700/50 rounded-lg p-4 border border-gray-600 hover:border-blue-500 transition-all duration-200 group">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${
                  (userType === 'worker' ? match.match : match.match) >= 90 ? 'bg-green-400' : 
                  (userType === 'worker' ? match.match : match.match) >= 80 ? 'bg-yellow-400' : 'bg-orange-400'
                }`}></div>
                <span className="text-sm font-medium text-white">
                  {userType === 'worker' ? match.match : match.match}% Match
                </span>
              </div>
              <Zap className="w-4 h-4 text-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            <h4 className="text-white font-semibold mb-1">
              {userType === 'worker' ? match.title : match.name}
            </h4>
            
            <p className="text-gray-400 text-sm mb-3">
              {userType === 'worker' ? match.company : match.title}
            </p>

            <div className="flex flex-wrap gap-1 mb-3">
              {match.skills.slice(0, 3).map((skill, skillIndex) => (
                <span
                  key={skillIndex}
                  className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-green-400 font-medium">
                {userType === 'worker' ? match.salary : match.rate}
              </span>
              {userType === 'worker' ? (
                <div className="flex items-center space-x-1">
                  <Target className="w-3 h-3 text-gray-400" />
                  <span className="text-gray-400">{match.remote ? 'Remote' : 'On-site'}</span>
                </div>
              ) : (
                <div className="flex items-center space-x-1">
                  <Users className="w-3 h-3 text-yellow-400" />
                  <span className="text-yellow-400">{match.rating}</span>
                </div>
              )}
            </div>

            <button className="w-full mt-3 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors duration-200">
              {userType === 'worker' ? 'Apply Now' : 'Contact'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}