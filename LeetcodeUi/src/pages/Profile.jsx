import React, { useEffect, useState } from 'react';
import Navbar from './Navbar';
import axiosClient from '../utils/axiosClient';
import { ArrowLeft, Code, Calendar, ChevronRight, X, Edit3, Award, Target, TrendingUp, Clock, BarChart3 } from 'lucide-react';
import { useNavigate } from 'react-router';

function Profile() {
  const [profile, setProfile] = useState('');
  const [submission, setSubmission] = useState(null);
  const [problems, setProblems] = useState(null);
  const [easy, setEasy] = useState(0);
  const [medium, setMedium] = useState(0);
  const [hard, setHard] = useState(0);
  const [solvedEasy, setSolvedEasy] = useState(0);
  const [solvedMedium, setSolvedMedium] = useState(0);
  const [solvedHard, setSolvedHard] = useState(0);
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [code, setCode] = useState('');
  const [activeTab, setActiveTab] = useState('stats');

  const fetchProfile = async () => {
    try {
      const response = await axiosClient.get('/user/getProfile');
      setProfile(response?.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchSubmission = async () => {
    try {
      const response = await axiosClient.get('/user/allSubmission');
      setSubmission(response?.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchAllProblems = async () => {
    try {
      const response = await axiosClient.get('/problem/user/allProblem');
      setProblems(response?.data);
    } catch (error) {
      console.log(error);
    }
  };

  const countDifficulty = () => {
    let e = 0, m = 0, h = 0;
    problems?.forEach((p) => {
      if (p.difficulty === 'easy') e++;
      else if (p.difficulty === 'medium') m++;
      else h++;
    });
    setEasy(e);
    setMedium(m);
    setHard(h);
  };

  const countSolvedDifficulty = () => {
    let e = 0, m = 0, h = 0;
    profile?.problemSolved?.forEach((s) => {
      if (s.difficulty === 'easy') e++;
      else if (s.difficulty === 'medium') m++;
      else h++;
    });
    setSolvedEasy(e);
    setSolvedMedium(m);
    setSolvedHard(h);
  };

  useEffect(() => {
    fetchProfile();
    fetchSubmission();
    fetchAllProblems();
  }, []);

  useEffect(() => {
    countDifficulty();
    countSolvedDifficulty();
  }, [problems, profile]);

  const formatDate = (d) => new Date(d).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

  const showCode = (co) => {
    setCode(co);
    setIsOpen(true);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'accepted':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'wrong':
      case 'error':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'accepted':
        return '✅';
      case 'wrong':
      case 'error':
        return '❌';
      case 'pending':
        return '⏳';
      default:
        return '❓';
    }
  };

  const calculateProgress = (solved, total) => {
    return total > 0 ? (solved / total) * 100 : 0;
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'text-green-500';
      case 'medium': return 'text-yellow-500';
      case 'hard': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <Navbar />

      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full blur-3xl opacity-30"></div>
      </div>

      <div className="relative pt-6 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-3 text-gray-600 hover:text-gray-800 transition-colors group cursor-pointer"
          >
            <div className="p-2 bg-white rounded-xl shadow-sm border border-gray-200 group-hover:shadow-md transition-all">
              <ArrowLeft size={20} />
            </div>
          </button>
          
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-white to-purple-400 bg-clip-text text-transparent">
              Profile Dashboard
            </h1>
            <p className="text-gray-200 mt-2">Track your coding journey</p>
          </div>
          
          <div className="w-12"></div> {/* Spacer for balance */}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Left Sidebar - Profile Card */}
          <div className="xl:col-span-1 space-y-6">
            {/* Profile Card */}
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
              <div className="flex flex-col items-center">
                <div className="relative mb-4">
                  <div className="relative">
                    <img
                      src={profile.photoUrl || '/default-avatar.png'}
                      alt="Profile"
                      className="w-24 h-24 rounded-2xl object-cover border-4 border-white shadow-lg"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-2 shadow-lg">
                      <Award size={16} className="text-white" />
                    </div>
                  </div>
                </div>
                
                <h2 className="text-xl font-bold text-gray-800 text-center mb-1">
                  {profile.firstName} {profile.lastName}
                </h2>
                <p className="text-gray-500 text-sm font-medium mb-4 text-center">{profile.emailId}</p>
                
                <button
                  onClick={() => navigate('/profile/edit')}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl cursor-pointer"
                >
                  <Edit3 size={16} />
                  Edit Profile
                </button>
              </div>

              {/* Stats Summary */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-blue-50 rounded-xl">
                    <div className="text-xl font-bold text-blue-600">{profile?.problemSolved?.length || 0}</div>
                    <div className="text-xs text-blue-500 font-medium">Solved</div>
                  </div>
                  <div className="text-center p-3 bg-purple-50 rounded-xl">
                    <div className="text-xl font-bold text-purple-600">{submission?.length || 0}</div>
                    <div className="text-xs text-purple-500 font-medium">Submissions</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <BarChart3 size={18} className="text-blue-500" />
                Quick Stats
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 text-sm">Success Rate</span>
                  <span className="font-bold text-gray-800">
                    {submission?.length > 0 
                      ? Math.round((profile?.problemSolved?.length / submission?.length) * 100) 
                      : 0}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 text-sm">Active Streak</span>
                  <span className="font-bold text-gray-800">0 days</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 text-sm">Joined</span>
                  <span className="font-bold text-gray-800">
                    {profile.createdAt ? formatDate(profile.createdAt) : 'N/A'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="xl:col-span-3 space-y-6">
            {/* Main Stats Card */}
            <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl p-6 shadow-2xl transform transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-4xl sm:text-5xl font-black text-white mb-2">
                    {profile?.problemSolved?.length || 0}
                    <span className="text-white/70 text-2xl sm:text-3xl">/{problems?.length || 0}</span>
                  </div>
                  <div className="text-lg font-semibold text-white/90">Problems Solved</div>
                  <div className="text-sm text-white/70 mt-1 flex items-center gap-1">
                    <TrendingUp size={16} />
                    Keep pushing your limits!
                  </div>
                </div>
                <Target size={60} className="text-white/20 hidden lg:block" />
              </div>
            </div>

            {/* Difficulty Progress Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Easy Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-green-500 font-bold text-lg group-hover:text-green-600 transition-colors">Easy</p>
                    <p className="font-bold text-gray-800 text-2xl">
                      {solvedEasy}<span className="text-gray-400 text-lg">/{easy}</span>
                    </p>
                  </div>
                  <div className="text-2xl group-hover:scale-110 transition-transform">🌱</div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                  <div 
                    className="bg-green-500 h-3 rounded-full transition-all duration-1000 ease-out group-hover:bg-green-600"
                    style={{ width: `${calculateProgress(solvedEasy, easy)}%` }}
                  ></div>
                </div>
                <div className="text-right text-sm text-gray-500">
                  {Math.round(calculateProgress(solvedEasy, easy))}%
                </div>
              </div>

              {/* Medium Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-yellow-500 font-bold text-lg group-hover:text-yellow-600 transition-colors">Medium</p>
                    <p className="font-bold text-gray-800 text-2xl">
                      {solvedMedium}<span className="text-gray-400 text-lg">/{medium}</span>
                    </p>
                  </div>
                  <div className="text-2xl group-hover:scale-110 transition-transform">⚡</div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                  <div 
                    className="bg-yellow-500 h-3 rounded-full transition-all duration-1000 ease-out group-hover:bg-yellow-600"
                    style={{ width: `${calculateProgress(solvedMedium, medium)}%` }}
                  ></div>
                </div>
                <div className="text-right text-sm text-gray-500">
                  {Math.round(calculateProgress(solvedMedium, medium))}%
                </div>
              </div>

              {/* Hard Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-red-500 font-bold text-lg group-hover:text-red-600 transition-colors">Hard</p>
                    <p className="font-bold text-gray-800 text-2xl">
                      {solvedHard}<span className="text-gray-400 text-lg">/{hard}</span>
                    </p>
                  </div>
                  <div className="text-2xl group-hover:scale-110 transition-transform">🔥</div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                  <div 
                    className="bg-red-500 h-3 rounded-full transition-all duration-1000 ease-out group-hover:bg-red-600"
                    style={{ width: `${calculateProgress(solvedHard, hard)}%` }}
                  ></div>
                </div>
                <div className="text-right text-sm text-gray-500">
                  {Math.round(calculateProgress(solvedHard, hard))}%
                </div>
              </div>
            </div>

            {/* Submissions Section */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="border-b border-gray-200">
                <div className="flex space-x-6 px-6 pt-4">
                  <button
                    onClick={() => setActiveTab('stats')}
                    className={`pb-3 px-1 font-semibold transition-all ${
                      activeTab === 'stats'
                        ? 'text-blue-600 border-b-2 border-blue-600'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    Recent Submissions
                  </button>
                </div>
              </div>

              <div className="p-6">
                {!submission?.length ? (
                  <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                    <Code size={64} className="mb-4 opacity-50" />
                    <p className="text-lg font-medium mb-2 text-gray-500">No submissions yet</p>
                    <p className="text-center text-gray-500 mb-6 max-w-md">
                      Start solving problems to see your coding journey unfold!
                    </p>
                    <button
                      onClick={() => navigate('/problems')}
                      className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl cursor-pointer"
                    >
                      Start Solving
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                    {submission?.slice().reverse().map((sub) => (
                      <div
                        key={sub._id}
                        onClick={() => showCode(sub.code)}
                        className="group bg-gray-50 hover:bg-blue-50 border border-gray-200 rounded-xl p-4 cursor-pointer transition-all duration-200 hover:border-blue-300 hover:shadow-md"
                      >
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <span className="text-lg">{getStatusIcon(sub.status)}</span>
                              <div>
                                <h3 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                                  {sub.problemId.title}
                                </h3>
                                <span className={`text-xs font-medium ${getDifficultyColor(sub.problemId.difficulty)}`}>
                                  {sub.problemId.difficulty}
                                </span>
                              </div>
                            </div>
                            <div className="flex flex-wrap items-center gap-4 text-sm">
                              <span className={`px-3 py-1 rounded-full border ${getStatusColor(sub.status)} font-medium text-xs`}>
                                {sub.status}
                              </span>
                              <span className="text-gray-500 font-medium flex items-center gap-1">
                                <Code size={14} />
                                {sub.language}
                              </span>
                              <span className="text-gray-500 flex items-center gap-1">
                                <Calendar size={14} />
                                {formatDate(sub.createdAt)}
                              </span>
                            </div>
                          </div>
                          <ChevronRight size={20} className="text-gray-400 group-hover:text-blue-500 transition-colors self-center" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Code Popup Modal */}
      {isOpen && (
        <div onClick={() => setIsOpen(false)} className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn cursor-pointer">
          <div onClick={(e)=>e.stopPropagation()} className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl animate-scaleIn cursor-auto">
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-800">Submission Code</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-xl transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-1 overflow-auto p-6">
              <pre className="bg-gray-900 text-gray-100 p-6 rounded-xl overflow-x-auto text-sm leading-relaxed font-mono">
                <code>{code}</code>
              </pre>
            </div>
            
            <div className="flex justify-end p-6 border-t border-gray-200 bg-gray-50 rounded-b-2xl">
              <button
                onClick={() => setIsOpen(false)}
                className="px-6 py-3 bg-gradient-to-r from-gray-700 to-gray-900 hover:from-gray-800 hover:to-black text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Profile;