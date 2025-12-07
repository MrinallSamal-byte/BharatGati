'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import DashboardLayout from '@/components/DashboardLayout'
import { userMenuItems } from '@/components/userMenuConfig'
import {
  AlertTriangle,
  MapPin,
  Clock,
  Construction,
  Car,
  AlertCircle,
} from 'lucide-react'
import alertsData from '@/data/alerts.json'

export default function RoadAlertsPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()
  const [loading, setLoading] = useState(true)
  const [alerts, setAlerts] = useState<any[]>([])

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }

    setAlerts(alertsData)
    setLoading(false)

    // Auto-refresh alerts every 4 seconds
    const interval = setInterval(() => {
      updateAlerts()
    }, 4000)

    return () => clearInterval(interval)
  }, [isAuthenticated, router])

  const updateAlerts = () => {
    // Simulate real-time updates by slightly modifying data
    const updatedAlerts = alertsData.map((alert) => ({
      ...alert,
      reportedAt: new Date(
        Date.now() - Math.random() * 3600000
      ).toISOString(),
    }))
    setAlerts(updatedAlerts)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    )
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return 'bg-red-500/20 text-red-400 border-red-500'
      case 'HIGH':
        return 'bg-orange-500/20 text-orange-400 border-orange-500'
      case 'MEDIUM':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500'
      case 'LOW':
        return 'bg-blue-500/20 text-blue-400 border-blue-500'
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500'
    }
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'POTHOLE':
        return <Construction className="w-6 h-6" />
      case 'ACCIDENT':
        return <Car className="w-6 h-6" />
      case 'ROADBLOCK':
        return <AlertTriangle className="w-6 h-6" />
      default:
        return <AlertCircle className="w-6 h-6" />
    }
  }

  const criticalAlerts = alerts.filter((a) => a.severity === 'CRITICAL')
  const highAlerts = alerts.filter((a) => a.severity === 'HIGH')

  return (
    <DashboardLayout sidebarTitle="MyRoads User Panel" menuItems={userMenuItems}>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Road Alerts</h1>
          <p className="text-gray-300">Stay informed about road conditions and hazards</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon={<AlertTriangle className="w-8 h-8 text-red-400" />}
            title="Critical Alerts"
            value={criticalAlerts.length}
            subtitle="Requires immediate attention"
            color="red"
          />
          <StatCard
            icon={<AlertCircle className="w-8 h-8 text-orange-400" />}
            title="High Priority"
            value={highAlerts.length}
            subtitle="Take alternate route"
            color="orange"
          />
          <StatCard
            icon={<Construction className="w-8 h-8 text-yellow-400" />}
            title="Total Alerts"
            value={alerts.length}
            subtitle="In your area"
            color="yellow"
          />
          <StatCard
            icon={<Clock className="w-8 h-8 text-blue-400" />}
            title="Auto-Refresh"
            value="4s"
            subtitle="Live updates enabled"
            color="blue"
          />
        </div>

        {/* Map Placeholder */}
        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Alert Map (Auto-refreshing)</h3>
          <div className="w-full h-96 bg-slate-800 rounded-lg flex items-center justify-center relative overflow-hidden">
            <div className="text-center z-10">
              <MapPin className="w-16 h-16 text-blue-400 mx-auto mb-4" />
              <p className="text-gray-300 mb-2">Interactive map with alert markers</p>
              <p className="text-sm text-gray-400">
                Mapbox/Leaflet integration can display real-time alerts on map
              </p>
            </div>
            {/* Simulated map pins */}
            {alerts.map((alert, index) => (
              <div
                key={alert.id}
                className={`absolute w-3 h-3 rounded-full ${
                  alert.severity === 'CRITICAL'
                    ? 'bg-red-500'
                    : alert.severity === 'HIGH'
                    ? 'bg-orange-500'
                    : 'bg-yellow-500'
                } animate-pulse`}
                style={{
                  left: `${20 + index * 20}%`,
                  top: `${30 + (index % 3) * 20}%`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Alerts List */}
        <div className="glass-dark rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-white">Active Alerts</h3>
            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm">
              Report Alert
            </button>
          </div>
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`border rounded-lg p-4 transition-all hover:bg-white/5 ${getSeverityColor(
                  alert.severity
                )}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div
                      className={`p-3 rounded-lg ${
                        alert.severity === 'CRITICAL'
                          ? 'bg-red-500/20'
                          : alert.severity === 'HIGH'
                          ? 'bg-orange-500/20'
                          : 'bg-yellow-500/20'
                      }`}
                    >
                      {getAlertIcon(alert.type)}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="text-lg font-semibold text-white">{alert.type}</h4>
                        <span
                          className={`px-2 py-0.5 text-xs font-semibold rounded-full ${getSeverityColor(
                            alert.severity
                          )}`}
                        >
                          {alert.severity}
                        </span>
                      </div>
                      <p className="text-gray-300 mb-2">{alert.description}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-400">
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{alert.address}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{new Date(alert.reportedAt).toLocaleTimeString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button className="px-3 py-1 text-xs bg-white/10 hover:bg-white/20 text-white rounded transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Safety Tips */}
        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">🛡️ Safety Tips</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TipCard
              icon={<AlertTriangle className="w-5 h-5 text-red-400" />}
              title="Avoid Critical Alerts"
              description="Take alternate routes when critical alerts are reported"
            />
            <TipCard
              icon={<Construction className="w-5 h-5 text-yellow-400" />}
              title="Report Issues"
              description="Help the community by reporting potholes and hazards"
            />
            <TipCard
              icon={<Clock className="w-5 h-5 text-blue-400" />}
              title="Check Before Departure"
              description="Review alerts on your route before starting your trip"
            />
            <TipCard
              icon={<Car className="w-5 h-5 text-green-400" />}
              title="Drive Carefully"
              description="Reduce speed in areas with active road alerts"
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

function TipCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="flex items-start space-x-3 p-4 rounded-lg bg-white/5">
      <div className="p-2 rounded-lg bg-white/10">{icon}</div>
      <div>
        <h4 className="text-white font-semibold mb-1">{title}</h4>
        <p className="text-sm text-gray-400">{description}</p>
      </div>
    </div>
  )
}
