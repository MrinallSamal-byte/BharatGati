'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import DashboardLayout from '@/components/DashboardLayout'
import { userMenuItems } from '@/components/userMenuConfig'
import {
  Award,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Activity,
  Zap,
} from 'lucide-react'
import { 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar, 
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
} from 'recharts'

export default function DrivingScorePage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()
  const [loading, setLoading] = useState(true)
  const [scoreData, setScoreData] = useState<any>({
    overallScore: 87,
    speedingScore: 85,
    brakingScore: 92,
    laneDisciplineScore: 88,
    accelerationScore: 83,
    cityRank: 42,
    totalTrips: 127,
  })

  const [radarData, setRadarData] = useState<any[]>([])
  const [eventsData, setEventsData] = useState<any[]>([])
  const [trendData, setTrendData] = useState<any[]>([])

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }

    loadInitialData()
    setLoading(false)

    // Auto-refresh charts every 4 seconds
    const interval = setInterval(() => {
      updateChartData()
    }, 4000)

    return () => clearInterval(interval)
  }, [isAuthenticated, router])

  const loadInitialData = () => {
    updateChartData()
  }

  const updateChartData = () => {
    // Update radar chart
    const radar = [
      {
        subject: 'Speeding',
        score: scoreData.speedingScore + Math.random() * 10 - 5,
        fullMark: 100,
      },
      {
        subject: 'Braking',
        score: scoreData.brakingScore + Math.random() * 10 - 5,
        fullMark: 100,
      },
      {
        subject: 'Lane Discipline',
        score: scoreData.laneDisciplineScore + Math.random() * 10 - 5,
        fullMark: 100,
      },
      {
        subject: 'Acceleration',
        score: scoreData.accelerationScore + Math.random() * 10 - 5,
        fullMark: 100,
      },
      {
        subject: 'Consistency',
        score: 80 + Math.random() * 10 - 5,
        fullMark: 100,
      },
    ]
    setRadarData(radar)

    // Update events data
    const events = [
      { type: 'Harsh Braking', count: Math.floor(Math.random() * 10) + 1 },
      { type: 'Speeding', count: Math.floor(Math.random() * 15) + 2 },
      { type: 'Rapid Acceleration', count: Math.floor(Math.random() * 8) + 1 },
      { type: 'Lane Violations', count: Math.floor(Math.random() * 5) + 1 },
    ]
    setEventsData(events)

    // Update trend data
    const trend = []
    for (let i = 7; i >= 0; i--) {
      trend.push({
        day: `Day ${8 - i}`,
        score: 70 + Math.random() * 20,
      })
    }
    setTrendData(trend)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    )
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-400'
    if (score >= 60) return 'text-yellow-400'
    return 'text-red-400'
  }

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-400/20'
    if (score >= 60) return 'bg-yellow-400/20'
    return 'bg-red-400/20'
  }

  return (
    <DashboardLayout sidebarTitle="MyRoads User Panel" menuItems={userMenuItems}>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Driving Score</h1>
          <p className="text-gray-300">Monitor and improve your driving behavior</p>
        </div>

        {/* Overall Score Card */}
        <div className="glass-dark rounded-2xl p-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-40 h-40 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 mb-4">
              <div className="flex flex-col items-center">
                <span className="text-6xl font-bold text-white">{scoreData.overallScore}</span>
                <span className="text-sm text-white/80">out of 100</span>
              </div>
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">Overall Driving Score</h2>
            <p className="text-gray-300 mb-4">
              You're ranked <span className="text-blue-400 font-semibold">#{scoreData.cityRank}</span> in your city
            </p>
            <div className="flex items-center justify-center space-x-4">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-green-400" />
                <span className="text-green-400 font-medium">+3 points this week</span>
              </div>
            </div>
          </div>
        </div>

        {/* Score Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ScoreCard
            icon={<Zap className="w-8 h-8 text-blue-400" />}
            title="Speeding Score"
            score={scoreData.speedingScore}
          />
          <ScoreCard
            icon={<Activity className="w-8 h-8 text-green-400" />}
            title="Braking Score"
            score={scoreData.brakingScore}
          />
          <ScoreCard
            icon={<CheckCircle className="w-8 h-8 text-purple-400" />}
            title="Lane Discipline"
            score={scoreData.laneDisciplineScore}
          />
          <ScoreCard
            icon={<TrendingUp className="w-8 h-8 text-yellow-400" />}
            title="Acceleration"
            score={scoreData.accelerationScore}
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Radar Chart */}
          <div className="glass-dark rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Performance Analysis (Auto-refresh)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.2)" />
                <PolarAngleAxis dataKey="subject" stroke="#ffffff" />
                <PolarRadiusAxis stroke="#ffffff" />
                <Radar
                  name="Your Score"
                  dataKey="score"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Events Chart */}
          <div className="glass-dark rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Recent Events (Auto-refresh)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={eventsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="type" stroke="#ffffff" angle={-15} textAnchor="end" height={80} />
                <YAxis stroke="#ffffff" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="count" fill="#ef4444" name="Incidents" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Trend Chart */}
        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">7-Day Score Trend (Auto-refresh)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="day" stroke="#ffffff" />
              <YAxis stroke="#ffffff" domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(0,0,0,0.8)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="score" stroke="#10b981" strokeWidth={3} name="Daily Score" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Tips Section */}
        <div className="glass-dark rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">💡 Tips to Improve Your Score</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TipCard
              icon={<Zap className="w-6 h-6 text-blue-400" />}
              title="Maintain Steady Speed"
              description="Avoid sudden acceleration and maintain speeds below 60 km/h in urban areas"
            />
            <TipCard
              icon={<Activity className="w-6 h-6 text-green-400" />}
              title="Smooth Braking"
              description="Anticipate stops and brake gradually to avoid harsh braking events"
            />
            <TipCard
              icon={<CheckCircle className="w-6 h-6 text-purple-400" />}
              title="Lane Discipline"
              description="Use turn signals and maintain proper lane positioning"
            />
            <TipCard
              icon={<AlertTriangle className="w-6 h-6 text-yellow-400" />}
              title="Follow Speed Limits"
              description="Stay within speed limits to avoid penalties and improve safety"
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

function ScoreCard({
  icon,
  title,
  score,
}: {
  icon: React.ReactNode
  title: string
  score: number
}) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-400'
    if (score >= 60) return 'text-yellow-400'
    return 'text-red-400'
  }

  return (
    <div className="glass-dark rounded-xl p-6 hover:bg-white/10 transition-all">
      <div className="flex items-center justify-between mb-4">
        <div>{icon}</div>
      </div>
      <h3 className="text-sm font-medium text-gray-400 mb-1">{title}</h3>
      <div className={`text-3xl font-bold mb-1 ${getScoreColor(score)}`}>{score}/100</div>
      <div className="w-full bg-white/10 rounded-full h-2 mt-2">
        <div
          className={`h-2 rounded-full ${
            score >= 80 ? 'bg-green-400' : score >= 60 ? 'bg-yellow-400' : 'bg-red-400'
          }`}
          style={{ width: `${score}%` }}
        />
      </div>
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
    <div className="flex items-start space-x-3 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
      <div className="p-2 rounded-lg bg-white/10">{icon}</div>
      <div>
        <h4 className="text-white font-semibold mb-1">{title}</h4>
        <p className="text-sm text-gray-400">{description}</p>
      </div>
    </div>
  )
}
