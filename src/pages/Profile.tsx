import React, { useState } from 'react';
import { Camera, Star, MapPin, Calendar, Award, Code, Briefcase } from 'lucide-react';

interface ProfileProps {
  userType: 'employer' | 'worker';
}

export function Profile({ userType }: ProfileProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const workerProfile = {
    name: 'Alex Thompson',
    title: 'Senior React Developer',
    location: 'San Francisco, CA',
    joined: 'January 2023',
    rating: 4.9,
    completedJobs: 23,
    earnings: '127.5 ICP',
    bio: 'Passionate full-stack developer with 5+ years of experience building scalable web applications. Specialized in React, TypeScript, and Web3 technologies.',
    skills: ['React', 'TypeScript', 'Node.js', 'Motoko', 'Web3', 'GraphQL', 'MongoDB', 'AWS'],
    experience: [
      {
        title: 'Senior Frontend Developer',
        company: 'TechCorp Inc',
        duration: '2022 - Present',
        description: 'Led development of React-based dashboard serving 10k+ users'
      },
      {
        title: 'Full-stack Developer',
        company: 'StartupXYZ',
        duration: '2020 - 2022',
        description: 'Built scalable web applications using React and Node.js'
      }
    ]
  };

  const employerProfile = {
    name: 'TechCorp Inc',
    title: 'Technology Company',
    location: 'San Francisco, CA',
    joined: 'March 2022',
    rating: 4.7,
    jobsPosted: 45,
    totalSpent: '284.3 ICP',
    bio: 'Leading technology company building the future of decentralized applications. We believe in empowering developers and creating innovative solutions.',
    focus: ['Web3', 'DeFi', 'Smart Contracts', 'React', 'Blockchain', 'AI/ML'],
    recentJobs: [
      {
        title: 'Senior React Developer',
        status: 'Active',
        applicants: 12,
        posted: '2 days ago'
      },
      {
        title: 'Motoko Developer',
        status: 'In Review',
        applicants: 8,
        posted: '1 week ago'
      }
    ]
  };

  const profile = userType === 'worker' ? workerProfile : employerProfile;
  const tabs = userType === 'worker' 
    ? [
        { id: 'overview', label: 'Overview' },
        { id: 'experience', label: 'Experience' },
        { id: 'reviews', label: 'Reviews' },
        { id: 'settings', label: 'Settings' }
      ]
    : [
        { id: 'overview', label: 'Overview' },
        { id: 'jobs', label: 'Active Jobs' },
        { id: 'reviews', label: 'Reviews' },
        { id: 'settings', label: 'Settings' }
      ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
        {/* Profile Header */}
        <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 h-48">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex items-end space-x-6">
              <div className="relative">
                <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full border-4 border-white"></div>
                <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-colors">
                  <Camera className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 text-white pb-2">
                <h1 className="text-3xl font-bold mb-1">{profile.name}</h1>
                <p className="text-blue-200 text-lg mb-2">{profile.title}</p>
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{profile.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>Joined {profile.joined}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="bg-gray-700/50 px-6 py-4">
          <div className="grid grid-cols-3 gap-6">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1 mb-1">
                <Star className="w-4 h-4 text-yellow-400" />
                <span className="text-2xl font-bold text-white">{profile.rating}</span>
              </div>
              <span className="text-gray-400 text-sm">Rating</span>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">
                {userType === 'worker' ? profile.completedJobs : profile.jobsPosted}
              </div>
              <span className="text-gray-400 text-sm">
                {userType === 'worker' ? 'Completed Jobs' : 'Jobs Posted'}
              </span>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400 mb-1">
                {userType === 'worker' ? profile.earnings : profile.totalSpent}
              </div>
              <span className="text-gray-400 text-sm">
                {userType === 'worker' ? 'Total Earned' : 'Total Spent'}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="border-b border-gray-700">
          <nav className="flex space-x-8 px-6">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-400'
                    : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">About</h3>
                <p className="text-gray-300 leading-relaxed">{profile.bio}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-3">
                  {userType === 'worker' ? 'Skills & Expertise' : 'Focus Areas'}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(userType === 'worker' ? profile.skills : profile.focus).map((item, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'experience' && userType === 'worker' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-white mb-4">Work Experience</h3>
              {profile.experience.map((job, index) => (
                <div key={index} className="bg-gray-700/50 rounded-lg p-4 border border-gray-600">
                  <div className="flex items-start space-x-3">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                      <Briefcase className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-semibold">{job.title}</h4>
                      <p className="text-blue-400 mb-1">{job.company}</p>
                      <p className="text-gray-400 text-sm mb-2">{job.duration}</p>
                      <p className="text-gray-300 text-sm">{job.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'jobs' && userType === 'employer' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-white mb-4">Recent Job Postings</h3>
              {profile.recentJobs.map((job, index) => (
                <div key={index} className="bg-gray-700/50 rounded-lg p-4 border border-gray-600">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-semibold mb-1">{job.title}</h4>
                      <p className="text-gray-400 text-sm">
                        {job.applicants} applicants • Posted {job.posted}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      job.status === 'Active' 
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {job.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-white mb-4">Reviews</h3>
              <div className="space-y-4">
                {[1, 2, 3].map((_, index) => (
                  <div key={index} className="bg-gray-700/50 rounded-lg p-4 border border-gray-600">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-full"></div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-white font-medium">
                            {userType === 'worker' ? 'TechCorp Inc' : 'Sarah Chen'}
                          </span>
                          <div className="flex items-center space-x-1">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-current text-yellow-400" />
                            ))}
                          </div>
                        </div>
                        <p className="text-gray-300 text-sm mb-2">
                          Excellent work on the React dashboard project. Delivered on time and exceeded expectations.
                        </p>
                        <span className="text-gray-500 text-xs">2 weeks ago</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}