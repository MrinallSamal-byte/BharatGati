'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import DashboardLayout from '@/components/DashboardLayout'
import { adminMenuItems } from '@/components/adminMenuConfig'
import { Users, Award, TrendingUp } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function UserReportsPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()
  const [chartData, setChartData] = useState<any[]>([])

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'ADMIN') {
      router.push('/login')
      return
    }

    updateChart()
    const interval = setInterval(updateChart, 4000)
    return () => clearInterval(interval)
  }, [isAuthenticated, router, user])

  const updateChart = () => {
    setChartData([
      { score: '90-100', users: Math.floor(Math.random() * 500) + 2000 },
      { score: '70-90', users: Math.floor(Math.random() * 800) + 3500 },
      { score: '50-70', users: Math.floor(Math.random() * 600) + 2500 },
      { score: '<50', users: Math.floor(Math.random() * 300) + 500 },
    ])
  }

  return (
    <DashboardLayout sidebarTitle="Netra Admin Panel" menuItems={adminMenuItems}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">User Reports</h1>
          <p className="text-gray-300">Driver behavior and usage statistics</p>
        </div>

        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Driver Score Distribution (Auto-refresh)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="score" stroke="#ffffff" />
              <YAxis stroke="#ffffff" />
              <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px' }} />
              <Bar dataKey="users" fill="#3b82f6" name="Users" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DashboardLayout>
  )
}
