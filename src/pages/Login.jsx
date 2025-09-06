import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Lock, User, Eye, EyeOff, Shield, Sparkles, Crown } from 'lucide-react'
import toast from 'react-hot-toast'

const Login = ({ onLogin }) => {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = async (data) => {
    setIsLoading(true)
    
    // Simulate API call delay
    setTimeout(() => {
      // Simple authentication check (in real app, this would be API call)
      if (data.username === 'admin' && data.password === 'admin123') {
        localStorage.setItem('adminToken', 'fake-jwt-token')
        toast.success('Login successful! Welcome back! 🎉')
        onLogin()
      } else {
        toast.error('Invalid credentials! Please try again.')
      }
      setIsLoading(false)
    }, 1500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-pink-400 to-red-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-gradient-to-r from-green-400 to-blue-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="max-w-md w-full space-y-8 p-8 relative z-10">
        <div className="text-center animate-fadeInUp">
          <div className="relative mb-8">
            <div className="mx-auto h-20 w-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-2xl animate-pulse">
              <Crown className="h-10 w-10 text-white" />
            </div>
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center animate-bounce">
              <Sparkles className="h-3 w-3 text-white" />
            </div>
          </div>
          <h2 className="text-4xl font-bold gradient-text mb-2">
            Admin Login
          </h2>
          <p className="text-lg text-gray-600">
            RS 50 Games Admin Panel
          </p>
          <div className="flex items-center justify-center mt-4 space-x-2">
            <Shield className="h-5 w-5 text-green-500" />
            <span className="text-sm text-gray-500">Secure Access Portal</span>
          </div>
        </div>
        
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            <div className="form-group">
              <label className="form-label flex items-center">
                <User className="h-4 w-4 mr-2" />
                Username
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  {...register('username', { required: 'Username is required' })}
                  type="text"
                  className="form-input pl-12"
                  placeholder="Enter your username"
                />
              </div>
              {errors.username && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                  {errors.username.message}
                </p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label flex items-center">
                <Lock className="h-4 w-4 mr-2" />
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  {...register('password', { required: 'Password is required' })}
                  type={showPassword ? 'text' : 'password'}
                  className="form-input pl-12 pr-12"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 hover:bg-gray-100 rounded-full p-1 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                  {errors.password.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn btn-primary w-full relative overflow-hidden"
            >
              {isLoading ? (
                <>
                  <div className="loading mr-2"></div>
                  Signing In...
                </>
              ) : (
                <>
                  <Shield className="h-5 w-5" />
                  Sign In
                </>
              )}
            </button>
          </form>
        </div>

        <div className="text-center animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl border border-blue-200 shadow-lg">
            <div className="flex items-center justify-center mb-3">
              <Crown className="h-5 w-5 text-yellow-500 mr-2" />
              <span className="font-bold text-gray-800">Demo Credentials</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-center">
                <User className="h-4 w-4 text-blue-500 mr-2" />
                <span className="text-gray-700"><strong>Username:</strong> admin</span>
              </div>
              <div className="flex items-center justify-center">
                <Lock className="h-4 w-4 text-green-500 mr-2" />
                <span className="text-gray-700"><strong>Password:</strong> admin123</span>
              </div>
            </div>
            <div className="mt-3 text-xs text-gray-500">
              Use these credentials to access the admin panel
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
