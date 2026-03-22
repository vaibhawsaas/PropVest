'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { 
  Building2, 
  Twitter, 
  Linkedin, 
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Sparkles,
  LayoutDashboard,
  MessageSquare,
  CreditCard,
  Globe,
  Shield,
  User,
  Download,
  Play,
  Apple,
  Facebook
} from 'lucide-react'

const footerLinks = {
  Explore: [
    { name: 'All Properties', href: '#properties', icon: Building2 },
    { name: 'How It Works', href: '#how-it-works', icon: Sparkles },
    { name: 'Live Dashboard', href: '#dashboard', icon: LayoutDashboard },
    { name: 'AI Advisor', href: '#ai-advisor', icon: MessageSquare },
    { name: 'Pricing Plans', href: '#pricing', icon: CreditCard },
  ],
  Invest: [
    { name: 'Global Markets', href: '#global', icon: Globe },
    { name: 'Trust & Security', href: '#trust', icon: Shield },
    { name: 'Testimonials', href: '#testimonials', icon: User },
    { name: 'Download App', href: '#app-download', icon: Download },
    { name: 'Start Investing', href: '#', icon: ArrowRight },
  ],
  Company: [
    { name: 'About Us', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Press & Media', href: '#' },
    { name: 'Blog', href: '#' },
    { name: 'Partner With Us', href: '#' },
  ],
  Legal: [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Cookie Policy', href: '#' },
    { name: 'Disclaimer', href: '#' },
    { name: 'SEBI Compliance', href: '#' },
  ],
  Support: [
    { name: 'Help Center', href: '#' },
    { name: 'Contact Us', href: '#' },
    { name: 'FAQs', href: '#' },
    { name: 'Community Forum', href: '#' },
    { name: 'Report an Issue', href: '#' },
  ],
}

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Facebook, href: '#', label: 'Facebook' },
]

const quickLinks = [
  { name: 'Properties', href: '#properties' },
  { name: 'How It Works', href: '#how-it-works' },
  { name: 'Dashboard', href: '#dashboard' },
  { name: 'AI Advisor', href: '#ai-advisor' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Global', href: '#global' },
  { name: 'Trust', href: '#trust' },
  { name: 'Reviews', href: '#testimonials' },
  { name: 'App', href: '#app-download' },
]

export function Footer() {
  const handleNavClick = (href: string) => {
    if (href !== '#') {
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <footer className="relative pt-24 pb-24 md:pb-8 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background to-muted/30 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Quick Navigation Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 p-4 glass rounded-2xl"
        >
          <div className="flex items-center justify-center flex-wrap gap-2">
            {quickLinks.map((link, i) => (
              <motion.a
                key={i}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(link.href)
                }}
                className="px-4 py-2 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {link.name}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 pb-16 border-b border-border/50"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">
            Ready to Start Your Investment Journey?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Join 50,000+ investors who are already building wealth through fractional real estate ownership.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <Input 
              type="email" 
              placeholder="Enter your email" 
              className="rounded-full h-12"
            />
            <Button className="gradient-primary text-primary-foreground rounded-full px-8 h-12 w-full sm:w-auto">
              Get Started
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
          
          {/* App Download Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button variant="outline" className="rounded-xl h-12 px-4 gap-2">
              <Apple className="w-5 h-5" />
              <div className="text-left">
                <div className="text-[10px] text-muted-foreground">Download on</div>
                <div className="text-sm font-semibold -mt-0.5">App Store</div>
              </div>
            </Button>
            <Button variant="outline" className="rounded-xl h-12 px-4 gap-2">
              <Play className="w-5 h-5" />
              <div className="text-left">
                <div className="text-[10px] text-muted-foreground">Get it on</div>
                <div className="text-sm font-semibold -mt-0.5">Google Play</div>
              </div>
            </Button>
          </div>
        </motion.div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <Building2 className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">PropVest</span>
            </div>
            <p className="text-sm text-muted-foreground mb-6 max-w-sm">
              India&apos;s leading digital real estate investment platform. 
              Own premium properties starting from just Rs.5,000.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 shrink-0" />
                <span>support@propvest.in</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 shrink-0" />
                <span>+91 1800-123-4567</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>Mumbai, India</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-2">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-muted/50 flex items-center justify-center hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold mb-4 text-sm">{category}</h3>
              <ul className="space-y-2.5">
                {links.map((link, i) => (
                  <li key={i}>
                    <a 
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault()
                        handleNavClick(link.href)
                      }}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
                    >
                      {'icon' in link && link.icon && <link.icon className="w-3.5 h-3.5" />}
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            &copy; {new Date().getFullYear()} PropVest Technologies Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>SEBI Registered</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground" />
            <span>CIN: U74999MH2024PTC123456</span>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 p-4 bg-muted/30 rounded-lg">
          <p className="text-xs text-muted-foreground text-center">
            <strong>Disclaimer:</strong> Investment in real estate involves risk. Past performance is not indicative of future results. 
            Please read all scheme related documents carefully before investing. PropVest is a technology platform 
            and does not provide investment advice. Fractional ownership investments are not insured or guaranteed.
          </p>
        </div>
      </div>
    </footer>
  )
}
