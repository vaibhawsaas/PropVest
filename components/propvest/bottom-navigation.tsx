'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { LayoutGrid, Building2, Briefcase, MessageCircle, User } from 'lucide-react'

const navItems = [
  { 
    name: 'DASHBOARD', 
    href: '/dashboard', 
    icon: LayoutGrid 
  },
  { 
    name: 'MARKETPLACE', 
    href: '/marketplace', 
    icon: Building2 
  },
  { 
    name: 'PORTFOLIO', 
    href: '/portfolio', 
    icon: Briefcase 
  },
  { 
    name: 'AI ADVISOR', 
    href: '/ai-advisor', 
    icon: MessageCircle 
  },
  { 
    name: 'PROFILE', 
    href: '/profile', 
    icon: User 
  },
]

export function BottomNavigation() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border">
      <div className="flex items-center justify-around py-2 px-1 max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (pathname === '/' && item.href === '/dashboard')
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className="flex flex-col items-center gap-1 py-2 px-2 sm:px-4 relative flex-1"
            >
              <motion.div
                whileTap={{ scale: 0.9 }}
                className="flex flex-col items-center gap-1"
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavTab"
                    className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-8 h-1 rounded-full bg-emerald-500"
                    transition={{ type: 'spring', duration: 0.5 }}
                  />
                )}
                <div className={`p-2 rounded-xl transition-colors ${
                  isActive ? 'bg-emerald-500/10' : ''
                }`}>
                  <item.icon 
                    className={`w-5 h-5 sm:w-6 sm:h-6 transition-colors ${
                      isActive ? 'text-emerald-500' : 'text-muted-foreground'
                    }`} 
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                </div>
                <span 
                  className={`text-[9px] sm:text-[10px] font-semibold tracking-wide transition-colors ${
                    isActive ? 'text-emerald-500' : 'text-muted-foreground'
                  }`}
                >
                  {item.name}
                </span>
              </motion.div>
            </Link>
          )
        })}
      </div>
      {/* Safe area for iOS */}
      <div className="h-safe-area-inset-bottom bg-background" />
    </nav>
  )
}
