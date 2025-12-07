'use client'

import Link from 'next/link'
import { Car, Zap, Shield, Award, TrendingUp, Map } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Navigation */}
        <nav className="glass-dark fixed top-0 left-0 right-0 z-50 px-6 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Car className="w-8 h-8 text-blue-400" />
              <span className="text-2xl font-bold text-white">Neuro-Transit</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                href="/login"
                className="px-6 py-2 text-white hover:text-blue-300 transition-colors"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6">
              AI-Powered Smart
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Transportation Ecosystem
              </span>
            </h1>
            <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto">
              Experience the future of urban mobility with Pay-As-You-Drive billing,
              real-time traffic insights, and gamified eco-friendly driving.
            </p>
            <div className="flex justify-center space-x-4">
              <Link
                href="/register"
                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg rounded-xl transition-all transform hover:scale-105"
              >
                Start Your Journey
              </Link>
              <Link
                href="/demo"
                className="px-8 py-4 glass-dark text-white text-lg rounded-xl transition-all transform hover:scale-105"
              >
                Watch Demo
              </Link>
            </div>
          </div>
        </div>

        {/* Animated Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow animation-delay-4000"></div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 px-6 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-16">
            Revolutionary Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Zap className="w-12 h-12 text-yellow-400" />}
              title="Pay-As-You-Drive"
              description="Real-time billing with transparent cost calculation. Only pay for what you use."
            />
            <FeatureCard
              icon={<Map className="w-12 h-12 text-green-400" />}
              title="Live Traffic AI"
              description="AI-powered traffic prediction and smart route optimization to save time and money."
            />
            <FeatureCard
              icon={<Shield className="w-12 h-12 text-blue-400" />}
              title="Driver Safety Score"
              description="Real-time driver behavior analysis with personalized safety recommendations."
            />
            <FeatureCard
              icon={<Award className="w-12 h-12 text-purple-400" />}
              title="Eco-Points Rewards"
              description="Earn points for eco-friendly driving and redeem for discounts and benefits."
            />
            <FeatureCard
              icon={<TrendingUp className="w-12 h-12 text-pink-400" />}
              title="Fleet Management"
              description="Enterprise-grade fleet tracking and driver performance analytics."
            />
            <FeatureCard
              icon={<Car className="w-12 h-12 text-indigo-400" />}
              title="EV Companion"
              description="Smart charging station finder with real-time availability and reservation."
            />
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 px-6">
        <div className="max-w-4xl mx-auto glass-dark rounded-3xl p-12 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Commute?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of smart drivers already saving money and reducing their carbon footprint.
          </p>
          <Link
            href="/register"
            className="inline-block px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-lg font-semibold rounded-xl transition-all transform hover:scale-105"
          >
            Get Started Free
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>&copy; 2024 Neuro-Transit. All rights reserved.</p>
          <p className="mt-2">AI-Powered Smart Transportation Ecosystem</p>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="glass-dark rounded-2xl p-8 hover:bg-white/10 transition-all transform hover:scale-105">
      <div className="mb-4">{icon}</div>
      <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
      <p className="text-gray-300">{description}</p>
    </div>
  )
}
