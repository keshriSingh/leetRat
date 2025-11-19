import React from 'react'
import { Link } from 'react-router';
import DifficultyBadge from './DifficultyBadge';
import { ArrowRight, Calendar, Users, Eye, Clock, TrendingUp } from 'lucide-react';

function ProblemCard({ problem, index }) {
   
  return (
    <Link
      to={'/question/' + problem._id}
      className="block group relative"
    >
      {/* Background Glow Effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-300 group-hover:duration-200"></div>
      
      {/* Main Card */}
      <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-6 transition-all duration-300 ease-out transform group-hover:scale-[1.02] group-hover:border-blue-500/50 group-hover:shadow-2xl group-hover:shadow-blue-500/10">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          {/* Problem Number and Title */}
          <div className="flex items-start space-x-4 flex-1 min-w-0">
            <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
              {index + 1}
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-200 mb-2 line-clamp-2">
                {problem?.title}
              </h3>
              <p className="text-gray-400 text-sm line-clamp-2 leading-relaxed">
                {problem?.description || "Solve this coding challenge to improve your skills..."}
              </p>
            </div>
          </div>

          {/* Difficulty and Tag */}
          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3  flex-shrink-0 ">
            <DifficultyBadge difficulty={problem.difficulty} />
            <span className="px-3 py-1.5 text-xs font-medium bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-full backdrop-blur-sm">
              {problem.tags}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ProblemCard;