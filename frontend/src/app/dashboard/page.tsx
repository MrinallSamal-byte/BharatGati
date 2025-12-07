'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'

export default function DashboardPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }

    // Redirect based on role
    if (user?.role === 'ADMIN') {
      router.push('/admin/dashboard')
    } else {
      router.push('/user/dashboard')
    }
  }, [isAuthenticated, router, user])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center">
      <div className="text-white text-2xl">Redirecting...</div>
    </div>
  )
}
