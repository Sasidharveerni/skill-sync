import React, { useState } from 'react'
import { 
  Search, Filter, User, Mail, Phone, Star, MessageCircle, 
  Target, CheckCircle, XCircle, Loader, Shield, Zap,
  Users, BookOpen, MapPin, Calendar, Heart
} from 'lucide-react'

function SkillPageFinder() {
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [pendingMatches, setPendingMatches] = useState([])
  const [filter, setFilter] = useState('all')

  // Mock data for skill cards
  const skillCards = [
    {
      id: 1,
      username: 'Alex Chen',
      email: 'alex@example.com',
      mobile: '+1 (555) 123-4567',
      skills: ['React.js', 'Node.js', 'TypeScript'],
      wantsToLearn: ['UI/UX Design', 'Python'],
      matchScore: 92,
      location: 'San Francisco, CA',
      status: 'available',
      isAccepted: false,
      bio: 'Full-stack developer passionate about clean code and mentoring',
      rating: 4.8
    },
    {
      id: 2,
      username: 'Maria Garcia',
      email: 'maria@example.com',
      mobile: '+1 (555) 987-6543',
      skills: ['UI/UX Design', 'Figma', 'Adobe Creative Suite'],
      wantsToLearn: ['React.js', 'Web Development'],
      matchScore: 88,
      location: 'New York, NY',
      status: 'available',
      isAccepted: false,
      bio: 'Product designer with 5+ years experience, love teaching design principles',
      rating: 4.9
    },
    {
      id: 3,
      username: 'David Kim',
      email: 'david@example.com',
      mobile: '+1 (555) 456-7890',
      skills: ['Python', 'Machine Learning', 'Data Analysis'],
      wantsToLearn: ['Digital Marketing', 'Project Management'],
      matchScore: 85,
      location: 'Austin, TX',
      status: 'available',
      isAccepted: false,
      bio: 'Data scientist looking to expand business skills',
      rating: 4.7
    },
    {
      id: 4,
      username: 'Sarah Johnson',
      email: 'sarah@example.com',
      mobile: '+1 (555) 321-0987',
      skills: ['Digital Marketing', 'SEO', 'Content Strategy'],
      wantsToLearn: ['Data Science', 'Python'],
      matchScore: 90,
      location: 'Chicago, IL',
      status: 'available',
      isAccepted: false,
      bio: 'Marketing expert with agency background',
      rating: 4.6
    },
    {
      id: 5,
      username: 'Michael Wong',
      email: 'michael@example.com',
      mobile: '+1 (555) 654-3210',
      skills: ['DevOps', 'AWS', 'Docker', 'Kubernetes'],
      wantsToLearn: ['UI/UX Design', 'Product Management'],
      matchScore: 87,
      location: 'Seattle, WA',
      status: 'available',
      isAccepted: false,
      bio: 'Cloud architect focused on scalable infrastructure',
      rating: 4.8
    }
  ]

  const handleMatch = (cardId) => {
    const card = skillCards.find(c => c.id === cardId)
    if (card) {
      setToastMessage(`Match request sent to ${card.username}. Waiting for acceptance...`)
      setShowToast(true)
      
      // Add to pending matches
      setPendingMatches([...pendingMatches, cardId])
      
      // Hide toast after 3 seconds
      setTimeout(() => {
        setShowToast(false)
      }, 3000)
      
      // In real app, would make API call
      console.log(`Match requested with user ${cardId}`)
    }
  }

  const handleSwapSkills = (cardId) => {
    const card = skillCards.find(c => c.id === cardId)
    if (card) {
      setToastMessage(`Skill swap proposed to ${card.username}. They'll review your offer!`)
      setShowToast(true)
      
      setTimeout(() => {
        setShowToast(false)
      }, 3000)
      
      console.log(`Skill swap proposed with user ${cardId}`)
    }
  }

  const filteredCards = filter === 'all' 
    ? skillCards 
    : skillCards.filter(card => 
        filter === 'pending' 
          ? pendingMatches.includes(card.id)
          : !pendingMatches.includes(card.id)
      )

  const getUserData = () => {
    const stored = localStorage.getItem('user')
    return stored ? JSON.parse(stored) : null
  }

  const userData = getUserData()

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 md:p-6">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-4 right-4 z-50 animate-fade-in">
          <div className="bg-white rounded-lg shadow-xl border border-green-200 p-4 max-w-md">
            <div className="flex items-center">
              <Loader className="h-5 w-5 text-blue-500 animate-spin mr-3" />
              <div>
                <p className="font-medium text-gray-900">{toastMessage}</p>
                <p className="text-sm text-gray-600 mt-1">You'll be notified when they respond</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Find Skill Exchange Partners
          </h1>
          <p className="text-gray-600">
            Connect with peers based on your skill goals: {userData?.lookingFor || 'Skills you want to learn'}
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-lg p-4 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex-1 w-full md:w-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="search"
                  placeholder="Search skills, locations, or usernames..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div className="flex gap-4 items-center">
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-gray-500" />
                <select 
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Users</option>
                  <option value="pending">Pending Matches</option>
                  <option value="new">New Matches</option>
                </select>
              </div>
              
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-600">
                  {skillCards.length} available matches
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Your Skills</p>
                <p className="text-2xl font-bold text-gray-900">
                  {userData?.skills?.length || 0}
                </p>
              </div>
              <Target className="h-8 w-8 text-blue-500" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Looking For</p>
                <p className="text-2xl font-bold text-gray-900">
                  {userData?.lookingFor || 'Not set'}
                </p>
              </div>
              <BookOpen className="h-8 w-8 text-purple-500" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending Matches</p>
                <p className="text-2xl font-bold text-gray-900">
                  {pendingMatches.length}
                </p>
              </div>
              <Users className="h-8 w-8 text-green-500" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Success Rate</p>
                <p className="text-2xl font-bold text-gray-900">
                  94%
                </p>
              </div>
              <Zap className="h-8 w-8 text-orange-500" />
            </div>
          </div>
        </div>

        {/* Skill Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCards.map(card => {
            const isPending = pendingMatches.includes(card.id)
            const userSkills = userData?.skills || []
            const hasCommonSkills = userSkills.some(skill => card.wantsToLearn.includes(skill))
            
            return (
              <div 
                key={card.id} 
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                {/* Card Header */}
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <div className="h-12 w-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg mr-3">
                        {card.username.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">{card.username}</h3>
                        <div className="flex items-center text-sm text-gray-500">
                          <MapPin className="h-3 w-3 mr-1" />
                          {card.location}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center bg-gradient-to-r from-green-50 to-blue-50 px-3 py-1 rounded-full">
                      <Star className="h-4 w-4 text-yellow-400 fill-yellow-400 mr-1" />
                      <span className="font-semibold text-gray-900">{card.rating}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-sm">{card.bio}</p>
                  
                  {/* Match Score */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">Match Score</span>
                      <span className="text-sm font-bold text-blue-600">{card.matchScore}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                        style={{ width: `${card.matchScore}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Skills Section */}
                <div className="p-6">
                  {/* Skills They Can Offer */}
                  <div className="mb-4">
                    <div className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Can Teach
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {card.skills.map(skill => (
                        <span key={skill} className="px-3 py-1 bg-green-50 text-green-700 text-sm rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Skills They Want to Learn */}
                  <div>
                    <div className="flex items-center text-sm font-medium text-gray-700 mb-2">
                      <Target className="h-4 w-4 text-blue-500 mr-2" />
                      Wants to Learn
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {card.wantsToLearn.map(skill => (
                        <span 
                          key={skill} 
                          className={`px-3 py-1 text-sm rounded-full ${
                            userSkills.includes(skill)
                              ? 'bg-blue-50 text-blue-700 border border-blue-200'
                              : 'bg-gray-50 text-gray-700'
                          }`}
                        >
                          {skill}
                          {userSkills.includes(skill) && (
                            <span className="ml-1 text-xs">✓</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Contact Info (Blurred until accepted) */}
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-gray-700">Contact Information</span>
                      {isPending ? (
                        <div className="flex items-center text-yellow-600 text-sm">
                          <Loader className="h-3 w-3 animate-spin mr-1" />
                          Pending
                        </div>
                      ) : (
                        <div className="flex items-center text-gray-400 text-sm">
                          <Shield className="h-3 w-3 mr-1" />
                          Protected
                        </div>
                      )}
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <Mail className="h-4 w-4 text-gray-400 mr-2" />
                        <span className={isPending ? 'text-gray-900' : 'text-gray-400 blur-sm'}>
                          {card.email}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <Phone className="h-4 w-4 text-gray-400 mr-2" />
                        <span className={isPending ? 'text-gray-900' : 'text-gray-400 blur-sm'}>
                          {card.mobile}
                        </span>
                      </div>
                    </div>
                    
                    {!isPending && (
                      <p className="text-xs text-gray-500 mt-3">
                        Contact details will be revealed once match is accepted
                      </p>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="p-6 pt-0">
                  {isPending ? (
                    <div className="flex space-x-3">
                      <button 
                        className="flex-1 py-2.5 px-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-medium hover:shadow-md transition-shadow flex items-center justify-center"
                        onClick={() => handleSwapSkills(card.id)}
                      >
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Message
                      </button>
                      <button 
                        className="px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex space-x-3">
                      <button 
                        className="flex-1 py-2.5 px-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-medium hover:shadow-md transition-shadow flex items-center justify-center"
                        onClick={() => handleMatch(card.id)}
                      >
                        {hasCommonSkills ? 'Match & Swap' : 'Request Match'}
                      </button>
                      <button 
                        className="px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center"
                        onClick={() => handleSwapSkills(card.id)}
                      >
                        <Heart className="h-4 w-4 mr-2" />
                        Swap
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Empty State */}
        {filteredCards.length === 0 && (
          <div className="text-center py-12">
            <div className="inline-flex p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full mb-4">
              <Users className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No matches found</h3>
            <p className="text-gray-600 max-w-md mx-auto">
              Try adjusting your filters or check back later for new skill exchange partners
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default SkillPageFinder