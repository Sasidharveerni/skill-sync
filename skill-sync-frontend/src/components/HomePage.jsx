import React, { useState } from 'react'
import { 
  Search,
  User,
  Menu,
  X,
  Bell,
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  Globe,
  ArrowRight,
  PlayCircle,
  Users,
  Zap,
  BarChart,
  Shield,
  Video,
  Clock,
  ChevronRight,
  Star,
  Heart,
  CheckCircle,
  Award,
  Sparkles,
  TrendingUp,
  Target,
  BookOpen,
  Calendar,
  MessageSquare,
  ThumbsUp,
  Linkedin,
  Twitter,
  Github,
  Instagram,
  Youtube,
  Facebook,
  Send
} from 'lucide-react'
import Header from './Header'
import Footer from './Footer'
import { useNavigate } from 'react-router'

function HomePage() {
  
const navigate = useNavigate()
  const features = [
    {
      icon: <Users className="h-8 w-8" />,
      title: "Smart Matching",
      description: "AI-powered matching based on your skills, interests, and learning goals.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Quick Sessions",
      description: "1-hour focused sessions to learn specific skills efficiently.",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: <BarChart className="h-8 w-8" />,
      title: "Progress Tracking",
      description: "Track your learning journey and skill development milestones.",
      color: "from-green-500 to-green-600"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Verified Experts",
      description: "All mentors are vetted and verified for quality assurance.",
      color: "from-red-500 to-red-600"
    },
    {
      icon: <Video className="h-8 w-8" />,
      title: "Live Sessions",
      description: "Interactive video calls with screen sharing capabilities.",
      color: "from-orange-500 to-orange-600"
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Flexible Scheduling",
      description: "Book sessions at your convenience, any time zone.",
      color: "from-pink-500 to-pink-600"
    }
  ]

  const steps = [
    {
      number: "01",
      icon: <User className="h-6 w-6" />,
      title: "Create Profile",
      description: "Set up your profile with skills you have and skills you want to learn"
    },
    {
      number: "02",
      icon: <Search className="h-6 w-6" />,
      title: "Find Matches",
      description: "Our AI matches you with peers who complement your learning goals"
    },
    {
      number: "03",
      icon: <MessageCircle className="h-6 w-6" />,
      title: "Connect & Schedule",
      description: "Message your matches and schedule learning sessions"
    },
    {
      number: "04",
      icon: <BookOpen className="h-6 w-6" />,
      title: "Learn & Teach",
      description: "Conduct sessions, share knowledge, and earn skill credits"
    }
  ]

  const testimonials = [
    {
      name: "Alex Chen",
      role: "Full Stack Developer",
      content: "I taught React to 5 people and learned Python data science in return. This platform changed how I upskill!",
      rating: 5,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex"
    },
    {
      name: "Maria Garcia",
      role: "UX Designer",
      content: "Exchanged design skills for coding knowledge. The community here is incredibly supportive!",
      rating: 5,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maria"
    },
    {
      name: "David Kim",
      role: "Product Manager",
      content: "As a mentor, I've helped 12+ people while learning marketing automation. Win-win!",
      rating: 4,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David"
    }
  ]

  const popularSkills = [
    "Web Development", "Data Science", "UI/UX Design", "Digital Marketing", 
    "Project Management", "Python Programming", "Machine Learning", "Graphic Design"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
    
    <Header />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="container mx-auto px-4 py-16 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-600 rounded-full mb-6">
                  <Sparkles className="h-4 w-4 mr-2" />
                  <span className="text-sm font-medium">Join 50,000+ Learners</span>
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                  Learn Skills,
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                    Share Knowledge
                  </span>
                </h1>
                <p className="text-xl text-gray-600 mb-8">
                  Connect with peers worldwide. Teach what you know, learn what you don't. 
                  No money exchanged—just pure skill sharing.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 font-semibold flex items-center justify-center"
                  onClick={() => navigate('/register')}
                  >
                    Get Started Free
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </button>
                  <button className="px-8 py-3 border border-gray-300 text-gray-700 rounded-full hover:bg-gray-50 transition-colors flex items-center justify-center">
                    <PlayCircle className="mr-2 h-5 w-5" />
                    Watch Demo
                  </button>
                </div>
                <div className="mt-12 flex flex-wrap gap-8">
                  <div>
                    <div className="text-2xl font-bold text-gray-900 flex items-center">
                      <TrendingUp className="h-6 w-6 mr-2 text-green-500" />
                      10K+
                    </div>
                    <div className="text-gray-600">Skills Shared</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900 flex items-center">
                      <Target className="h-6 w-6 mr-2 text-blue-500" />
                      5K+
                    </div>
                    <div className="text-gray-600">Active Mentors</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900 flex items-center">
                      <Award className="h-6 w-6 mr-2 text-yellow-500" />
                      98%
                    </div>
                    <div className="text-gray-600">Success Rate</div>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="relative z-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-1 shadow-2xl">
                  <div className="bg-white rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-bold text-gray-900">Skill Match Preview</h3>
                      <MessageCircle className="h-6 w-6 text-blue-500" />
                    </div>
                    <div className="space-y-4">
                      {['Design', 'Code', 'Marketing', 'Data'].map((skill, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 flex items-center justify-center mr-3">
                              {skill[0]}
                            </div>
                            <div>
                              <div className="font-medium">{skill} Skills</div>
                              <div className="text-sm text-gray-500">Match score: {90 - i*10}%</div>
                            </div>
                          </div>
                          <ChevronRight className="h-5 w-5 text-gray-400" />
                        </div>
                      ))}
                    </div>
                    <button className="w-full mt-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-medium">
                      View All Matches
                    </button>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-gradient-to-r from-blue-400 to-purple-400 rounded-2xl opacity-20 blur-xl"></div>
                <div className="absolute -top-6 -left-6 w-48 h-48 bg-gradient-to-r from-purple-400 to-pink-400 rounded-2xl opacity-20 blur-xl"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Why Choose SkillSync?
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Everything you need to exchange knowledge and grow your skills
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="group bg-white p-6 rounded-2xl border border-gray-200 hover:border-transparent hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${feature.color} mb-4`}>
                    <div className="text-white">
                      {feature.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                How SkillSync Works
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Get started in just 4 simple steps
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, index) => (
                <div key={index} className="relative">
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-12 left-3/4 w-full h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"></div>
                  )}
                  <div className="relative z-10 bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                    <div className="text-5xl font-bold text-gray-100 absolute -top-4 left-6">
                      {step.number}
                    </div>
                    <div className="relative z-20">
                      <div className="inline-flex p-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 mb-4">
                        {step.icon}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">
                        {step.title}
                      </h3>
                      <p className="text-gray-600">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Popular Skills */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Popular Skills to Exchange
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Join thousands learning and teaching these skills
              </p>
            </div>
            <div className="flex flex-wrap gap-4 justify-center mb-12">
              {popularSkills.map((skill, index) => (
                <div 
                  key={index}
                  className="px-6 py-3 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-100 rounded-full text-blue-600 font-medium hover:from-blue-100 hover:to-purple-100 transition-all cursor-pointer"
                >
                  {skill}
                </div>
              ))}
            </div>
            <div className="text-center">
              <button className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700">
                Browse all skills
                <ChevronRight className="ml-2 h-5 w-5" />
              </button>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Success Stories
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                See what our community members are saying
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-white p-6 rounded-2xl shadow-lg">
                  <div className="flex items-center mb-4">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name} 
                      className="h-12 w-12 rounded-full mr-4"
                    />
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">{testimonial.role}</div>
                    </div>
                  </div>
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`h-5 w-5 ${i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  <p className="text-gray-700 italic">"{testimonial.content}"</p>
                  <div className="mt-4 pt-4 border-t flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="h-4 w-4 mr-1" />
                      2 weeks ago
                    </div>
                    <div className="flex items-center">
                      <ThumbsUp className="h-4 w-4 text-gray-400 mr-1" />
                      <span className="text-sm text-gray-500">12</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-700">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                Ready to Start Your Skill Journey?
              </h2>
              <p className="text-xl text-blue-100 mb-8">
                Join thousands who are already exchanging knowledge and growing together
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-3 bg-white text-blue-600 rounded-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 font-semibold flex items-center justify-center">
                  Create Free Account
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>
                <button className="px-8 py-3 border-2 border-white text-white rounded-full hover:bg-white/10 transition-colors flex items-center justify-center">
                  <MessageSquare className="mr-2 h-5 w-5" />
                  Join Community
                </button>
              </div>
              <div className="mt-8 flex items-center justify-center text-blue-100">
                <CheckCircle className="h-5 w-5 mr-2" />
                <span>No credit card required • Free forever for basic plan</span>
              </div>
            </div>
          </div>
        </section>
      </main>
<Footer />
     
    </div>
  )
}

export default HomePage