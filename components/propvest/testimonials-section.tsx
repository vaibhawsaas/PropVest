'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { 
  Star, 
  Quote,
  TrendingUp,
  Users,
  IndianRupee,
  Building2
} from 'lucide-react'

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Software Engineer',
    location: 'Bangalore',
    avatar: 'PS',
    rating: 5,
    text: 'PropVest made real estate investing accessible for me. Started with just ₹10,000 and now my portfolio has grown by 18% in 8 months. The dashboard makes tracking so easy!',
    returns: '18%',
    invested: '₹2.5L'
  },
  {
    name: 'Rajesh Kumar',
    role: 'Business Owner',
    location: 'Mumbai',
    avatar: 'RK',
    rating: 5,
    text: 'As a businessman, I appreciate the transparency and legal documentation. Every property is verified and the rental income comes like clockwork every month.',
    returns: '14%',
    invested: '₹15L'
  },
  {
    name: 'Ananya Iyer',
    role: 'Doctor',
    location: 'Chennai',
    avatar: 'AI',
    rating: 5,
    text: 'I was skeptical at first, but the AI recommendations helped me build a diversified portfolio. The customer support team is incredibly responsive and helpful.',
    returns: '16%',
    invested: '₹8L'
  },
  {
    name: 'Vikram Singh',
    role: 'IT Professional',
    location: 'Delhi NCR',
    avatar: 'VS',
    rating: 5,
    text: 'Finally, a platform that lets regular people invest in premium commercial properties. The fractional ownership model is brilliant and the returns are consistent.',
    returns: '15%',
    invested: '₹5L'
  }
]

const liveActivity = [
  { user: 'Amit R.', action: 'invested', amount: '₹25,000', property: 'Tech Park Tower A', time: '2 min ago' },
  { user: 'Sneha M.', action: 'received', amount: '₹3,200', property: 'rental income', time: '5 min ago' },
  { user: 'Karthik V.', action: 'invested', amount: '₹50,000', property: 'Metro Business Hub', time: '8 min ago' },
  { user: 'Meera S.', action: 'invested', amount: '₹15,000', property: 'Skyline Residences', time: '12 min ago' },
  { user: 'Rahul P.', action: 'received', amount: '₹5,800', property: 'rental income', time: '15 min ago' },
]

function LiveActivityFeed() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % liveActivity.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative h-14 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -50, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="flex items-center gap-2 glass px-4 py-2 rounded-full">
            <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span className="text-sm">
              <span className="font-medium">{liveActivity[currentIndex].user}</span>
              <span className="text-muted-foreground"> {liveActivity[currentIndex].action} </span>
              <span className="font-medium text-secondary">{liveActivity[currentIndex].amount}</span>
              <span className="text-muted-foreground"> in {liveActivity[currentIndex].property}</span>
            </span>
            <span className="text-xs text-muted-foreground">{liveActivity[currentIndex].time}</span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function AnimatedStat({ value, label, icon: Icon }: { value: string, label: string, icon: React.ElementType }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="text-center"
    >
      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <p className="text-3xl font-bold">{value}</p>
      <p className="text-sm text-muted-foreground">{label}</p>
    </motion.div>
  )
}

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <span className="text-sm font-semibold text-secondary uppercase tracking-wider">
            Social Proof
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance">
            Trusted by
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary"> 50,000+ Investors</span>
          </h2>
        </motion.div>

        {/* Live Activity Feed */}
        <LiveActivityFeed />

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 my-12 py-8 border-y border-border/50"
        >
          <AnimatedStat value="₹250Cr+" label="Total Invested" icon={IndianRupee} />
          <AnimatedStat value="50,000+" label="Active Investors" icon={Users} />
          <AnimatedStat value="150+" label="Listed Properties" icon={Building2} />
          <AnimatedStat value="14.5%" label="Avg. Returns" icon={TrendingUp} />
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full glass hover:glow-primary transition-all duration-500">
                <CardContent className="p-6">
                  {/* Quote icon */}
                  <Quote className="w-10 h-10 text-primary/20 mb-4" />
                  
                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>
                  
                  {/* Text */}
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {testimonial.text}
                  </p>
                  
                  {/* User info */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback className="bg-primary/10 text-primary font-medium">
                          {testimonial.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {testimonial.role}, {testimonial.location}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant="secondary" className="mb-1">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        {testimonial.returns} Returns
                      </Badge>
                      <p className="text-xs text-muted-foreground">
                        Invested: {testimonial.invested}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
