'use client'

import { motion } from 'framer-motion'
import { Building, Wallet, TrendingUp, ArrowRight } from 'lucide-react'

const steps = [
  {
    icon: Building,
    step: '01',
    title: 'Choose a Property',
    description: 'Browse our curated selection of premium commercial and residential properties across India.',
    color: 'from-primary to-primary/70'
  },
  {
    icon: Wallet,
    step: '02',
    title: 'Invest Fractionally',
    description: 'Start with as little as ₹5,000. Own a piece of premium real estate without the hassle.',
    color: 'from-secondary to-secondary/70'
  },
  {
    icon: TrendingUp,
    step: '03',
    title: 'Earn Passive Income',
    description: 'Receive monthly rental income directly in your bank account. Track growth in real-time.',
    color: 'from-accent to-accent/70'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6 }
  }
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/30 to-background pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-secondary uppercase tracking-wider">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance">
            Start Investing in
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary"> 3 Simple Steps</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            PropVest makes real estate investment accessible to everyone. 
            No minimum requirements, no paperwork hassle.
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 lg:gap-12"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative group"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-20 left-[60%] w-[80%] h-[2px]">
                  <div className="w-full h-full bg-gradient-to-r from-border via-border to-transparent" />
                  <ArrowRight className="absolute -right-3 -top-2 w-5 h-5 text-muted-foreground/50" />
                </div>
              )}
              
              <div className="glass rounded-2xl p-8 h-full group-hover:glow-primary transition-all duration-500">
                {/* Step number */}
                <span className="text-6xl font-bold text-muted/30 absolute top-4 right-6">
                  {step.step}
                </span>
                
                {/* Icon */}
                <motion.div 
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                >
                  <step.icon className="w-8 h-8 text-white" />
                </motion.div>
                
                {/* Content */}
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional info cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {[
            { value: '100%', label: 'Digital Process' },
            { value: '24/7', label: 'Portfolio Access' },
            { value: '₹0', label: 'Hidden Fees' },
            { value: '5 mins', label: 'KYC Completion' }
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02 }}
              className="bg-muted/50 rounded-xl p-6 text-center"
            >
              <p className="text-2xl font-bold text-primary">{stat.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
