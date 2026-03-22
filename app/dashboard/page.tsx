'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  TrendingUp, 
  TrendingDown, 
  Building2, 
  Wallet, 
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight,
  IndianRupee,
  PieChart,
  BarChart3,
  Activity,
  ArrowRight,
  CheckCircle2,
  Shield,
  Star,
  Sparkles,
  Bell,
  Gift,
  Zap,
  Clock,
  Eye,
  EyeOff,
  RefreshCw,
  Target,
  Flame,
  Crown,
  Rocket,
  Users
} from 'lucide-react'
import { AppLayout } from '@/components/propvest/app-layout'
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts'
import Link from 'next/link'

const portfolioData = [
  { month: 'Jan', value: 100000, projected: 105000 },
  { month: 'Feb', value: 115000, projected: 118000 },
  { month: 'Mar', value: 108000, projected: 125000 },
  { month: 'Apr', value: 125000, projected: 132000 },
  { month: 'May', value: 140000, projected: 145000 },
  { month: 'Jun', value: 155000, projected: 158000 },
  { month: 'Jul', value: 148000, projected: 165000 },
  { month: 'Aug', value: 172000, projected: 178000 },
]

const allocationData = [
  { name: 'Commercial', value: 45, color: '#10b981' },
  { name: 'Residential', value: 30, color: '#3b82f6' },
  { name: 'Warehouse', value: 15, color: '#f59e0b' },
  { name: 'Mixed Use', value: 10, color: '#8b5cf6' },
]

const recentActivity = [
  { type: 'dividend', title: 'Dividend Received', property: 'Tech Park Bangalore', amount: '+₹2,450', time: '2h ago', positive: true, icon: IndianRupee },
  { type: 'investment', title: 'New Investment', property: 'Warehouse Mumbai', amount: '-₹25,000', time: '1d ago', positive: false, icon: Building2 },
  { type: 'dividend', title: 'Dividend Received', property: 'Mall of India', amount: '+₹1,890', time: '3d ago', positive: true, icon: IndianRupee },
  { type: 'appreciation', title: 'Value Appreciation', property: 'Cyber Hub Delhi', amount: '+₹8,200', time: '1w ago', positive: true, icon: TrendingUp },
]

const topProperties = [
  { name: 'Tech Park Bangalore', roi: 14.2, value: 45000, change: 2.4, trend: 'up' },
  { name: 'Mall of India', roi: 12.8, value: 32000, change: 1.8, trend: 'up' },
  { name: 'Cyber Hub Delhi', roi: 11.5, value: 28000, change: -0.5, trend: 'down' },
]

const upcomingPayouts = [
  { property: 'Tech Park Tower', amount: 2450, date: 'Sep 15', daysLeft: 3 },
  { property: 'Marina Heights', amount: 1890, date: 'Sep 20', daysLeft: 8 },
  { property: 'Logistics Hub', amount: 3200, date: 'Sep 25', daysLeft: 13 },
]

const marketInsights = [
  { title: 'Commercial RE up 8.2%', trend: 'up', category: 'Market' },
  { title: 'New property in Bangalore', trend: 'new', category: 'Opportunity' },
  { title: 'Warehouse sector booming', trend: 'up', category: 'Trend' },
]

function AnimatedCounter({ value, prefix = '', suffix = '', duration = 1500 }: { value: number, prefix?: string, suffix?: string, duration?: number }) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    const steps = 60
    const increment = value / steps
    let current = 0
    
    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setDisplayValue(value)
        clearInterval(timer)
      } else {
        setDisplayValue(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [value, duration])

  return (
    <span>
      {prefix}{displayValue.toLocaleString('en-IN')}{suffix}
    </span>
  )
}

function LiveIndicator() {
  return (
    <span className="flex items-center gap-1.5 text-xs text-emerald-500">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
      </span>
      Live
    </span>
  )
}

function PulseRing({ children, color = 'emerald' }: { children: React.ReactNode, color?: string }) {
  return (
    <div className="relative">
      <div className={`absolute inset-0 rounded-full bg-${color}-500/20 animate-ping`} />
      {children}
    </div>
  )
}

// Onboarding Hero Section Component
function OnboardingHero({ onSkip, onBegin }: { onSkip: () => void, onBegin: () => void }) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const slides = [
    {
      badge: 'INSTITUTIONAL ACCESS',
      title: <>Start investing<br />in real estate<br />with just<br /><span className="text-emerald-400">₹5,000</span>.</>,
      subtitle: 'Break the barrier to wealth. Own high-yield commercial and residential properties through curated fractional ownership.'
    },
    {
      badge: 'SMART INVESTING',
      title: <>AI-powered<br />property<br />recommendations<br /><span className="text-emerald-400">for you</span>.</>,
      subtitle: 'Our advanced AI analyzes market trends and your investment profile to suggest the best properties.'
    },
    {
      badge: 'PASSIVE INCOME',
      title: <>Earn monthly<br />rental income<br />starting from<br /><span className="text-emerald-400">Day 1</span>.</>,
      subtitle: 'Get your share of rental income deposited directly to your bank account every month.'
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <div className="min-h-screen bg-[#0a1628] relative overflow-hidden">
      {/* Animated Background Gradient */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(16, 185, 129, 0.15), transparent 40%)`,
        }}
      />
      
      {/* Background Building Image Overlay */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'linear-gradient(180deg, transparent 0%, #0a1628 100%), url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070")',
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
        }}
      />

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-emerald-400/30 rounded-full"
            initial={{ 
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 400), 
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800) 
            }}
            animate={{ 
              y: [null, -20, 20],
              opacity: [0.3, 0.8, 0.3]
            }}
            transition={{ 
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>
      
      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col px-6 py-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">PropVest</h1>
          </div>
          <button 
            onClick={onSkip}
            className="text-emerald-400 font-semibold text-sm tracking-wide hover:text-emerald-300 transition-colors"
          >
            SKIP
          </button>
        </motion.div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col justify-center mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-4 py-2 w-fit mb-6"
              >
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                <span className="text-emerald-400 text-xs font-semibold tracking-widest">
                  {slides[currentSlide].badge}
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6"
              >
                {slides[currentSlide].title}
              </motion.h2>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-gray-400 text-lg leading-relaxed mb-10 max-w-md"
              >
                {slides[currentSlide].subtitle}
              </motion.p>
            </motion.div>
          </AnimatePresence>

          {/* Growth Projection Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 mb-6"
          >
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              <span className="text-gray-400 text-xs tracking-widest font-medium">GROWTH PROJECTION</span>
            </div>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-4xl font-bold text-white">12.4%</span>
              <span className="text-gray-400 text-lg">p.a.</span>
            </div>
            {/* Progress Bar */}
            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: '65%' }}
                transition={{ delay: 0.8, duration: 1, ease: 'easeOut' }}
              />
            </div>
          </motion.div>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="grid grid-cols-3 gap-3 mb-8"
          >
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3 text-center">
              <p className="text-2xl font-bold text-white">50K+</p>
              <p className="text-gray-500 text-xs">Investors</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3 text-center">
              <p className="text-2xl font-bold text-white">₹200Cr</p>
              <p className="text-gray-500 text-xs">AUM</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3 text-center">
              <p className="text-2xl font-bold text-white">100+</p>
              <p className="text-gray-500 text-xs">Properties</p>
            </div>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="space-y-4 mb-8"
          >
            {/* SEBI Registered */}
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">SEBI REGISTERED</p>
                <p className="text-gray-500 text-xs">100% Legal Framework</p>
              </div>
            </div>

            {/* Bank-Grade & Verified Assets Row */}
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">BANK-GRADE</p>
                  <p className="text-gray-500 text-xs">Secure Transactions</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <Star className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">VERIFIED ASSETS</p>
                  <p className="text-gray-500 text-xs">Due-diligence report</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <button
            onClick={onBegin}
            className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 rounded-2xl py-5 px-6 flex items-center justify-center gap-3 transition-all group shadow-lg shadow-emerald-500/25"
          >
            <span className="text-white font-semibold text-lg">Begin Journey</span>
            <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        {/* Page Indicators */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-1.5 rounded-full transition-all ${
                index === currentSlide 
                  ? 'w-8 bg-emerald-400' 
                  : 'w-1.5 bg-gray-600 hover:bg-gray-500'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const [showOnboarding, setShowOnboarding] = useState(true)
  const [showBalance, setShowBalance] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)

  useEffect(() => {
    const hasSeenOnboarding = localStorage.getItem('propvest_onboarding_seen')
    if (hasSeenOnboarding) {
      setShowOnboarding(false)
    }
  }, [])

  const handleSkip = () => {
    localStorage.setItem('propvest_onboarding_seen', 'true')
    setShowOnboarding(false)
  }

  const handleBegin = () => {
    localStorage.setItem('propvest_onboarding_seen', 'true')
    setShowOnboarding(false)
  }

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 1500)
  }

  if (showOnboarding) {
    return <OnboardingHero onSkip={handleSkip} onBegin={handleBegin} />
  }

  return (
    <AppLayout>
      <div className="container mx-auto px-4 space-y-6 pb-6">
        {/* Welcome Section with Notification */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start justify-between"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold">Welcome back, Rahul</h1>
              <Badge className="bg-amber-500/10 text-amber-500 border-amber-500/30">
                <Crown className="w-3 h-3 mr-1" /> Elite
              </Badge>
            </div>
            <p className="text-muted-foreground flex items-center gap-2">
              Your portfolio is up <span className="text-emerald-500 font-medium">+12.4%</span> this month
              <LiveIndicator />
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={handleRefresh}
              className={isRefreshing ? 'animate-spin' : ''}
            >
              <RefreshCw className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center">3</span>
            </Button>
          </div>
        </motion.div>

        {/* Special Offer Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <Card className="bg-gradient-to-r from-violet-500/10 via-purple-500/10 to-fuchsia-500/10 border-violet-500/20 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-violet-500/20 to-transparent rounded-full -translate-y-1/2 translate-x-1/2" />
            <CardContent className="p-4 flex items-center justify-between relative">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/25">
                  <Gift className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold flex items-center gap-2">
                    Refer & Earn ₹500
                    <Badge className="bg-violet-500 text-white text-[10px]">NEW</Badge>
                  </p>
                  <p className="text-xs text-muted-foreground">Invite friends and earn rewards</p>
                </div>
              </div>
              <Button size="sm" className="bg-violet-500 hover:bg-violet-600">
                Invite <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Main Stats Cards */}
        <div className="grid grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="col-span-2"
          >
            <Card className="border-0 bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-600 text-white overflow-hidden relative">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
              <CardContent className="p-5 relative">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-emerald-100">
                    <Wallet className="w-4 h-4" />
                    <span className="text-sm font-medium">Total Portfolio Value</span>
                  </div>
                  <button onClick={() => setShowBalance(!showBalance)}>
                    {showBalance ? <Eye className="w-5 h-5 text-emerald-100" /> : <EyeOff className="w-5 h-5 text-emerald-100" />}
                  </button>
                </div>
                <p className="text-4xl font-bold mb-2">
                  {showBalance ? <AnimatedCounter value={172450} prefix="₹" /> : '₹ ••••••'}
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 bg-white/20 rounded-full px-3 py-1">
                    <TrendingUp className="w-3 h-3" />
                    <span className="text-sm font-medium">+12.4%</span>
                  </div>
                  <span className="text-emerald-100 text-sm">+₹19,050 this month</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-card/50 backdrop-blur-sm border-blue-500/20 h-full">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 text-blue-500 mb-2">
                  <IndianRupee className="w-4 h-4" />
                  <span className="text-xs font-medium">Total Earnings</span>
                </div>
                <p className="text-2xl font-bold">
                  {showBalance ? <AnimatedCounter value={24890} prefix="₹" /> : '₹ ••••'}
                </p>
                <div className="flex items-center gap-1 mt-2 text-emerald-500 text-xs">
                  <TrendingUp className="w-3 h-3" />
                  <span>+₹2,450 this week</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <Card className="bg-card/50 backdrop-blur-sm border-amber-500/20 h-full">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 text-amber-500 mb-2">
                  <Target className="w-4 h-4" />
                  <span className="text-xs font-medium">Goal Progress</span>
                </div>
                <p className="text-2xl font-bold">68%</p>
                <Progress value={68} className="h-1.5 mt-2" />
                <p className="text-xs text-muted-foreground mt-1">₹5L target by Dec</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="bg-card/50 backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <Building2 className="w-4 h-4" />
                  <span className="text-xs font-medium">Properties</span>
                </div>
                <p className="text-2xl font-bold">8</p>
                <div className="flex items-center gap-1 mt-2 text-emerald-500 text-xs">
                  <span>Active investments</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <Card className="bg-card/50 backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <BarChart3 className="w-4 h-4" />
                  <span className="text-xs font-medium">Avg ROI</span>
                </div>
                <p className="text-2xl font-bold text-emerald-500">12.8%</p>
                <div className="flex items-center gap-1 mt-2 text-emerald-500 text-xs">
                  <TrendingUp className="w-3 h-3" />
                  <span>+0.5% vs market</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Upcoming Payouts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 border-amber-500/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-500" />
                Upcoming Payouts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingPayouts.map((payout, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center">
                      <IndianRupee className="w-5 h-5 text-amber-500" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{payout.property}</p>
                      <p className="text-xs text-muted-foreground">{payout.date} ({payout.daysLeft} days)</p>
                    </div>
                  </div>
                  <p className="font-bold text-emerald-500">+₹{payout.amount.toLocaleString('en-IN')}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Portfolio Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
        >
          <Card className="bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                Portfolio Growth
                <LiveIndicator />
              </CardTitle>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" className="text-xs h-7 px-2">1M</Button>
                <Button variant="ghost" size="sm" className="text-xs h-7 px-2">3M</Button>
                <Button variant="secondary" size="sm" className="text-xs h-7 px-2">6M</Button>
                <Button variant="ghost" size="sm" className="text-xs h-7 px-2">1Y</Button>
              </div>
            </CardHeader>
            <CardContent className="pb-4">
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={portfolioData}>
                    <defs>
                      <linearGradient id="portfolioGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis 
                      dataKey="month" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 10, fill: '#888' }}
                    />
                    <YAxis hide />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#10b981"
                      strokeWidth={2}
                      fill="url(#portfolioGradient)"
                    />
                    <Line
                      type="monotone"
                      dataKey="projected"
                      stroke="#10b981"
                      strokeWidth={1}
                      strokeDasharray="5 5"
                      dot={false}
                      opacity={0.5}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Market Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-violet-500" />
              Market Insights
            </h2>
            <Button variant="ghost" size="sm" className="text-xs">
              View All <ChevronRight className="w-3 h-3 ml-1" />
            </Button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {marketInsights.map((insight, index) => (
              <Card key={index} className="min-w-[200px] bg-card/50 backdrop-blur-sm border-violet-500/10">
                <CardContent className="p-3">
                  <Badge variant="outline" className="text-[10px] mb-2">{insight.category}</Badge>
                  <p className="text-sm font-medium">{insight.title}</p>
                  <div className="flex items-center gap-1 mt-2 text-emerald-500 text-xs">
                    <TrendingUp className="w-3 h-3" />
                    <span>Trending</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Allocation & Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
          >
            <Card className="bg-card/50 backdrop-blur-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <PieChart className="w-4 h-4" />
                  Allocation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-32">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Pie
                        data={allocationData}
                        cx="50%"
                        cy="50%"
                        innerRadius={30}
                        outerRadius={50}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {allocationData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {allocationData.map((item) => (
                    <div key={item.name} className="flex items-center gap-1.5">
                      <div 
                        className="w-2 h-2 rounded-full" 
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-[10px] text-muted-foreground">{item.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card className="bg-card/50 backdrop-blur-sm h-full">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link href="/marketplace">
                  <Button variant="outline" size="sm" className="w-full justify-between text-xs h-9 group">
                    <span className="flex items-center gap-2">
                      <Building2 className="w-3.5 h-3.5" />
                      Explore Properties
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/portfolio">
                  <Button variant="outline" size="sm" className="w-full justify-between text-xs h-9 group">
                    <span className="flex items-center gap-2">
                      <Wallet className="w-3.5 h-3.5" />
                      View Portfolio
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/ai-advisor">
                  <Button variant="outline" size="sm" className="w-full justify-between text-xs h-9 group">
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5" />
                      AI Advisor
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Top Properties */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-500" />
              Top Performing
            </h2>
            <Link href="/portfolio">
              <Button variant="ghost" size="sm" className="text-xs">
                View All <ChevronRight className="w-3 h-3 ml-1" />
              </Button>
            </Link>
          </div>
          <div className="space-y-3">
            {topProperties.map((property, index) => (
              <Card key={index} className="bg-card/50 backdrop-blur-sm">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        index === 0 ? 'bg-gradient-to-br from-amber-400 to-orange-500' :
                        index === 1 ? 'bg-gradient-to-br from-slate-400 to-slate-500' :
                        'bg-gradient-to-br from-amber-600 to-amber-700'
                      }`}>
                        <span className="text-white font-bold">#{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-semibold">{property.name}</p>
                        <p className="text-xs text-muted-foreground">Value: ₹{property.value.toLocaleString('en-IN')}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-emerald-500">{property.roi}%</p>
                      <div className={`flex items-center gap-1 text-xs ${property.change > 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                        {property.change > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        <span>{property.change > 0 ? '+' : ''}{property.change}%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold flex items-center gap-2">
              <Activity className="w-5 h-5 text-blue-500" />
              Recent Activity
            </h2>
            <Button variant="ghost" size="sm" className="text-xs">
              View All <ChevronRight className="w-3 h-3 ml-1" />
            </Button>
          </div>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.75 + index * 0.1 }}
                className="flex items-center justify-between p-4 rounded-xl bg-card/50 backdrop-blur-sm"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    activity.positive ? 'bg-emerald-500/10' : 'bg-blue-500/10'
                  }`}>
                    <activity.icon className={`w-5 h-5 ${activity.positive ? 'text-emerald-500' : 'text-blue-500'}`} />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{activity.title}</p>
                    <p className="text-xs text-muted-foreground">{activity.property}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${activity.positive ? 'text-emerald-500' : 'text-foreground'}`}>
                    {activity.amount}
                  </p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* AI Insight Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
        >
          <Card className="bg-gradient-to-br from-violet-500/10 via-purple-500/10 to-fuchsia-500/10 border-violet-500/20 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-violet-500/20 to-transparent rounded-full -translate-y-1/2 translate-x-1/2" />
            <CardContent className="p-5 relative">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/25 shrink-0">
                  <Rocket className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold flex items-center gap-2">
                    AI Investment Tip
                    <Badge className="bg-violet-500 text-white text-[10px]">
                      <Sparkles className="w-3 h-3 mr-1" /> Smart
                    </Badge>
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Based on your portfolio, consider adding warehouse properties to increase your average ROI by ~2%.
                  </p>
                  <Link href="/ai-advisor">
                    <Button size="sm" className="mt-3 bg-violet-500 hover:bg-violet-600">
                      Get Recommendations <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </AppLayout>
  )
}
