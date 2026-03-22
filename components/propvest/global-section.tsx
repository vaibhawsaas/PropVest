'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Globe, 
  MapPin, 
  TrendingUp, 
  Building2,
  ArrowRight
} from 'lucide-react'

const regions = [
  {
    id: 'india',
    name: 'India',
    flag: '🇮🇳',
    currency: 'INR',
    properties: 150,
    avgRoi: 14.5,
    cities: ['Mumbai', 'Bangalore', 'Delhi NCR', 'Chennai', 'Hyderabad'],
    highlight: 'Fastest growing market'
  },
  {
    id: 'uae',
    name: 'UAE',
    flag: '🇦🇪',
    currency: 'AED',
    properties: 45,
    avgRoi: 12.8,
    cities: ['Dubai', 'Abu Dhabi', 'Sharjah'],
    highlight: 'Tax-free returns'
  },
  {
    id: 'usa',
    name: 'USA',
    flag: '🇺🇸',
    currency: 'USD',
    properties: 80,
    avgRoi: 10.2,
    cities: ['New York', 'Miami', 'Los Angeles', 'Austin'],
    highlight: 'Stable market'
  },
  {
    id: 'uk',
    name: 'UK',
    flag: '🇬🇧',
    currency: 'GBP',
    properties: 35,
    avgRoi: 9.5,
    cities: ['London', 'Manchester', 'Birmingham'],
    highlight: 'Strong rental yields'
  }
]

export function GlobalSection() {
  const [activeRegion, setActiveRegion] = useState('india')

  return (
    <section id="global" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm font-semibold text-secondary uppercase tracking-wider">
            Global Opportunities
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance">
            Invest Across
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary"> The Globe</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Diversify your portfolio with properties from the world most promising real estate markets.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* World Map Visualization */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square max-w-lg mx-auto relative">
              {/* Simplified globe representation */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 border border-border/50" />
              
              {/* Grid lines */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
                {/* Horizontal lines */}
                {[0.2, 0.4, 0.5, 0.6, 0.8].map((y, i) => (
                  <ellipse
                    key={`h-${i}`}
                    cx="200"
                    cy={y * 400}
                    rx={180 * Math.sin(Math.acos((y - 0.5) * 2))}
                    ry={20}
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity={0.1}
                    strokeWidth={1}
                  />
                ))}
                {/* Vertical lines */}
                {[0, 30, 60, 90, 120, 150].map((angle, i) => (
                  <ellipse
                    key={`v-${i}`}
                    cx="200"
                    cy="200"
                    rx={10}
                    ry={180}
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity={0.1}
                    strokeWidth={1}
                    transform={`rotate(${angle} 200 200)`}
                  />
                ))}
              </svg>

              {/* Location markers */}
              {[
                { x: '45%', y: '35%', region: 'india', label: 'India' },
                { x: '42%', y: '38%', region: 'uae', label: 'UAE' },
                { x: '25%', y: '30%', region: 'usa', label: 'USA' },
                { x: '38%', y: '25%', region: 'uk', label: 'UK' },
              ].map((marker) => (
                <motion.div
                  key={marker.region}
                  className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 ${
                    activeRegion === marker.region ? 'z-10' : 'z-0'
                  }`}
                  style={{ left: marker.x, top: marker.y }}
                  whileHover={{ scale: 1.2 }}
                  onClick={() => setActiveRegion(marker.region)}
                >
                  <div className={`relative ${activeRegion === marker.region ? 'scale-125' : ''} transition-transform`}>
                    <div className={`w-4 h-4 rounded-full ${
                      activeRegion === marker.region 
                        ? 'bg-secondary' 
                        : 'bg-primary/60'
                    }`} />
                    {activeRegion === marker.region && (
                      <motion.div
                        className="absolute inset-0 rounded-full bg-secondary"
                        animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Center icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <Globe className="w-10 h-10 text-primary/60" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Region Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Tabs value={activeRegion} onValueChange={setActiveRegion}>
              <TabsList className="grid grid-cols-4 mb-8">
                {regions.map((region) => (
                  <TabsTrigger key={region.id} value={region.id} className="text-sm">
                    <span className="mr-1">{region.flag}</span>
                    <span className="hidden sm:inline">{region.name}</span>
                  </TabsTrigger>
                ))}
              </TabsList>

              {regions.map((region) => (
                <TabsContent key={region.id} value={region.id}>
                  <Card className="glass">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4 mb-6">
                        <span className="text-4xl">{region.flag}</span>
                        <div>
                          <h3 className="text-2xl font-bold">{region.name}</h3>
                          <Badge variant="secondary">{region.highlight}</Badge>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mb-6">
                        <div className="text-center p-4 rounded-xl bg-muted/30">
                          <Building2 className="w-5 h-5 mx-auto mb-2 text-primary" />
                          <p className="text-2xl font-bold">{region.properties}</p>
                          <p className="text-xs text-muted-foreground">Properties</p>
                        </div>
                        <div className="text-center p-4 rounded-xl bg-muted/30">
                          <TrendingUp className="w-5 h-5 mx-auto mb-2 text-secondary" />
                          <p className="text-2xl font-bold">{region.avgRoi}%</p>
                          <p className="text-xs text-muted-foreground">Avg. ROI</p>
                        </div>
                        <div className="text-center p-4 rounded-xl bg-muted/30">
                          <span className="text-lg font-bold block mb-2">{region.currency}</span>
                          <p className="text-xs text-muted-foreground">Currency</p>
                        </div>
                      </div>

                      <div className="mb-6">
                        <p className="text-sm text-muted-foreground mb-3">Available Cities</p>
                        <div className="flex flex-wrap gap-2">
                          {region.cities.map((city) => (
                            <Badge key={city} variant="outline" className="text-xs">
                              <MapPin className="w-3 h-3 mr-1" />
                              {city}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <Button className="w-full gradient-primary text-primary-foreground rounded-full">
                        Explore {region.name} Properties
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
