import React from 'react'
import { BarChart3, Users, DollarSign, Clock, Trophy, Settings, Upload, TrendingUp, Activity, Zap, Shield, Database } from 'lucide-react'

const AdminDashboard = () => {
  const stats = [
    { 
      label: 'Total Revenue', 
      value: 'Rs. 125,000', 
      icon: DollarSign, 
      color: 'from-green-500 to-emerald-600',
      change: '+12.5%',
      changeType: 'positive'
    },
    { 
      label: 'Active Users', 
      value: '1,234', 
      icon: Users, 
      color: 'from-blue-500 to-cyan-600',
      change: '+8.2%',
      changeType: 'positive'
    },
    { 
      label: 'Tickets Sold', 
      value: '2,500', 
      icon: BarChart3, 
      color: 'from-purple-500 to-pink-600',
      change: '+15.3%',
      changeType: 'positive'
    },
    { 
      label: 'Winners Today', 
      value: '15', 
      icon: Trophy, 
      color: 'from-yellow-500 to-orange-600',
      change: '+3',
      changeType: 'positive'
    }
  ]

  const recentActivities = [
    { id: 1, action: 'New ticket purchase', user: 'Ahmad Ali', amount: 'Rs. 250', time: '2 minutes ago', type: 'purchase' },
    { id: 2, action: 'Winner declared', user: 'Sara Khan', amount: 'Rs. 5,000', time: '15 minutes ago', type: 'winner' },
    { id: 3, action: 'Payment received', user: 'Muhammad Hassan', amount: 'Rs. 100', time: '1 hour ago', type: 'payment' },
    { id: 4, action: 'New user registered', user: 'Fatima Sheikh', amount: '-', time: '2 hours ago', type: 'user' }
  ]

  const getActivityIcon = (type) => {
    switch (type) {
      case 'purchase':
        return <BarChart3 className="h-4 w-4 text-blue-500" />
      case 'winner':
        return <Trophy className="h-4 w-4 text-yellow-500" />
      case 'payment':
        return <DollarSign className="h-4 w-4 text-green-500" />
      case 'user':
        return <Users className="h-4 w-4 text-purple-500" />
      default:
        return <Activity className="h-4 w-4 text-gray-500" />
    }
  }

  const systemStatus = [
    { name: 'Server', status: 'online', icon: Shield },
    { name: 'Database', status: 'connected', icon: Database },
    { name: 'Payments', status: 'active', icon: DollarSign },
    { name: 'Draw Timer', status: 'running', icon: Clock }
  ]

  return (
    <div>
      <div className="header animate-fadeInUp">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold gradient-text">Admin Dashboard</h1>
            <p className="text-gray-600 mt-2 text-lg">Welcome back! Here's what's happening with your lottery system.</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-sm text-gray-500">Last Updated</div>
              <div className="font-bold text-gray-800">Just now</div>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center animate-pulse">
              <Activity className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card animate-fadeInUp" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="flex items-center justify-between mb-4">
              <div className={`w-16 h-16 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center animate-float`}>
                <stat.icon className="h-8 w-8 text-white" />
              </div>
              <div className="text-right">
                <div className={`text-sm font-bold ${stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change}
                </div>
                <div className="text-xs text-gray-500">vs last week</div>
              </div>
            </div>
            <div className="stat-number">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-2">
        <div className="card animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold gradient-text flex items-center">
              <Clock className="h-6 w-6 mr-3 text-blue-600" />
              Recent Activities
            </h2>
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </div>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl border border-gray-200 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-4 shadow-sm">
                    {getActivityIcon(activity.type)}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">{activity.action}</div>
                    <div className="text-sm text-gray-600">{activity.user}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-lg text-gray-800">{activity.amount}</div>
                  <div className="text-sm text-gray-500">{activity.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold gradient-text flex items-center">
              <Zap className="h-6 w-6 mr-3 text-green-600" />
              Quick Actions
            </h2>
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <Settings className="h-4 w-4 text-green-600" />
            </div>
          </div>
          <div className="space-y-4">
            <button className="btn btn-primary w-full">
              <Upload className="h-5 w-5" />
              Upload Winner Image
            </button>
            <button className="btn btn-success w-full">
              <Trophy className="h-5 w-5" />
              Declare Winner
            </button>
            <button className="btn btn-primary w-full">
              <Clock className="h-5 w-5" />
              Update Countdown
            </button>
            <button className="btn btn-secondary w-full">
              <Settings className="h-5 w-5" />
              System Settings
            </button>
          </div>
        </div>
      </div>

      <div className="card animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold gradient-text">System Status</h2>
          <div className="flex items-center text-green-600">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            <span className="font-semibold">All Systems Operational</span>
          </div>
        </div>
        <div className="grid grid-4">
          {systemStatus.map((system, index) => (
            <div key={index} className="text-center p-6 bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-200 hover:shadow-lg transition-all duration-300">
              <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${
                system.status === 'online' || system.status === 'connected' || system.status === 'active' || system.status === 'running'
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600' 
                  : 'bg-gradient-to-r from-yellow-500 to-orange-600'
              }`}>
                <system.icon className="h-8 w-8 text-white" />
              </div>
              <div className="text-lg font-bold text-gray-800">{system.name}</div>
              <div className={`text-sm font-medium capitalize ${
                system.status === 'online' || system.status === 'connected' || system.status === 'active' || system.status === 'running'
                  ? 'text-green-600' 
                  : 'text-yellow-600'
              }`}>
                {system.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
