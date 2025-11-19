import React from "react";
import Navbar from "./Navbar";
import { Check, Star, Zap, Crown, Shield, Users } from "lucide-react";

function Premium() {
  const plans = [
    {
      name: "Free",
      price: "₹0",
      period: "forever",
      popular: false,
      features: [
        "Limited problem access",
        "Community support",
        "Basic coding features",
        "Standard test cases"
      ],
      buttonText: "Continue Free",
      buttonStyle: "border border-gray-300 hover:bg-gray-50 text-gray-700",
      icon: <Users className="w-5 h-5 text-gray-500" />
    },
    {
      name: "Monthly",
      price: "₹299",
      period: "per month",
      popular: true,
      features: [
        "Unlimited problem access",
        "Priority support",
        "All premium features",
        "Hidden test cases",
        "Video solutions"
      ],
      buttonText: "Get Started",
      buttonStyle: "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25",
      icon: <Zap className="w-5 h-5 text-yellow-400" />
    },
    {
      name: "Yearly",
      price: "₹1,999",
      period: "per year",
      popular: false,
      features: [
        "Unlimited problem access",
        "24/7 priority support",
        "All premium features",
        "Hidden test cases",
        "Video solutions",
        "Save ₹1,789 yearly"
      ],
      buttonText: "Save 45%",
      buttonStyle: "bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-lg shadow-green-500/25",
      icon: <Crown className="w-5 h-5 text-yellow-400" />
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <Navbar />
      
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full blur-3xl opacity-30"></div>
      </div>

      <div className="relative pt-8 pb-16 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Star className="w-4 h-4"/>
            <span>Most Popular Among Developers</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Level Up Your
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Coding Skills</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Unlock premium features to accelerate your learning and master coding interviews
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 ">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative cursor-pointer rounded-2xl p-6 transition-all duration-300 hover:scale-105 ${
                  plan.popular
                    ? "bg-white border-2 border-blue-500 shadow-2xl shadow-blue-500/20 transform lg:-translate-y-2"
                    : "bg-white border border-gray-200 shadow-lg hover:shadow-xl"
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                      ⭐ Most Popular
                    </div>
                  </div>
                )}

                {/* Plan Icon */}
                <div className="flex justify-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center ">
                    {plan.icon}
                  </div>
                </div>

                {/* Plan Name */}
                <h3 className="text-xl font-bold text-center text-gray-900 mb-2">
                  {plan.name}
                </h3>

                {/* Price */}
                <div className="text-center mb-4">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-500 text-sm ml-2">{plan.period}</span>
                </div>

                {/* Savings for Yearly */}
                {plan.name === "Yearly" && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-2 text-center mb-4">
                    <p className="text-green-700 font-semibold text-xs">
                      🎉 Save ₹1,789 yearly!
                    </p>
                  </div>
                )}

                {/* Features */}
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 cursor-pointer hover:shadow-lg ${plan.buttonStyle}`}
                >
                  {plan.buttonText}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Badges */}
        <div className="max-w-4xl mx-auto mt-12">
          <div className="text-center">
            <div className="flex flex-wrap justify-center items-center gap-6 text-gray-500">
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-green-500" />
                <span className="text-sm">Secure Payment</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-500" />
                <span className="text-sm">Cancel Anytime</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-green-500" />
                <span className="text-sm">10,000+ Developers</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center text-xs text-gray-500 mt-8">
          <p>Prices shown in INR. Taxes may apply. 30-day money-back guarantee.</p>
        </div>
      </div>
    </div>
  );
}

export default Premium;