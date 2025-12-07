'use client'

import { ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { LogOut, User, Bell } from 'lucide-react'
import Sidebar, { SidebarMenuItem } from './Sidebar'
import { useAuthStore } from '@/store/authStore'

interface DashboardLayoutProps {
  children: ReactNode
  sidebarTitle: string
  menuItems: SidebarMenuItem[]
}

export default function DashboardLayout({
  children,
  sidebarTitle,
  menuItems,
}: DashboardLayoutProps) {
  const router = useRouter()
  const { user, logout } = useAuthStore()

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      {/* Sidebar */}
      <Sidebar title={sidebarTitle} menuItems={menuItems} onLogout={handleLogout} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="glass-dark border-b border-white/10 sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-4">
            <div>
              <h2 className="text-xl font-bold text-white">{sidebarTitle}</h2>
              <p className="text-sm text-gray-300">Welcome back, {user?.firstName || 'User'}</p>
            </div>

            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <button 
                className="relative p-2 rounded-lg hover:bg-white/10 text-white transition-colors"
                aria-label="Notifications"
                aria-describedby="notification-badge"
              >
                <Bell className="w-5 h-5" />
                <span 
                  id="notification-badge"
                  className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"
                  aria-label="New notifications"
                ></span>
              </button>

              {/* User Menu */}
              <div className="flex items-center space-x-3 px-3 py-2 rounded-lg bg-white/10">
                <User className="w-5 h-5 text-white" />
                <span className="text-sm text-white font-medium">
                  {user?.firstName} {user?.lastName}
                </span>
              </div>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
