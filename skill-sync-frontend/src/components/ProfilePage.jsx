import React, { useState, useEffect } from 'react'
import { 
  User, Mail, Phone, MapPin, Calendar, Users, 
  Clock, CheckCircle, XCircle, MessageCircle, 
  Settings, Bell, LogOut, Award, Star, Target,
  TrendingUp, ChevronRight, Search, Filter,
  Shield, Zap, BookOpen, Heart, Edit
} from 'lucide-react'

function ProfilePage() {
  const [userData, setUserData] = useState(null)
  const [pendingRequests, setPendingRequests] = useState([
    {
      id: 1,
      userId: 'user101',
      username: 'Alex Chen',
      skills: ['React.js', 'Node.js'],
      wantsToLearn: ['UI/UX Design'],
      matchScore: 92,
      date: '2 hours ago',
      status: 'pending'
    },
    {
      id: 2,
      userId: 'user102',
      username: 'Sarah Johnson',
      skills: ['Digital Marketing'],
      wantsToLearn: ['Data Science'],
      matchScore: 88,
      date: '1 day ago',
      status: 'pending'
    }
  ])
  const [friends, setFriends] = useState([
    {
      id: 1,
      userId: 'user201',
      username: 'Maria Garcia',
      skills: ['UI/UX Design'],
      skillsLearned: ['React.js'],
      status: 'active',
      lastActive: 'Online now'
    },
    {
      id: 2,
      userId: 'user202',
      username: 'David Kim',
      skills: ['Python', 'ML'],
      skillsLearned: ['Digital Marketing'],
      status: 'active',
      lastActive: '2 hours ago'
    }
  ])
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    // Load user data from localStorage
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUserData(JSON.parse(storedUser))
    }
  }, [])

  const handleAcceptRequest = (requestId) => {
    const request = pendingRequests.find(r => r.id === requestId)
    if (request) {
      // Move to friends list
      setFriends([...friends, {
        id: Date.now(),
        userId: request.userId,
        username: request.username,
        skills: request.skills,
        skillsLearned: [],
        status: 'active',
        lastActive: 'Just now'
      }])
      
      // Remove from pending
      setPendingRequests(pendingRequests.filter(r => r.id !== requestId))
      
      // Show success message
      alert(`Accepted match request from ${request.username}`)
    }
  }

  const handleRejectRequest = (requestId) => {
    const request = pendingRequests.find(r => r.id === requestId)
    if (request) {
      setPendingRequests(pendingRequests.filter(r => r.id !== requestId))
      alert(`Rejected match request from ${request.username}`)
    }
  }

  const handleRemoveFriend = (friendId) => {
    const friend = friends.find(f => f.id === friendId)
    if (friend) {
      setFriends(friends.filter(f => f.id !== friendId))
      alert(`Removed ${friend.username} from friends list`)
    }
  }

  const stats = [
    { label: 'Skills Taught', value: '12', icon: <Award className="h-5 w-5" />, color: 'from-blue-500 to-blue-600' },
    { label: 'Skills Learned', value: '8', icon: <BookOpen className="h-5 w-5" />, color: 'from-purple-500 to-purple-600' },
    { label: 'Total Matches', value: '20', icon: <Users className="h-5 w-5" />, color: 'from-green-500 to-green-600' },
    { label: 'Success Rate', value: '94%', icon: <TrendingUp className="h-5 w-5" />, color: 'from-orange-500 to-orange-600' },
  ]

  if (!userData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p>Loading profile...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Top Navigation */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
                <User className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">{userData.username}</h1>
                <p className="text-sm text-gray-600">Skill Exchange Profile</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <Bell className="h-5 w-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <Settings className="h-5 w-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <LogOut className="h-5 w-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center space-x-6">
              <div className="relative">
                <div className="h-24 w-24 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-3xl font-bold">
                  {userData.username}
                </div>
                <button className="absolute bottom-0 right-0 bg-white p-2 rounded-full shadow-md">
                  <Edit className="h-4 w-4 text-gray-600" />
                </button>
              </div>
              
              <div>
                <div className="flex items-center mb-2">
                  <h2 className="text-2xl font-bold text-gray-900 mr-3">{userData.username}</h2>
                  <div className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                    Active
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{userData.email}</p>
                <div className="flex flex-wrap gap-2">
                  {userData.skills?.map((skill, index) => (
                    <span key={index} className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-medium hover:shadow-md transition-shadow flex items-center">
                <MessageCircle className="h-4 w-4 mr-2" />
                Message Inbox
              </button>
              <button className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center">
                <Edit className="h-4 w-4 mr-2" />
                Edit Profile
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg bg-gradient-to-r ${stat.color}`}>
                  <div className="text-white">
                    {stat.icon}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Tabs */}
        <div className="mb-8">
          <div className="flex space-x-1 border-b border-gray-200">
            <button
              className={`px-4 py-3 font-medium text-sm ${activeTab === 'overview' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-gray-900'}`}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </button>
            <button
              className={`px-4 py-3 font-medium text-sm ${activeTab === 'pending' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-gray-900'}`}
              onClick={() => setActiveTab('pending')}
            >
              Pending Requests
              {pendingRequests.length > 0 && (
                <span className="ml-2 px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                  {pendingRequests.length}
                </span>
              )}
            </button>
            <button
              className={`px-4 py-3 font-medium text-sm ${activeTab === 'friends' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-gray-900'}`}
              onClick={() => setActiveTab('friends')}
            >
              Friends ({friends.length})
            </button>
            <button
              className={`px-4 py-3 font-medium text-sm ${activeTab === 'activity' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-gray-900'}`}
              onClick={() => setActiveTab('activity')}
            >
              Activity Log
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-8">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Skills Overview */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold text-gray-900">Skills Overview</h3>
                    <button className="text-blue-600 text-sm font-medium flex items-center">
                      <Target className="h-4 w-4 mr-1" />
                      Update Goals
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Skills You Have */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        Skills You Have
                      </h4>
                      <div className="space-y-3">
                        {userData.skills?.map((skill, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                            <span className="font-medium text-gray-900">{skill}</span>
                            <div className="flex items-center text-sm text-gray-600">
                              <Users className="h-4 w-4 mr-1" />
                              12 taught
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Skills You Want to Learn */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
                        <Target className="h-4 w-4 text-blue-500 mr-2" />
                        Want to Learn
                      </h4>
                      <div className="space-y-3">
                        {userData.lookingFor && (
                          <div className="p-3 bg-blue-50 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium text-gray-900">{userData.lookingFor}</span>
                              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                                Primary Goal
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-600">Learning progress</span>
                              <span className="font-medium">65%</span>
                            </div>
                            <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" style={{ width: '65%' }}></div>
                            </div>
                          </div>
                        )}
                        
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-gray-900">Python</span>
                            <span className="text-xs text-gray-600">Next Goal</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Learning progress</span>
                            <span className="font-medium">30%</span>
                          </div>
                          <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-gray-400 rounded-full" style={{ width: '30%' }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Recent Activity */}
              <div>
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-6">Recent Activity</h3>
                  <div className="space-y-4">
                    {[
                      { action: 'Matched with Alex Chen', time: '2 hours ago', type: 'match' },
                      { action: 'Learned UI/UX Design basics', time: '1 day ago', type: 'learn' },
                      { action: 'Taught React.js to Maria', time: '2 days ago', type: 'teach' },
                      { action: 'Updated skill preferences', time: '3 days ago', type: 'update' },
                    ].map((activity, index) => (
                      <div key={index} className="flex items-center p-3 hover:bg-gray-50 rounded-lg">
                        <div className={`p-2 rounded-lg mr-3 ${
                          activity.type === 'match' ? 'bg-blue-100' :
                          activity.type === 'learn' ? 'bg-green-100' :
                          activity.type === 'teach' ? 'bg-purple-100' : 'bg-gray-100'
                        }`}>
                          <Star className={`h-4 w-4 ${
                            activity.type === 'match' ? 'text-blue-600' :
                            activity.type === 'learn' ? 'text-green-600' :
                            activity.type === 'teach' ? 'text-purple-600' : 'text-gray-600'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                          <p className="text-xs text-gray-500">{activity.time}</p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-gray-400" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Pending Requests Tab */}
          {activeTab === 'pending' && (
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-gray-900">Pending Match Requests</h3>
                  <div className="text-sm text-gray-600">
                    {pendingRequests.length} requests waiting
                  </div>
                </div>
              </div>
              
              {pendingRequests.length === 0 ? (
                <div className="p-12 text-center">
                  <div className="inline-flex p-4 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full mb-4">
                    <Heart className="h-12 w-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No pending requests</h3>
                  <p className="text-gray-600 max-w-md mx-auto">
                    You don't have any pending match requests. Try exploring more users!
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-gray-200">
                  {pendingRequests.map(request => (
                    <div key={request.id} className="p-6 hover:bg-gray-50">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-center space-x-4">
                          <div className="h-12 w-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                            {request.username.charAt(0)}
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{request.username}</h4>
                            <div className="flex items-center text-sm text-gray-600 mt-1">
                              <Clock className="h-3 w-3 mr-1" />
                              {request.date}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex-1 md:px-6">
                          <div className="flex flex-wrap gap-2">
                            <div className="flex items-center">
                              <span className="text-sm font-medium text-gray-700 mr-2">Can teach:</span>
                              {request.skills.map((skill, idx) => (
                                <span key={idx} className="px-2 py-1 bg-green-50 text-green-700 text-xs rounded mr-1">
                                  {skill}
                                </span>
                              ))}
                            </div>
                            <div className="flex items-center">
                              <span className="text-sm font-medium text-gray-700 mr-2">Wants to learn:</span>
                              {request.wantsToLearn.map((skill, idx) => (
                                <span key={idx} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded mr-1">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-3">
                          <button
                            onClick={() => handleAcceptRequest(request.id)}
                            className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-md transition-shadow flex items-center"
                          >
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Accept
                          </button>
                          <button
                            onClick={() => handleRejectRequest(request.id)}
                            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center"
                          >
                            <XCircle className="h-4 w-4 mr-2" />
                            Reject
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Friends Tab */}
          {activeTab === 'friends' && (
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-gray-900">Your Skill Exchange Friends</h3>
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="search"
                        placeholder="Search friends..."
                        className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option>All friends</option>
                      <option>Recently active</option>
                      <option>By skill</option>
                    </select>
                  </div>
                </div>
              </div>
              
              {friends.length === 0 ? (
                <div className="p-12 text-center">
                  <div className="inline-flex p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full mb-4">
                    <Users className="h-12 w-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No friends yet</h3>
                  <p className="text-gray-600 max-w-md mx-auto mb-6">
                    Start matching with users to build your skill exchange network!
                  </p>
                  <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-medium hover:shadow-md transition-shadow">
                    Find Matches
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                  {friends.map(friend => (
                    <div key={friend.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                            {friend.username.charAt(0)}
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{friend.username}</h4>
                            <div className="flex items-center text-xs text-gray-500">
                              <div className="h-1.5 w-1.5 bg-green-500 rounded-full mr-1"></div>
                              {friend.lastActive}
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => handleRemoveFriend(friend.id)}
                          className="text-gray-400 hover:text-red-500"
                        >
                          <XCircle className="h-4 w-4" />
                        </button>
                      </div>
                      
                      <div className="space-y-3">
                        <div>
                          <div className="text-xs font-medium text-gray-700 mb-1">Skills they taught you:</div>
                          <div className="flex flex-wrap gap-1">
                            {friend.skillsLearned.map((skill, idx) => (
                              <span key={idx} className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <div className="text-xs font-medium text-gray-700 mb-1">Skills you taught them:</div>
                          <div className="flex flex-wrap gap-1">
                            {friend.skills.map((skill, idx) => (
                              <span key={idx} className="px-2 py-0.5 bg-green-50 text-green-700 text-xs rounded">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <button className="w-full py-2 text-center border border-blue-500 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-sm font-medium">
                          <MessageCircle className="h-3 w-3 inline mr-1" />
                          Message
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Activity Log Tab */}
          {activeTab === 'activity' && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Activity Log</h3>
              <div className="space-y-4">
                {[
                  { date: 'Today', activities: [
                    { time: '10:30 AM', action: 'Matched with Alex Chen for React.js/UI Design exchange', type: 'match' },
                    { time: '09:15 AM', action: 'Completed Python lesson with David Kim', type: 'complete' }
                  ]},
                  { date: 'Yesterday', activities: [
                    { time: '03:45 PM', action: 'Sent skill swap proposal to Sarah Johnson', type: 'proposal' },
                    { time: '11:20 AM', action: 'Accepted Maria Garcia\'s match request', type: 'accept' }
                  ]},
                  { date: 'Dec 28, 2024', activities: [
                    { time: '02:30 PM', action: 'Taught React.js fundamentals to Michael Wong', type: 'teach' },
                    { time: '10:00 AM', action: 'Updated profile with new skills', type: 'update' }
                  ]},
                ].map((day, dayIndex) => (
                  <div key={dayIndex} className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                      <h4 className="font-medium text-gray-900">{day.date}</h4>
                    </div>
                    <div className="divide-y divide-gray-200">
                      {day.activities.map((activity, actIndex) => (
                        <div key={actIndex} className="px-4 py-3 hover:bg-gray-50">
                          <div className="flex items-start">
                            <div className={`h-2 w-2 rounded-full mt-2 mr-3 ${
                              activity.type === 'match' ? 'bg-blue-500' :
                              activity.type === 'complete' ? 'bg-green-500' :
                              activity.type === 'proposal' ? 'bg-purple-500' :
                              activity.type === 'accept' ? 'bg-green-500' :
                              activity.type === 'teach' ? 'bg-blue-500' : 'bg-gray-500'
                            }`}></div>
                            <div className="flex-1">
                              <p className="text-sm text-gray-900">{activity.action}</p>
                              <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProfilePage