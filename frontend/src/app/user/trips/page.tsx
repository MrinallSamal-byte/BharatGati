'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import DashboardLayout from '@/components/DashboardLayout'
import { userMenuItems } from '@/components/userMenuConfig'
import {
  Route,
  Clock,
  Navigation,
  DollarSign,
  Activity,
  Calendar,
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import tripsData from '@/data/trips.json'

export default function TripsPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()
  const [loading, setLoading] = useState(true)
  const [trips, setTrips] = useState<any[]>([])
  const [chartData, setChartData] = useState<any[]>([])

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }

    // Load trips data
    setTrips(tripsData)
    loadChartData()
    setLoading(false)

    // Auto-refresh chart every 4 seconds
    const interval = setInterval(() => {
      updateChartData()
    }, 4000)

    return () => clearInterval(interval)
  }, [isAuthenticated, router])

  const loadChartData = () => {
    const data = generateChartData()
    setChartData(data)
  }

  const generateChartData = () => {
    return trips.slice(0, 10).map((trip, index) => ({
      name: `Trip ${index + 1}`,
      distance: trip.distanceKm + Math.random() * 2 - 1,
      duration: trip.durationMinutes + Math.random() * 10 - 5,
      avgSpeed: trip.avgSpeed + Math.random() * 5 - 2.5,
      cost: trip.totalCost + Math.random() * 2 - 1,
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

  // Calculate stats
  const totalDistance = trips.reduce((sum, trip) => sum + trip.distanceKm, 0)
  const totalCost = trips.reduce((sum, trip) => sum + trip.totalCost, 0)
  const avgSpeed = trips.reduce((sum, trip) => sum + trip.avgSpeed, 0) / trips.length

  return (
    <DashboardLayout sidebarTitle="MyRoads User Panel" menuItems={userMenuItems}>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">My Trips</h1>
            <p className="text-gray-300">View your trip history and statistics</p>
          </div>
          <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center space-x-2">
            <Navigation className="w-5 h-5" />
            <span>Start New Trip</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon={<Route className="w-8 h-8 text-blue-400" />}
            title="Total Trips"
            value={trips.length}
            subtitle="All time"
          />
          <StatCard
            icon={<Navigation className="w-8 h-8 text-green-400" />}
            title="Total Distance"
            value={`${totalDistance.toFixed(1)} km`}
            subtitle="Lifetime"
          />
          <StatCard
            icon={<Activity className="w-8 h-8 text-purple-400" />}
            title="Avg. Speed"
            value={`${avgSpeed.toFixed(1)} km/h`}
            subtitle="Overall average"
          />
          <StatCard
            icon={<DollarSign className="w-8 h-8 text-yellow-400" />}
            title="Total Cost"
            value={`₹${totalCost.toFixed(2)}`}
            subtitle="All trips"
          />
        </div>

        {/* Chart */}
        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Trip Performance (Auto-refreshing)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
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
              <Line type="monotone" dataKey="distance" stroke="#3b82f6" strokeWidth={2} name="Distance (km)" />
              <Line type="monotone" dataKey="avgSpeed" stroke="#10b981" strokeWidth={2} name="Avg Speed (km/h)" />
              <Line type="monotone" dataKey="cost" stroke="#f59e0b" strokeWidth={2} name="Cost (₹)" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Trips Table */}
        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Recent Trips</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 px-4 text-gray-300 font-medium">Date</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-medium">Vehicle</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-medium">Distance</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-medium">Duration</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-medium">Avg Speed</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-medium">Max Speed</th>
                  <th className="text-right py-3 px-4 text-gray-300 font-medium">Cost</th>
                </tr>
              </thead>
              <tbody>
                {trips.map((trip) => (
                  <tr key={trip.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 text-white">
                      {new Date(trip.startTime).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4 text-gray-300">{trip.vehicleId}</td>
                    <td className="py-3 px-4 text-white">{trip.distanceKm.toFixed(1)} km</td>
                    <td className="py-3 px-4 text-gray-300">{trip.durationMinutes} min</td>
                    <td className="py-3 px-4 text-white">{trip.avgSpeed.toFixed(1)} km/h</td>
                    <td className="py-3 px-4 text-gray-300">{trip.maxSpeed} km/h</td>
                    <td className="py-3 px-4 text-right text-green-400 font-semibold">
                      ₹{trip.totalCost.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
}: {
  icon: React.ReactNode
  title: string
  value: string | number
  subtitle: string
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
