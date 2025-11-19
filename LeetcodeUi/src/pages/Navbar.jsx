import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation } from "react-router";
import { logoutUser } from "../slices/authSlice";
import { CodeXml, Menu, X, User, Crown, LogOut, Settings, Home, Star, Shield, Cpu, Trophy } from "lucide-react";

function Navbar() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const handleLogout = () => {
    try {
      dispatch(logoutUser());
      setIsProfileDropdownOpen(false);
    } catch (error) {
      console.log(error);
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/problems", label: "Problems", icon: Star },
    ...(user?.role === "admin" ? [{ path: "/admin", label: "Admin", icon: Shield }] : []),
    { path: "/premium", label: "Premium", icon: Crown },
  ];

  const isActivePath = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Navbar */}
      <nav className="bg-gradient-to-br from-gray-900/95 via-black/95 to-gray-900/95 backdrop-blur-xl border-b border-white/10 shadow-2xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <Link 
                to="/" 
                className="flex items-center space-x-3 group"
                onClick={closeMobileMenu}
              >
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200">
                    <CodeXml className="w-6 h-6 text-white" />
                  </div>
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl blur-sm opacity-30 group-hover:opacity-50 transition-opacity duration-200"></div>
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  LeetRat
                </span>
              </Link>
            </div>
           

            {/* User Section */}
            <div className="flex items-center space-x-4">
              {/* Welcome Message - Desktop */}
              <div className="hidden lg:flex items-center space-x-3">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-xl font-semibold shadow-lg">
                  👋 Hello, {user?.firstName}
                </div>
              </div>

              {/* Profile Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="flex items-center space-x-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl px-3 py-2 transition-all duration-200 hover:shadow-lg group cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm ">
                    {user?.photo ? (
                      <img
                        src={user.photo}
                        alt="Profile"
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    ) : (
                      user?.firstName?.charAt(0)?.toUpperCase() || "U"
                    )}
                  </div>
                  <div className="hidden sm:block">
                    <div className="text-white font-medium text-sm">{user?.firstName}</div>
                    <div className="text-gray-400 text-xs">{user?.role}</div>
                  </div>
                </button>

                {/* Dropdown Menu */}
                {isProfileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-gray-800/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl py-2 z-50">
                    {/* Header */}
                    <div className="px-4 py-3 border-b border-white/10">
                      <div className="text-white font-semibold">{user?.firstName} {user?.lastName}</div>
                      <div className="text-gray-400 text-sm">{user?.emailId}</div>
                    </div>

                    {/* Menu Items */}
                    <Link
                      to="/profile"
                      className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-white/5 hover:text-white transition-colors duration-200"
                      onClick={() => setIsProfileDropdownOpen(false)}
                    >
                      <User className="w-4 h-4" />
                      <span>Profile</span>
                    </Link>

                    <Link
                      to="/premium"
                      className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-white/5 hover:text-white transition-colors duration-200"
                      onClick={() => setIsProfileDropdownOpen(false)}
                    >
                      <Crown className="w-4 h-4 text-yellow-400" />
                      <span>Premium</span>
                    </Link>

                    <Link
                      to="/leaderboard"
                      className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-white/5 hover:text-white transition-colors duration-200"
                      onClick={() => setIsProfileDropdownOpen(false)}
                    >
                      <Trophy className="w-4 h-4 text-yellow-400" />
                      <span>Leader Board</span>
                    </Link>

                    

                    {user?.role === "admin" && (
                      <Link
                        to="/admin"
                        className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-white/5 hover:text-white transition-colors duration-200"
                        onClick={() => setIsProfileDropdownOpen(false)}
                      >
                        <Shield className="w-4 h-4 text-blue-400" />
                        <span>Admin Panel</span>
                      </Link>
                    )}

                    <div className="border-t border-white/10 my-1"></div>

                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-3 px-4 py-3 text-red-400 hover:bg-red-500/10 hover:text-red-300 w-full text-left transition-colors duration-200 cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Mobile menu button */}
              <button
                onClick={toggleMobileMenu}
                className="md:hidden flex items-center justify-center w-10 h-10 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors duration-200"
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5 text-white" />
                ) : (
                  <Menu className="w-5 h-5 text-white" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-gray-800/95 backdrop-blur-xl border-t border-white/10">
            <div className="px-4 py-4 space-y-2">
              {/* Welcome Message - Mobile */}
              <div className="px-3 py-2 mb-2">
                <div className="text-white font-semibold">Hello, {user?.firstName}!</div>
                <div className="text-gray-400 text-sm">{user?.emailId}</div>
              </div>

              {/* Navigation Links */}
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = isActivePath(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={closeMobileMenu}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-white"
                        : "text-gray-300 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              {/* Profile Link in Mobile */}
              <Link
                to="/profile"
                onClick={closeMobileMenu}
                className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors duration-200"
              >
                <User className="w-5 h-5" />
                <span>Profile</span>
              </Link>

              {/* Logout in Mobile */}
              <button
                onClick={() => {
                  handleLogout();
                  closeMobileMenu();
                }}
                className="flex items-center space-x-3 px-4 py-3 text-red-400 hover:bg-red-500/10 hover:text-red-300 w-full text-left rounded-xl transition-colors duration-200 "
              >
                <LogOut className="w-5 h-5 cursor-pointer" />
                <span >Logout</span>               
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={closeMobileMenu}
        />
      )}

      {/* Overlay for dropdown */}
      {isProfileDropdownOpen && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setIsProfileDropdownOpen(false)}
        />
      )}
    </>
  );
}

export default Navbar;