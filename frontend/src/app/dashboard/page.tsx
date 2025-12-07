'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import {
  Car,
  Wallet,
  TrendingUp,
  Award,
  AlertTriangle,
  Navigation,
  Battery,
  LogOut,
  Menu,
  X,
} from 'lucide-react'
import { userAPI, walletAPI, tripAPI } from '@/lib/api'

export default function DashboardPage() {
  const router = useRouter()
  const { user, isAuthenticated, logout } = useAuthStore()
  const [loading, setLoading] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [dashboardData, setDashboardData] = useState<any>({
    wallet: null,
    driverScore: null,
    activeTrip: null,
    profile: null,
  })

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }

    loadDashboardData()
  }, [isAuthenticated, router])

  const loadDashboardData = async () => {
    try {
      setLoading(true)
      const [walletRes, scoreRes, profileRes, activeTripRes] = await Promise.all([
        walletAPI.getWallet().catch(() => null),
        userAPI.getDriverScore().catch(() => null),
        userAPI.getProfile().catch(() => null),
        tripAPI.getActiveTrip().catch(() => null),
      ])

      setDashboardData({
        wallet: walletRes?.data || null,
        driverScore: scoreRes?.data || null,
        profile: profileRes?.data || null,
        activeTrip: activeTripRes?.data || null,
      })
    } catch (error) {
      console.error('Failed to load dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    )
  }

  const { wallet, driverScore, profile, activeTrip } = dashboardData

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      {/* Header */}
      <header className="glass-dark border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <Car className="w-8 h-8 text-blue-400" />
              <span className="text-xl font-bold text-white">Neuro-Transit</span>
            </div>

            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-2 text-white">
                <span className="text-sm text-gray-300">Welcome,</span>
                <span className="font-semibold">{profile?.firstName || user?.firstName}</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden md:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Active Trip Banner */}
        {activeTrip && (
          <div className="mb-6 glass-dark rounded-2xl p-6 border-2 border-green-500/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-green-500 rounded-full">
                  <Navigation className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Trip In Progress</h3>
                  <p className="text-gray-300">
                    Started {new Date(activeTrip.startTime).toLocaleTimeString()}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-white">
                  ${activeTrip.totalCost?.toFixed(2) || '0.00'}
                </div>
                <div className="text-sm text-gray-300">{activeTrip.distanceKm?.toFixed(1) || '0'} km</div>
              </div>
            </div>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Wallet Balance */}
          <StatCard
            icon={<Wallet className="w-8 h-8 text-green-400" />}
            title="Wallet Balance"
            value={`$${wallet?.balance?.toFixed(2) || '0.00'}`}
            subtitle={wallet?.autoRechargeEnabled ? 'Auto-recharge enabled' : 'Manual recharge'}
            color="green"
          />

          {/* Driver Score */}
          <StatCard
            icon={<TrendingUp className="w-8 h-8 text-blue-400" />}
            title="Driver Score"
            value={driverScore?.overallScore || 100}
            subtitle={`Rank: #${driverScore?.cityRank || 'N/A'}`}
            color="blue"
          />

          {/* Total Trips */}
          <StatCard
            icon={<Car className="w-8 h-8 text-purple-400" />}
            title="Total Trips"
            value={driverScore?.totalTrips || 0}
            subtitle={`${driverScore?.totalDistance?.toFixed(0) || 0} km driven`}
            color="purple"
          />

          {/* Eco Points */}
          <StatCard
            icon={<Award className="w-8 h-8 text-yellow-400" />}
            title="Eco Points"
            value="0"
            subtitle="Level 1"
            color="yellow"
          />
        </div>

        {/* Driver Score Breakdown */}
        {driverScore && (
          <div className="glass-dark rounded-2xl p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-6">Driver Score Breakdown</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <ScoreBar label="Speeding" value={driverScore.speedingScore} />
              <ScoreBar label="Braking" value={driverScore.brakingScore} />
              <ScoreBar label="Lane Discipline" value={driverScore.laneDisciplineScore} />
              <ScoreBar label="Acceleration" value={driverScore.accelerationScore} />
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="glass-dark rounded-2xl p-6">
          <h2 className="text-2xl font-bold text-white mb-6">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <ActionButton
              icon={<Navigation className="w-6 h-6" />}
              label="Start Trip"
              onClick={() => router.push('/dashboard/trips/start')}
            />
            <ActionButton
              icon={<Wallet className="w-6 h-6" />}
              label="Recharge Wallet"
              onClick={() => router.push('/dashboard/wallet')}
            />
            <ActionButton
              icon={<Battery className="w-6 h-6" />}
              label="Find Charging"
              onClick={() => router.push('/dashboard/charging')}
            />
            <ActionButton
              icon={<AlertTriangle className="w-6 h-6" />}
              label="Report Issue"
              onClick={() => router.push('/dashboard/report')}
            />
          </div>
        </div>

        {/* Tips */}
        <div className="mt-8 glass-dark rounded-2xl p-6">
          <h3 className="text-lg font-bold text-white mb-4">💡 Tips for Better Driving</h3>
          <ul className="space-y-2 text-gray-300">
            <li>• Maintain steady speed below 60 km/h to earn eco-points</li>
            <li>• Keep RPM below 2500 for fuel efficiency</li>
            <li>• Report potholes and road issues to earn karma points</li>
            <li>• Use green routes to reduce carbon footprint</li>
          </ul>
        </div>
      </main>
    </div>
  )
}

function StatCard({
  icon,
  title,
  value,
  subtitle,
  color,
}: {
  icon: React.ReactNode
  title: string
  value: string | number
  subtitle: string
  color: string
}) {
  return (
    <div className="glass-dark rounded-xl p-6 hover:bg-white/10 transition-all">
      <div className="flex items-center justify-between mb-4">
        <div>{icon}</div>
      </div>
      <h3 className="text-sm font-medium text-gray-400 mb-1">{title}</h3>
      <div className="text-3xl font-bold text-white mb-1">{value}</div>
      <p className="text-sm text-gray-400">{subtitle}</p>
    </div>
  )
}

function ScoreBar({ label, value }: { label: string; value: number }) {
  const percentage = Math.min(100, Math.max(0, value))
  const color = percentage >= 80 ? 'bg-green-500' : percentage >= 60 ? 'bg-yellow-500' : 'bg-red-500'

  return (
    <div>
      <div className="flex justify-between text-sm text-gray-300 mb-2">
        <span>{label}</span>
        <span className="font-semibold">{value}/100</span>
      </div>
      <div className="w-full bg-white/10 rounded-full h-3">
        <div className={`${color} h-3 rounded-full transition-all`} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  )
}

function ActionButton({
  icon,
  label,
  onClick,
}: {
  icon: React.ReactNode
  label: string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="glass-dark rounded-xl p-4 hover:bg-white/10 transition-all flex flex-col items-center space-y-2 text-white"
    >
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </button>
  )
}
