import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import AdminDashboard from './pages/AdminDashboard'
import Login from './pages/Login'
import Settings from './pages/Settings'
import CountdownControl from './pages/CountdownControl'
import WinnerControl from './pages/WinnerControl'
import Layout from './components/Layout'

function App() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false)

  // Check authentication status (in real app, this would be from localStorage or API)
  React.useEffect(() => {
    const token = localStorage.getItem('adminToken')
    setIsAuthenticated(!!token)
  }, [])

  if (!isAuthenticated) {
    return (
      <>
        <Login onLogin={() => setIsAuthenticated(true)} />
        <Toaster position="top-right" />
      </>
    )
  }

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<AdminDashboard />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/countdown" element={<CountdownControl />} />
          <Route path="/winners" element={<WinnerControl />} />
        </Routes>
        <Toaster position="top-right" />
      </Layout>
    </Router>
  )
}

export default App
