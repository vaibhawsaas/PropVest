'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  Search, 
  SlidersHorizontal, 
  Building2, 
  MapPin, 
  TrendingUp,
  Users,
  Star,
  ChevronRight,
  Filter,
  Warehouse,
  Home,
  Store
} from 'lucide-react'
import { AppLayout } from '@/components/propvest/app-layout'
import { Progress } from '@/components/ui/progress'

const categories = [
  { id: 'all', name: 'All', icon: Building2 },
  { id: 'commercial', name: 'Commercial', icon: Store },
  { id: 'residential', name: 'Residential', icon: Home },
  { id: 'warehouse', name: 'Warehouse', icon: Warehouse },
]

const properties = [
  {
    id: 1,
    name: 'Tech Park Tower',
    location: 'Whitefield, Bangalore',
    category: 'commercial',
    price: 5000,
    minInvestment: 5000,
    roi: 14.2,
    rentalYield: 8.5,
    funded: 78,
    investors: 234,
    rating: 4.8,
    featured: true,
    image: '/placeholder-property-1.jpg'
  },
  {
    id: 2,
    name: 'Marina Heights',
    location: 'Bandra West, Mumbai',
    category: 'residential',
    price: 8500,
    minInvestment: 5000,
    roi: 12.8,
    rentalYield: 7.2,
    funded: 92,
    investors: 456,
    rating: 4.9,
    featured: true,
    image: '/placeholder-property-2.jpg'
  },
  {
    id: 3,
    name: 'Logistics Hub',
    location: 'Pune, Maharashtra',
    category: 'warehouse',
    price: 3500,
    minInvestment: 5000,
    roi: 15.5,
    rentalYield: 9.8,
    funded: 45,
    investors: 89,
    rating: 4.6,
    featured: false,
    image: '/placeholder-property-3.jpg'
  },
  {
    id: 4,
    name: 'Cyber Hub Plaza',
    location: 'Gurgaon, Delhi NCR',
    category: 'commercial',
    price: 12000,
    minInvestment: 10000,
    roi: 13.5,
    rentalYield: 8.0,
    funded: 65,
    investors: 312,
    rating: 4.7,
    featured: true,
    image: '/placeholder-property-4.jpg'
  },
  {
    id: 5,
    name: 'Green Valley Homes',
    location: 'Electronic City, Bangalore',
    category: 'residential',
    price: 4500,
    minInvestment: 5000,
    roi: 11.2,
    rentalYield: 6.5,
    funded: 88,
    investors: 178,
    rating: 4.5,
    featured: false,
    image: '/placeholder-property-5.jpg'
  },
  {
    id: 6,
    name: 'Metro Warehouse',
    location: 'Navi Mumbai',
    category: 'warehouse',
    price: 6000,
    minInvestment: 5000,
    roi: 16.2,
    rentalYield: 10.5,
    funded: 32,
    investors: 67,
    rating: 4.4,
    featured: false,
    image: '/placeholder-property-6.jpg'
  },
]

const sortOptions = [
  { id: 'roi', name: 'Highest ROI' },
  { id: 'price-low', name: 'Price: Low to High' },
  { id: 'price-high', name: 'Price: High to Low' },
  { id: 'funded', name: 'Most Funded' },
  { id: 'rating', name: 'Top Rated' },
]

export default function MarketplacePage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('roi')
  const [showFilters, setShowFilters] = useState(false)

  const filteredProperties = properties
    .filter(p => selectedCategory === 'all' || p.category === selectedCategory)
    .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                 p.location.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      switch (sortBy) {
        case 'roi': return b.roi - a.roi
        case 'price-low': return a.price - b.price
        case 'price-high': return b.price - a.price
        case 'funded': return b.funded - a.funded
        case 'rating': return b.rating - a.rating
        default: return 0
      }
    })

  return (
    <AppLayout>
      <div className="container mx-auto px-4 space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-1"
        >
          <h1 className="text-2xl font-bold">Marketplace</h1>
          <p className="text-muted-foreground">Discover high-yield investment properties</p>
        </motion.div>

        {/* Search & Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex gap-3"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search properties..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-muted/50"
            />
          </div>
          <Button 
            variant="outline" 
            size="icon"
            onClick={() => setShowFilters(!showFilters)}
            className={showFilters ? 'bg-emerald-500/10 border-emerald-500' : ''}
          >
            <SlidersHorizontal className="w-4 h-4" />
          </Button>
        </motion.div>

        {/* Filter Options */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <Card className="bg-card/50 backdrop-blur-sm">
                <CardContent className="p-4 space-y-4">
                  <div>
                    <p className="text-sm font-medium mb-2">Sort By</p>
                    <div className="flex flex-wrap gap-2">
                      {sortOptions.map((option) => (
                        <Button
                          key={option.id}
                          variant={sortBy === option.id ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setSortBy(option.id)}
                          className={sortBy === option.id ? 'bg-emerald-500 hover:bg-emerald-600' : ''}
                        >
                          {option.name}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category.id
            return (
              <Button
                key={category.id}
                variant={isActive ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 whitespace-nowrap ${
                  isActive ? 'bg-emerald-500 hover:bg-emerald-600' : ''
                }`}
              >
                <category.icon className="w-4 h-4" />
                {category.name}
              </Button>
            )
          })}
        </motion.div>

        {/* Featured Properties */}
        {selectedCategory === 'all' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold">Featured Properties</h2>
              <Button variant="ghost" size="sm" className="text-xs">
                View All <ChevronRight className="w-3 h-3 ml-1" />
              </Button>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {properties.filter(p => p.featured).map((property) => (
                <Card 
                  key={property.id}
                  className="min-w-[280px] bg-gradient-to-br from-emerald-500/10 to-blue-500/10 border-emerald-500/20 overflow-hidden"
                >
                  <CardContent className="p-0">
                    <div className="h-32 bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center relative">
                      <Building2 className="w-12 h-12 text-emerald-500/50" />
                      <Badge className="absolute top-2 left-2 bg-amber-500 text-amber-950">
                        <Star className="w-3 h-3 mr-1" /> Featured
                      </Badge>
                    </div>
                    <div className="p-4 space-y-3">
                      <div>
                        <h3 className="font-semibold">{property.name}</h3>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {property.location}
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-muted-foreground">Expected ROI</p>
                          <p className="text-lg font-bold text-emerald-500">{property.roi}%</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">Min Investment</p>
                          <p className="font-semibold">₹{property.minInvestment.toLocaleString('en-IN')}</p>
                        </div>
                      </div>
                      <Button className="w-full bg-emerald-500 hover:bg-emerald-600">
                        Invest Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        {/* All Properties */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">
              {selectedCategory === 'all' ? 'All Properties' : categories.find(c => c.id === selectedCategory)?.name}
              <span className="text-muted-foreground font-normal ml-2">({filteredProperties.length})</span>
            </h2>
          </div>
          
          <div className="space-y-4">
            {filteredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Card className="bg-card/50 backdrop-blur-sm overflow-hidden hover:bg-card/80 transition-colors">
                  <CardContent className="p-0">
                    <div className="flex">
                      <div className="w-28 h-28 bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center flex-shrink-0">
                        <Building2 className="w-10 h-10 text-muted-foreground/50" />
                      </div>
                      <div className="flex-1 p-3 space-y-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-sm">{property.name}</h3>
                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                              <MapPin className="w-3 h-3" /> {property.location}
                            </p>
                          </div>
                          <Badge variant="outline" className="text-[10px] capitalize">
                            {property.category}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center gap-4">
                          <div>
                            <p className="text-[10px] text-muted-foreground">ROI</p>
                            <p className="text-sm font-bold text-emerald-500">{property.roi}%</p>
                          </div>
                          <div>
                            <p className="text-[10px] text-muted-foreground">Yield</p>
                            <p className="text-sm font-semibold">{property.rentalYield}%</p>
                          </div>
                          <div>
                            <p className="text-[10px] text-muted-foreground">Min</p>
                            <p className="text-sm font-semibold">₹{(property.minInvestment/1000).toFixed(0)}K</p>
                          </div>
                          <div className="flex items-center gap-1 text-amber-500">
                            <Star className="w-3 h-3 fill-amber-500" />
                            <span className="text-sm font-medium">{property.rating}</span>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="text-muted-foreground">{property.funded}% funded</span>
                            <span className="text-muted-foreground flex items-center gap-1">
                              <Users className="w-3 h-3" /> {property.investors}
                            </span>
                          </div>
                          <Progress value={property.funded} className="h-1.5" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </AppLayout>
  )
}
