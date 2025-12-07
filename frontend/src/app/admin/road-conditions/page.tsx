'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import DashboardLayout from '@/components/DashboardLayout'
import { adminMenuItems } from '@/components/adminMenuConfig'
import { Construction, Map, TrendingDown } from 'lucide-react'
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import potholesData from '@/data/potholes.json'

export default function RoadConditionsPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()
  const [potholes, setPotholes] = useState<any[]>([])
  const [chartData, setChartData] = useState<any[]>([])

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'ADMIN') {
      router.push('/login')
      return
    }

    setPotholes(potholesData)
    updateChart()

    const interval = setInterval(updateChart, 4000)
    return () => clearInterval(interval)
  }, [isAuthenticated, router, user])

  const updateChart = () => {
    setChartData([
      { name: 'Good', value: 65 + Math.floor(Math.random() * 10) },
      { name: 'Fair', value: 20 + Math.floor(Math.random() * 10) },
      { name: 'Poor', value: 10 + Math.floor(Math.random() * 5) },
      { name: 'Critical', value: 5 + Math.floor(Math.random() * 3) },
    ])
  }

  const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#7c3aed']

  return (
    <DashboardLayout sidebarTitle="Netra Admin Panel" menuItems={adminMenuItems}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Road Conditions</h1>
          <p className="text-gray-300">Monitor road health and maintenance needs</p>
        </div>

        {/* Chart */}
        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Road Health Distribution (Auto-refresh)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px' }} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Priority Repairs */}
        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Priority Repairs</h3>
          <div className="space-y-4">
            {potholes.map((pothole) => (
              <div key={pothole.id} className="p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-lg ${pothole.severity === 'HIGH' ? 'bg-red-500/20' : pothole.severity === 'MEDIUM' ? 'bg-yellow-500/20' : 'bg-blue-500/20'}`}>
                      <Construction className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-1">{pothole.address}</h4>
                      <div className="flex items-center space-x-4 text-sm text-gray-400">
                        <span>Priority: {pothole.priority}</span>
                        <span>Size: {pothole.size}</span>
                        <span>Cost: ₹{pothole.estimatedRepairCost.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    pothole.status === 'COMPLETED' ? 'bg-green-500/20 text-green-400' :
                    pothole.status === 'IN_PROGRESS' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {pothole.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
