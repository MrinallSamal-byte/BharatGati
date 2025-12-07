'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import DashboardLayout from '@/components/DashboardLayout'
import { adminMenuItems } from '@/components/adminMenuConfig'
import {
  Users,
  DollarSign,
  Car,
  AlertTriangle,
  TrendingUp,
  Activity,
} from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function AdminDashboardPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()
  const [loading, setLoading] = useState(true)
  const [chartData, setChartData] = useState<any[]>([])
  const [systemStats, setSystemStats] = useState({
    totalUsers: 12547,
    activeVehicles: 3284,
    dailyRevenue: 125680,
    activeAlerts: 23,
  })

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }

    if (user?.role !== 'ADMIN') {
      router.push('/login')
      return
    }

    loadChartData()
    setLoading(false)

    // Auto-refresh every 4 seconds
    const interval = setInterval(() => {
      updateChartData()
    }, 4000)

    return () => clearInterval(interval)
  }, [isAuthenticated, router, user])

  const loadChartData = () => {
    updateChartData()
  }

  const updateChartData = () => {
    const hours = ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00']
    const data = hours.map((hour) => ({
      time: hour,
      vehicles: Math.floor(Math.random() * 500) + 2800,
      revenue: Math.floor(Math.random() * 20000) + 100000,
      alerts: Math.floor(Math.random() * 10) + 15,
    }))
    setChartData(data)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    )
  }

  return (
    <DashboardLayout sidebarTitle="Netra Admin Panel" menuItems={adminMenuItems}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
          <p className="text-gray-300">System overview and real-time statistics</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon={<Users className="w-8 h-8 text-blue-400" />}
            title="Total Users"
            value={systemStats.totalUsers.toLocaleString()}
            subtitle="+124 today"
            color="blue"
          />
          <StatCard
            icon={<Car className="w-8 h-8 text-green-400" />}
            title="Active Vehicles"
            value={systemStats.activeVehicles.toLocaleString()}
            subtitle="On road now"
            color="green"
          />
          <StatCard
            icon={<DollarSign className="w-8 h-8 text-yellow-400" />}
            title="Daily Revenue"
            value={`₹${(systemStats.dailyRevenue / 1000).toFixed(1)}K`}
            subtitle="+8.3% vs yesterday"
            color="yellow"
          />
          <StatCard
            icon={<AlertTriangle className="w-8 h-8 text-red-400" />}
            title="Active Alerts"
            value={systemStats.activeAlerts}
            subtitle="Across all roads"
            color="red"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-dark rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Active Vehicles (Auto-refresh)</h3>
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
                <Line type="monotone" dataKey="vehicles" stroke="#3b82f6" strokeWidth={2} name="Vehicles" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-dark rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Revenue Trend (Auto-refresh)</h3>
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
                <Bar dataKey="revenue" fill="#10b981" name="Revenue (₹)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* System Status */}
        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">System Status</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatusItem label="API Server" status="Operational" color="green" />
            <StatusItem label="Database" status="Operational" color="green" />
            <StatusItem label="Payment Gateway" status="Operational" color="green" />
          </div>
        </div>

        {/* Recent Activity */}
        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Recent System Activity</h3>
          <div className="space-y-3">
            <ActivityItem
              title="New user registration"
              time="2 min ago"
              type="info"
            />
            <ActivityItem
              title="High traffic detected on Western Express"
              time="5 min ago"
              type="warning"
            />
            <ActivityItem
              title="Accident reported on Link Road"
              time="12 min ago"
              type="error"
            />
            <ActivityItem
              title="System backup completed"
              time="1 hour ago"
              type="success"
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

function StatCard({ icon, title, value, subtitle, color }: {
  icon: React.ReactNode
  title: string
  value: string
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

function StatusItem({ label, status, color }: {
  label: string
  status: string
  color: string
}) {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
      <span className="text-white font-medium">{label}</span>
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
        color === 'green' ? 'bg-green-500/20 text-green-400' :
        color === 'yellow' ? 'bg-yellow-500/20 text-yellow-400' :
        'bg-red-500/20 text-red-400'
      }`}>
        {status}
      </span>
    </div>
  )
}

function ActivityItem({ title, time, type }: {
  title: string
  time: string
  type: 'info' | 'warning' | 'error' | 'success'
}) {
  const colors = {
    info: 'bg-blue-500/20 text-blue-400',
    warning: 'bg-yellow-500/20 text-yellow-400',
    error: 'bg-red-500/20 text-red-400',
    success: 'bg-green-500/20 text-green-400',
  }

  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
      <div className="flex items-center space-x-3">
        <div className={`w-2 h-2 rounded-full ${colors[type as keyof typeof colors]}`} />
        <div>
          <p className="text-white font-medium">{title}</p>
          <p className="text-sm text-gray-400">{time}</p>
        </div>
      </div>
      <Activity className="w-5 h-5 text-gray-400" />
    </div>
  )
}
