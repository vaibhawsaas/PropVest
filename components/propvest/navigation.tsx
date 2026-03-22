'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { 
  Menu, 
  Sun, 
  Moon, 
  Building2, 
  Home,
  Search,
  LayoutDashboard,
  Wallet,
  User,
  Sparkles,
  Globe,
  Shield,
  MessageSquare,
  Download,
  CreditCard
} from 'lucide-react'
import { useTheme } from 'next-themes'

const navItems = [
  { name: 'Properties', href: '#properties', icon: Building2 },
  { name: 'How It Works', href: '#how-it-works', icon: Sparkles },
  { name: 'Dashboard', href: '#dashboard', icon: LayoutDashboard },
  { name: 'AI Advisor', href: '#ai-advisor', icon: MessageSquare },
  { name: 'Pricing', href: '#pricing', icon: CreditCard },
  { name: 'Global', href: '#global', icon: Globe },
  { name: 'Security', href: '#trust', icon: Shield },
  { name: 'Reviews', href: '#testimonials', icon: User },
  { name: 'Download App', href: '#app-download', icon: Download },
]

const mobileBottomNav = [
  { name: 'Home', href: '#', icon: Home },
  { name: 'Explore', href: '#properties', icon: Search },
  { name: 'Portfolio', href: '#dashboard', icon: LayoutDashboard },
  { name: 'Wallet', href: '#pricing', icon: Wallet },
  { name: 'Profile', href: '#', icon: User },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('Home')
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (name: string, href: string) => {
    setActiveTab(name)
    setMobileOpen(false)
    if (href !== '#') {
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <>
      {/* Top Navigation */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled 
            ? 'glass py-3' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <motion.a 
            href="#"
            className="flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
            onClick={() => setActiveTab('Home')}
          >
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <Building2 className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold tracking-tight">PropVest</span>
          </motion.a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.slice(0, 5).map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5"
                whileHover={{ y: -2 }}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(item.name, item.href)
                }}
              >
                <item.icon className="w-4 h-4" />
                {item.name}
              </motion.a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="rounded-full"
            >
              {mounted && (theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />)}
            </Button>
            <Button variant="ghost" className="font-medium">
              Log In
            </Button>
            <Button className="gradient-primary text-primary-foreground font-medium rounded-full px-6">
              Start Investing
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="rounded-full"
            >
              {mounted && (theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />)}
            </Button>
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:w-80 pb-24">
                <nav className="flex flex-col gap-2 mt-8">
                  {navItems.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all"
                      onClick={(e) => {
                        e.preventDefault()
                        handleNavClick(item.name, item.href)
                      }}
                    >
                      <item.icon className="w-5 h-5" />
                      <span className="font-medium">{item.name}</span>
                    </a>
                  ))}
                  <div className="pt-6 mt-4 border-t border-border flex flex-col gap-3">
                    <Button variant="outline" className="w-full rounded-full">
                      Log In
                    </Button>
                    <Button className="w-full gradient-primary text-primary-foreground rounded-full">
                      Start Investing
                    </Button>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </motion.header>

      {/* Mobile Bottom Navigation - App Style */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
        <div className="glass border-t border-border/50">
          <div className="flex items-center justify-around py-2 px-2 safe-area-bottom">
            {mobileBottomNav.map((item) => {
              const isActive = activeTab === item.name
              return (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="flex flex-col items-center gap-1 py-2 px-3 rounded-xl relative"
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(item.name, item.href)
                  }}
                  whileTap={{ scale: 0.9 }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-primary/10 rounded-xl"
                      transition={{ type: 'spring', duration: 0.5 }}
                    />
                  )}
                  <item.icon 
                    className={`w-5 h-5 relative z-10 transition-colors ${
                      isActive ? 'text-primary' : 'text-muted-foreground'
                    }`} 
                  />
                  <span 
                    className={`text-[10px] font-medium relative z-10 transition-colors ${
                      isActive ? 'text-primary' : 'text-muted-foreground'
                    }`}
                  >
                    {item.name}
                  </span>
                </motion.a>
              )
            })}
          </div>
        </div>
      </nav>
    </>
  )
}
