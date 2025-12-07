'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import DashboardLayout from '@/components/DashboardLayout'
import { userMenuItems } from '@/components/userMenuConfig'
import {
  Car,
  Wallet,
  TrendingUp,
  Award,
  Navigation,
  MapPin,
} from 'lucide-react'
import { Line, Bar } from 'recharts'
import { LineChart, BarChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function UserDashboardPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()
  const [loading, setLoading] = useState(true)
  const [dashboardData, setDashboardData] = useState<any>({
    vehicleStatus: 'IDLE',
    walletBalance: 450.75,
    driverScore: 87,
    totalTrips: 45,
    totalDistance: 523.8,
    activeTrip: null,
  })

  // Auto-refresh chart data
  const [chartData, setChartData] = useState<any[]>([])

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }

    if (user?.role !== 'USER' && user?.role !== 'FLEET_MANAGER') {
      router.push('/login')
      return
    }

    setLoading(false)
    loadInitialData()

    // Auto-refresh charts every 4 seconds
    const interval = setInterval(() => {
      updateChartData()
    }, 4000)

    return () => clearInterval(interval)
  }, [isAuthenticated, router, user])

  const loadInitialData = () => {
    // Initialize chart data
    const initialData = generateChartData()
    setChartData(initialData)
  }

  const generateChartData = () => {
    const hours = ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00']
    return hours.map((hour) => ({
      time: hour,
      trips: Math.floor(Math.random() * 10) + 1,
      revenue: Math.floor(Math.random() * 50) + 10,
      score: Math.floor(Math.random() * 20) + 70,
    }))
  }

  const updateChartData = () => {
    setChartData(generateChartData())
  }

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
        {/* Welcome Banner */}
        <div className="glass-dark rounded-2xl p-6">
          <h1 className="text-3xl font-bold text-white mb-2">
            Welcome back, {user?.firstName}! 👋
          </h1>
          <p className="text-gray-300">Here's what's happening with your account today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon={<Car className="w-8 h-8 text-blue-400" />}
            title="Vehicle Status"
            value={dashboardData.vehicleStatus}
            subtitle="All systems normal"
            color="blue"
          />
          <StatCard
            icon={<Wallet className="w-8 h-8 text-green-400" />}
            title="Wallet Balance"
            value={`₹${dashboardData.walletBalance.toFixed(2)}`}
            subtitle="Auto-recharge enabled"
            color="green"
          />
          <StatCard
            icon={<TrendingUp className="w-8 h-8 text-purple-400" />}
            title="Driver Score"
            value={dashboardData.driverScore}
            subtitle="Rank: #42 in city"
            color="purple"
          />
          <StatCard
            icon={<Award className="w-8 h-8 text-yellow-400" />}
            title="Total Trips"
            value={dashboardData.totalTrips}
            subtitle={`${dashboardData.totalDistance.toFixed(1)} km driven`}
            color="yellow"
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Trips Chart */}
          <div className="glass-dark rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Daily Trip Activity</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="time" stroke="#ffffff" />
                <YAxis stroke="#ffffff" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="trips" stroke="#3b82f6" strokeWidth={2} name="Trips" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Revenue Chart */}
          <div className="glass-dark rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Spending Overview</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="time" stroke="#ffffff" />
                <YAxis stroke="#ffffff" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Bar dataKey="revenue" fill="#10b981" name="Spending (₹)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <ActionButton
              icon={<Navigation className="w-6 h-6" />}
              label="Start Trip"
              onClick={() => router.push('/user/trips')}
            />
            <ActionButton
              icon={<Wallet className="w-6 h-6" />}
              label="Recharge"
              onClick={() => router.push('/user/wallet')}
            />
            <ActionButton
              icon={<MapPin className="w-6 h-6" />}
              label="Find Charger"
              onClick={() => router.push('/user/ev-assistance')}
            />
            <ActionButton
              icon={<Award className="w-6 h-6" />}
              label="View Score"
              onClick={() => router.push('/user/driving-score')}
            />
          </div>
        </div>

        {/* Recent Activity */}
        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Recent Activity</h3>
          <div className="space-y-3">
            <ActivityItem
              title="Completed trip to Andheri"
              time="2 hours ago"
              amount="₹25.50"
            />
            <ActivityItem
              title="Wallet recharged"
              time="Yesterday"
              amount="₹500.00"
            />
            <ActivityItem
              title="Completed trip to Malad"
              time="2 days ago"
              amount="₹18.75"
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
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

function ActivityItem({
  title,
  time,
  amount,
}: {
  title: string
  time: string
  amount: string
}) {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
      <div>
        <p className="text-white font-medium">{title}</p>
        <p className="text-sm text-gray-400">{time}</p>
      </div>
      <div className="text-green-400 font-semibold">{amount}</div>
    </div>
  )
}
