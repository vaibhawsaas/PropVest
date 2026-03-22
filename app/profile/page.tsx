'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Switch } from '@/components/ui/switch'
import { 
  User, 
  Settings, 
  Bell, 
  Shield, 
  CreditCard,
  HelpCircle,
  LogOut,
  ChevronRight,
  Building2,
  TrendingUp,
  Calendar,
  Award,
  Edit,
  Camera,
  Moon,
  Smartphone,
  Mail,
  Lock,
  FileText,
  Share2,
  Star
} from 'lucide-react'
import { AppLayout } from '@/components/propvest/app-layout'
import { useTheme } from 'next-themes'

const menuItems = [
  {
    title: 'Account',
    items: [
      { icon: User, label: 'Personal Information', badge: null },
      { icon: Shield, label: 'KYC Verification', badge: 'Verified' },
      { icon: CreditCard, label: 'Bank Accounts', badge: '2 Linked' },
      { icon: Lock, label: 'Security', badge: null },
    ]
  },
  {
    title: 'Preferences',
    items: [
      { icon: Bell, label: 'Notifications', badge: null },
      { icon: Moon, label: 'Dark Mode', badge: null, isToggle: true },
      { icon: Mail, label: 'Email Preferences', badge: null },
      { icon: Smartphone, label: 'App Settings', badge: null },
    ]
  },
  {
    title: 'Support',
    items: [
      { icon: HelpCircle, label: 'Help Center', badge: null },
      { icon: FileText, label: 'Terms & Conditions', badge: null },
      { icon: Share2, label: 'Refer & Earn', badge: '₹500' },
      { icon: Star, label: 'Rate Us', badge: null },
    ]
  }
]

const achievements = [
  { icon: Building2, title: 'First Investment', description: 'Made your first property investment', completed: true },
  { icon: TrendingUp, title: 'Portfolio Pro', description: 'Invested in 5+ properties', completed: true },
  { icon: Award, title: 'Elite Investor', description: 'Total portfolio > ₹1 Lakh', completed: true },
  { icon: Calendar, title: 'Consistent', description: 'Invested for 6 months straight', completed: false },
]

export default function ProfilePage() {
  const { theme, setTheme } = useTheme()
  const [darkMode, setDarkMode] = useState(theme === 'dark')

  const handleDarkModeToggle = (checked: boolean) => {
    setDarkMode(checked)
    setTheme(checked ? 'dark' : 'light')
  }

  return (
    <AppLayout>
      <div className="container mx-auto px-4 space-y-6">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white border-0 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <CardContent className="p-6 relative">
              <div className="flex items-start gap-4">
                <div className="relative">
                  <Avatar className="w-20 h-20 border-4 border-white/30">
                    <AvatarImage src="/placeholder-avatar.jpg" />
                    <AvatarFallback className="bg-white/20 text-white text-2xl font-bold">RK</AvatarFallback>
                  </Avatar>
                  <Button 
                    size="icon" 
                    className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-white text-emerald-600 hover:bg-white/90"
                  >
                    <Camera className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h1 className="text-xl font-bold">Rahul Kumar</h1>
                    <Badge className="bg-white/20 text-white hover:bg-white/30">
                      <Award className="w-3 h-3 mr-1" /> Elite
                    </Badge>
                  </div>
                  <p className="text-emerald-100 text-sm">rahul.kumar@email.com</p>
                  <p className="text-emerald-100 text-sm">+91 98765 43210</p>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="mt-2 text-white hover:bg-white/20 h-8 px-3"
                  >
                    <Edit className="w-3 h-3 mr-1" /> Edit Profile
                  </Button>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-white/20">
                <div className="text-center">
                  <p className="text-2xl font-bold">₹1.72L</p>
                  <p className="text-emerald-100 text-xs">Portfolio Value</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold">8</p>
                  <p className="text-emerald-100 text-xs">Properties</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold">14.2%</p>
                  <p className="text-emerald-100 text-xs">Avg ROI</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="bg-card/50 backdrop-blur-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className={`flex-shrink-0 w-32 p-3 rounded-xl border ${
                      achievement.completed 
                        ? 'bg-emerald-500/10 border-emerald-500/30' 
                        : 'bg-muted/50 border-muted opacity-60'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                      achievement.completed ? 'bg-emerald-500/20' : 'bg-muted'
                    }`}>
                      <achievement.icon className={`w-5 h-5 ${
                        achievement.completed ? 'text-emerald-500' : 'text-muted-foreground'
                      }`} />
                    </div>
                    <p className="text-xs font-semibold">{achievement.title}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{achievement.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Menu Sections */}
        {menuItems.map((section, sectionIndex) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + sectionIndex * 0.1 }}
          >
            <Card className="bg-card/50 backdrop-blur-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  {section.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                {section.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <span className="font-medium">{item.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.badge && (
                        <Badge 
                          variant="outline" 
                          className={item.badge === 'Verified' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30' : ''}
                        >
                          {item.badge}
                        </Badge>
                      )}
                      {item.isToggle ? (
                        <Switch 
                          checked={darkMode} 
                          onCheckedChange={handleDarkModeToggle}
                        />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        ))}

        {/* Logout Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Button 
            variant="outline" 
            className="w-full h-14 text-red-500 hover:text-red-600 hover:bg-red-500/10 border-red-500/30"
          >
            <LogOut className="w-5 h-5 mr-2" />
            Log Out
          </Button>
        </motion.div>

        {/* App Version */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center pb-4"
        >
          <p className="text-xs text-muted-foreground">PropVest v2.1.0</p>
          <p className="text-[10px] text-muted-foreground">Made with care in India</p>
        </motion.div>
      </div>
    </AppLayout>
  )
}
