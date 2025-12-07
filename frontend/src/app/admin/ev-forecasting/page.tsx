'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import DashboardLayout from '@/components/DashboardLayout'
import { adminMenuItems } from '@/components/adminMenuConfig'
import { Zap, TrendingUp } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function EVForecastingPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()
  const [demandData, setDemandData] = useState<any[]>([])
  const [peakData, setPeakData] = useState<any[]>([])

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'ADMIN') {
      router.push('/login')
      return
    }

    updateCharts()
    const interval = setInterval(updateCharts, 4000)
    return () => clearInterval(interval)
  }, [isAuthenticated, router, user])

  const updateCharts = () => {
    setDemandData(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => ({
      day,
      demand: Math.floor(Math.random() * 50) + 100,
      capacity: 150,
    })))

    setPeakData(['06:00', '09:00', '12:00', '15:00', '18:00', '21:00'].map(time => ({
      time,
      usage: Math.floor(Math.random() * 30) + 40,
    })))
  }

  return (
    <DashboardLayout sidebarTitle="Netra Admin Panel" menuItems={adminMenuItems}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">EV Forecasting</h1>
          <p className="text-gray-300">Predict charging demand and optimize infrastructure</p>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-dark rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Weekly Demand (Auto-refresh)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={demandData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="day" stroke="#ffffff" />
                <YAxis stroke="#ffffff" />
                <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px' }} />
                <Legend />
                <Bar dataKey="demand" fill="#3b82f6" name="Demand" />
                <Bar dataKey="capacity" fill="#10b981" name="Capacity" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-dark rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Peak Hours (Auto-refresh)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={peakData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="time" stroke="#ffffff" />
                <YAxis stroke="#ffffff" />
                <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px' }} />
                <Legend />
                <Line type="monotone" dataKey="usage" stroke="#f59e0b" strokeWidth={2} name="Usage %" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
