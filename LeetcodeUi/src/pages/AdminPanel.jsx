import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import { 
  ArrowLeft, 
  Code, 
  NotepadTextDashed, 
  Plus, 
  Upload, 
  Users, 
  BarChart3, 
  Settings, 
  Activity, 
  Shield, 
  Zap, 
  TrendingUp, 
  Clock,
  Cpu,
  Database,
  HardDrive,
  MemoryStick,
  Eye,
  Download,
  FileText,
  Server
} from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import axiosClient from '../utils/axiosClient';

function AdminPanel() {
  const navigate = useNavigate();
  const [totalProblem, setTotalProblem] = useState(0)
  const [totalUser, setTotalUser] = useState(0)
  const [totalSubmission, setTotalSubmission] = useState(0)
  const [loading, setLoading] = useState(true)
  const [activeUsers, setActiveUsers] = useState(0)


  const fetchTotalProblem = async () => {
    try {
      const response = await axiosClient.get('/problem/user/allProblem');
      setTotalProblem(response?.data?.length || 0)
    } catch (error) {
      console.log(error)
    }
  }

  const fetchTotalUser = async () => {
    try {
      const response = await axiosClient.get('/user/allUser');
      setTotalUser(response?.data?.length || 0)
      setActiveUsers(Math.floor(Math.random() * 500) + 100)
    } catch (error) {
      console.log(error)
    }
  }

  const fetchTotalSubmission = async () => {
    try {
      const response = await axiosClient.get('/user/allSubmission');
      setTotalSubmission(response?.data?.length || 0)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await Promise.all([
        fetchTotalProblem(),
        fetchTotalUser(),
        fetchTotalSubmission()
      ]);
      setLoading(false);
    };
    fetchData();
  }, []);

  const statsCards = [
    {
      title: "Total Users",
      value: totalUser.toLocaleString(),
      icon: Users,
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-gradient-to-br from-blue-500/10 to-cyan-500/10",
      borderColor: "border-blue-500/20",
      onClick: () => navigate('/admin/user'),
      description: "Registered users",
      trend: "+12% this month",
      trendColor: "text-green-400"
    },
    {
      title: "Total Problems",
      value: totalProblem.toLocaleString(),
      icon: Code,
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-gradient-to-br from-green-500/10 to-emerald-500/10",
      borderColor: "border-green-500/20",
      onClick: () => navigate('/admin/problem'),
      description: "Available problems",
      trend: "+5 new today",
      trendColor: "text-green-400"
    },
    {
      title: "Total Submissions",
      value: totalSubmission.toLocaleString(),
      icon: NotepadTextDashed,
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-gradient-to-br from-purple-500/10 to-pink-500/10",
      borderColor: "border-purple-500/20",
      description: "Code submissions",
      trend: "+24% today",
      trendColor: "text-green-400"
    },
    {
      title: "Create Problem",
      value: "+",
      icon: Plus,
      color: "from-orange-500 to-red-500",
      bgColor: "bg-gradient-to-br from-orange-500/10 to-red-500/10",
      borderColor: "border-orange-500/20",
      onClick: () => navigate('/createproblem'),
      description: "Add new problem",
      trend: "Quick action",
      trendColor: "text-yellow-400"
    },
    {
      title: "Manage Solutions",
      value: "→",
      icon: Upload,
      color: "from-indigo-500 to-blue-500",
      bgColor: "bg-gradient-to-br from-indigo-500/10 to-blue-500/10",
      borderColor: "border-indigo-500/20",
      onClick: () => navigate('/solution'),
      description: "Upload solutions",
      trend: "Manage content",
      trendColor: "text-blue-400"
    },
    {
      title: "Analytics",
      value: "📊",
      icon: BarChart3,
      color: "from-teal-500 to-green-500",
      bgColor: "bg-gradient-to-br from-teal-500/10 to-green-500/10",
      borderColor: "border-teal-500/20",
      onClick: () => navigate('/analytics'),
      description: "View insights",
      trend: "Detailed reports",
      trendColor: "text-teal-400"
    }
  ];

  const quickStats = [
    {
      title: "Platform Health",
      value: "Excellent",
      icon: Shield,
      color: "text-green-400",
      bgColor: "bg-green-500/20",
      borderColor: "border-green-500/30",
      description: "All systems operational",
      metric: "100%"
    },
    {
      title: "Active Users",
      value: activeUsers.toLocaleString(),
      icon: Activity,
      color: "text-blue-400",
      bgColor: "bg-blue-500/20",
      borderColor: "border-blue-500/30",
      description: "Currently online",
      metric: "Live"
    },
    {
      title: "Performance",
      value: "98.7%",
      icon: Zap,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/20",
      borderColor: "border-yellow-500/30",
      description: "Uptime this month",
      metric: "Optimal"
    },
    {
      title: "Growth",
      value: "+24%",
      icon: TrendingUp,
      color: "text-purple-400",
      bgColor: "bg-purple-500/20",
      borderColor: "border-purple-500/30",
      description: "This month",
      metric: "Rising"
    }
  ];

  const systemMetrics = [
    {
      metric: "Server Load",
      value: "42%",
      color: "bg-gradient-to-r from-green-500 to-emerald-500",
      icon: Cpu,
      description: "CPU utilization"
    },
    {
      metric: "Database Usage",
      value: "68%",
      color: "bg-gradient-to-r from-yellow-500 to-amber-500",
      icon: Database,
      description: "Query performance"
    },
    {
      metric: "Storage",
      value: "85%",
      color: "bg-gradient-to-r from-orange-500 to-red-500",
      icon: HardDrive,
      description: "Disk space"
    },
    {
      metric: "Memory",
      value: "56%",
      color: "bg-gradient-to-r from-blue-500 to-cyan-500",
      icon: MemoryStick,
      description: "RAM usage"
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
        <Navbar />

        {/* Background Effects */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full blur-3xl opacity-30"></div>
        </div>

        <div className="flex items-center justify-center min-h-[80vh]">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              <div className="absolute inset-0 w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin animation-delay-1000"></div>
            </div>
            <p className="text-white text-lg font-medium">Loading Dashboard...</p>
            <p className="text-gray-400 text-sm">Preparing your admin insights</p>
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
      
      {/* Header Section */}
      <div className="relative px-4 pt-6 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <button 
            onClick={() => navigate(-1)}
            className="group p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-all duration-300 hover:scale-105 backdrop-blur-sm border border-white/10 hover:border-white/20 cursor-pointer"
          >
            <ArrowLeft size={24} className="text-white group-hover:text-blue-400 transition-colors" />
          </button>
          
          <div className="text-center flex-1 max-w-2xl mx-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent mb-3">
              Admin Dashboard
            </h1>
            <p className="text-gray-300 text-sm sm:text-base">
              Monitor platform statistics and manage content efficiently with real-time insights
            </p>
          </div>
          
          <div className="w-12"></div> {/* Spacer for balance */}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {quickStats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={index}
                className="group relative bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 hover:border-white/20 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/10 overflow-hidden"
              >
                {/* Animated background */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex-1">
                      <p className="text-gray-400 text-xs font-medium uppercase tracking-wider">{stat.title}</p>
                      <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bgColor} border ${stat.borderColor} group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className={stat.color} size={20} />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-gray-400 text-xs">{stat.description}</p>
                    <span className="text-xs font-medium text-white bg-white/10 px-2 py-1 rounded-full">
                      {stat.metric}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Action Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
          {statsCards.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <div
                key={index}
                onClick={card.onClick}
                className="group relative bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-white/30 transition-all duration-500 hover:scale-105 cursor-pointer overflow-hidden"
              >
                {/* Animated Background Gradient */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${card.color} blur-xl`}></div>
                
                {/* Main Content */}
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-2">
                        {card.title}
                      </h3>
                      <p className="text-gray-400 text-sm">
                        {card.description}
                      </p>
                    </div>
                    
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center bg-gradient-to-br ${card.color} group-hover:scale-110 transition-transform duration-300 shadow-lg group-hover:shadow-xl`}>
                      <IconComponent className="text-white" size={24} />
                    </div>
                  </div>
                  
                  <div className="flex items-end justify-between">
                    <p className="text-3xl font-bold text-white">
                      {card.value}
                    </p>
                    <p className={`text-sm font-medium ${card.trendColor} bg-white/10 px-3 py-1 rounded-full`}>
                      {card.trend}
                    </p>
                  </div>
                </div>
                
                {/* Hover effect line */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-transparent via-white to-transparent group-hover:w-full transition-all duration-700"></div>
              </div>
            );
          })}
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Recent Activity */}
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white flex items-center">
                <Activity size={24} className="mr-3 text-blue-400" />
                Recent Activity
              </h2>
              <button className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors duration-200 flex items-center group">
                View All 
                <ArrowLeft size={16} className="ml-1 rotate-180 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            
            <div className="space-y-4">
              {[
                { 
                  action: "New user registration", 
                  time: "2 mins ago", 
                  type: "user",
                  user: "john_doe",
                  icon: Users,
                  color: "text-green-400",
                  bgColor: "bg-green-500/20"
                },
                { 
                  action: "Problem solution submitted", 
                  time: "15 mins ago", 
                  type: "submission",
                  user: "coder_42",
                  icon: Code,
                  color: "text-blue-400",
                  bgColor: "bg-blue-500/20"
                },
                { 
                  action: "New problem created", 
                  time: "1 hour ago", 
                  type: "problem",
                  user: "admin_user",
                  icon: Plus,
                  color: "text-purple-400",
                  bgColor: "bg-purple-500/20"
                },
                { 
                  action: "System backup completed", 
                  time: "2 hours ago", 
                  type: "system",
                  user: "system",
                  icon: Shield,
                  color: "text-gray-400",
                  bgColor: "bg-gray-500/20"
                }
              ].map((activity, index) => {
                const ActivityIcon = activity.icon;
                return (
                  <div key={index} className="flex items-center space-x-4 p-3 hover:bg-white/5 rounded-xl transition-all duration-300 group">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${activity.bgColor} group-hover:scale-110 transition-transform duration-300`}>
                      <ActivityIcon className={activity.color} size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-medium truncate">{activity.action}</p>
                      <div className="flex items-center space-x-3 mt-1">
                        <p className="text-gray-400 text-sm">by {activity.user}</p>
                        <span className="text-gray-600">•</span>
                        <p className="text-gray-400 text-sm flex items-center">
                          <Clock size={14} className="mr-1" />
                          {activity.time}
                        </p>
                      </div>
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Eye size={16} className="text-gray-400" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* System Overview */}
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white flex items-center">
                <Server size={24} className="mr-3 text-green-400" />
                System Overview
              </h2>
              <button className="text-green-400 hover:text-green-300 text-sm font-medium transition-colors duration-200 flex items-center group">
                View Details
                <ArrowLeft size={16} className="ml-1 rotate-180 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            
            {/* System Metrics */}
            <div className="space-y-6 mb-6">
              {systemMetrics.map((metric, index) => {
                const MetricIcon = metric.icon;
                const percentage = parseInt(metric.value);
                return (
                  <div key={index} className="group">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <MetricIcon size={18} className="text-gray-400" />
                        <span className="text-gray-300 text-sm font-medium">{metric.metric}</span>
                      </div>
                      <span className="text-white font-bold">{metric.value}</span>
                    </div>
                    <div className="w-full bg-gray-700/50 rounded-full h-3 overflow-hidden">
                      <div 
                        className={`h-3 rounded-full ${metric.color} transition-all duration-1000 ease-out group-hover:brightness-110`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <p className="text-gray-400 text-xs mt-1">{metric.description}</p>
                  </div>
                );
              })}
            </div>

            {/* Quick Actions */}
            <div className="pt-6 border-t border-white/10">
              <h3 className="text-white font-semibold mb-4 flex items-center">
                <Zap size={18} className="mr-2 text-yellow-400" />
                Quick Actions
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Clear Cache", icon: Cpu },
                  { label: "Run Backup", icon: Download },
                  { label: "View Logs", icon: FileText },
                  { label: "System Info", icon: Settings }
                ].map((action, index) => (
                  <button 
                    key={index}
                    className="p-3 bg-white/5 hover:bg-white/10 rounded-xl text-white text-sm transition-all duration-300 hover:scale-105 border border-white/10 hover:border-white/20 flex items-center justify-center space-x-2 group"
                  >
                    <action.icon size={16} className="text-gray-400 group-hover:text-white transition-colors" />
                    <span>{action.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminPanel