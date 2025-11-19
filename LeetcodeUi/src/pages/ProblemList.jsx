import React from 'react'
import ProblemCard from './ProblemCard';
import { SearchX, FilterX, RefreshCw } from 'lucide-react';

function ProblemList({ problems, searchTerm = '', filters = {} }) {

  const hasActiveFilters = searchTerm || Object.values(filters).some(filter => filter !== 'all');

  const getEmptyStateMessage = () => {
    if (searchTerm && hasActiveFilters) {
      return {
        icon: <SearchX className="w-16 h-16 text-gray-500 mb-4" />,
        title: "No matching problems found",
        description: `No problems match "${searchTerm}" with your current filters. Try adjusting your search or filters.`
      };
    } else if (searchTerm) {
      return {
        icon: <SearchX className="w-16 h-16 text-gray-500 mb-4" />,
        title: "No problems found",
        description: `No problems match "${searchTerm}". Try different keywords.`
      };
    } else if (hasActiveFilters) {
      return {
        icon: <FilterX className="w-16 h-16 text-gray-500 mb-4" />,
        title: "No problems match your filters",
        description: "Try adjusting your filter criteria to see more problems."
      };
    } else {
      return {
        icon: <RefreshCw className="w-16 h-16 text-gray-500 mb-4" />,
        title: "No problems available",
        description: "Check back later for new coding challenges."
      };
    }
  };

  if (problems.length === 0) {
    const emptyState = getEmptyStateMessage();
    
    return (
      <div className="min-h-96 flex items-center justify-center px-4">
        <div className="text-center max-w-md mx-auto">
          <div className="flex justify-center mb-6">
            {emptyState.icon}
          </div>
          <h2 className="text-2xl font-bold text-gray-300 mb-3">
            {emptyState.title}
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed mb-8">
            {emptyState.description}
          </p>
          
          {/* Suggestions for empty state */}
          {(searchTerm || hasActiveFilters) && (
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-gray-300 mb-3">
                Quick Tips:
              </h3>
              <ul className="text-gray-500 text-left space-y-2 text-sm">
                <li className="flex items-start space-x-2">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>Try different search keywords</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>Clear some filters to broaden results</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>Check your spelling</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>Try more general terms</span>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Results Header */}
      <div className="px-4 lg:px-0">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">
               Problems
            </h2>
            <p className="text-gray-400">
              Found <span className="font-semibold text-blue-400">{problems.length}</span> problem{problems.length !== 1 ? 's' : ''}
              {searchTerm && (
                <span> for "<span className="font-semibold text-purple-400">{searchTerm}</span>"</span>
              )}
            </p>
          </div>
          
          {/* Sort Options - You can add this later */}
          {/* <div className="hidden sm:block">
            <select className="bg-gray-800 border border-gray-600 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="difficulty">Sort by Difficulty</option>
              <option value="newest">Newest First</option>
              <option value="popular">Most Popular</option>
            </select>
          </div> */}
        </div>
      </div>

      {/* Problems Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-1 gap-4 px-4 lg:px-0">
        {problems.map((problem, index) => (
          <ProblemCard 
            key={problem._id} 
            problem={problem} 
            index={index} 
          />
        ))}
      </div>

      {/* Loading More Indicator - You can add this for pagination */}
      {/* <div className="flex justify-center pt-8">
        <div className="flex items-center space-x-3 text-gray-400">
          <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <span>Loading more problems...</span>
        </div>
      </div> */}
    </div>
  );
}

export default ProblemList;