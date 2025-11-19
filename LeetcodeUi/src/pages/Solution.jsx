import React, { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";
import Navbar from "./Navbar";
import {
  Upload,
  Trash2,
  ArrowLeft,
  Search,
  FileText,
  AlertCircle,
  Loader2,
  CheckCircle,
  XCircle,
  Clock,
  X,
} from "lucide-react";
import { useNavigate } from "react-router";

// SolutionPart Component
const SolutionPart = ({ problem, onDeleteClick }) => {
  const [isVideo, setIsVideo] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const difficultyStyles = {
    easy: "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/25",
    medium:
      "bg-gradient-to-r from-yellow-500 to-amber-500 text-white shadow-lg shadow-yellow-500/25",
    hard: "bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg shadow-red-500/25",
  };

  const tagColors = {
    array: "from-purple-500 to-pink-500",
    linkedlist: "from-blue-500 to-cyan-500",
    graph: "from-green-500 to-emerald-500",
    dp: "from-orange-500 to-red-500",
    tree: "from-teal-500 to-green-500",
    string: "from-indigo-500 to-purple-500",
  };

  const fetchSolution = async () => {
    try {
      setLoading(true);
      const response = await axiosClient.get("/video/get/" + problem._id);
      setIsVideo(!!response.data);
    } catch (error) {
      console.log(error);
      setIsVideo(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSolution();
  }, []);

  const getStatusIcon = () => {
    if (loading) return <Clock className="w-4 h-4 text-yellow-400" />;
    if (isVideo) return <CheckCircle className="w-4 h-4 text-green-400" />;
    return <XCircle className="w-4 h-4 text-red-400" />;
  };

  const getStatusText = () => {
    if (loading) return "Checking...";
    if (isVideo) return "Solution Uploaded";
    return "No Solution";
  };

  const getStatusColor = () => {
    if (loading) return "text-yellow-400";
    if (isVideo) return "text-green-400";
    return "text-red-400";
  };

  return (
    <tr className="group hover:bg-white/5 transition-all duration-300 ">
      <td 
       onClick={()=>navigate('/question/'+problem._id)}
      className="px-4 sm:px-6 py-4 cursor-pointer">
        <div className="flex items-center space-x-3 sm:space-x-4">
          <div
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-gradient-to-r ${
              tagColors[problem.tags] || "from-gray-500 to-gray-600"
            }`}
          ></div>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-medium text-white group-hover:text-blue-300 transition-colors truncate">
              {problem.title}
            </div>
            <div className="text-xs text-gray-400 mt-1 hidden sm:block">
              ID: {problem._id?.slice(-8)}
            </div>
          </div>
        </div>
      </td>
      <td className="px-4 sm:px-6 py-4">
        <span
          className={`inline-flex items-center px-2 sm:px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${
            tagColors[problem.tags] || "from-gray-500 to-gray-600"
          } text-white`}
        >
          {problem.tags.charAt(0).toUpperCase() + problem.tags.slice(1)}
        </span>
      </td>
      <td className="px-4 sm:px-6 py-4">
        <span
          className={`px-2 sm:px-3 py-1 rounded-full text-xs font-semibold ${
            difficultyStyles[problem.difficulty]
          }`}
        >
          {problem.difficulty.charAt(0).toUpperCase() +
            problem.difficulty.slice(1)}
        </span>
      </td>
      <td className="px-4 sm:px-6 py-4">
        <div className="flex items-center justify-end space-x-3 sm:space-x-4">
          {/* Status Indicator */}
          <div
            className={`flex items-center space-x-2 text-sm ${getStatusColor()}`}
          >
            {getStatusIcon()}
            <span className="hidden xs:block">{getStatusText()}</span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-1 sm:space-x-2">
            {!isVideo && !loading && (
              <button
                onClick={() => navigate("/upload/" + problem._id)}
                className="p-1.5 sm:p-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 hover:text-blue-200 rounded-lg sm:rounded-xl transition-all duration-200 hover:scale-110 border border-blue-500/30 group cursor-pointer"
                title="Upload Solution"
              >
                <Upload className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            )}

            {isVideo && !loading && (
              <button
                onClick={() => onDeleteClick(problem)}
                className="p-1.5 sm:p-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 hover:text-red-200 rounded-lg sm:rounded-xl transition-all duration-200 hover:scale-110 border border-red-500/30 group cursor-pointer"
                title="Delete Solution"
              >
                <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            )}
          </div>
        </div>
      </td>
    </tr>
  );
};

// Delete Modal Component
const DeleteModal = ({ problem, isOpen, onClose, onConfirm, deleting }) => {
  const tagColors = {
    array: "from-purple-500 to-pink-500",
    linkedlist: "from-blue-500 to-cyan-500",
    graph: "from-green-500 to-emerald-500",
    dp: "from-orange-500 to-red-500",
    tree: "from-teal-500 to-green-500",
    string: "from-indigo-500 to-purple-500",
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xl">
      <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-white/10 shadow-2xl shadow-red-500/20 max-w-md w-full mx-auto animate-modal-in">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-red-500/20 rounded-xl flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">
                Delete Solution
              </h3>
              <p className="text-gray-400 text-sm">
                This action cannot be undone
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          <div className="bg-white/5 rounded-xl p-4 border border-white/10 mb-4">
            <div className="flex items-center space-x-3">
              <div
                className={`w-2 h-2 rounded-full bg-gradient-to-r ${
                  tagColors[problem.tags] || "from-gray-500 to-gray-600"
                }`}
              ></div>
              <div className="min-w-0 flex-1">
                <p className="text-white font-medium text-sm truncate">
                  {problem.title}
                </p>
                <p className="text-gray-400 text-xs">
                  {problem.tags} • {problem.difficulty}
                </p>
              </div>
            </div>
          </div>

          <p className="text-gray-300 text-sm leading-relaxed">
            Are you sure you want to delete the video solution for this
            problem? This will remove the solution permanently and users
            will no longer be able to access it.
          </p>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-white/10 bg-white/5 rounded-b-2xl">
          <button
            onClick={onClose}
            disabled={deleting}
            className="px-4 sm:px-6 py-2.5 text-gray-300 hover:text-white border border-gray-600 hover:border-gray-500 rounded-xl font-medium transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={deleting}
            className="px-4 sm:px-6 py-2.5 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white rounded-xl font-medium transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            {deleting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Deleting...</span>
              </>
            ) : (
              <>
                <Trash2 className="w-4 h-4" />
                <span>Delete Solution</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

// Main Solution Component
const Solution = () => {
  const [problems, setProblems] = useState([]);
  const [filteredProblems, setFilteredProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");
  const [selectedTag, setSelectedTag] = useState("all");
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  
  // Modal state
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    problem: null,
    deleting: false
  });
  
  const navigate = useNavigate();

  const fetchProblems = async () => {
    try {
      setLoading(true);
      const { data } = await axiosClient.get("/problem/user/allProblem");
      setProblems(data || []);
      setFilteredProblems(data || []);
    } catch (err) {
      setError("Failed to fetch problems");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProblems();
  }, [refreshTrigger]);

  // Filter problems
  useEffect(() => {
    let filtered = problems;

    if (searchTerm) {
      filtered = filtered.filter(
        (problem) =>
          problem.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          problem.tags.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedDifficulty !== "all") {
      filtered = filtered.filter(
        (problem) => problem.difficulty === selectedDifficulty
      );
    }

    if (selectedTag !== "all") {
      filtered = filtered.filter((problem) => problem.tags === selectedTag);
    }

    setFilteredProblems(filtered);
  }, [searchTerm, selectedDifficulty, selectedTag, problems]);

  const handleSolutionUpdate = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  const handleDeleteClick = (problem) => {
    setDeleteModal({
      isOpen: true,
      problem: problem,
      deleting: false
    });
  };

  const handleDeleteConfirm = async () => {
    if (!deleteModal.problem) return;

    try {
      setDeleteModal(prev => ({ ...prev, deleting: true }));
      await axiosClient.delete(`/video/delete/${deleteModal.problem._id}`);
      handleSolutionUpdate();
      setDeleteModal({
        isOpen: false,
        problem: null,
        deleting: false
      });
    } catch (err) {
      console.log(err);
      alert("Failed to delete solution");
      setDeleteModal(prev => ({ ...prev, deleting: false }));
    }
  };

  const handleDeleteClose = () => {
    setDeleteModal({
      isOpen: false,
      problem: null,
      deleting: false
    });
  };

  const uniqueTags = [...new Set(problems.map((problem) => problem.tags))];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <Navbar />
        <div className="flex items-center justify-center min-h-[80vh]">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              <div className="absolute inset-0 w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin animation-delay-1000"></div>
            </div>
            <p className="text-white text-lg font-medium">
              Loading Solutions...
            </p>
            <p className="text-gray-400 text-sm">Fetching problem database</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <Navbar />
        <div className="flex items-center justify-center min-h-[80vh]">
          <div className="bg-red-500/10 backdrop-blur-sm border border-red-500/30 rounded-2xl p-6 max-w-md mx-4 text-center">
            <div className="flex items-center justify-center space-x-3 text-red-400 mb-4">
              <AlertCircle className="w-8 h-8" />
              <span className="text-lg font-semibold">Error</span>
            </div>
            <p className="text-gray-300 mb-4">{error}</p>
            <button
              onClick={fetchProblems}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-xl transition-colors duration-200 font-medium"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <Navbar />

      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Delete Modal - Now at the root level */}
      <DeleteModal
        problem={deleteModal.problem}
        isOpen={deleteModal.isOpen}
        onClose={handleDeleteClose}
        onConfirm={handleDeleteConfirm}
        deleting={deleteModal.deleting}
      />

      <div className="relative px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div className="flex items-center space-x-4 mb-4 lg:mb-0">
            <button
              onClick={() => navigate(-1)}
              className="group p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-all duration-300 hover:scale-105 backdrop-blur-sm border border-white/10 hover:border-white/20 cursor-pointer"
            >
              <ArrowLeft
                size={24}
                className="text-white group-hover:text-blue-400 transition-colors"
              />
            </button>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text">
                Solution Management
              </h1>
              <p className="text-gray-400 mt-2">
                Upload and manage video solutions for problems
              </p>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-white/10 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="lg:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search problems by title or tags..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-gray-800/50 border border-gray-600 rounded-xl pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                />
              </div>
            </div>

            {/* Difficulty Filter */}
            <div>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full bg-gray-800/50 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all duration-200 cursor-pointer"
              >
                <option value="all">All Difficulties</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>

            {/* Tag Filter */}
            <div>
              <select
                value={selectedTag}
                onChange={(e) => setSelectedTag(e.target.value)}
                className="w-full bg-gray-800/50 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 cursor-pointer"
              >
                <option value="all">All Tags</option>
                {uniqueTags.map((tag) => (
                  <option key={tag} value={tag}>
                    {tag.charAt(0).toUpperCase() + tag.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Active Filters */}
          <div className="flex flex-wrap gap-2 mt-4">
            {searchTerm && (
              <span className="bg-blue-500/20 text-blue-300 border border-blue-500/30 px-3 py-1 rounded-full text-sm flex items-center space-x-2">
                <span>Search: "{searchTerm}"</span>
                <button
                  onClick={() => setSearchTerm("")}
                  className="hover:text-blue-100"
                >
                  ×
                </button>
              </span>
            )}
            {selectedDifficulty !== "all" && (
              <span className="bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 px-3 py-1 rounded-full text-sm flex items-center space-x-2">
                <span>Difficulty: {selectedDifficulty}</span>
                <button
                  onClick={() => setSelectedDifficulty("all")}
                  className="hover:text-yellow-100"
                >
                  ×
                </button>
              </span>
            )}
            {selectedTag !== "all" && (
              <span className="bg-purple-500/20 text-purple-300 border border-purple-500/30 px-3 py-1 rounded-full text-sm flex items-center space-x-2">
                <span>Tag: {selectedTag}</span>
                <button
                  onClick={() => setSelectedTag("all")}
                  className="hover:text-purple-100"
                >
                  ×
                </button>
              </span>
            )}
          </div>
        </div>

        {/* Problems Table */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden">
          {filteredProblems.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-700/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FileText className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                No problems found
              </h3>
              <p className="text-gray-400 mb-6">
                {problems.length === 0
                  ? "No problems available for solution management."
                  : "Try adjusting your search or filters."}
              </p>
              {problems.length === 0 && (
                <button
                  onClick={() => navigate("/createproblem")}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
                >
                  Create First Problem
                </button>
              )}
            </div>
          ) : (
            <>
              {/* Table Header */}
              <div className="px-4 sm:px-6 py-4 border-b border-white/10 bg-white/5">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-lg font-semibold text-white mb-2 sm:mb-0">
                    Problems ({filteredProblems.length})
                  </h3>
                  <div className="text-sm text-gray-400">
                    Showing {filteredProblems.length} of {problems.length}{" "}
                    problems
                  </div>
                </div>
              </div>

              {/* Table Content - Responsive */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="px-4 sm:px-6 py-4 text-left text-sm font-semibold text-gray-300 uppercase tracking-wider">
                        Problem Details
                      </th>
                      <th className="px-4 sm:px-6 py-4 text-left text-sm font-semibold text-gray-300 uppercase tracking-wider">
                        Category
                      </th>
                      <th className="px-4 sm:px-6 py-4 text-left text-sm font-semibold text-gray-300 uppercase tracking-wider">
                        Difficulty
                      </th>
                      <th className="px-4 sm:px-6 py-4 text-right text-sm font-semibold text-gray-300 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {filteredProblems.map((problem) => (
                      <SolutionPart
                        key={problem._id}
                        problem={problem}
                        onSolutionUpdate={handleSolutionUpdate}
                        onDeleteClick={handleDeleteClick}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes modal-in {
          0% {
            opacity: 0;
            transform: scale(0.9) translateY(20px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        .animate-modal-in {
          animation: modal-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Solution;