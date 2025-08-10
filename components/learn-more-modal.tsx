"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Vote, Shield, Users, BarChart3, Zap, Globe, CheckCircle, ArrowRight, Play, Star } from "lucide-react"

interface LearnMoreModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function LearnMoreModal({ isOpen, onClose }: LearnMoreModalProps) {
  const [activeTab, setActiveTab] = useState("overview")

  const features = [
    {
      icon: Shield,
      title: "Advanced Security",
      description:
        "End-to-end encryption, blockchain verification, and multi-factor authentication ensure your vote is secure and anonymous.",
      benefits: ["256-bit encryption", "Blockchain verification", "Anonymous voting", "Audit trails"],
    },
    {
      icon: Users,
      title: "Multi-Role System",
      description:
        "Designed for voters, candidates, and administrators with tailored interfaces and permissions for each role.",
      benefits: ["Role-based access", "Custom dashboards", "Permission management", "User-friendly interfaces"],
    },
    {
      icon: BarChart3,
      title: "Real-Time Analytics",
      description:
        "Live results, comprehensive statistics, and interactive charts provide instant insights into voting patterns.",
      benefits: ["Live results", "Interactive charts", "Detailed analytics", "Export capabilities"],
    },
    {
      icon: Globe,
      title: "Universal Access",
      description:
        "Responsive design works seamlessly across all devices, ensuring everyone can participate in democracy.",
      benefits: ["Mobile responsive", "Cross-platform", "Accessibility features", "Offline capabilities"],
    },
  ]

  const stats = [
    { label: "Active Users", value: "50K+", icon: Users },
    { label: "Polls Created", value: "10K+", icon: Vote },
    { label: "Votes Cast", value: "500K+", icon: CheckCircle },
    { label: "Countries", value: "25+", icon: Globe },
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Election Official",
      content:
        "Smart Vote has revolutionized how we conduct elections. The transparency and security features are outstanding.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "University Student",
      content:
        "Finally, a voting platform that's intuitive and accessible. I can vote from anywhere with complete confidence.",
      rating: 5,
    },
    {
      name: "Dr. Emily Rodriguez",
      role: "Political Scientist",
      content: "The analytics and reporting features provide unprecedented insights into democratic participation.",
      rating: 5,
    },
  ]

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto p-0">
        <div className="relative">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8">
            <DialogHeader>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
                <div className="flex items-center justify-center mb-4">
                  <Vote className="h-12 w-12 mr-3" />
                  <DialogTitle className="text-4xl font-bold">Smart Vote</DialogTitle>
                </div>
                <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                  The future of democratic participation - secure, transparent, and accessible voting for everyone
                </p>
              </motion.div>
            </DialogHeader>
          </div>

          {/* Navigation Tabs */}
          <div className="border-b bg-white sticky top-0 z-10">
            <div className="flex justify-center space-x-8 p-4">
              {[
                { id: "overview", label: "Overview" },
                { id: "features", label: "Features" },
                { id: "testimonials", label: "Testimonials" },
                { id: "demo", label: "Demo" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 font-medium transition-colors ${
                    activeTab === tab.id
                      ? "text-blue-600 border-b-2 border-blue-600"
                      : "text-gray-600 hover:text-blue-600"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            <AnimatePresence mode="wait">
              {activeTab === "overview" && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {/* Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card className="text-center p-6">
                          <stat.icon className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                          <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                          <div className="text-sm text-gray-600">{stat.label}</div>
                        </Card>
                      </motion.div>
                    ))}
                  </div>

                  {/* Mission */}
                  <div className="text-center max-w-4xl mx-auto">
                    <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                    <p className="text-lg text-gray-600 leading-relaxed">
                      Smart Vote is dedicated to modernizing democratic processes through innovative technology. We
                      believe that every voice matters and that technology should make participation easier, not harder.
                      Our platform combines cutting-edge security with intuitive design to create the most trusted and
                      accessible voting experience possible.
                    </p>
                  </div>

                  {/* Key Benefits */}
                  <div className="grid md:grid-cols-3 gap-6">
                    {[
                      {
                        title: "Secure & Transparent",
                        description: "Military-grade encryption and blockchain technology ensure vote integrity",
                        icon: Shield,
                      },
                      {
                        title: "Easy to Use",
                        description: "Intuitive interface designed for users of all technical backgrounds",
                        icon: Zap,
                      },
                      {
                        title: "Accessible Everywhere",
                        description: "Vote from any device, anywhere in the world with internet access",
                        icon: Globe,
                      },
                    ].map((benefit, index) => (
                      <motion.div
                        key={benefit.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                      >
                        <Card className="p-6 h-full">
                          <benefit.icon className="h-10 w-10 text-blue-600 mb-4" />
                          <h4 className="text-xl font-semibold mb-2">{benefit.title}</h4>
                          <p className="text-gray-600">{benefit.description}</p>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === "features" && (
                <motion.div
                  key="features"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  {features.map((feature, index) => (
                    <motion.div
                      key={feature.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="p-8">
                        <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
                          <div className="flex-shrink-0">
                            <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                              <feature.icon className="h-8 w-8 text-white" />
                            </div>
                          </div>
                          <div className="flex-1">
                            <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-gray-600 mb-4 text-lg">{feature.description}</p>
                            <div className="grid grid-cols-2 gap-2">
                              {feature.benefits.map((benefit) => (
                                <div key={benefit} className="flex items-center space-x-2">
                                  <CheckCircle className="h-4 w-4 text-green-600" />
                                  <span className="text-sm text-gray-700">{benefit}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {activeTab === "testimonials" && (
                <motion.div
                  key="testimonials"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="text-center">
                    <h3 className="text-2xl font-bold mb-4">What Our Users Say</h3>
                    <p className="text-gray-600">Trusted by thousands of users worldwide</p>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6">
                    {testimonials.map((testimonial, index) => (
                      <motion.div
                        key={testimonial.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card className="p-6 h-full">
                          <div className="flex items-center mb-4">
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                            ))}
                          </div>
                          <p className="text-gray-600 mb-4 italic">"{testimonial.content}"</p>
                          <div>
                            <div className="font-semibold">{testimonial.name}</div>
                            <div className="text-sm text-gray-500">{testimonial.role}</div>
                          </div>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === "demo" && (
                <motion.div
                  key="demo"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="text-center">
                    <h3 className="text-2xl font-bold mb-4">Try Smart Vote Today</h3>
                    <p className="text-gray-600 mb-8">Experience the future of voting with our interactive demo</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <Card className="p-8">
                      <div className="text-center">
                        <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Play className="h-10 w-10 text-white" />
                        </div>
                        <h4 className="text-xl font-semibold mb-4">Interactive Demo</h4>
                        <p className="text-gray-600 mb-6">
                          Explore all features with sample data and see how Smart Vote works in action.
                        </p>
                        <Button
                          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                          onClick={onClose}
                        >
                          Start Demo
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </Button>
                      </div>
                    </Card>

                    <Card className="p-8">
                      <div className="text-center">
                        <div className="w-20 h-20 bg-gradient-to-r from-green-600 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Users className="h-10 w-10 text-white" />
                        </div>
                        <h4 className="text-xl font-semibold mb-4">Get Started</h4>
                        <p className="text-gray-600 mb-6">
                          Ready to use Smart Vote for your organization? Contact us to get started.
                        </p>
                        <Button variant="outline" className="w-full bg-transparent" onClick={onClose}>
                          Contact Sales
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </Button>
                      </div>
                    </Card>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-8">
                    <div className="text-center">
                      <h4 className="text-xl font-semibold mb-4">Ready to Transform Democracy?</h4>
                      <p className="text-gray-600 mb-6">
                        Join thousands of organizations already using Smart Vote to conduct secure, transparent
                        elections.
                      </p>
                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Badge variant="outline" className="text-sm py-2 px-4">
                          <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                          Free 30-day trial
                        </Badge>
                        <Badge variant="outline" className="text-sm py-2 px-4">
                          <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                          24/7 support
                        </Badge>
                        <Badge variant="outline" className="text-sm py-2 px-4">
                          <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                          No setup fees
                        </Badge>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
