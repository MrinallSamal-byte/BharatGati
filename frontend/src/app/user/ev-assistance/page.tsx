'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import DashboardLayout from '@/components/DashboardLayout'
import { userMenuItems } from '@/components/userMenuConfig'
import { Zap, MapPin, Clock, Battery, TrendingUp } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import chargersData from '@/data/chargers.json'

export default function EVAssistancePage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()
  const [loading, setLoading] = useState(true)
  const [chargers, setChargers] = useState<any[]>([])
  const [chartData, setChartData] = useState<any[]>([])

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }

    setChargers(chargersData)
    updateChartData()
    setLoading(false)

    // Auto-refresh every 4 seconds
    const interval = setInterval(() => {
      updateChartData()
    }, 4000)

    return () => clearInterval(interval)
  }, [isAuthenticated, router])

  const updateChartData = () => {
    const data = chargersData.map((charger) => ({
      name: charger.name.split(' ')[0],
      available: charger.availableSlots + Math.floor(Math.random() * 3) - 1,
      total: charger.totalSlots,
      waitTime: charger.avgWaitTime + Math.floor(Math.random() * 10) - 5,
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
    <DashboardLayout sidebarTitle="MyRoads User Panel" menuItems={userMenuItems}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">EV Assistance</h1>
          <p className="text-gray-300">Find charging stations and manage your EV</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatCard
            icon={<Zap className="w-8 h-8 text-yellow-400" />}
            title="Battery Level"
            value="67%"
            subtitle="234 km range"
          />
          <StatCard
            icon={<MapPin className="w-8 h-8 text-blue-400" />}
            title="Nearby Chargers"
            value={chargers.length}
            subtitle="Within 5 km"
          />
          <StatCard
            icon={<Clock className="w-8 h-8 text-green-400" />}
            title="Avg Wait Time"
            value="15 min"
            subtitle="At nearest station"
          />
          <StatCard
            icon={<Battery className="w-8 h-8 text-purple-400" />}
            title="Charge Sessions"
            value="23"
            subtitle="This month"
          />
        </div>

        {/* Chart */}
        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Charger Availability (Auto-refresh)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="name" stroke="#ffffff" />
              <YAxis stroke="#ffffff" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(0,0,0,0.8)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Bar dataKey="available" fill="#10b981" name="Available Slots" />
              <Bar dataKey="waitTime" fill="#f59e0b" name="Wait Time (min)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Chargers List */}
        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Nearby Charging Stations</h3>
          <div className="space-y-4">
            {chargers.map((charger) => (
              <div key={charger.id} className="p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 rounded-lg bg-yellow-500/20">
                      <Zap className="w-6 h-6 text-yellow-400" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-1">{charger.name}</h4>
                      <p className="text-gray-400 text-sm mb-2">{charger.address}</p>
                      <div className="flex items-center space-x-4 text-sm">
                        <span className={`${charger.availableSlots > 0 ? 'text-green-400' : 'text-red-400'}`}>
                          {charger.availableSlots}/{charger.totalSlots} slots available
                        </span>
                        <span className="text-gray-400">₹{charger.pricePerKwh}/kWh</span>
                        <span className="text-gray-400">{charger.chargingSpeed} charging</span>
                      </div>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm">
                    Reserve
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

function StatCard({ icon, title, value, subtitle }: {
  icon: React.ReactNode
  title: string
  value: string
  subtitle: string
}) {
  return (
    <div className="glass-dark rounded-xl p-6">
      <div className="mb-4">{icon}</div>
      <h3 className="text-sm text-gray-400 mb-1">{title}</h3>
      <div className="text-3xl font-bold text-white mb-1">{value}</div>
      <p className="text-sm text-gray-400">{subtitle}</p>
    </div>
  )
}
