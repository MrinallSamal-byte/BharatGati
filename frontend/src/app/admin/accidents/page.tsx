'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import DashboardLayout from '@/components/DashboardLayout'
import { adminMenuItems } from '@/components/adminMenuConfig'
import { AlertTriangle, MapPin, Clock, Users } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import accidentsData from '@/data/accidents.json'

export default function AccidentsPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()
  const [accidents, setAccidents] = useState<any[]>([])
  const [chartData, setChartData] = useState<any[]>([])

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'ADMIN') {
      router.push('/login')
      return
    }

    setAccidents(accidentsData)
    updateChart()

    const interval = setInterval(updateChart, 4000)
    return () => clearInterval(interval)
  }, [isAuthenticated, router, user])

  const updateChart = () => {
    setChartData([
      { severity: 'HIGH', count: Math.floor(Math.random() * 5) + 1 },
      { severity: 'MEDIUM', count: Math.floor(Math.random() * 8) + 2 },
      { severity: 'LOW', count: Math.floor(Math.random() * 10) + 3 },
    ])
  }

  const getSeverityColor = (severity: string) => {
    if (severity === 'HIGH') return 'bg-red-500/20 text-red-400 border-red-500'
    if (severity === 'MEDIUM') return 'bg-yellow-500/20 text-yellow-400 border-yellow-500'
    return 'bg-blue-500/20 text-blue-400 border-blue-500'
  }

  return (
    <DashboardLayout sidebarTitle="Netra Admin Panel" menuItems={adminMenuItems}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Accident Monitoring</h1>
          <p className="text-gray-300">Track and manage traffic accidents</p>
        </div>

        {/* Chart */}
        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Accident Severity Distribution (Auto-refresh)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="severity" stroke="#ffffff" />
              <YAxis stroke="#ffffff" />
              <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px' }} />
              <Bar dataKey="count" fill="#ef4444" name="Accidents" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Accidents List */}
        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Recent Accidents</h3>
          <div className="space-y-4">
            {accidents.map((accident) => (
              <div key={accident.id} className={`border rounded-lg p-4 ${getSeverityColor(accident.severity)}`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-lg ${accident.severity === 'HIGH' ? 'bg-red-500/20' : accident.severity === 'MEDIUM' ? 'bg-yellow-500/20' : 'bg-blue-500/20'}`}>
                      <AlertTriangle className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-1">{accident.description}</h4>
                      <div className="flex items-center space-x-4 text-sm text-gray-400">
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{accident.address}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="w-4 h-4" />
                          <span>{accident.vehiclesInvolved} vehicles</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{new Date(accident.reportedAt).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getSeverityColor(accident.severity)}`}>
                    {accident.status}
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
