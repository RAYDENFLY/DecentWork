import React, { useState } from 'react';
import { Search, Filter, MapPin, Clock, DollarSign, Plus } from 'lucide-react';
import { JobCard } from '../components/JobCard';
import { JobPostModal } from '../components/JobPostModal';

interface JobBoardProps {
  userType: 'employer' | 'worker';
}

export function JobBoard({ userType }: JobBoardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [showPostModal, setShowPostModal] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('all');

  const jobs = [
    {
      id: 1,
      title: 'Senior React Developer',
      company: 'CryptoCorp',
      location: 'Remote',
      type: 'Full-time',
      salary: '8.5 ICP/month',
      posted: '2 hours ago',
      skills: ['React', 'TypeScript', 'Web3', 'Motoko'],
      description: 'Looking for an experienced React developer to build the next generation of decentralized applications on Internet Computer.',
      match: 95,
    },
    {
      id: 2,
      title: 'Frontend Engineer',
      company: 'DeFi Solutions',
      location: 'San Francisco, CA',
      type: 'Contract',
      salary: '0.8 ICP/hour',
      posted: '4 hours ago',
      skills: ['Vue.js', 'JavaScript', 'DeFi', 'Web3'],
      description: 'Join our team building innovative DeFi protocols. Experience with Vue.js and blockchain technologies required.',
      match: 87,
    },
    {
      id: 3,
      title: 'Full-stack Developer',
      company: 'TechStart Inc',
      location: 'New York, NY',
      type: 'Part-time',
      salary: '6.2 ICP/month',
      posted: '1 day ago',
      skills: ['React', 'Node.js', 'MongoDB', 'AWS'],
      description: 'Help us build scalable web applications. Perfect for someone looking to work part-time on exciting projects.',
      match: 82,
    },
    {
      id: 4,
      title: 'Motoko Developer',
      company: 'ICP Labs',
      location: 'Remote',
      type: 'Full-time',
      salary: '12.0 ICP/month',
      posted: '2 days ago',
      skills: ['Motoko', 'Rust', 'Internet Computer', 'Smart Contracts'],
      description: 'Join the Internet Computer ecosystem as a Motoko developer. Build next-generation smart contracts and dApps.',
      match: 78,
    },
  ];

  const filters = [
    { id: 'all', label: 'All Jobs', count: jobs.length },
    { id: 'remote', label: 'Remote', count: 2 },
    { id: 'fulltime', label: 'Full-time', count: 2 },
    { id: 'contract', label: 'Contract', count: 1 },
  ];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    
    if (selectedFilter === 'all') return matchesSearch;
    if (selectedFilter === 'remote') return matchesSearch && job.location === 'Remote';
    if (selectedFilter === 'fulltime') return matchesSearch && job.type === 'Full-time';
    if (selectedFilter === 'contract') return matchesSearch && job.type === 'Contract';
    
    return matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">
            {userType === 'worker' ? 'Discover Jobs' : 'Your Job Listings'}
          </h1>
          <p className="text-gray-400">
            {userType === 'worker' 
              ? 'Find your next opportunity in the decentralized economy'
              : 'Manage and track your job postings'
            }
          </p>
        </div>
        
        {userType === 'employer' && (
          <button
            onClick={() => setShowPostModal(true)}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
          >
            <Plus className="w-5 h-5" />
            <span>Post Job</span>
          </button>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/4">
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 sticky top-24">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Filters</h3>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden text-gray-400 hover:text-white"
              >
                <Filter className="w-5 h-5" />
              </button>
            </div>
            
            <div className={`space-y-3 ${showFilters ? 'block' : 'hidden lg:block'}`}>
              {filters.map(filter => (
                <button
                  key={filter.id}
                  onClick={() => setSelectedFilter(filter.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors duration-200 ${
                    selectedFilter === filter.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-gray-700'
                  }`}
                >
                  <span>{filter.label}</span>
                  <span className="text-sm">{filter.count}</span>
                </button>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-gray-700">
              <h4 className="text-white font-medium mb-3">Salary Range (ICP)</h4>
              <div className="space-y-2">
                <input
                  type="range"
                  min="0"
                  max="20"
                  step="0.5"
                  className="w-full"
                />
                <div className="flex items-center justify-between text-sm text-gray-400">
                  <span>0 ICP</span>
                  <span>20+ ICP</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:w-3/4">
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search jobs, companies, or skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-4">
            {filteredJobs.map(job => (
              <JobCard key={job.id} job={job} userType={userType} />
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">No jobs found</h3>
              <p className="text-gray-400">Try adjusting your search criteria or filters</p>
            </div>
          )}
        </div>
      </div>

      {showPostModal && (
        <JobPostModal onClose={() => setShowPostModal(false)} />
      )}
    </div>
  );
}