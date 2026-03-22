'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  MapPin, 
  TrendingUp, 
  Users, 
  ArrowRight,
  Building2,
  Home,
  Store,
  Warehouse
} from 'lucide-react'

const categories = [
  { id: 'all', label: 'All Properties', icon: Building2 },
  { id: 'commercial', label: 'Commercial', icon: Store },
  { id: 'residential', label: 'Residential', icon: Home },
  { id: 'warehouse', label: 'Warehouse', icon: Warehouse },
]

const properties = [
  {
    id: 1,
    name: 'Tech Park Tower A',
    location: 'Whitefield, Bangalore',
    category: 'commercial',
    image: '/images/property-1.jpg',
    roi: 14.5,
    yield: 8.2,
    investors: 2450,
    minInvestment: 5000,
    funded: 85,
    featured: true
  },
  {
    id: 2,
    name: 'Skyline Residences',
    location: 'Gurgaon, Delhi NCR',
    category: 'residential',
    image: '/images/property-2.jpg',
    roi: 12.8,
    yield: 6.5,
    investors: 1820,
    minInvestment: 10000,
    funded: 92,
    featured: true
  },
  {
    id: 3,
    name: 'Metro Business Hub',
    location: 'BKC, Mumbai',
    category: 'commercial',
    image: '/images/property-3.jpg',
    roi: 15.2,
    yield: 9.1,
    investors: 3200,
    minInvestment: 25000,
    funded: 78,
    featured: false
  },
  {
    id: 4,
    name: 'Logistics Center',
    location: 'Sriperumbudur, Chennai',
    category: 'warehouse',
    image: '/images/property-4.jpg',
    roi: 13.5,
    yield: 7.8,
    investors: 980,
    minInvestment: 15000,
    funded: 65,
    featured: false
  },
  {
    id: 5,
    name: 'Green Valley Villas',
    location: 'Electronic City, Bangalore',
    category: 'residential',
    image: '/images/property-5.jpg',
    roi: 11.5,
    yield: 5.8,
    investors: 1540,
    minInvestment: 8000,
    funded: 88,
    featured: false
  },
  {
    id: 6,
    name: 'Prime Retail Plaza',
    location: 'MG Road, Pune',
    category: 'commercial',
    image: '/images/property-6.jpg',
    roi: 16.2,
    yield: 10.5,
    investors: 2100,
    minInvestment: 20000,
    funded: 95,
    featured: true
  }
]

export function PropertiesSection() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredProperties = activeCategory === 'all' 
    ? properties 
    : properties.filter(p => p.category === activeCategory)

  return (
    <section id="properties" className="py-24 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm font-semibold text-secondary uppercase tracking-wider">
            Investment Opportunities
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance">
            Explore Premium
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary"> Properties</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Carefully curated properties with high rental yields and appreciation potential.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? 'default' : 'outline'}
              onClick={() => setActiveCategory(category.id)}
              className={`rounded-full px-6 ${
                activeCategory === category.id 
                  ? 'gradient-primary text-primary-foreground' 
                  : ''
              }`}
            >
              <category.icon className="w-4 h-4 mr-2" />
              {category.label}
            </Button>
          ))}
        </motion.div>

        {/* Properties Grid */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProperties.map((property) => (
              <motion.div
                key={property.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="group overflow-hidden border-0 glass hover:glow-primary transition-all duration-500 cursor-pointer">
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Building2 className="w-16 h-16 text-muted-foreground/20" />
                    </div>
                    
                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      {property.featured && (
                        <Badge className="bg-accent text-accent-foreground">
                          Featured
                        </Badge>
                      )}
                      <Badge variant="secondary" className="glass">
                        {property.funded}% Funded
                      </Badge>
                    </div>
                    
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <Button size="sm" className="gradient-primary text-primary-foreground rounded-full">
                        View Details
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    {/* Title & Location */}
                    <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">
                      {property.name}
                    </h3>
                    <div className="flex items-center gap-1 text-muted-foreground text-sm mb-4">
                      <MapPin className="w-4 h-4" />
                      {property.location}
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-muted-foreground">Expected ROI</p>
                        <p className="font-bold text-secondary flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          {property.roi}%
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Rental Yield</p>
                        <p className="font-bold">{property.yield}%</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Investors</p>
                        <p className="font-bold flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {property.investors.toLocaleString()}
                        </p>
                      </div>
                    </div>

                    {/* Progress bar */}
                    <div className="mb-4">
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${property.funded}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 }}
                          className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                        />
                      </div>
                    </div>

                    {/* Min Investment */}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-muted-foreground">Min. Investment</p>
                        <p className="font-bold text-lg">₹{property.minInvestment.toLocaleString()}</p>
                      </div>
                      <Button variant="outline" size="sm" className="rounded-full">
                        Invest Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button size="lg" variant="outline" className="rounded-full px-8">
            View All Properties
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
