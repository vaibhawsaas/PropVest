'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  TrendingUp, 
  Wallet, 
  Building2, 
  ArrowUpRight,
  ArrowDownRight,
  IndianRupee
} from 'lucide-react'
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip as RechartsTooltip,
} from 'recharts'

const portfolioData = [
  { month: 'Jan', value: 100000 },
  { month: 'Feb', value: 108000 },
  { month: 'Mar', value: 115000 },
  { month: 'Apr', value: 112000 },
  { month: 'May', value: 125000 },
  { month: 'Jun', value: 138000 },
  { month: 'Jul', value: 145000 },
  { month: 'Aug', value: 152000 },
  { month: 'Sep', value: 168000 },
  { month: 'Oct', value: 175000 },
  { month: 'Nov', value: 182000 },
  { month: 'Dec', value: 195000 },
]

const recentActivity = [
  { type: 'rental', property: 'Tech Park Tower A', amount: 2500, time: '2 hours ago' },
  { type: 'investment', property: 'Skyline Residences', amount: 15000, time: '1 day ago' },
  { type: 'rental', property: 'Metro Business Hub', amount: 3200, time: '3 days ago' },
  { type: 'dividend', property: 'Green Valley Villas', amount: 1800, time: '5 days ago' },
]

function AnimatedCounter({ value, prefix = '', suffix = '' }: { value: number, prefix?: string, suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    const duration = 2000
    const steps = 60
    const stepValue = value / steps
    let current = 0
    
    const timer = setInterval(() => {
      current += stepValue
      if (current >= value) {
        setDisplayValue(value)
        clearInterval(timer)
      } else {
        setDisplayValue(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [value])

  return (
    <span>
      {prefix}{displayValue.toLocaleString()}{suffix}
    </span>
  )
}

function LiveTicker() {
  const [earnings, setEarnings] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setEarnings(prev => prev + Math.random() * 10)
    }, 100)
    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-xl p-4 flex items-center gap-4"
    >
      <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
        <IndianRupee className="w-6 h-6 text-secondary" />
      </div>
      <div>
        <p className="text-sm text-muted-foreground">Live Earnings Ticker</p>
        <p className="text-2xl font-bold text-secondary">
          ₹{earnings.toFixed(2)}
        </p>
      </div>
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 0.5, repeat: Infinity }}
        className="w-3 h-3 rounded-full bg-secondary ml-auto"
      />
    </motion.div>
  )
}

export function DashboardPreview() {
  return (
    <section id="dashboard" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-secondary uppercase tracking-wider">
            Live Dashboard
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance">
            Track Your
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary"> Wealth in Real-Time</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our intuitive dashboard gives you complete visibility into your portfolio performance, 
            rental income, and investment growth.
          </p>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Glow effect */}
          <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 rounded-3xl blur-2xl opacity-50" />
          
          <div className="relative glass rounded-2xl p-6 lg:p-8">
            {/* Stats Row */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { 
                  label: 'Portfolio Value', 
                  value: 195000, 
                  change: 12.5, 
                  icon: Wallet,
                  prefix: '₹'
                },
                { 
                  label: 'Total Properties', 
                  value: 5, 
                  change: 2, 
                  icon: Building2,
                  prefix: ''
                },
                { 
                  label: 'Monthly Income', 
                  value: 8500, 
                  change: 8.2, 
                  icon: TrendingUp,
                  prefix: '₹'
                },
                { 
                  label: 'Total Returns', 
                  value: 95000, 
                  change: 15.3, 
                  icon: ArrowUpRight,
                  prefix: '₹'
                }
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="bg-card/50 border-border/50">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <stat.icon className="w-5 h-5 text-muted-foreground" />
                        <span className={`text-xs font-medium flex items-center gap-1 ${
                          stat.change > 0 ? 'text-secondary' : 'text-destructive'
                        }`}>
                          {stat.change > 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                          {stat.change}%
                        </span>
                      </div>
                      <p className="text-2xl font-bold">
                        <AnimatedCounter value={stat.value} prefix={stat.prefix} />
                      </p>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Charts Row */}
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Main Chart */}
              <div className="lg:col-span-2">
                <Card className="bg-card/50 border-border/50 h-full">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold">Portfolio Growth</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={portfolioData}>
                          <defs>
                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="oklch(0.55 0.18 250)" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="oklch(0.55 0.18 250)" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <XAxis 
                            dataKey="month" 
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: 'oklch(0.7 0.01 250)', fontSize: 12 }}
                          />
                          <YAxis 
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: 'oklch(0.7 0.01 250)', fontSize: 12 }}
                            tickFormatter={(value) => `₹${(value / 1000)}k`}
                          />
                          <RechartsTooltip 
                            contentStyle={{
                              backgroundColor: 'oklch(0.16 0.025 250)',
                              border: '1px solid oklch(0.25 0.025 250)',
                              borderRadius: '8px',
                              color: 'oklch(0.95 0.005 250)'
                            }}
                            formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Value']}
                          />
                          <Area
                            type="monotone"
                            dataKey="value"
                            stroke="oklch(0.55 0.18 250)"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#colorValue)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Activity Feed */}
              <div>
                <Card className="bg-card/50 border-border/50 h-full">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {recentActivity.map((activity, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-3 p-3 rounded-lg bg-muted/30"
                      >
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          activity.type === 'rental' ? 'bg-secondary/20 text-secondary' :
                          activity.type === 'investment' ? 'bg-primary/20 text-primary' :
                          'bg-accent/20 text-accent'
                        }`}>
                          <IndianRupee className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{activity.property}</p>
                          <p className="text-xs text-muted-foreground">{activity.time}</p>
                        </div>
                        <p className={`font-semibold text-sm ${
                          activity.type === 'investment' ? 'text-primary' : 'text-secondary'
                        }`}>
                          {activity.type === 'investment' ? '-' : '+'}₹{activity.amount.toLocaleString()}
                        </p>
                      </motion.div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Live Ticker */}
            <div className="mt-6">
              <LiveTicker />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
