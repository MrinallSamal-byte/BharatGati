'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import DashboardLayout from '@/components/DashboardLayout'
import { adminMenuItems } from '@/components/adminMenuConfig'
import { FileText, Download } from 'lucide-react'

export default function SystemLogsPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()
  const [logs, setLogs] = useState<any[]>([])

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'ADMIN') {
      router.push('/login')
      return
    }

    const sampleLogs = Array.from({ length: 20 }, (_, i) => ({
      id: i + 1,
      timestamp: new Date(Date.now() - i * 60000).toISOString(),
      level: ['INFO', 'WARNING', 'ERROR'][Math.floor(Math.random() * 3)],
      message: ['User login successful', 'High traffic detected', 'Database query slow', 'API request failed'][Math.floor(Math.random() * 4)],
      source: ['API', 'Database', 'Auth', 'Payment'][Math.floor(Math.random() * 4)],
    }))
    setLogs(sampleLogs)
  }, [isAuthenticated, router, user])

  const getLevelColor = (level: string) => {
    if (level === 'ERROR') return 'text-red-400 bg-red-500/20'
    if (level === 'WARNING') return 'text-yellow-400 bg-yellow-500/20'
    return 'text-blue-400 bg-blue-500/20'
  }

  return (
    <DashboardLayout sidebarTitle="Netra Admin Panel" menuItems={adminMenuItems}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">System Logs</h1>
            <p className="text-gray-300">Monitor system activity and errors</p>
          </div>
          <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center space-x-2">
            <Download className="w-5 h-5" />
            <span>Export Logs</span>
          </button>
        </div>

        <div className="glass-dark rounded-2xl p-6">
          <div className="space-y-2">
            {logs.map((log) => (
              <div key={log.id} className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors font-mono text-sm">
                <div className="flex items-center space-x-4">
                  <span className="text-gray-400">{new Date(log.timestamp).toLocaleString()}</span>
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${getLevelColor(log.level)}`}>
                    {log.level}
                  </span>
                  <span className="text-gray-400">[{log.source}]</span>
                  <span className="text-white">{log.message}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
