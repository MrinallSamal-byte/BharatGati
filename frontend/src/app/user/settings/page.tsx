'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import DashboardLayout from '@/components/DashboardLayout'
import { userMenuItems } from '@/components/userMenuConfig'
import { Settings, Bell, Lock, Globe, Moon, Sun } from 'lucide-react'

export default function SettingsPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()
  const [loading, setLoading] = useState(true)
  const [notifications, setNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }
    setLoading(false)
  }, [isAuthenticated, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    )
  }

  return (
    <DashboardLayout sidebarTitle="MyRoads User Panel" menuItems={userMenuItems}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
          <p className="text-gray-300">Customize your app preferences</p>
        </div>

        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
            <Bell className="w-5 h-5" />
            <span>Notifications</span>
          </h3>
          <div className="space-y-4">
            <SettingToggle
              label="Push Notifications"
              description="Receive alerts about trips and alerts"
              checked={notifications}
              onChange={setNotifications}
            />
            <SettingToggle
              label="Email Notifications"
              description="Get updates via email"
              checked={true}
              onChange={() => {}}
            />
          </div>
        </div>

        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
            <Globe className="w-5 h-5" />
            <span>Appearance</span>
          </h3>
          <SettingToggle
            label="Dark Mode"
            description="Use dark theme"
            checked={darkMode}
            onChange={setDarkMode}
            icon={darkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          />
        </div>

        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
            <Lock className="w-5 h-5" />
            <span>Security</span>
          </h3>
          <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
            Change Password
          </button>
        </div>
      </div>
    </DashboardLayout>
  )
}

function SettingToggle({ label, description, checked, onChange, icon }: {
  label: string
  description: string
  checked: boolean
  onChange: (value: boolean) => void
  icon?: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between p-4 rounded-lg bg-white/5">
      <div className="flex items-center space-x-3">
        {icon}
        <div>
          <p className="text-white font-medium">{label}</p>
          <p className="text-sm text-gray-400">{description}</p>
        </div>
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={`relative w-12 h-6 rounded-full transition-colors ${
          checked ? 'bg-blue-600' : 'bg-gray-600'
        }`}
      >
        <div
          className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
            checked ? 'translate-x-7' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  )
}
