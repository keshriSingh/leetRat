import React, { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";
import Navbar from "./Navbar";
import {
  ArrowLeft,
  Search,
  Trophy,
  Crown,
  Medal,
  TrendingUp,
  Users,
  Target,
  Star,
  Zap,
  Award,
  Sparkles
} from "lucide-react";
import { useNavigate } from "react-router";

function Leaderboard() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchAllUsers = async () => {
    try {
      setLoading(true);
      const response = await axiosClient.get("/user/allUser");
      
      // Filter out admin users and only show regular users + premium users
      const regularUsers = response?.data?.filter(user => user.role !== 'admin')
        .map(user => ({
          ...user,
          solvedCount: user.problemSolved?.length || 0
        })) || [];
      
      // Sort by problems solved (descending)
      const sortedUsers = regularUsers.sort((a, b) => b.solvedCount - a.solvedCount);
      setUsers(sortedUsers);
      setFilteredUsers(sortedUsers);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let filtered = users;

    if (searchTerm) {
      filtered = filtered.filter(
        (user) =>
          user.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.emailId?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredUsers(filtered);
  }, [searchTerm, users]);

  useEffect(() => {
    fetchAllUsers();
  }, []);

  const getRankIcon = (index) => {
    switch (index) {
      case 0:
        return <Trophy className="w-6 h-6 text-yellow-400" />;
      case 1:
        return <Medal className="w-6 h-6 text-gray-300" />;
      case 2:
        return <Medal className="w-6 h-6 text-amber-600" />;
      default:
        return <div className="w-6 h-6 flex items-center justify-center">
          <span className="text-gray-400 font-bold text-sm">{index + 1}</span>
        </div>;
    }
  };

  const getRankColor = (index) => {
    switch (index) {
      case 0:
        return "from-yellow-400 to-amber-500 shadow-yellow-500/25";
      case 1:
        return "from-gray-400 to-gray-500 shadow-gray-500/25";
      case 2:
        return "from-amber-600 to-orange-500 shadow-amber-500/25";
      default:
        return "from-blue-500 to-purple-600 shadow-blue-500/25";
    }
  };

  const getScoreColor = (count) => {
    if (count >= 50) return "text-green-400";
    if (count >= 30) return "text-yellow-400";
    if (count >= 15) return "text-orange-400";
    if (count >= 5) return "text-blue-400";
    return "text-gray-400";
  };

  const getPerformanceLevel = (count) => {
    if (count >= 50) return "Expert Coder";
    if (count >= 30) return "Advanced Coder";
    if (count >= 15) return "Intermediate Coder";
    if (count >= 5) return "Beginner Coder";
    return "New Coder";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <Navbar />
        <div className="flex items-center justify-center min-h-[80vh]">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-white text-lg">Loading Leaderboard...</p>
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

      <div className="relative px-4 sm:px-6 lg:px-8 py-8 max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-yellow-500/25">
                <Trophy className="w-10 h-10 text-white" />
              </div>
              <div className="absolute -inset-2 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-2xl blur-lg opacity-30"></div>
            </div>
          </div>
          
          <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text mb-3">
            Leaderboard
          </h1>
          <p className="text-gray-400 text-lg">
            Compete with fellow coders and climb the ranks!
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white/5 rounded-xl p-4 border border-white/10 text-center hover:bg-white/10 transition-all duration-300">
            <div className="text-2xl font-bold text-white mb-1">
              {users.length}
            </div>
            <div className="text-gray-400 text-sm flex items-center justify-center space-x-2">
              <Users className="w-4 h-4" />
              <span>Active Coders</span>
            </div>
          </div>
          
          <div className="bg-white/5 rounded-xl p-4 border border-white/10 text-center hover:bg-white/10 transition-all duration-300">
            <div className="text-2xl font-bold text-white mb-1">
              {users.reduce((sum, user) => sum + user.solvedCount, 0)}
            </div>
            <div className="text-gray-400 text-sm flex items-center justify-center space-x-2">
              <Target className="w-4 h-4" />
              <span>Problems Solved</span>
            </div>
          </div>
          
          <div className="bg-white/5 rounded-xl p-4 border border-white/10 text-center hover:bg-white/10 transition-all duration-300">
            <div className="text-2xl font-bold text-white mb-1">
              {users[0]?.solvedCount || 0}
            </div>
            <div className="text-gray-400 text-sm flex items-center justify-center space-x-2">
              <TrendingUp className="w-4 h-4" />
              <span>Top Score</span>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="bg-white/5 rounded-xl p-4 border border-white/10 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Find a coder..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-800/50 border border-gray-600 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-200"
            />
          </div>
        </div>

        {/* Leaderboard */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden">
          {/* Header */}
          <div className="px-6 py-4 border-b border-white/10 bg-gradient-to-r from-yellow-500/10 to-amber-500/10">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white flex items-center space-x-2">
                <Zap className="w-5 h-5 text-yellow-400" />
                <span>Top Coders Ranking</span>
              </h3>
              <div className="text-sm text-gray-300">
                {filteredUsers.length} {filteredUsers.length === 1 ? 'coder' : 'coders'}
              </div>
            </div>
          </div>

          {/* Leaderboard List */}
          <div className="divide-y divide-white/10">
            {filteredUsers.map((user, index) => (
              <div
                key={user._id}
                className={`p-6 transition-all duration-300 hover:bg-white/5 ${
                  index < 3 ? 'bg-gradient-to-r from-white/5 to-white/10' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 flex-1">
                    {/* Rank */}
                    <div className="flex items-center justify-center w-12">
                      {getRankIcon(index)}
                    </div>

                    {/* User Avatar */}
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${getRankColor(index)} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                      {user.firstName?.charAt(0).toUpperCase()}
                    </div>

                    {/* User Info */}
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="text-white font-semibold text-lg">
                          {user.firstName} {user.lastName}
                        </h4>
                        {user.role === 'premium' && (
                          <div className="flex items-center space-x-1">
                            <Crown className="w-4 h-4 text-yellow-400" />
                            <Sparkles className="w-3 h-3 text-yellow-400" />
                          </div>
                        )}
                      </div>
                      <div className="flex items-center space-x-3 text-sm">
                        <span className="text-gray-400">{user.emailId}</span>
                        <span className="text-blue-400 font-medium">
                          {getPerformanceLevel(user.solvedCount)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Score */}
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${getScoreColor(user.solvedCount)}`}>
                      {user.solvedCount}
                    </div>
                    <div className="text-gray-400 text-sm">solved</div>
                  </div>
                </div>

                {/* Progress Bar for Top 3 */}
                {index < 3 && users[0]?.solvedCount > 0 && (
                  <div className="mt-4 flex items-center space-x-3">
                    <div className="flex-1 bg-gray-700 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full bg-gradient-to-r ${getRankColor(index)} transition-all duration-1000`}
                        style={{
                          width: `${(user.solvedCount / users[0].solvedCount) * 100}%`
                        }}
                      ></div>
                    </div>
                    <span className="text-gray-400 text-sm">
                      {Math.round((user.solvedCount / users[0].solvedCount) * 100)}% of #1
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {filteredUsers.length === 0 && (
            <div className="text-center py-12">
              <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">No coders found</p>
              <p className="text-gray-500 text-sm mt-1">
                {searchTerm ? "Try a different search term" : "Be the first to join the leaderboard!"}
              </p>
            </div>
          )}
        </div>

        {/* Call to Action */}
        <div className="mt-8 text-center">
          <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl p-6 border border-blue-500/20">
            <h3 className="text-white font-semibold text-lg mb-2">
              Ready to climb the ranks?
            </h3>
            <p className="text-gray-400 mb-4">
              Solve more problems to improve your position on the leaderboard
            </p>
            <button
              onClick={() => navigate('/problems')}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Start Solving Problems
            </button>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-6 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
            <div className="flex items-center space-x-2">
              <Trophy className="w-4 h-4 text-yellow-400" />
              <span>1st Place</span>
            </div>
            <div className="flex items-center space-x-2">
              <Medal className="w-4 h-4 text-gray-300" />
              <span>2nd Place</span>
            </div>
            <div className="flex items-center space-x-2">
              <Medal className="w-4 h-4 text-amber-600" />
              <span>3rd Place</span>
            </div>
            <div className="flex items-center space-x-2">
              <Crown className="w-4 h-4 text-yellow-400" />
              <span>Premium Member</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Leaderboard;