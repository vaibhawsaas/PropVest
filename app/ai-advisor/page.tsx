'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { 
  Send, 
  Sparkles, 
  Building2, 
  TrendingUp,
  Lightbulb,
  Target,
  PieChart,
  ArrowRight,
  Bot,
  User,
  Mic,
  Paperclip
} from 'lucide-react'
import { AppLayout } from '@/components/propvest/app-layout'

interface Message {
  id: number
  type: 'user' | 'ai'
  content: string
  timestamp: Date
  suggestions?: string[]
  properties?: {
    name: string
    roi: number
    risk: string
  }[]
}

const quickActions = [
  { icon: TrendingUp, label: 'Best ROI properties', prompt: 'Show me properties with the highest ROI' },
  { icon: Target, label: 'Match my goals', prompt: 'Recommend properties based on my investment goals' },
  { icon: PieChart, label: 'Diversify portfolio', prompt: 'How can I diversify my portfolio?' },
  { icon: Lightbulb, label: 'Market insights', prompt: 'What are the current market trends?' },
]

const initialMessages: Message[] = [
  {
    id: 1,
    type: 'ai',
    content: "Hello! I'm your AI Investment Advisor. I can help you discover high-yield properties, analyze market trends, and optimize your portfolio. What would you like to explore today?",
    timestamp: new Date(),
    suggestions: [
      'Show top performing properties',
      'Analyze my portfolio risk',
      'Recommend investments for ₹50,000',
      'Compare commercial vs residential'
    ]
  }
]

export default function AIAdvisorPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateAIResponse = (userMessage: string): Message => {
    const lowerMessage = userMessage.toLowerCase()
    
    if (lowerMessage.includes('roi') || lowerMessage.includes('highest') || lowerMessage.includes('best')) {
      return {
        id: Date.now(),
        type: 'ai',
        content: "Based on current market analysis, here are the top ROI properties I recommend for you:",
        timestamp: new Date(),
        properties: [
          { name: 'Logistics Hub, Pune', roi: 16.2, risk: 'Low' },
          { name: 'Tech Park Tower, Bangalore', roi: 14.2, risk: 'Medium' },
          { name: 'Cyber Hub Plaza, Gurgaon', roi: 13.5, risk: 'Low' },
        ],
        suggestions: ['Tell me more about Logistics Hub', 'What makes these properties high-yield?', 'Show similar properties']
      }
    }
    
    if (lowerMessage.includes('diversify') || lowerMessage.includes('portfolio')) {
      return {
        id: Date.now(),
        type: 'ai',
        content: "Looking at your current portfolio, I see you're heavily invested in commercial properties (65%). Here's my recommendation for better diversification:\n\n• Reduce commercial exposure to 45%\n• Add residential properties (30%)\n• Include warehouse/logistics (25%)\n\nThis mix would reduce your overall risk while maintaining a healthy 12-14% average ROI.",
        timestamp: new Date(),
        suggestions: ['Show residential options', 'Why warehouse investments?', 'Rebalance my portfolio']
      }
    }
    
    if (lowerMessage.includes('market') || lowerMessage.includes('trend')) {
      return {
        id: Date.now(),
        type: 'ai',
        content: "Here are the key market insights for September 2024:\n\n📈 **Commercial Real Estate**: Up 8.2% YoY, strong demand in tech hubs\n\n🏠 **Residential**: Stable growth at 5.5%, luxury segment outperforming\n\n🏭 **Warehousing**: Highest growth at 12.3%, driven by e-commerce boom\n\n💡 **My Recommendation**: Consider increasing exposure to warehouse properties in tier-2 cities for maximum returns.",
        timestamp: new Date(),
        suggestions: ['Best tier-2 cities', 'E-commerce impact on real estate', 'When to invest?']
      }
    }
    
    if (lowerMessage.includes('50000') || lowerMessage.includes('50,000') || lowerMessage.includes('recommend')) {
      return {
        id: Date.now(),
        type: 'ai',
        content: "For a ₹50,000 investment budget, here's my optimized allocation strategy:\n\n1. **₹25,000** → Tech Park Tower (14.2% ROI)\n   *Commercial property with strong tenant mix*\n\n2. **₹15,000** → Green Valley Homes (11.2% ROI)\n   *Residential for stability*\n\n3. **₹10,000** → Metro Warehouse (16.2% ROI)\n   *High growth potential*\n\n**Expected Annual Return**: ₹6,850 (13.7% blended ROI)",
        timestamp: new Date(),
        suggestions: ['Invest with this plan', 'Show alternative allocation', 'What if I have ₹1 lakh?']
      }
    }

    return {
      id: Date.now(),
      type: 'ai',
      content: "I understand you're interested in learning more about real estate investments. I can help you with:\n\n• Finding high-yield properties\n• Analyzing market trends\n• Portfolio optimization\n• Risk assessment\n• Investment strategies\n\nWhat specific area would you like to explore?",
      timestamp: new Date(),
      suggestions: ['Show trending properties', 'Analyze my portfolio', 'Investment tips for beginners']
    }
  }

  const handleSend = (message?: string) => {
    const textToSend = message || inputValue
    if (!textToSend.trim()) return

    const userMessage: Message = {
      id: Date.now(),
      type: 'user',
      content: textToSend,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    setTimeout(() => {
      const aiResponse = generateAIResponse(textToSend)
      setMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
    }, 1500)
  }

  const handleSuggestionClick = (suggestion: string) => {
    handleSend(suggestion)
  }

  return (
    <AppLayout>
      <div className="container mx-auto px-4 h-[calc(100vh-10rem)] flex flex-col">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/25">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">AI Advisor</h1>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                Always online
              </p>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide"
        >
          {quickActions.map((action, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              className="whitespace-nowrap flex items-center gap-2"
              onClick={() => handleSend(action.prompt)}
            >
              <action.icon className="w-4 h-4" />
              {action.label}
            </Button>
          ))}
        </motion.div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 pb-4">
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`flex gap-3 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <Avatar className={`w-8 h-8 ${message.type === 'ai' ? 'bg-gradient-to-br from-violet-500 to-purple-600' : 'bg-emerald-500'}`}>
                  <AvatarFallback className="text-white">
                    {message.type === 'ai' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </AvatarFallback>
                </Avatar>
                
                <div className={`flex-1 max-w-[85%] ${message.type === 'user' ? 'flex flex-col items-end' : ''}`}>
                  <Card className={`${
                    message.type === 'user' 
                      ? 'bg-emerald-500 text-white border-0' 
                      : 'bg-card/50 backdrop-blur-sm'
                  }`}>
                    <CardContent className="p-3">
                      <p className="text-sm whitespace-pre-line">{message.content}</p>
                      
                      {/* Property Recommendations */}
                      {message.properties && (
                        <div className="mt-3 space-y-2">
                          {message.properties.map((property, idx) => (
                            <div 
                              key={idx}
                              className="flex items-center justify-between p-2 rounded-lg bg-background/50"
                            >
                              <div className="flex items-center gap-2">
                                <Building2 className="w-4 h-4 text-emerald-500" />
                                <span className="text-sm font-medium">{property.name}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className="text-xs">
                                  {property.risk} Risk
                                </Badge>
                                <span className="text-sm font-bold text-emerald-500">{property.roi}%</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                  
                  {/* Suggestions */}
                  {message.suggestions && message.type === 'ai' && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {message.suggestions.map((suggestion, idx) => (
                        <Button
                          key={idx}
                          variant="outline"
                          size="sm"
                          className="text-xs h-7"
                          onClick={() => handleSuggestionClick(suggestion)}
                        >
                          {suggestion}
                          <ArrowRight className="w-3 h-3 ml-1" />
                        </Button>
                      ))}
                    </div>
                  )}
                  
                  <p className="text-[10px] text-muted-foreground mt-1">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing Indicator */}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-3"
            >
              <Avatar className="w-8 h-8 bg-gradient-to-br from-violet-500 to-purple-600">
                <AvatarFallback className="text-white">
                  <Bot className="w-4 h-4" />
                </AvatarFallback>
              </Avatar>
              <Card className="bg-card/50 backdrop-blur-sm">
                <CardContent className="p-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="pt-4 border-t border-border/50"
        >
          <div className="flex gap-2 items-center">
            <Button variant="ghost" size="icon" className="shrink-0">
              <Paperclip className="w-5 h-5 text-muted-foreground" />
            </Button>
            <div className="flex-1 relative">
              <Input
                placeholder="Ask me anything about investments..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                className="pr-12 bg-muted/50"
              />
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute right-1 top-1/2 -translate-y-1/2"
              >
                <Mic className="w-5 h-5 text-muted-foreground" />
              </Button>
            </div>
            <Button 
              onClick={() => handleSend()}
              disabled={!inputValue.trim() || isTyping}
              className="shrink-0 bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  )
}
