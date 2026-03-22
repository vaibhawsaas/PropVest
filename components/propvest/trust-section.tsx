'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { 
  Shield, 
  Lock, 
  FileCheck, 
  Scale,
  Fingerprint,
  CheckCircle2
} from 'lucide-react'

const securityFeatures = [
  {
    icon: Shield,
    title: 'SEBI Registered',
    description: 'Fully compliant with all regulatory requirements and SEBI guidelines for real estate investments.'
  },
  {
    icon: Lock,
    title: 'Bank-Grade Security',
    description: 'Your data and investments are protected with 256-bit encryption and multi-factor authentication.'
  },
  {
    icon: FileCheck,
    title: 'Legal Verification',
    description: 'Every property undergoes thorough legal due diligence and title verification before listing.'
  },
  {
    icon: Scale,
    title: 'Transparent Fees',
    description: 'No hidden charges. Clear and upfront fee structure with detailed breakdowns.'
  },
  {
    icon: Fingerprint,
    title: 'Digital Ownership',
    description: 'Blockchain-backed ownership records ensure tamper-proof documentation of your investments.'
  },
  {
    icon: CheckCircle2,
    title: 'Verified Properties',
    description: 'Independent third-party valuations and inspections for all listed properties.'
  }
]

const partners = [
  'HDFC Bank',
  'ICICI Securities',
  'Kotak Wealth',
  'SEBI',
  'NSE',
  'Deloitte'
]

export function TrustSection() {
  return (
    <section id="trust" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/30 to-background pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-secondary uppercase tracking-wider">
            Trust & Security
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance">
            Your Investment,
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary"> Fully Protected</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We prioritize security and transparency at every step of your investment journey.
          </p>
        </motion.div>

        {/* Security Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {securityFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full glass hover:glow-primary transition-all duration-500 group">
                <CardContent className="p-6">
                  <motion.div 
                    className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <feature.icon className="w-7 h-7 text-primary" />
                  </motion.div>
                  <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Partners */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm text-muted-foreground mb-8">Trusted by leading institutions</p>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-12">
            {partners.map((partner, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-xl font-bold text-muted-foreground/50 hover:text-muted-foreground transition-colors"
              >
                {partner}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
