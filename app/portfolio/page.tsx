'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Building2, 
  TrendingUp, 
  TrendingDown,
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  IndianRupee,
  ChevronRight,
  Clock,
  CheckCircle2,
  Download,
  Share2
} from 'lucide-react'
import { AppLayout } from '@/components/propvest/app-layout'
import { Progress } from '@/components/ui/progress'
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts'

const portfolioGrowth = [
  { month: 'Jan', value: 100000 },
  { month: 'Feb', value: 115000 },
  { month: 'Mar', value: 108000 },
  { month: 'Apr', value: 125000 },
  { month: 'May', value: 140000 },
  { month: 'Jun', value: 155000 },
  { month: 'Jul', value: 148000 },
  { month: 'Aug', value: 172000 },
]

const monthlyEarnings = [
  { month: 'Mar', amount: 1800 },
  { month: 'Apr', amount: 2100 },
  { month: 'May', amount: 1950 },
  { month: 'Jun', amount: 2400 },
  { month: 'Jul', amount: 2200 },
  { month: 'Aug', amount: 2450 },
]

const investments = [
  {
    id: 1,
    name: 'Tech Park Tower',
    location: 'Whitefield, Bangalore',
    category: 'Commercial',
    invested: 45000,
    currentValue: 51300,
    roi: 14.2,
    ownership: 0.45,
    nextPayout: '15 Sep 2024',
    status: 'active',
    monthlyReturn: 380
  },
  {
    id: 2,
    name: 'Marina Heights',
    location: 'Bandra West, Mumbai',
    category: 'Residential',
    invested: 32000,
    currentValue: 36100,
    roi: 12.8,
    ownership: 0.32,
    nextPayout: '20 Sep 2024',
    status: 'active',
    monthlyReturn: 290
  },
  {
    id: 3,
    name: 'Logistics Hub',
    location: 'Pune, Maharashtra',
    category: 'Warehouse',
    invested: 28000,
    currentValue: 32340,
    roi: 15.5,
    ownership: 0.28,
    nextPayout: '25 Sep 2024',
    status: 'active',
    monthlyReturn: 320
  },
  {
    id: 4,
    name: 'Cyber Hub Plaza',
    location: 'Gurgaon, Delhi NCR',
    category: 'Commercial',
    invested: 35000,
    currentValue: 39725,
    roi: 13.5,
    ownership: 0.35,
    nextPayout: '01 Oct 2024',
    status: 'active',
    monthlyReturn: 340
  },
]

const transactions = [
  { id: 1, type: 'dividend', property: 'Tech Park Tower', amount: 380, date: '01 Sep 2024', status: 'completed' },
  { id: 2, type: 'dividend', property: 'Marina Heights', amount: 290, date: '28 Aug 2024', status: 'completed' },
  { id: 3, type: 'investment', property: 'Cyber Hub Plaza', amount: -35000, date: '15 Aug 2024', status: 'completed' },
  { id: 4, type: 'dividend', property: 'Logistics Hub', amount: 320, date: '01 Aug 2024', status: 'completed' },
  { id: 5, type: 'withdrawal', property: 'Wallet', amount: -10000, date: '25 Jul 2024', status: 'completed' },
]

export default function PortfolioPage() {
  const [selectedTab, setSelectedTab] = useState('holdings')
  
  const totalInvested = investments.reduce((sum, inv) => sum + inv.invested, 0)
  const totalValue = investments.reduce((sum, inv) => sum + inv.currentValue, 0)
  const totalGain = totalValue - totalInvested
  const gainPercentage = ((totalGain / totalInvested) * 100).toFixed(1)
  const monthlyIncome = investments.reduce((sum, inv) => sum + inv.monthlyReturn, 0)

  return (
    <AppLayout>
      <div className="container mx-auto px-4 space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-2xl font-bold">My Portfolio</h1>
            <p className="text-muted-foreground">Track your investments</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon">
              <Share2 className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon">
              <Download className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>

        {/* Portfolio Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white border-0 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
            <CardContent className="p-6 relative">
              <div className="space-y-4">
                <div>
                  <p className="text-emerald-100 text-sm">Total Portfolio Value</p>
                  <p className="text-4xl font-bold">₹{totalValue.toLocaleString('en-IN')}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge className="bg-white/20 text-white hover:bg-white/30">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      +{gainPercentage}%
                    </Badge>
                    <span className="text-emerald-100 text-sm">+₹{totalGain.toLocaleString('en-IN')} all time</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/20">
                  <div>
                    <p className="text-emerald-100 text-xs">Invested</p>
                    <p className="text-lg font-semibold">₹{(totalInvested/1000).toFixed(0)}K</p>
                  </div>
                  <div>
                    <p className="text-emerald-100 text-xs">Monthly Income</p>
                    <p className="text-lg font-semibold">₹{monthlyIncome.toLocaleString('en-IN')}</p>
                  </div>
                  <div>
                    <p className="text-emerald-100 text-xs">Properties</p>
                    <p className="text-lg font-semibold">{investments.length}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Portfolio Growth Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="bg-card/50 backdrop-blur-sm">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-semibold">Portfolio Growth</CardTitle>
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" className="text-xs h-7 px-2">1M</Button>
                  <Button variant="ghost" size="sm" className="text-xs h-7 px-2">3M</Button>
                  <Button variant="secondary" size="sm" className="text-xs h-7 px-2">6M</Button>
                  <Button variant="ghost" size="sm" className="text-xs h-7 px-2">1Y</Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={portfolioGrowth}>
                    <defs>
                      <linearGradient id="growthGradient" x1="0" y1="0" x2="0" y2="1">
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
                      fill="url(#growthGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Monthly Earnings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="bg-card/50 backdrop-blur-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold">Monthly Earnings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyEarnings}>
                    <XAxis 
                      dataKey="month" 
                      axisLine={false} 
                      tickLine={false}
                      tick={{ fontSize: 10, fill: '#888' }}
                    />
                    <YAxis hide />
                    <Bar 
                      dataKey="amount" 
                      fill="#10b981" 
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Tabs value={selectedTab} onValueChange={setSelectedTab}>
            <TabsList className="w-full grid grid-cols-2 bg-muted/50">
              <TabsTrigger value="holdings">Holdings</TabsTrigger>
              <TabsTrigger value="transactions">Transactions</TabsTrigger>
            </TabsList>

            <TabsContent value="holdings" className="mt-4 space-y-4">
              {investments.map((investment, index) => (
                <motion.div
                  key={investment.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <Card className="bg-card/50 backdrop-blur-sm overflow-hidden">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex gap-3">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 flex items-center justify-center">
                            <Building2 className="w-6 h-6 text-emerald-500" />
                          </div>
                          <div>
                            <h3 className="font-semibold">{investment.name}</h3>
                            <p className="text-xs text-muted-foreground">{investment.location}</p>
                            <Badge variant="outline" className="text-[10px] mt-1">
                              {investment.category}
                            </Badge>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-lg">₹{investment.currentValue.toLocaleString('en-IN')}</p>
                          <div className="flex items-center gap-1 text-emerald-500 text-xs">
                            <ArrowUpRight className="w-3 h-3" />
                            <span>+{investment.roi}%</span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 py-3 border-t border-border/50">
                        <div>
                          <p className="text-[10px] text-muted-foreground">Invested</p>
                          <p className="text-sm font-medium">₹{investment.invested.toLocaleString('en-IN')}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-muted-foreground">Ownership</p>
                          <p className="text-sm font-medium">{investment.ownership}%</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-muted-foreground">Monthly</p>
                          <p className="text-sm font-medium text-emerald-500">+₹{investment.monthlyReturn}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-border/50">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Calendar className="w-3 h-3" />
                          <span>Next payout: {investment.nextPayout}</span>
                        </div>
                        <Button variant="ghost" size="sm" className="text-xs h-7">
                          Details <ChevronRight className="w-3 h-3 ml-1" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </TabsContent>

            <TabsContent value="transactions" className="mt-4 space-y-3">
              {transactions.map((tx, index) => (
                <motion.div
                  key={tx.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-center justify-between p-4 rounded-xl bg-card/50 backdrop-blur-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      tx.amount > 0 ? 'bg-emerald-500/10' : 'bg-blue-500/10'
                    }`}>
                      {tx.amount > 0 ? (
                        <ArrowDownRight className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <ArrowUpRight className="w-5 h-5 text-blue-500" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-sm capitalize">{tx.type}</p>
                      <p className="text-xs text-muted-foreground">{tx.property}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${tx.amount > 0 ? 'text-emerald-500' : 'text-foreground'}`}>
                      {tx.amount > 0 ? '+' : ''}₹{Math.abs(tx.amount).toLocaleString('en-IN')}
                    </p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                      <span>{tx.date}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </AppLayout>
  )
}
