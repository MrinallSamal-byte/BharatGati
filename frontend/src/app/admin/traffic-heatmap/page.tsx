'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import DashboardLayout from '@/components/DashboardLayout'
import { adminMenuItems } from '@/components/adminMenuConfig'
import { Map, MapPin, TrendingUp, Activity, AlertTriangle } from 'lucide-react'
import trafficData from '@/data/traffic.json'

export default function TrafficHeatmapPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()
  const [loading, setLoading] = useState(true)
  const [traffic, setTraffic] = useState<any[]>([])

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'ADMIN') {
      router.push('/login')
      return
    }

    setTraffic(trafficData)
    setLoading(false)

    // Auto-refresh
    const interval = setInterval(() => {
      const updated = trafficData.map(t => ({
        ...t,
        congestionLevel: Math.min(100, Math.max(0, t.congestionLevel + Math.floor(Math.random() * 20) - 10)),
        avgSpeed: Math.max(5, t.avgSpeed + Math.floor(Math.random() * 10) - 5),
        vehicleCount: Math.max(0, t.vehicleCount + Math.floor(Math.random() * 100) - 50),
      }))
      setTraffic(updated)
    }, 4000)

    return () => clearInterval(interval)
  }, [isAuthenticated, router, user])

  if (loading) {
    return <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center"><div className="text-white text-2xl">Loading...</div></div>
  }

  const getCongestionColor = (level: number) => {
    if (level >= 70) return 'bg-red-500/20 text-red-400 border-red-500'
    if (level >= 40) return 'bg-yellow-500/20 text-yellow-400 border-yellow-500'
    return 'bg-green-500/20 text-green-400 border-green-500'
  }

  return (
    <DashboardLayout sidebarTitle="Netra Admin Panel" menuItems={adminMenuItems}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Traffic Heatmap</h1>
          <p className="text-gray-300">Real-time traffic congestion monitoring</p>
        </div>

        {/* Map Placeholder */}
        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Live Traffic Heatmap (Auto-refresh)</h3>
          <div className="w-full h-96 bg-slate-800 rounded-lg flex items-center justify-center relative overflow-hidden">
            <div className="text-center z-10">
              <Map className="w-16 h-16 text-blue-400 mx-auto mb-4" />
              <p className="text-gray-300">Interactive heatmap visualization</p>
              <p className="text-sm text-gray-400">Leaflet/Mapbox integration with congestion overlay</p>
            </div>
            {traffic.map((t, i) => (
              <div
                key={t.id}
                className={`absolute w-20 h-20 rounded-full animate-pulse opacity-50 ${
                  t.congestionLevel >= 70 ? 'bg-red-500' : t.congestionLevel >= 40 ? 'bg-yellow-500' : 'bg-green-500'
                }`}
                style={{ left: `${20 + i * 25}%`, top: `${30 + (i % 2) * 30}%` }}
              />
            ))}
          </div>
        </div>

        {/* Traffic Data */}
        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Road Segments</h3>
          <div className="space-y-4">
            {traffic.map((segment) => (
              <div key={segment.id} className={`border rounded-lg p-4 ${getCongestionColor(segment.congestionLevel)}`}>
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-1">{segment.roadName}</h4>
                    <p className="text-gray-300 text-sm mb-2">{segment.segment}</p>
                    <div className="flex items-center space-x-4 text-sm">
                      <span>Congestion: {segment.congestionLevel}%</span>
                      <span>Avg Speed: {segment.avgSpeed} km/h</span>
                      <span>Vehicles: {segment.vehicleCount}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCongestionColor(segment.congestionLevel)}`}>
                      {segment.congestionLevel >= 70 ? 'HIGH' : segment.congestionLevel >= 40 ? 'MEDIUM' : 'LOW'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
