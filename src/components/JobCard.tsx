import React from 'react';
import { MapPin, Clock, DollarSign, Star, Bookmark, ExternalLink } from 'lucide-react';

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  posted: string;
  skills: string[];
  description: string;
  match: number;
}

interface JobCardProps {
  job: Job;
  userType: 'employer' | 'worker';
}

export function JobCard({ job, userType }: JobCardProps) {
  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-blue-500 transition-all duration-200 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <h3 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors">
              {job.title}
            </h3>
            {userType === 'worker' && (
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                job.match >= 90 ? 'bg-green-500/20 text-green-400' : 
                job.match >= 80 ? 'bg-yellow-500/20 text-yellow-400' : 'bg-orange-500/20 text-orange-400'
              }`}>
                {job.match}% Match
              </div>
            )}
          </div>
          <p className="text-blue-400 font-medium mb-2">{job.company}</p>
          
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-3">
            <div className="flex items-center space-x-1">
              <MapPin className="w-4 h-4" />
              <span>{job.location}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{job.type}</span>
            </div>
            <div className="flex items-center space-x-1">
              <DollarSign className="w-4 h-4" />
              <span className="text-green-400 font-medium">{job.salary}</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 ml-4">
          <button className="p-2 text-gray-400 hover:text-yellow-400 hover:bg-gray-700 rounded-lg transition-colors">
            <Bookmark className="w-5 h-5" />
          </button>
          <button className="p-2 text-gray-400 hover:text-blue-400 hover:bg-gray-700 rounded-lg transition-colors">
            <ExternalLink className="w-5 h-5" />
          </button>
        </div>
      </div>

      <p className="text-gray-300 mb-4 line-clamp-2">{job.description}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {job.skills.map((skill, index) => (
          <span
            key={index}
            className="px-3 py-1 bg-blue-500/20 text-blue-400 text-sm rounded-full"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <span className="text-gray-500 text-sm">Posted {job.posted}</span>
        <div className="flex items-center space-x-3">
          {userType === 'worker' ? (
            <>
              <button className="px-4 py-2 border border-gray-600 text-white hover:bg-gray-700 rounded-lg transition-colors">
                Save
              </button>
              <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                Apply
              </button>
            </>
          ) : (
            <>
              <button className="px-4 py-2 border border-gray-600 text-white hover:bg-gray-700 rounded-lg transition-colors">
                Edit
              </button>
              <button className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors">
                View Applications
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}