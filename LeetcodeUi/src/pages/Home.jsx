import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import { useSelector } from "react-redux";
import axiosClient from "../utils/axiosClient";
import ProblemList from "./ProblemList";
import {
  Filter,
  Search,
  TrendingUp,
  Clock,
  CheckCircle2,
  BarChart3,
} from "lucide-react";

function Home() {
  const { user } = useSelector((state) => state.auth);
  const [problems, setProblems] = useState([]);
  const [solvedProblems, setSolvedProblems] = useState([]);
  const [filters, setFilters] = useState({
    difficulty: "all",
    tag: "all",
    status: "all",
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    solved: 0,
    easy: 0,
    medium: 0,
    hard: 0,
  });

  const fetchAllProblems = async () => {
    try {
      const response = await axiosClient.get("/problem/user/allProblem");
      setProblems(response?.data);
      calculateStats(response?.data, solvedProblems);
    } catch (error) {
      console.log(error.message);
    }
  };

  const fetchSolvedProblems = async () => {
    try {
      const response = await axiosClient.get("/problem/user/getSolvedProblem");
      setSolvedProblems(response?.data);
      calculateStats(problems, response?.data);
    } catch (error) {
      console.log(error);
    }
  };

  const calculateStats = (allProblems, solved) => {
    const stats = {
      total: allProblems?.length || 0,
      solved: solved?.length || 0,
      easy: allProblems?.filter((p) => p.difficulty === "easy").length || 0,
      medium: allProblems?.filter((p) => p.difficulty === "medium").length || 0,
      hard: allProblems?.filter((p) => p.difficulty === "hard").length || 0,
    };
    setStats(stats);
  };

  useEffect(() => {
    try {
      fetchAllProblems();
      if (user) fetchSolvedProblems();
    } catch (error) {
      console.log(error);
    }
  }, []);

  useEffect(() => {
    calculateStats(problems, solvedProblems);
  }, [problems, solvedProblems]);

  const filteredProblems = problems.filter((problem) => {
    const difficultyMatch =
      filters.difficulty === "all" || problem.difficulty === filters.difficulty;
    const tagMatch = filters.tag === "all" || problem.tags === filters.tag;
    const statusMatch =
      filters.status === "all" ||
      (filters.status === "solved" &&
        solvedProblems.some((sp) => sp._id === problem._id));
    const searchMatch =
      searchTerm === "" ||
      problem?.title?.toLowerCase().includes(searchTerm?.toLowerCase()) ||
      problem?.description?.toLowerCase().includes(searchTerm.toLowerCase());

    return difficultyMatch && tagMatch && statusMatch && searchMatch;
  });

  const clearFilters = () => {
    setFilters({
      difficulty: "all",
      tag: "all",
      status: "all",
    });
    setSearchTerm("");
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "easy":
        return "from-green-400 to-emerald-500";
      case "medium":
        return "from-yellow-400 to-orange-500";
      case "hard":
        return "from-red-400 to-pink-500";
      default:
        return "from-gray-400 to-gray-500";
    }
  };

  const getProgressPercentage = () => {
    return stats.total > 0 ? Math.round((stats.solved / stats.total) * 100) : 0;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <Navbar />

      <div className="w-full px-4 sm:px-6 lg:px-8 pt-6 pb-12">
        {/* Header Section */}
        <div className="max-w-7xl mx-auto">
          {/* Stats Cards */}
          {/* Premium Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {/* Progress Overview Card */}
            <div className="lg:col-span-2 bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-6 relative overflow-hidden group hover:border-purple-500/30 transition-all duration-500">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-purple-500/20 rounded-lg">
                    <BarChart3 className="h-6 w-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      Progress Overview
                    </h3>
                    <p className="text-gray-400 text-sm">Your coding journey</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white">
                      {stats.solved}
                    </div>
                    <div className="text-sm text-green-400">Solved</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white">
                      {stats.total}
                    </div>
                    <div className="text-sm text-blue-400">Total</div>
                  </div>
                </div>

                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${getProgressPercentage()}%` }}
                  ></div>
                </div>
                <div className="text-right text-sm text-gray-400 mt-1">
                  {getProgressPercentage()}% Complete
                </div>
              </div>
            </div>

            {/* Difficulty Breakdown Card */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-6 group hover:border-blue-500/30 transition-all duration-500">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Difficulty</h3>
                  <p className="text-gray-400 text-sm">Problem breakdown</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-gray-300 text-sm">Easy</span>
                  </div>
                  <div className="text-white font-semibold">{stats.easy}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <span className="text-gray-300 text-sm">Medium</span>
                  </div>
                  <div className="text-white font-semibold">{stats.medium}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <span className="text-gray-300 text-sm">Hard</span>
                  </div>
                  <div className="text-white font-semibold">{stats.hard}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Search and Filter Bar */}
          <div className="bg-gray-800/30 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6 mb-8 shadow-2xl">
            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
              {/* Search Bar */}
              <div className="relative flex-1 w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search problems by title or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-900/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                />
              </div>

              {/* Filter Toggle Button - Mobile */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden flex items-center space-x-2 px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold transition-all duration-200 hover:scale-105"
              >
                <Filter className="h-5 w-5" />
                <span>Filters</span>
              </button>

              {/* Clear Filters Button */}
              <button
                onClick={clearFilters}
                className="px-4 py-3 border border-gray-600 text-gray-300 rounded-xl hover:bg-gray-700/50 transition-all duration-200 font-medium cursor-pointer"
              >
                Clear All
              </button>
            </div>

            {/* Filters - Desktop */}
            <div className="hidden lg:grid grid-cols-3 gap-6 mt-6">
              {/* Status Filter */}
              <div className="group">
                <label className="text-sm font-semibold text-gray-300 mb-3 flex items-center space-x-2">
                  <div className="p-1.5 bg-green-500/20 rounded-lg">
                    <CheckCircle2 className="h-4 w-4 text-green-400" />
                  </div>
                  <span>Status</span>
                </label>
                <div className="relative">
                  <select
                    value={filters.status}
                    onChange={(e) =>
                      setFilters({ ...filters, status: e.target.value })
                    }
                    className="w-full bg-gray-800/60 backdrop-blur-sm border-2 border-gray-600 rounded-xl py-3 pl-4 pr-10 text-white focus:outline-none focus:border-green-400 focus:ring-4 focus:ring-green-400/20 transition-all duration-200 cursor-pointer appearance-none hover:border-gray-500 group-hover:shadow-lg group-hover:shadow-green-500/10"
                  >
                    <option value="all" className="bg-gray-800 text-white">
                      All Problems
                    </option>
                    <option value="solved" className="bg-gray-800 text-white">
                      Solved Problems
                    </option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <div className="w-2 h-2 border-r-2 border-b-2 border-gray-400 rotate-45 transform translate-y-[-1px] transition-transform duration-200 group-hover:border-white"></div>
                  </div>
                </div>
              </div>

              {/* Difficulty Filter */}
              <div className="group">
                <label className="text-sm font-semibold text-gray-300 mb-3 flex items-center space-x-2">
                  <div className="p-1.5 bg-yellow-500/20 rounded-lg">
                    <TrendingUp className="h-4 w-4 text-yellow-400" />
                  </div>
                  <span>Difficulty</span>
                </label>
                <div className="relative">
                  <select
                    value={filters.difficulty}
                    onChange={(e) =>
                      setFilters({ ...filters, difficulty: e.target.value })
                    }
                    className="w-full bg-gray-800/60 backdrop-blur-sm border-2 border-gray-600 rounded-xl py-3 pl-4 pr-10 text-white focus:outline-none focus:border-yellow-400 focus:ring-4 focus:ring-yellow-400/20 transition-all duration-200 cursor-pointer appearance-none hover:border-gray-500 group-hover:shadow-lg group-hover:shadow-yellow-500/10"
                  >
                    <option value="all" className="bg-gray-800 text-white">
                      All Difficulties
                    </option>
                    <option value="easy" className="bg-gray-800 text-white">
                      Easy
                    </option>
                    <option value="medium" className="bg-gray-800 text-white">
                      Medium
                    </option>
                    <option value="hard" className="bg-gray-800 text-white">
                      Hard
                    </option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <div className="w-2 h-2 border-r-2 border-b-2 border-gray-400 rotate-45 transform translate-y-[-1px] transition-transform duration-200 group-hover:border-white"></div>
                  </div>
                </div>
              </div>

              {/* Tag Filter */}
              <div className="group">
                <label className="text-sm font-semibold text-gray-300 mb-3 flex items-center space-x-2">
                  <div className="p-1.5 bg-blue-500/20 rounded-lg">
                    <Filter className="h-4 w-4 text-blue-400" />
                  </div>
                  <span>Tags</span>
                </label>
                <div className="relative">
                  <select
                    value={filters.tag}
                    onChange={(e) =>
                      setFilters({ ...filters, tag: e.target.value })
                    }
                    className="w-full bg-gray-800/60 backdrop-blur-sm border-2 border-gray-600 rounded-xl py-3 pl-4 pr-10 text-white focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-400/20 transition-all duration-200 cursor-pointer appearance-none hover:border-gray-500 group-hover:shadow-lg group-hover:shadow-blue-500/10"
                  >
                    <option value="all" className="bg-gray-800 text-white">
                      All Tags
                    </option>
                    <option value="array" className="bg-gray-800 text-white">
                      Array
                    </option>
                    <option value="linkedlist" className="bg-gray-800 text-white">
                      Linked List
                    </option>
                    <option value="graph" className="bg-gray-800 text-white">
                      Graph
                    </option>
                    <option value="dp" className="bg-gray-800 text-white">
                      Dynamic Programming
                    </option>
                    <option value="tree" className="bg-gray-800 text-white">
                      Tree
                    </option>
                    <option value="string" className="bg-gray-800 text-white">
                      String
                    </option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <div className="w-2 h-2 border-r-2 border-b-2 border-gray-400 rotate-45 transform translate-y-[-1px] transition-transform duration-200 group-hover:border-white"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Filters - Mobile */}
            {showFilters && (
              <div className="lg:hidden grid grid-cols-1 gap-4 mt-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Status
                  </label>
                  <select
                    value={filters.status}
                    onChange={(e) =>
                      setFilters({ ...filters, status: e.target.value })
                    }
                    className="w-full bg-gray-900/80 border border-gray-600 rounded-xl py-3 px-4 text-white focus:ring-2 focus:ring-green-500"
                  >
                    <option value="all">All Problems</option>
                    <option value="solved">Solved Problems</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Difficulty
                  </label>
                  <select
                    value={filters.difficulty}
                    onChange={(e) =>
                      setFilters({ ...filters, difficulty: e.target.value })
                    }
                    className="w-full bg-gray-900/80 border border-gray-600 rounded-xl py-3 px-4 text-white focus:ring-2 focus:ring-yellow-500"
                  >
                    <option value="all">All Difficulties</option>
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Tags
                  </label>
                  <select
                    value={filters.tag}
                    onChange={(e) =>
                      setFilters({ ...filters, tag: e.target.value })
                    }
                    className="w-full bg-gray-900/80 border border-gray-600 rounded-xl py-3 px-4 text-white focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Tags</option>
                    <option value="array">Array</option>
                    <option value="linkedlist">Linked List</option>
                    <option value="graph">Graph</option>
                    <option value="dp">Dynamic Programming</option>
                    <option value="tree">Tree</option>
                    <option value="string">String</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* Results Info */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-3">
            {/* Active Filters */}
            <div className="flex flex-wrap gap-2">
              {filters.difficulty !== "all" && (
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${getDifficultyColor(
                    filters.difficulty
                  )} text-white`}
                >
                  {filters.difficulty}
                </span>
              )}
              {filters.tag !== "all" && (
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500 text-white">
                  {filters.tag}
                </span>
              )}
              {filters.status !== "all" && (
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-500 text-white">
                  {filters.status}
                </span>
              )}
            </div>
          </div>

          {/* Problem List */}
          <div className="mt-6">
            <ProblemList
              problems={filteredProblems}
              solvedProblems={solvedProblems}
            />
          </div>

          {/* Empty State */}
          {filteredProblems.length === 0 && (
            <div className="text-center py-16">
              <div className="text-gray-400 text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-gray-300 mb-2">
                No problems found
              </h3>
              <p className="text-gray-500 max-w-md mx-auto">
                Try adjusting your search terms or filters to find what you're
                looking for.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;