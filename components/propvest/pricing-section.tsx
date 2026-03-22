'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Check, X, Sparkles, Crown, Zap } from 'lucide-react'

const plans = [
  {
    name: 'Basic',
    icon: Zap,
    description: 'Perfect for beginners starting their real estate journey',
    monthlyPrice: 0,
    yearlyPrice: 0,
    popular: false,
    features: [
      { name: 'Access to all properties', included: true },
      { name: 'Basic portfolio tracking', included: true },
      { name: 'Email support', included: true },
      { name: 'Monthly reports', included: true },
      { name: 'AI recommendations', included: false },
      { name: 'Early access deals', included: false },
      { name: 'Advanced analytics', included: false },
      { name: 'Priority support', included: false },
    ]
  },
  {
    name: 'Pro',
    icon: Sparkles,
    description: 'For serious investors looking to maximize returns',
    monthlyPrice: 999,
    yearlyPrice: 9990,
    popular: true,
    features: [
      { name: 'Access to all properties', included: true },
      { name: 'Advanced portfolio tracking', included: true },
      { name: 'Priority email support', included: true },
      { name: 'Weekly reports', included: true },
      { name: 'AI recommendations', included: true },
      { name: 'Early access deals', included: true },
      { name: 'Advanced analytics', included: false },
      { name: '24/7 Priority support', included: false },
    ]
  },
  {
    name: 'Elite',
    icon: Crown,
    description: 'Premium experience for high-net-worth investors',
    monthlyPrice: 2999,
    yearlyPrice: 29990,
    popular: false,
    features: [
      { name: 'Access to all properties', included: true },
      { name: 'Premium portfolio tracking', included: true },
      { name: 'Dedicated account manager', included: true },
      { name: 'Daily reports', included: true },
      { name: 'Advanced AI recommendations', included: true },
      { name: 'Exclusive deals & pre-launch', included: true },
      { name: 'Full analytics suite', included: true },
      { name: '24/7 Priority support', included: true },
    ]
  }
]

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(true)

  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-background to-muted/20 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm font-semibold text-secondary uppercase tracking-wider">
            Pricing Plans
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance">
            Choose Your
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary"> Investment Plan</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Unlock premium features and maximize your investment potential with our flexible plans.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className={`text-sm font-medium ${!isYearly ? 'text-foreground' : 'text-muted-foreground'}`}>
              Monthly
            </span>
            <Switch
              checked={isYearly}
              onCheckedChange={setIsYearly}
            />
            <span className={`text-sm font-medium ${isYearly ? 'text-foreground' : 'text-muted-foreground'}`}>
              Yearly
            </span>
            {isYearly && (
              <Badge variant="secondary" className="ml-2">
                Save 20%
              </Badge>
            )}
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative ${plan.popular ? 'md:-mt-4 md:mb-4' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <Badge className="gradient-primary text-primary-foreground px-4 py-1">
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <Card className={`h-full ${
                plan.popular 
                  ? 'glass border-primary/50 glow-primary' 
                  : 'glass'
              }`}>
                <CardHeader className="text-center pb-2">
                  <div className={`w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center ${
                    plan.popular ? 'gradient-primary' : 'bg-muted'
                  }`}>
                    <plan.icon className={`w-7 h-7 ${plan.popular ? 'text-primary-foreground' : 'text-foreground'}`} />
                  </div>
                  <h3 className="text-2xl font-bold">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                </CardHeader>
                
                <CardContent className="pt-4">
                  {/* Price */}
                  <div className="text-center mb-6">
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-4xl font-bold">
                        ₹{isYearly ? plan.yearlyPrice.toLocaleString() : plan.monthlyPrice.toLocaleString()}
                      </span>
                      <span className="text-muted-foreground">
                        /{isYearly ? 'year' : 'month'}
                      </span>
                    </div>
                    {plan.monthlyPrice === 0 && (
                      <p className="text-sm text-secondary mt-1">Free forever</p>
                    )}
                  </div>

                  {/* CTA Button */}
                  <Button 
                    className={`w-full mb-6 rounded-full ${
                      plan.popular 
                        ? 'gradient-primary text-primary-foreground' 
                        : ''
                    }`}
                    variant={plan.popular ? 'default' : 'outline'}
                  >
                    {plan.monthlyPrice === 0 ? 'Get Started Free' : 'Start Free Trial'}
                  </Button>

                  {/* Features */}
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        {feature.included ? (
                          <div className="w-5 h-5 rounded-full bg-secondary/20 flex items-center justify-center">
                            <Check className="w-3 h-3 text-secondary" />
                          </div>
                        ) : (
                          <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center">
                            <X className="w-3 h-3 text-muted-foreground" />
                          </div>
                        )}
                        <span className={`text-sm ${feature.included ? 'text-foreground' : 'text-muted-foreground'}`}>
                          {feature.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Money-back guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground">
            All paid plans include a <span className="text-foreground font-medium">14-day money-back guarantee</span>. No questions asked.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
