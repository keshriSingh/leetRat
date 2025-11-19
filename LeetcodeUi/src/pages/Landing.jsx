import React, { useEffect, useState } from "react";
import {
  CodeXml,
  Briefcase,
  Brain,
  Trophy,
  Users,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Star,
  TrendingUp,
  Shield,
  Zap,
} from "lucide-react";
import { Link, useNavigate } from "react-router";
import { useSelector } from "react-redux";
import FAQ from "./FAQ";
import Footer from "./Footer";

function Landing() {
  const navigate = useNavigate();
  const { isAuthenticated, loading } = useSelector((state) => state.auth);
  const [isVisible, setIsVisible] = useState(false);

  const faq = [
    {
      question: "What makes LeetRat different?",
      answer:
        "Leetlab offers smart learning paths, real-time progress tracking, and AI-powered help — making coding practice more effective and personalized.",
    },
    {
      question: "Is Leetlab good for beginners?",
      answer:
        "Yes! Leetlab has beginner-friendly problems and step-by-step learning paths to help you start from scratch.",
    },
    {
      question: "How often do you add new problems?",
      answer:
        "We add new coding problems every week, including popular questions from top tech companies.",
    },
    {
      question: "Do I need to install anything to use Leetlab?",
      answer:
        "Nope! Leetlab runs entirely in your browser — no setup or installation needed.",
    },
    {
      question: "Does Leetlab have mock interviews?",
      answer:
        "Yes. We offer mock interviews and timed challenges to help you prepare for real technical interviews.",
    },
    {
      question: "Can I track my progress?",
      answer:
        "Yes! Leetlab gives you detailed progress stats and recommends what to work on next based on your performance.",
    },
    {
      question: "Is there a free version of Leetlab?",
      answer:
        "Yes, Leetlab offers a free plan with access to a selection of problems and features. You can upgrade anytime for full access.",
    },
  ];

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-black">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <div className="absolute inset-0 w-16 h-16 border-4 border-blue-300 border-t-transparent rounded-full animate-spin animation-delay-1000"></div>
        </div>
      </div>
    );
  }

  const stats = [
    {
      number: "100K+",
      label: "Active Users",
      description: "Developers practicing daily",
      icon: Users,
    },
    {
      number: "200+",
      label: "Coding Problems",
      description: "Across all difficulty levels",
      icon: TrendingUp,
    },
    {
      number: "95%",
      label: "Success Rate",
      description: "Users who got job offers",
      icon: Trophy,
    },
    {
      number: "500+",
      label: "Companies",
      description: "Trust our platform",
      icon: Shield,
    },
  ];

  const features = [
    {
      icon: Briefcase,
      title: "Interview Preparation",
      description:
        "Practice with role-specific questions and get instant feedback to improve your performance.",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Brain,
      title: "Smart Solutions",
      description:
        "Detailed explanations and multiple solution approaches for each problem.",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Trophy,
      title: "Pair Programming",
      description: "Real-time collaboration with other learners.",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: Users,
      title: "Community",
      description:
        "Join thousands of developers practicing and learning together.",
      gradient: "from-orange-500 to-red-500",
    },
  ];

  const steps = [
    {
      number: 1,
      title: "Choose Your Path",
      description:
        "Select from curated problem sets based on your skill level, target companies, or specific topics.",
      icon: Zap,
    },
    {
      number: 2,
      title: "Practice Daily",
      description:
        "Solve problems regularly with our interactive coding environment and get instant feedback.",
      icon: Brain,
    },
    {
      number: 3,
      title: "Track & Improve",
      description:
        "Review your performance analytics, learn from detailed solutions, and continuously improve.",
      icon: TrendingUp,
    },
  ];

  return (
    <div className="scroll-smooth bg-gradient-to-br from-gray-900 via-black to-gray-900 overflow-hidden">
      {/* Navigation */}
      <div className="navbar h-20 bg-black/20 shadow-2xl border-b border-white/10 px-4 lg:px-22 fixed top-0 backdrop-blur-xl z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="relative">
              <CodeXml className="stroke-3 size-8 text-blue-400" />
              <div className="absolute inset-0 bg-blue-400 blur-sm opacity-30"></div>
            </div>
            <Link
              to={"/"}
              className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
            >
              LeetRat
            </Link>
          </div>
          <div className="flex space-x-4">
            <Link to={"/login"}>
              <button className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full text-lg font-semibold hover:from-blue-600 hover:to-purple-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-blue-500/25 cursor-pointer">
                Start Practicing
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div
        className={`min-h-screen flex items-center justify-center pt-20 px-4 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="max-w-6xl mx-auto text-center space-y-8">
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight">
              Master Coding{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Challenges
              </span>
              <br />
              with LeetRat
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Improve your programming skills and prepare for technical
              interviews with our collection of coding challenges.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Link to={"/login"} className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl text-lg font-semibold hover:from-blue-600 hover:to-purple-600 transform hover:scale-105 transition-all duration-200 shadow-2xl hover:shadow-blue-500/30 flex items-center justify-center space-x-2 cursor-pointer">
                <span>Start Practicing</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
            <Link to={"/login"} className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-8 py-4 border-2 border-gray-600 text-white rounded-xl hover:border-blue-400 hover:bg-blue-400/10 font-semibold text-lg transition-all duration-200 backdrop-blur-sm cursor-pointer">
                View Problems
              </button>
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="pt-16">
            <p className="text-gray-400 mb-6">Trusted by developers at</p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              {[
                "Google",
                "Microsoft",
                "Amazon",
                "Meta",
                "Netflix",
                "Apple",
              ].map((company) => (
                <div
                  key={company}
                  className="text-white font-semibold text-lg hover:opacity-100 transition-opacity"
                >
                  {company}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Powerful Features for Your{" "}
              <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                Career Growth
              </span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Everything you need to ace your technical interviews and level up
              your coding skills
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 hover:border-blue-400/50 transition-all duration-300 hover:transform hover:-translate-y-2 cursor-pointer"
              >
                <div
                  className={`w-14 h-14 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-20 px-4 bg-gradient-to-br from-gray-800/20 to-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Trusted by Developers{" "}
              <span className="bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
                Worldwide
              </span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Join the community of successful developers who've advanced their
              careers with CodeMaster.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="group relative bg-gray-800/20 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 text-center hover:border-green-400/50 transition-all duration-300 hover:transform hover:-translate-y-2 cursor-pointer"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-400 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">
                  {stat.number}
                </h3>
                <p className="text-white text-lg font-semibold mb-2">
                  {stat.label}
                </p>
                <p className="text-gray-300">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Simple Steps To{" "}
              <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                Coding Mastery
              </span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Our structured approach helps you systematically improve your
              coding skills and prepare for technical interviews.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="group relative bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 text-center hover:border-yellow-400/50 transition-all duration-300 hover:transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 text-black font-bold text-xl">
                  {step.number}
                </div>
                <div className="w-12 h-12 bg-yellow-400/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-6 h-6 text-yellow-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="py-20 px-4 bg-gradient-to-br from-gray-800/20 to-black/20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Frequently Asked{" "}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Find answers to common questions about our platform
            </p>
          </div>

          <div className="space-y-4">
            {faq.map((f, i) => (
              <FAQ f={f} key={i} />
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="relative bg-gradient-to-br from-white to-gray-100 rounded-3xl p-8 sm:p-12 text-center overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>
            <div className="relative z-10 space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black">
                Ready to Accelerate Your Career?
              </h2>
              <p className="text-gray-600 text-lg sm:text-xl max-w-2xl mx-auto">
                Join thousands of developers who have landed their dream jobs
                after practicing with Leetlab.
              </p>
              <button
                onClick={() => navigate("/login")}
                className="group bg-black text-white px-8 py-4 rounded-xl hover:bg-gray-900 transform hover:scale-105 transition-all duration-200 font-semibold text-lg flex items-center justify-center space-x-3 mx-auto shadow-2xl cursor-pointer"
              >
                <span>Start Your Journey</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-blue-400/10 rounded-full blur-xl"></div>
            <div className="absolute -top-20 -left-20 w-40 h-40 bg-purple-400/10 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Landing;
