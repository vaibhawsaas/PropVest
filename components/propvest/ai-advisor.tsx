'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Bot, 
  Send, 
  Sparkles, 
  TrendingUp,
  MapPin,
  Building2
} from 'lucide-react'

const suggestions = [
  { text: 'What properties match my risk profile?', icon: Sparkles },
  { text: 'Show me high-yield properties in Bangalore', icon: TrendingUp },
  { text: 'Recommend properties under ₹10,000', icon: Building2 },
]

const typingMessages = [
  "Based on your investment profile, I recommend the **Tech Park Tower A** in Bangalore.",
  "This property offers a **14.5% expected ROI** with stable rental yields of **8.2% annually**.",
  "With over **2,450 investors** already participating, this is one of our most popular offerings.",
  "Would you like me to show you similar high-performing commercial properties?"
]

interface Message {
  id: number
  type: 'user' | 'ai'
  content: string
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 p-2">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-2 h-2 rounded-full bg-primary"
          animate={{ y: [0, -5, 0] }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            delay: i * 0.2
          }}
        />
      ))}
    </div>
  )
}

function PropertyRecommendation() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="mt-4 p-4 rounded-xl bg-muted/50 border border-border/50"
    >
      <div className="flex items-start gap-4">
        <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center flex-shrink-0">
          <Building2 className="w-10 h-10 text-primary/40" />
        </div>
        <div className="flex-1">
          <h4 className="font-semibold">Tech Park Tower A</h4>
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            Whitefield, Bangalore
          </p>
          <div className="flex items-center gap-4 mt-2">
            <Badge variant="secondary" className="text-xs">
              <TrendingUp className="w-3 h-3 mr-1" />
              14.5% ROI
            </Badge>
            <Badge variant="outline" className="text-xs">
              8.2% Yield
            </Badge>
          </div>
        </div>
      </div>
      <Button size="sm" className="w-full mt-4 gradient-primary text-primary-foreground rounded-full">
        View Property Details
      </Button>
    </motion.div>
  )
}

export function AIAdvisor() {
  const [messages, setMessages] = useState<Message[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const [currentTypingIndex, setCurrentTypingIndex] = useState(0)
  const [showRecommendation, setShowRecommendation] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)

  const startDemo = () => {
    if (hasStarted) return
    setHasStarted(true)
    
    // Add user message
    setMessages([{
      id: 1,
      type: 'user',
      content: 'What properties match my investment goals?'
    }])

    // Start AI response sequence
    let index = 0
    const typeNextMessage = () => {
      if (index >= typingMessages.length) {
        setShowRecommendation(true)
        return
      }

      setIsTyping(true)
      setTimeout(() => {
        setIsTyping(false)
        setMessages(prev => [...prev, {
          id: prev.length + 1,
          type: 'ai',
          content: typingMessages[index]
        }])
        index++
        setTimeout(typeNextMessage, 1000)
      }, 1500)
    }

    setTimeout(typeNextMessage, 500)
  }

  return (
    <section id="ai-advisor" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-semibold text-secondary uppercase tracking-wider">
              AI-Powered
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-balance">
              Your Personal
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary"> Investment Advisor</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our AI analyzes market trends, property data, and your investment profile 
              to recommend the perfect properties for your portfolio. Get personalized 
              insights and predictions powered by advanced machine learning.
            </p>

            <div className="space-y-4">
              {[
                'Personalized property recommendations based on your goals',
                'Real-time market analysis and trend predictions',
                'Risk assessment and portfolio optimization',
                'Natural language queries for easy interaction'
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-secondary" />
                  </div>
                  <span className="text-muted-foreground">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Chat Interface */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur-2xl opacity-50" />
            
            <Card className="relative glass overflow-hidden">
              {/* Header */}
              <div className="p-4 border-b border-border/50 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
                  <Bot className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="font-semibold">PropVest AI</h4>
                  <p className="text-xs text-muted-foreground">Always online</p>
                </div>
                <Badge variant="secondary" className="ml-auto">
                  <span className="w-2 h-2 rounded-full bg-secondary mr-2 animate-pulse" />
                  Active
                </Badge>
              </div>

              {/* Messages */}
              <CardContent className="p-4 h-96 overflow-y-auto space-y-4">
                {!hasStarted ? (
                  <div className="h-full flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <Sparkles className="w-8 h-8 text-primary" />
                    </div>
                    <h4 className="font-semibold mb-2">AI Investment Advisor</h4>
                    <p className="text-sm text-muted-foreground mb-6 max-w-xs">
                      Get personalized property recommendations based on your investment goals
                    </p>
                    <div className="space-y-2 w-full max-w-xs">
                      {suggestions.map((suggestion, i) => (
                        <Button
                          key={i}
                          variant="outline"
                          size="sm"
                          className="w-full justify-start text-left"
                          onClick={startDemo}
                        >
                          <suggestion.icon className="w-4 h-4 mr-2 text-primary" />
                          {suggestion.text}
                        </Button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <>
                    <AnimatePresence>
                      {messages.map((message) => (
                        <motion.div
                          key={message.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div className={`max-w-[80%] p-3 rounded-2xl ${
                            message.type === 'user'
                              ? 'gradient-primary text-primary-foreground rounded-br-md'
                              : 'bg-muted/50 rounded-bl-md'
                          }`}>
                            <p className="text-sm" dangerouslySetInnerHTML={{ 
                              __html: message.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') 
                            }} />
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>

                    {isTyping && (
                      <div className="flex justify-start">
                        <div className="bg-muted/50 rounded-2xl rounded-bl-md p-3">
                          <TypingIndicator />
                        </div>
                      </div>
                    )}

                    {showRecommendation && <PropertyRecommendation />}
                  </>
                )}
              </CardContent>

              {/* Input */}
              <div className="p-4 border-t border-border/50">
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-muted/30 rounded-full px-4 py-2.5 text-sm text-muted-foreground">
                    Ask about properties, returns, or get recommendations...
                  </div>
                  <Button size="icon" className="rounded-full gradient-primary">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
