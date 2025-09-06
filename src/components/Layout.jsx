import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Settings, 
  Clock, 
  Trophy, 
  LogOut,
  Users,
  BarChart3
} from 'lucide-react'

const Layout = ({ children }) => {
  const location = useLocation()

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    window.location.reload()
  }

  const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/countdown', icon: Clock, label: 'Countdown Control' },
    { path: '/winners', icon: Trophy, label: 'Winner Management' },
    { path: '/settings', icon: Settings, label: 'Settings' }
  ]

  return (
    <div className="flex">
      <div className="sidebar">
        <div className="px-6 mb-8">
          <h1 className="text-xl font-bold text-white">RS 50 Games</h1>
          <p className="text-sm text-gray-300">Admin Panel</p>
        </div>
        
        <nav>
          <ul className="sidebar-nav">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center ${
                    location.pathname === item.path ? 'active' : ''
                  }`}
                >
                  <item.icon />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="absolute bottom-6 left-0 right-0 px-6">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center px-4 py-2 text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded-lg transition-colors"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </button>
        </div>
      </div>

      <div className="main-content">
        {children}
      </div>
    </div>
  )
}

export default Layout
