// DashboardLayout.tsx
import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '@/components/dashboard/Sidebar'
import TopBar from '@/components/dashboard/TopBar'

export default function DashboardLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleMenuClick = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const handleMobileClose = () => {
    setMobileMenuOpen(false)
  }

  return (
    <div className="flex h-screen overflow-hidden bg-page">
      {/* Sidebar - handles both desktop and mobile */}
      <Sidebar mobileOpen={mobileMenuOpen} onMobileClose={handleMobileClose} />
      
      {/* Main content area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar onMenuClick={handleMenuClick} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}