import React, { useState } from 'react';
import { Eye, EyeOff, ChevronRight, CheckCircle2 } from 'lucide-react';

export default function MemoraeLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [password, setPassword] = useState('');
  const [focusedInput, setFocusedInput] = useState('');

  const features = [
    {
      icon: '👋',
      title: 'Welcome Back',
      description: 'Pick up right where you left off with your reminders',
      gradient: 'from-amber-400 to-orange-500'
    },
    {
      icon: '🎯',
      title: 'Your Reminders',
      description: 'Access all your important reminders and notifications',
      gradient: 'from-pink-400 to-purple-500'
    },
    {
      icon: '✨',
      title: 'Always in Sync',
      description: 'Your data is synchronized across all your devices',
      gradient: 'from-cyan-400 to-blue-500'
    }
  ];

  const handleLogin = () => {
    console.log('Login attempted', { whatsappNumber, password });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
        
        {/* Left Side - Features */}
        <div className="space-y-6 order-2 lg:order-1">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-12">
            <div className="relative">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-3xl">🤖</span>
              </div>
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
            </div>
            <span className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Memorae
            </span>
          </div>

          {/* Feature Cards */}
          <div className="space-y-4">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="group bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-white/60"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-purple-600 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="flex gap-8 pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                10K+
              </div>
              <div className="text-sm text-gray-600 mt-1">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                50K+
              </div>
              <div className="text-sm text-gray-600 mt-1">Reminders Set</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                99%
              </div>
              <div className="text-sm text-gray-600 mt-1">Satisfaction</div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="order-1 lg:order-2">
          <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12 border border-purple-100">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
                Welcome Back
              </h1>
              <p className="text-gray-600 text-lg">
                Sign in to continue your journey
              </p>
            </div>

            {/* Form Fields */}
            <div className="space-y-6">
              {/* WhatsApp Number */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  WhatsApp Number
                </label>
                <div className={`relative flex items-center border-2 rounded-2xl transition-all duration-300 ${
                  focusedInput === 'whatsapp' 
                    ? 'border-purple-500 shadow-lg shadow-purple-200' 
                    : 'border-gray-200'
                }`}>
                  <div className="flex items-center gap-2 pl-4 pr-3 border-r border-gray-200">
                    <span className="text-2xl">IND</span>
                    <span className="text-gray-700 font-medium">+91</span>
                  </div>
                  <input
                    type="tel"
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    onFocus={() => setFocusedInput('whatsapp')}
                    onBlur={() => setFocusedInput('')}
                    placeholder="Enter your number"
                    className="flex-1 px-4 py-4 rounded-r-2xl focus:outline-none text-gray-800"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>
                <div className={`relative flex items-center border-2 rounded-2xl transition-all duration-300 ${
                  focusedInput === 'password' 
                    ? 'border-purple-500 shadow-lg shadow-purple-200' 
                    : 'border-gray-200'
                }`}>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setFocusedInput('password')}
                    onBlur={() => setFocusedInput('')}
                    placeholder="Enter your password"
                    className="flex-1 px-4 py-4 rounded-l-2xl focus:outline-none text-gray-800"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="px-4 text-gray-500 hover:text-purple-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Forgot Password */}
              <div className="text-right">
                <button
                  type="button"
                  className="text-purple-600 hover:text-purple-700 font-semibold text-sm transition-colors"
                >
                  Forgot Password?
                </button>
              </div>

              {/* Login Button */}
              <button
                onClick={handleLogin}
                className="group w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 shadow-lg shadow-purple-300 hover:shadow-xl hover:shadow-purple-400 flex items-center justify-center gap-2"
              >
                Login
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Divider */}
              <div className="relative flex items-center gap-4 py-4">
                <div className="flex-1 border-t border-gray-200"></div>
                <span className="text-sm text-gray-500 font-medium">or</span>
                <div className="flex-1 border-t border-gray-200"></div>
              </div>

              {/* Create Account */}
              <button
                type="button"
                className="group w-full bg-white border-2 border-purple-200 hover:border-purple-400 text-purple-600 hover:text-purple-700 font-bold py-4 px-6 rounded-2xl transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-2"
              >
                Create New Account
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="flex items-center justify-center gap-6 mt-8 pt-6 border-t border-gray-100">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>Secure Login</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>Encrypted</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="fixed top-20 right-20 w-24 h-24 bg-purple-300 rounded-full blur-3xl opacity-30 animate-float"></div>
      <div className="fixed bottom-20 left-20 w-32 h-32 bg-pink-300 rounded-full blur-3xl opacity-30 animate-float-delayed"></div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}