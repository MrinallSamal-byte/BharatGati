'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import DashboardLayout from '@/components/DashboardLayout'
import { userMenuItems } from '@/components/userMenuConfig'
import {
  Wallet,
  Plus,
  TrendingUp,
  TrendingDown,
  CreditCard,
  Clock,
  CheckCircle,
  DollarSign,
} from 'lucide-react'

export default function WalletPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()
  const [loading, setLoading] = useState(true)
  const [walletBalance, setWalletBalance] = useState(450.75)
  const [autoRecharge, setAutoRecharge] = useState(true)
  const [showRechargeModal, setShowRechargeModal] = useState(false)

  const transactions = [
    {
      id: 'txn-1',
      type: 'DEBIT',
      amount: 25.5,
      description: 'Trip from Andheri to Malad',
      date: new Date(Date.now() - 2 * 3600000),
      status: 'COMPLETED',
    },
    {
      id: 'txn-2',
      type: 'CREDIT',
      amount: 500.0,
      description: 'Wallet Recharge',
      date: new Date(Date.now() - 24 * 3600000),
      status: 'COMPLETED',
    },
    {
      id: 'txn-3',
      type: 'DEBIT',
      amount: 18.75,
      description: 'Trip from Malad to Goregaon',
      date: new Date(Date.now() - 48 * 3600000),
      status: 'COMPLETED',
    },
    {
      id: 'txn-4',
      type: 'DEBIT',
      amount: 32.0,
      description: 'Trip from Goregaon to Borivali',
      date: new Date(Date.now() - 72 * 3600000),
      status: 'COMPLETED',
    },
    {
      id: 'txn-5',
      type: 'CREDIT',
      amount: 200.0,
      description: 'Wallet Recharge',
      date: new Date(Date.now() - 96 * 3600000),
      status: 'COMPLETED',
    },
  ]

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }

    setLoading(false)
  }, [isAuthenticated, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    )
  }

  const totalSpent = transactions
    .filter((t) => t.type === 'DEBIT')
    .reduce((sum, t) => sum + t.amount, 0)

  const totalRecharged = transactions
    .filter((t) => t.type === 'CREDIT')
    .reduce((sum, t) => sum + t.amount, 0)

  return (
    <DashboardLayout sidebarTitle="MyRoads User Panel" menuItems={userMenuItems}>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Wallet</h1>
            <p className="text-gray-300">Manage your balance and transactions</p>
          </div>
          <button
            onClick={() => setShowRechargeModal(true)}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Recharge</span>
          </button>
        </div>

        {/* Balance Card */}
        <div className="glass-dark rounded-2xl p-8 bg-gradient-to-br from-blue-600/20 to-purple-600/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-300 mb-2">Current Balance</p>
              <h2 className="text-5xl font-bold text-white mb-4">₹{walletBalance.toFixed(2)}</h2>
              <div className="flex items-center space-x-4">
                <div
                  className={`flex items-center space-x-2 px-3 py-1 rounded-full ${
                    autoRecharge ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
                  }`}
                >
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm font-medium">
                    Auto-recharge {autoRecharge ? 'enabled' : 'disabled'}
                  </span>
                </div>
                <button
                  onClick={() => setAutoRecharge(!autoRecharge)}
                  className="text-sm text-blue-400 hover:text-blue-300 underline"
                >
                  {autoRecharge ? 'Disable' : 'Enable'}
                </button>
              </div>
            </div>
            <Wallet className="w-24 h-24 text-blue-400 opacity-50" />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard
            icon={<TrendingDown className="w-8 h-8 text-red-400" />}
            title="Total Spent"
            value={`₹${totalSpent.toFixed(2)}`}
            subtitle="This month"
            color="red"
          />
          <StatCard
            icon={<TrendingUp className="w-8 h-8 text-green-400" />}
            title="Total Recharged"
            value={`₹${totalRecharged.toFixed(2)}`}
            subtitle="This month"
            color="green"
          />
          <StatCard
            icon={<CreditCard className="w-8 h-8 text-purple-400" />}
            title="Transactions"
            value={transactions.length}
            subtitle="This month"
            color="purple"
          />
        </div>

        {/* Quick Recharge Options */}
        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Quick Recharge</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[100, 200, 500, 1000].map((amount) => (
              <button
                key={amount}
                onClick={() => {
                  setWalletBalance(walletBalance + amount)
                }}
                className="glass-dark rounded-xl p-4 hover:bg-white/10 transition-all text-center"
              >
                <DollarSign className="w-8 h-8 text-green-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-white">₹{amount}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Transaction History */}
        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Transaction History</h3>
          <div className="space-y-3">
            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div
                    className={`p-3 rounded-lg ${
                      transaction.type === 'CREDIT' ? 'bg-green-500/20' : 'bg-red-500/20'
                    }`}
                  >
                    {transaction.type === 'CREDIT' ? (
                      <TrendingUp className="w-6 h-6 text-green-400" />
                    ) : (
                      <TrendingDown className="w-6 h-6 text-red-400" />
                    )}
                  </div>
                  <div>
                    <p className="text-white font-medium">{transaction.description}</p>
                    <div className="flex items-center space-x-2 text-sm text-gray-400">
                      <Clock className="w-4 h-4" />
                      <span>{transaction.date.toLocaleString()}</span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs ${
                          transaction.status === 'COMPLETED'
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-yellow-500/20 text-yellow-400'
                        }`}
                      >
                        {transaction.status}
                      </span>
                    </div>
                  </div>
                </div>
                <div
                  className={`text-xl font-bold ${
                    transaction.type === 'CREDIT' ? 'text-green-400' : 'text-red-400'
                  }`}
                >
                  {transaction.type === 'CREDIT' ? '+' : '-'}₹{transaction.amount.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Auto-Recharge Settings */}
        {autoRecharge && (
          <div className="glass-dark rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Auto-Recharge Settings</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm text-gray-300 mb-2 block">Recharge Threshold</label>
                <input
                  type="number"
                  defaultValue={100}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-xs text-gray-400 mt-1">
                  Auto-recharge when balance falls below this amount
                </p>
              </div>
              <div>
                <label className="text-sm text-gray-300 mb-2 block">Recharge Amount</label>
                <input
                  type="number"
                  defaultValue={500}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-xs text-gray-400 mt-1">Amount to add when auto-recharge triggers</p>
              </div>
            </div>
            <button className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
              Save Settings
            </button>
          </div>
        )}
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
