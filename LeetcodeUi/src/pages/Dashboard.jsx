import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import axiosClient from "../utils/axiosClient";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  SquarePen,
  Trash2,
  Search,
  Filter,
  Plus,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Eye,
  X,
} from "lucide-react";

function Dashboard() {
  const [problems, setProblems] = useState([]);
  const [filteredProblems, setFilteredProblems] = useState([]);
  const navigate = useNavigate();
  const [showDelete, setShowDelete] = useState(false);
  const [err, setErr] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");
  const [selectedTag, setSelectedTag] = useState("all");
  
  // Delete modal state
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    problem: null,
    deleting: false
  });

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

  const fetchAllProblems = async () => {
    try {
      setLoading(true);
      const response = await axiosClient.get("/problem/user/allProblem");
      setProblems(response?.data || []);
      setFilteredProblems(response?.data || []);
    } catch (error) {
      console.log(error);
      setErr(true);
    } finally {
      setLoading(false);
    }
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
      await axiosClient.delete("/problem/delete/" + deleteModal.problem._id);
      
      setProblems((prev) => prev.filter((problem) => problem._id !== deleteModal.problem._id));
      setFilteredProblems((prev) => prev.filter((problem) => problem._id !== deleteModal.problem._id));
      
      setDeleteModal({
        isOpen: false,
        problem: null,
        deleting: false
      });
      
      setShowDelete(true);
      setTimeout(() => {
        setShowDelete(false);
      }, 3000);
    } catch (error) {
      console.log(error);
      setErr(true);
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

  // Filter problems based on search and filters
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

  useEffect(() => {
    fetchAllProblems();
  }, []);

  const uniqueTags = [...new Set(problems.map((problem) => problem.tags))];

  // Delete Modal Component
  const DeleteModal = () => {
    if (!deleteModal.isOpen) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
        <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-white/10 shadow-2xl shadow-red-500/20 max-w-md w-full mx-auto animate-modal-in">
          {/* Modal Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-red-500/20 rounded-xl flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">
                  Delete Problem
                </h3>
                <p className="text-gray-400 text-sm">
                  This action cannot be undone
                </p>
              </div>
            </div>
            <button
              onClick={handleDeleteClose}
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
                    tagColors[deleteModal.problem?.tags] || "from-gray-500 to-gray-600"
                  }`}
                ></div>
                <div className="min-w-0 flex-1">
                  <p className="text-white font-medium text-sm truncate">
                    {deleteModal.problem?.title}
                  </p>
                  <p className="text-gray-400 text-xs">
                    {deleteModal.problem?.tags} • {deleteModal.problem?.difficulty}
                  </p>
                </div>
              </div>
            </div>

            <p className="text-gray-300 text-sm leading-relaxed">
              Are you sure you want to delete this problem? This will remove the problem permanently 
              along with any associated solutions and data.
            </p>
          </div>

          {/* Modal Footer */}
          <div className="flex items-center justify-end space-x-3 p-6 border-t border-white/10 bg-white/5 rounded-b-2xl">
            <button
              onClick={handleDeleteClose}
              disabled={deleteModal.deleting}
              className="px-4 sm:px-6 py-2.5 text-gray-300 hover:text-white border border-gray-600 hover:border-gray-500 rounded-xl font-medium transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              onClick={handleDeleteConfirm}
              disabled={deleteModal.deleting}
              className="px-4 sm:px-6 py-2.5 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white rounded-xl font-medium transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {deleteModal.deleting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Deleting...</span>
                </>
              ) : (
                <>
                  <Trash2 className="w-4 h-4" />
                  <span>Delete Problem</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    );
  };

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
              Loading Problems...
            </p>
            <p className="text-gray-400 text-sm">
              Fetching your problem database
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <Navbar />

      {/* Delete Modal */}
      <DeleteModal />

      {/* Notifications */}
      {err && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50">
          <div className="bg-red-500/90 backdrop-blur-sm text-white px-6 py-3 rounded-2xl border border-red-400/30 shadow-2xl shadow-red-500/20 flex items-center space-x-3 animate-fade-in">
            <AlertCircle className="w-5 h-5" />
            <span className="font-semibold">
              Error occurred while loading problems.
            </span>
          </div>
        </div>
      )}

      {showDelete && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50">
          <div className="bg-green-500/90 backdrop-blur-sm text-white px-6 py-3 rounded-2xl border border-green-400/30 shadow-2xl shadow-green-500/20 flex items-center space-x-3 animate-fade-in">
            <CheckCircle2 className="w-5 h-5" />
            <span className="font-semibold">Problem deleted successfully!</span>
          </div>
        </div>
      )}

      <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto">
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
              <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Problem Dashboard
              </h1>
              <p className="text-gray-400 mt-2">
                Manage and organize your coding problems ({problems.length}{" "}
                total)
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate("/createproblem")}
            className="group bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25 flex items-center space-x-2 cursor-pointer"
          >
            <Plus className="w-5 h-5" />
            <span>Create Problem</span>
          </button>
        </div>

        {/* Search and Filters */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 mb-8">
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
                <Filter className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                No problems found
              </h3>
              <p className="text-gray-400 mb-6">
                {problems.length === 0
                  ? "You haven't created any problems yet."
                  : "Try adjusting your search or filters."}
              </p>
              {problems.length === 0 && (
                <button
                  onClick={() => navigate("/createproblem")}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-300 hover:scale-105"
                >
                  Create Your First Problem
                </button>
              )}
            </div>
          ) : (
            <>
              {/* Table Header */}
              <div className="px-6 py-4 border-b border-white/10 bg-white/5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">
                    Problems ({filteredProblems.length})
                  </h3>
                  <div className="text-sm text-gray-400">
                    Showing {filteredProblems.length} of {problems.length}{" "}
                    problems
                  </div>
                </div>
              </div>

              {/* Table Content */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300 uppercase tracking-wider">
                        Problem
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300 uppercase tracking-wider">
                        Category
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300 uppercase tracking-wider">
                        Difficulty
                      </th>
                      <th className="px-6 py-4 text-right text-sm font-semibold text-gray-300 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {filteredProblems.map((problem) => (
                      <tr
                        key={problem._id}
                        className="group hover:bg-white/5 transition-all duration-300"
                      >
                        <td
                         onClick={()=>navigate('/question/'+problem._id)} 
                        className="px-6 py-4 cursor-pointer">
                          <div className="flex items-center space-x-3">
                            <div
                              className={`w-3 h-3 rounded-full bg-gradient-to-r ${
                                tagColors[problem.tags] ||
                                "from-gray-500 to-gray-600"
                              }`}
                            ></div>
                            <div>
                              <div className="text-sm  font-medium text-white group-hover:text-blue-300 transition-colors">
                                {problem.title}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${
                              tagColors[problem.tags] ||
                              "from-gray-500 to-gray-600"
                            } text-white`}
                          >
                            {problem.tags.charAt(0).toUpperCase() +
                              problem.tags.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              difficultyStyles[problem.difficulty]
                            }`}
                          >
                            {problem.difficulty.charAt(0).toUpperCase() +
                              problem.difficulty.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end space-x-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <button
                              onClick={() =>
                                navigate("/editproblem/" + problem._id)
                              }
                              className="p-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 hover:text-blue-200 rounded-xl transition-all duration-200 hover:scale-110 border border-blue-500/30 cursor-pointer"
                              title="Edit Problem"
                            >
                              <SquarePen className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteClick(problem)}
                              className="p-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 hover:text-red-200 rounded-xl transition-all duration-200 hover:scale-110 border border-red-500/30 cursor-pointer"
                              title="Delete Problem"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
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
}

export default Dashboard;