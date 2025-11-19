import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../slices/authSlice';
import { useEffect, useState } from 'react';
import { CodeXml, Eye, EyeOff, Lock, Mail, User, ArrowRight, Github, Twitter } from 'lucide-react';

const signupSchema = z.object({
  firstName: z.string().min(3, "Name must be at least 3 characters"),
  emailId: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

function Signup() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading, error } = useSelector((state) => state.auth);
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({ 
    resolver: zodResolver(signupSchema),
    mode: 'onChange'
  });



  useEffect(() => {
    if (isAuthenticated) navigate('/');
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (error) {
      setFormError(error);
    }
  }, [error]);

  const onSubmit = async (data) => {
    setFormError('');
    try {
      await dispatch(registerUser(data)).unwrap();
    } catch (err) {
      setFormError(err.message || 'Registration failed. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="text-center space-y-4">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <div className="absolute inset-0 w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin animation-delay-1000"></div>
          </div>
          <p className="text-white font-semibold">Creating your account...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Card */}
        <div className="bg-white/5 backdrop-blur-xl shadow-2xl rounded-3xl border border-white/10 p-8 space-y-8 hover:shadow-3xl transition-all duration-500">
          
          {/* Header */}
          <div className="flex flex-col items-center space-y-4">
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                <CodeXml className="w-8 h-8 text-white" />
              </div>
              <div className="absolute -inset-2 bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl blur-sm opacity-30"></div>
            </div>
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Join LeetRat
              </h2>
              <p className="text-gray-400 text-lg">Start your coding journey today</p>
            </div>
          </div>
          
          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            
            {/* First Name Field */}
            <div className="space-y-2">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Enter your first name"
                  className={`block w-full pl-10 pr-4 py-4 bg-white/5 border rounded-xl placeholder-gray-400 text-white focus:outline-none focus:ring-2 transition-all duration-200 ${
                    errors.firstName 
                      ? 'border-red-500/50 focus:ring-red-500/20' 
                      : 'border-white/10 focus:border-green-500/50 focus:ring-green-500/20'
                  }`}
                  {...register('firstName')}
                />
              </div>
              {errors.firstName && (
                <p className="text-red-400 text-sm flex items-center space-x-1">
                  <span>•</span>
                  <span>{errors.firstName.message}</span>
                </p>
              )}
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className={`block w-full pl-10 pr-4 py-4 bg-white/5 border rounded-xl placeholder-gray-400 text-white focus:outline-none focus:ring-2 transition-all duration-200 ${
                    errors.emailId 
                      ? 'border-red-500/50 focus:ring-red-500/20' 
                      : 'border-white/10 focus:border-green-500/50 focus:ring-green-500/20'
                  }`}
                  {...register('emailId')}
                />
              </div>
              {errors.emailId && (
                <p className="text-red-400 text-sm flex items-center space-x-1">
                  <span>•</span>
                  <span>{errors.emailId.message}</span>
                </p>
              )}
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a password"
                  className={`block w-full pl-10 pr-12 py-4 bg-white/5 border rounded-xl placeholder-gray-400 text-white focus:outline-none focus:ring-2 transition-all duration-200 ${
                    errors.password 
                      ? 'border-red-500/50 focus:ring-red-500/20' 
                      : 'border-white/10 focus:border-green-500/50 focus:ring-green-500/20'
                  }`}
                  {...register('password')}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-400 text-sm flex items-center space-x-1">
                  <span>•</span>
                  <span>{errors.password.message}</span>
                </p>
              )}
              <p className="text-gray-500 text-xs">Use 8+ characters with a mix of letters, numbers & symbols</p>
            </div>

            {/* Error Message */}
            {formError && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
                <p className="text-red-400 text-sm text-center">{formError}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!isValid || loading}
              className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-500 hover:to-blue-500 disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-green-500/25 flex items-center justify-center space-x-2 group cursor-pointer"
            >
              <span>Create Account</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            </button>

            {/* Login Link */}
            <div className="text-center pt-4">
              <p className="text-gray-400">
                Already have an account?{' '}
                <button 
                  type="button"
                  onClick={() => navigate('/login')} 
                  className="text-green-400 hover:text-green-300 font-semibold transition-colors duration-200 underline-offset-4 hover:underline cursor-pointer"
                >
                  Sign in
                </button>
              </p>
            </div>
          </form>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-8">
          <p className="text-gray-500 text-sm">
            By creating an account, you agree to our{' '}
            <button className="text-gray-400 hover:text-gray-300 underline-offset-4 hover:underline">
              Terms
            </button>{' '}
            and{' '}
            <button className="text-gray-400 hover:text-gray-300 underline-offset-4 hover:underline">
              Privacy Policy
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;