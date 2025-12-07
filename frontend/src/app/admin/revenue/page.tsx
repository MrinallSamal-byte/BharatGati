'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import DashboardLayout from '@/components/DashboardLayout'
import { adminMenuItems } from '@/components/adminMenuConfig'
import { DollarSign, TrendingUp } from 'lucide-react'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import revenueData from '@/data/revenue.json'

export default function RevenueAnalyticsPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()
  const [loading, setLoading] = useState(true)
  const [chartData, setChartData] = useState<any[]>([])
  const [hourlyData, setHourlyData] = useState<any[]>([])
  const [categoryData, setCategoryData] = useState<any[]>([])

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'ADMIN') {
      router.push('/login')
      return
    }

    updateCharts()
    setLoading(false)

    const interval = setInterval(updateCharts, 4000)
    return () => clearInterval(interval)
  }, [isAuthenticated, router, user])

  const updateCharts = () => {
    setChartData(revenueData.map(r => ({
      ...r,
      totalRevenue: r.totalRevenue + Math.floor(Math.random() * 5000) - 2500,
    })))

    setHourlyData(['06:00', '09:00', '12:00', '15:00', '18:00', '21:00'].map(time => ({
      time,
      revenue: Math.floor(Math.random() * 30000) + 40000,
    })))

    setCategoryData([
      { name: 'Cars', value: Math.floor(Math.random() * 10) + 60 },
      { name: 'Trucks', value: Math.floor(Math.random() * 5) + 20 },
      { name: 'Bikes', value: Math.floor(Math.random() * 5) + 15 },
      { name: 'EV', value: Math.floor(Math.random() * 3) + 5 },
    ])
  }

  if (loading) {
    return <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center"><div className="text-white text-2xl">Loading...</div></div>
  }

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444']
  const totalRevenue = chartData.reduce((sum, r) => sum + r.totalRevenue, 0)

  return (
    <DashboardLayout sidebarTitle="Netra Admin Panel" menuItems={adminMenuItems}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Revenue Analytics</h1>
          <p className="text-gray-300">Financial insights and trends</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-dark rounded-xl p-6">
            <DollarSign className="w-8 h-8 text-green-400 mb-4" />
            <h3 className="text-sm text-gray-400 mb-1">Today's Revenue</h3>
            <div className="text-3xl font-bold text-white">₹{(totalRevenue / 1000).toFixed(1)}K</div>
          </div>
          <div className="glass-dark rounded-xl p-6">
            <TrendingUp className="w-8 h-8 text-blue-400 mb-4" />
            <h3 className="text-sm text-gray-400 mb-1">Growth</h3>
            <div className="text-3xl font-bold text-white">+12.5%</div>
          </div>
          <div className="glass-dark rounded-xl p-6">
            <DollarSign className="w-8 h-8 text-purple-400 mb-4" />
            <h3 className="text-sm text-gray-400 mb-1">Avg per Vehicle</h3>
            <div className="text-3xl font-bold text-white">₹4.85</div>
          </div>
        </div>

        {/* Revenue by Road */}
        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Revenue by Road (Auto-refresh)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="roadName" stroke="#ffffff" angle={-15} textAnchor="end" height={100} />
              <YAxis stroke="#ffffff" />
              <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px' }} />
              <Legend />
              <Bar dataKey="totalRevenue" fill="#10b981" name="Revenue (₹)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Hourly Trend and Vehicle Category */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-dark rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Hourly Trend (Auto-refresh)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="time" stroke="#ffffff" />
                <YAxis stroke="#ffffff" />
                <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px' }} />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} name="Revenue (₹)" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-dark rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Vehicle Category Share</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px' }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
