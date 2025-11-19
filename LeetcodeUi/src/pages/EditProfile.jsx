import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import { ArrowLeft, Camera, Save, User, Mail, Calendar } from "lucide-react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import axiosClient from "../utils/axiosClient";

function EditProfile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm({});

  const fetchProfile = async () => {
    try {
      const response = await axiosClient.get("/user/getProfile");
      setProfile(response.data);
      reset({
        firstName: response.data?.firstName,
        lastName: response.data?.lastName,
        emailId: response.data?.emailId,
        age: response.data?.age,
      });
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true);
      const response = await axiosClient.post("/user/edit", { ...data });
      console.log(response.data);
      // Optional: Add success message here
    } catch (error) {
      console.log(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden">
      <Navbar />

      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative h-[calc(100vh-80px)] pt-4 pb-4 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-3">
            Edit Profile
          </h1>
          <p className="text-gray-400 text-lg">
            Update your personal information
          </p>
        </div>

        <div className="flex justify-center h-[calc(100%-100px)]">
          <div className="w-full max-w-6xl bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
            {/* Profile Card Layout - Fixed Height Container */}
            <div className="flex flex-col lg:flex-row h-full">
              {/* Left - Avatar Section - Fixed Height */}
              <div className="lg:w-2/5 bg-gradient-to-br from-blue-600 via-purple-600 to-purple-700 p-8 relative flex flex-col">
                <button
                  onClick={() => navigate(-1)}
                  className="absolute top-6 left-6 text-white hover:bg-white/20 p-2 rounded-xl transition-all duration-200 cursor-pointer hover:scale-110 z-10"
                >
                  <ArrowLeft size={24} />
                </button>

                <div className="flex flex-col items-center justify-center flex-1 space-y-6">
                  {/* Profile Image */}
                  <div className="relative group">
                    <div className="relative h-36 w-36 rounded-2xl shadow-2xl overflow-hidden border-4 border-white/20 group-hover:border-white/40 transition-all duration-300">
                      <img
                        className="h-full w-full object-cover"
                        src={profile.photoUrl || "/default-avatar.png"}
                        alt="Profile"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300"></div>
                    </div>
                    <button className="absolute -bottom-2 -right-2 bg-white text-blue-600 p-3 rounded-xl shadow-lg hover:scale-110 transition-transform duration-200 cursor-pointer border border-white/20">
                      <Camera size={20} />
                    </button>
                  </div>

                  {/* User Info */}
                  <div className="text-center text-white">
                    <h2 className="text-2xl font-bold mb-2">
                      {profile.firstName} {profile.lastName}
                    </h2>
                    <p className="text-blue-100 opacity-80">
                      {profile.emailId}
                    </p>
                    {profile.age && (
                      <p className="text-blue-100 opacity-80 mt-1">
                        Age: {profile.age}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Right - Form Section - Scrollable */}
              <div className="lg:w-3/5 p-8 lg:p-10 overflow-y-auto">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  {/* Two Column Layout for Names */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* First Name */}
                    <div className="space-y-2">
                      <label className="flex items-center space-x-2 text-sm font-semibold text-gray-200 mb-2">
                        <User className="w-4 h-4 text-blue-400" />
                        <span>First Name</span>
                      </label>
                      <input
                        type="text"
                        placeholder="John"
                        {...register("firstName", {
                          required: "First Name is required",
                          minLength: {
                            value: 2,
                            message: "First name must be at least 2 characters",
                          },
                        })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-white placeholder-gray-400 transition-all duration-200 backdrop-blur-sm"
                      />
                      {errors.firstName && (
                        <p className="text-red-400 text-sm mt-1 flex items-center space-x-1">
                          <span>⚠</span>
                          <span>{errors.firstName.message}</span>
                        </p>
                      )}
                    </div>

                    {/* Last Name */}
                    <div className="space-y-2">
                      <label className="flex items-center space-x-2 text-sm font-semibold text-gray-200 mb-2">
                        <User className="w-4 h-4 text-blue-400" />
                        <span>Last Name</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Doe"
                        {...register("lastName", {
                          required: "Last Name is required",
                          minLength: {
                            value: 2,
                            message: "Last name must be at least 2 characters",
                          },
                        })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-white placeholder-gray-400 transition-all duration-200 backdrop-blur-sm"
                      />
                      {errors.lastName && (
                        <p className="text-red-400 text-sm mt-1 flex items-center space-x-1">
                          <span>⚠</span>
                          <span>{errors.lastName.message}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2 text-sm font-semibold text-gray-200 mb-2">
                      <Mail className="w-4 h-4 text-blue-400" />
                      <span>Email Address</span>
                    </label>
                    <input
                      type="text"
                      disabled
                      {...register("emailId")}
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-gray-400 cursor-not-allowed backdrop-blur-sm"
                    />
                    <p className="text-gray-400 text-sm mt-1 flex items-center space-x-1">
                      <span>ℹ</span>
                      <span>Email cannot be changed</span>
                    </p>
                  </div>

                  {/* Age */}
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2 text-sm font-semibold text-gray-200 mb-2">
                      <Calendar className="w-4 h-4 text-blue-400" />
                      <span>Age</span>
                    </label>
                    <input
                      type="number"
                      placeholder="25"
                      {...register("age", {
                        required: "Age is required",
                        min: { value: 6, message: "Age must be at least 6" },
                        max: { value: 80, message: "Age must be at most 80" },
                      })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-white placeholder-gray-400 transition-all duration-200 backdrop-blur-sm"
                    />
                    {errors.age && (
                      <p className="text-red-400 text-sm mt-1 flex items-center space-x-1">
                        <span>⚠</span>
                        <span>{errors.age.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting || !isDirty}
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 font-semibold disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none hover:scale-105 flex items-center justify-center space-x-3 cursor-pointer border border-white/10"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <Save size={20} />
                      )}
                      <span>
                        {isSubmitting ? "Saving Changes..." : "Save Changes"}
                      </span>
                    </button>

                    {!isDirty && (
                      <p className="text-gray-400 text-sm text-center mt-3">
                        Make changes to enable save button
                      </p>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditProfile;