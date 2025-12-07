'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import DashboardLayout from '@/components/DashboardLayout'
import { userMenuItems } from '@/components/userMenuConfig'
import {
  Car,
  MapPin,
  Activity,
  Battery,
  Fuel,
  Calendar,
  Settings,
} from 'lucide-react'
import vehiclesData from '@/data/vehicles.json'

export default function MyVehiclePage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()
  const [loading, setLoading] = useState(true)
  const [selectedVehicle, setSelectedVehicle] = useState<any>(null)
  const [vehicles, setVehicles] = useState<any[]>([])

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }

    // Load vehicle data
    const userVehicles = vehiclesData.filter((v) => v.userId === user?.id || true)
    setVehicles(userVehicles)
    if (userVehicles.length > 0) {
      setSelectedVehicle(userVehicles[0])
    }
    setLoading(false)
  }, [isAuthenticated, router, user])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    )
  }

  if (!selectedVehicle) {
    return (
      <DashboardLayout sidebarTitle="MyRoads User Panel" menuItems={userMenuItems}>
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <Car className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">No Vehicles Found</h2>
            <p className="text-gray-400 mb-6">Add your first vehicle to get started</p>
            <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
              Add Vehicle
            </button>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'MOVING':
        return 'text-green-400 bg-green-400/20'
      case 'IDLE':
        return 'text-yellow-400 bg-yellow-400/20'
      case 'STOPPED':
        return 'text-red-400 bg-red-400/20'
      default:
        return 'text-gray-400 bg-gray-400/20'
    }
  }

  return (
    <DashboardLayout sidebarTitle="MyRoads User Panel" menuItems={userMenuItems}>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">My Vehicles</h1>
            <p className="text-gray-300">Manage and monitor your registered vehicles</p>
          </div>
          <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center space-x-2">
            <Car className="w-5 h-5" />
            <span>Add Vehicle</span>
          </button>
        </div>

        {/* Vehicle Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((vehicle) => (
            <button
              key={vehicle.id}
              onClick={() => setSelectedVehicle(vehicle)}
              className={`glass-dark rounded-xl p-6 text-left transition-all ${
                selectedVehicle.id === vehicle.id
                  ? 'ring-2 ring-blue-500 bg-white/10'
                  : 'hover:bg-white/5'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <Car className="w-10 h-10 text-blue-400" />
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                    vehicle.status
                  )}`}
                >
                  {vehicle.status}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-1">
                {vehicle.make} {vehicle.model}
              </h3>
              <p className="text-gray-400 text-sm mb-2">{vehicle.registrationNumber}</p>
              <div className="flex items-center space-x-2 text-sm text-gray-300">
                <Calendar className="w-4 h-4" />
                <span>{vehicle.year}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Selected Vehicle Details */}
        {selectedVehicle && (
          <>
            {/* Vehicle Info Card */}
            <div className="glass-dark rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Vehicle Details</h2>
                <button className="p-2 rounded-lg hover:bg-white/10 text-white transition-colors">
                  <Settings className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <InfoItem
                  icon={<Car className="w-5 h-5 text-blue-400" />}
                  label="Vehicle Type"
                  value={selectedVehicle.vehicleType}
                />
                <InfoItem
                  icon={<Calendar className="w-5 h-5 text-purple-400" />}
                  label="Year"
                  value={selectedVehicle.year}
                />
                <InfoItem
                  icon={<Activity className="w-5 h-5 text-green-400" />}
                  label="Status"
                  value={selectedVehicle.status}
                />
                {selectedVehicle.isEV ? (
                  <InfoItem
                    icon={<Battery className="w-5 h-5 text-yellow-400" />}
                    label="Battery Level"
                    value={`${selectedVehicle.batteryLevel}%`}
                  />
                ) : (
                  <InfoItem
                    icon={<Fuel className="w-5 h-5 text-orange-400" />}
                    label="Fuel Level"
                    value={`${selectedVehicle.fuelLevel}%`}
                  />
                )}
                <InfoItem
                  icon={<MapPin className="w-5 h-5 text-red-400" />}
                  label="Location"
                  value="Mumbai, Maharashtra"
                />
              </div>
            </div>

            {/* Live Map */}
            <div className="glass-dark rounded-2xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">Live Location</h3>
              <div className="w-full h-96 bg-slate-800 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                  <p className="text-gray-300">
                    Lat: {selectedVehicle.currentLocation.lat.toFixed(4)}, Lng:{' '}
                    {selectedVehicle.currentLocation.lng.toFixed(4)}
                  </p>
                  <p className="text-sm text-gray-400 mt-2">
                    Map integration with Mapbox/Leaflet can be added here
                  </p>
                </div>
              </div>
            </div>

            {/* Vehicle Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard
                title="Total Distance"
                value="5,234 km"
                icon={<Activity className="w-8 h-8 text-blue-400" />}
              />
              <StatCard
                title="Total Trips"
                value="127"
                icon={<Car className="w-8 h-8 text-green-400" />}
              />
              <StatCard
                title="Avg. Speed"
                value="42 km/h"
                icon={<Activity className="w-8 h-8 text-purple-400" />}
              />
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  )
}

function InfoItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string | number
}) {
  return (
    <div className="flex items-start space-x-3">
      <div className="p-2 rounded-lg bg-white/5">{icon}</div>
      <div>
        <p className="text-sm text-gray-400">{label}</p>
        <p className="text-lg font-semibold text-white">{value}</p>
      </div>
    </div>
  )
}

function StatCard({
  title,
  value,
  icon,
}: {
  title: string
  value: string
  icon: React.ReactNode
}) {
  return (
    <div className="glass-dark rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div>{icon}</div>
      </div>
      <p className="text-sm text-gray-400 mb-1">{title}</p>
      <p className="text-2xl font-bold text-white">{value}</p>
    </div>
  )
}
