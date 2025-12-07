'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import DashboardLayout from '@/components/DashboardLayout'
import { adminMenuItems } from '@/components/adminMenuConfig'
import { TrafficCone, TrendingUp } from 'lucide-react'
import signalsData from '@/data/signals.json'

export default function SignalOptimizationPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()
  const [signals, setSignals] = useState<any[]>([])

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'ADMIN') {
      router.push('/login')
      return
    }
    setSignals(signalsData)
  }, [isAuthenticated, router, user])

  return (
    <DashboardLayout sidebarTitle="Netra Admin Panel" menuItems={adminMenuItems}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Signal Optimization</h1>
          <p className="text-gray-300">AI-recommended traffic signal timing adjustments</p>
        </div>

        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Optimization Recommendations</h3>
          <div className="space-y-4">
            {signals.map((signal) => (
              <div key={signal.id} className="p-4 rounded-lg bg-white/5">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <TrafficCone className="w-6 h-6 text-yellow-400 mt-1" />
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">{signal.intersection}</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-gray-400">Current Timing:</p>
                          <p className="text-white">N-S: {signal.currentTiming.northSouth}s, E-W: {signal.currentTiming.eastWest}s</p>
                        </div>
                        <div>
                          <p className="text-gray-400">Recommended:</p>
                          <p className="text-green-400">N-S: {signal.recommendedTiming.northSouth}s, E-W: {signal.recommendedTiming.eastWest}s</p>
                        </div>
                      </div>
                      <div className="mt-2 flex items-center space-x-4 text-sm text-gray-400">
                        <span>Avg Wait: {signal.avgWaitTime}s</span>
                        <span>Congestion: {signal.congestionScore}%</span>
                      </div>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    signal.optimizationPotential === 'HIGH' ? 'bg-red-500/20 text-red-400' :
                    signal.optimizationPotential === 'MEDIUM' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-green-500/20 text-green-400'
                  }`}>
                    {signal.optimizationPotential}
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
