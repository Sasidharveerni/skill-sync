import { Bell, Menu, MessageCircle, Search, User, X } from 'lucide-react'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'

function Header() {
    const [isLoggedIn, setIsLoggedIn] = useState(false)
      const [isMenuOpen, setIsMenuOpen] = useState(false)

      const navigate = useNavigate()
  return (
    <>
     {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
                <MessageCircle className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  SkillSync
                </h1>
                <p className="text-xs text-gray-500 -mt-1">Exchange & Grow</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/skill" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Skill Board
              </Link>
              <Link to="/profile" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Profile
              </Link>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                How it Works
              </a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Community
              </a>
            </nav>

            {/* Search Bar */}
            <div className="hidden lg:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="search"
                  placeholder="Search skills or mentors..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              <button className="hidden md:block px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full hover:shadow-lg transition-shadow font-medium"
              onClick={() => navigate('/register')}
              >
                Become a Mentor
              </button>
              
              {isLoggedIn ? (
                <div className="flex items-center space-x-3">
                  <Bell className="h-6 w-6 text-gray-600 cursor-pointer hover:text-blue-600" />
                  <div className="relative">
                    <img 
                      src="https://api.dicebear.com/7.x/avataaars/svg?seed=SkillSync" 
                      alt="Profile" 
                      className="h-10 w-10 rounded-full border-2 border-blue-200 cursor-pointer"
                    />
                  </div>
                </div>
              ) : (
                <button className="hidden md:flex items-center space-x-2 px-4 py-2 border border-blue-500 text-blue-600 rounded-full hover:bg-blue-50 transition-colors"
                onClick={() => navigate('/login')}
                >
                  <User className="h-5 w-5" />
                  <span>Sign In</span>
                </button>
              )}

              {/* Mobile Menu Button */}
              <button 
                className="md:hidden p-2"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? (
                  <X className="h-6 w-6 text-gray-700" />
                ) : (
                  <Menu className="h-6 w-6 text-gray-700" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="lg:hidden mt-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="search"
                placeholder="Search skills or mentors..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t pt-4">
              <div className="flex flex-col space-y-4">
                <a href="#" className="text-gray-700 hover:text-blue-600 py-2">
                  Discover
                </a>
                <a href="#" className="text-gray-700 hover:text-blue-600 py-2">
                  Categories
                </a>
                <a href="#" className="text-gray-700 hover:text-blue-600 py-2">
                  How it Works
                </a>
                <a href="#" className="text-gray-700 hover:text-blue-600 py-2">
                  Community
                </a>
                <div className="pt-4 border-t">
                  {isLoggedIn ? (
                    <button className="w-full py-2 text-blue-600"
                    onClick={() => navigate('/profile')}
                    >
                      View Profile
                    </button>
                  ) : (
                    <button className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg" 
                    onClick={() => navigate('/login')}
                    >
                      Sign In / Register
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  )
}

export default Header