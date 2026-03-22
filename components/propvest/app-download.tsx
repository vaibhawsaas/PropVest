'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Smartphone, 
  Star,
  Download,
  Bell,
  TrendingUp,
  Wallet
} from 'lucide-react'

const appFeatures = [
  { icon: Bell, label: 'Real-time notifications' },
  { icon: TrendingUp, label: 'Live portfolio tracking' },
  { icon: Wallet, label: 'Instant investments' },
]

export function AppDownload() {
  return (
    <section id="app-download" className="py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 animated-gradient opacity-5" />
      
      <div className="container mx-auto px-4">
        <div className="relative">
          {/* Glow effect */}
          <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 rounded-3xl blur-3xl opacity-30" />
          
          <div className="relative glass rounded-3xl p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left - Content */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Badge variant="secondary" className="mb-4">
                  <Smartphone className="w-3 h-3 mr-1" />
                  Mobile App
                </Badge>
                
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-balance">
                  Invest On The Go
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary"> Anytime, Anywhere</span>
                </h2>
                
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Download the PropVest app and manage your real estate portfolio from your pocket. 
                  Get instant notifications, track returns, and invest in seconds.
                </p>

                {/* App features */}
                <div className="flex flex-wrap gap-4 mb-8">
                  {appFeatures.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <feature.icon className="w-4 h-4 text-primary" />
                      </div>
                      {feature.label}
                    </div>
                  ))}
                </div>

                {/* App store rating */}
                <div className="flex items-center gap-4 mb-8">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">4.8 rating on App Store & Play Store</span>
                </div>

                {/* Download buttons */}
                <div className="flex flex-wrap gap-4">
                  <Button size="lg" className="gradient-primary text-primary-foreground rounded-xl px-6 h-14">
                    <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.53 4.08M12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25"/>
                    </svg>
                    <div className="text-left">
                      <p className="text-xs opacity-80">Download on the</p>
                      <p className="font-semibold">App Store</p>
                    </div>
                  </Button>
                  
                  <Button size="lg" variant="outline" className="rounded-xl px-6 h-14">
                    <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.303 2.303-8.635-8.635z"/>
                    </svg>
                    <div className="text-left">
                      <p className="text-xs opacity-80">Get it on</p>
                      <p className="font-semibold">Google Play</p>
                    </div>
                  </Button>
                </div>

                {/* Download count */}
                <p className="text-sm text-muted-foreground mt-6 flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  100,000+ downloads
                </p>
              </motion.div>

              {/* Right - Phone Mockup */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative flex justify-center"
              >
                <div className="relative">
                  {/* Glow behind phone */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-[3rem] blur-3xl scale-75" />
                  
                  {/* Phone frame */}
                  <div className="relative w-64 sm:w-72 aspect-[9/19] bg-gradient-to-b from-foreground/90 to-foreground rounded-[2.5rem] p-2 shadow-2xl">
                    {/* Screen */}
                    <div className="w-full h-full rounded-[2rem] bg-background overflow-hidden relative">
                      {/* Status bar */}
                      <div className="absolute top-0 inset-x-0 h-8 bg-background/80 backdrop-blur flex items-center justify-center">
                        <div className="w-20 h-5 rounded-full bg-foreground/90" />
                      </div>
                      
                      {/* App content mock */}
                      <div className="pt-10 px-4 space-y-4">
                        {/* Header */}
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs text-muted-foreground">Portfolio Value</p>
                            <p className="text-xl font-bold">₹1,95,000</p>
                          </div>
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <Bell className="w-5 h-5 text-primary" />
                          </div>
                        </div>

                        {/* Mini chart */}
                        <div className="h-24 bg-gradient-to-t from-secondary/20 to-transparent rounded-xl flex items-end justify-around px-2 pb-2">
                          {[40, 55, 45, 65, 50, 70, 60, 75, 65, 80].map((h, i) => (
                            <motion.div
                              key={i}
                              initial={{ height: 0 }}
                              whileInView={{ height: `${h}%` }}
                              viewport={{ once: true }}
                              transition={{ delay: i * 0.1 }}
                              className="w-2 bg-secondary rounded-full"
                            />
                          ))}
                        </div>

                        {/* Quick actions */}
                        <div className="grid grid-cols-2 gap-2">
                          <div className="bg-muted/50 rounded-xl p-3 text-center">
                            <TrendingUp className="w-5 h-5 mx-auto mb-1 text-secondary" />
                            <p className="text-xs">+12.5%</p>
                          </div>
                          <div className="bg-muted/50 rounded-xl p-3 text-center">
                            <Wallet className="w-5 h-5 mx-auto mb-1 text-primary" />
                            <p className="text-xs">5 Props</p>
                          </div>
                        </div>

                        {/* Property card mini */}
                        <div className="bg-muted/30 rounded-xl p-3">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                              <Smartphone className="w-6 h-6 text-primary/40" />
                            </div>
                            <div className="flex-1">
                              <p className="text-xs font-medium">Tech Park Tower</p>
                              <p className="text-xs text-muted-foreground">Bangalore</p>
                            </div>
                            <Badge variant="secondary" className="text-xs">
                              14.5%
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
