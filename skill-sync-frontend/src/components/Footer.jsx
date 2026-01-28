import { Github, Globe, Instagram, Linkedin, Mail, MapPin, Phone, Send, Twitter, Youtube, MessageCircle } from 'lucide-react'
import React from 'react'

function Footer() {
  return (
    <>
     {/* Footer */}
          <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
            <div className="container mx-auto px-4 py-12">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                {/* Company Info */}
                <div className="lg:col-span-2">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
                      <MessageCircle className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">SkillSync Exchange</h2>
                      <p className="text-gray-300">Peer-to-Peer Skill Matching & Knowledge Sharing Platform</p>
                    </div>
                  </div>
                  <p className="text-gray-400 mb-6">
                    Connect with peers, share knowledge, and grow together. 
                    Our platform makes skill exchange seamless and rewarding.
                  </p>
                  <div className="flex space-x-4">
                    <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
                      <Twitter className="h-5 w-5" />
                    </a>
                    <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
                      <Linkedin className="h-5 w-5" />
                    </a>
                    <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
                      <Github className="h-5 w-5" />
                    </a>
                    <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
                      <Instagram className="h-5 w-5" />
                    </a>
                    <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
                      <Youtube className="h-5 w-5" />
                    </a>
                  </div>
                </div>
    
                {/* Quick Links */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                  <ul className="space-y-3">
                    <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Browse Skills</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Become a Mentor</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Find a Mentor</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Community Forum</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Events & Workshops</a></li>
                  </ul>
                </div>
    
                {/* Resources */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Resources</h3>
                  <ul className="space-y-3">
                    <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Help Center</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Blog</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Success Stories</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-white transition-colors">FAQ</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
                  </ul>
                </div>
    
                {/* Contact Info */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center space-x-3 text-gray-400">
                      <Mail className="h-5 w-5" />
                      <span>contact@skillsync.com</span>
                    </li>
                    <li className="flex items-center space-x-3 text-gray-400">
                      <Phone className="h-5 w-5" />
                      <span>+1 (555) 123-4567</span>
                    </li>
                    <li className="flex items-center space-x-3 text-gray-400">
                      <MapPin className="h-5 w-5" />
                      <span>San Francisco, CA</span>
                    </li>
                    <li className="flex items-center space-x-3 text-gray-400">
                      <Globe className="h-5 w-5" />
                      <span>Global Community</span>
                    </li>
                  </ul>
                </div>
              </div>
    
              {/* Newsletter */}
              <div className="mt-12 pt-8 border-t border-gray-700">
                <div className="flex flex-col md:flex-row items-center justify-between">
                  <div className="mb-6 md:mb-0">
                    <h3 className="text-xl font-semibold mb-2">Stay Updated</h3>
                    <p className="text-gray-400">Subscribe to our newsletter for the latest updates</p>
                  </div>
                  <div className="flex w-full md:w-auto">
                    <input
                      type="email"
                      placeholder="Your email address"
                      className="flex-grow md:flex-grow-0 px-4 py-3 rounded-l-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-r-lg font-medium hover:shadow-lg transition-shadow flex items-center">
                      Subscribe
                      <Send className="ml-2 h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
    
              {/* Copyright */}
              <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-400">
                <p>&copy; {new Date().getFullYear()} SkillSync Exchange. All rights reserved.</p>
                <p className="mt-2 text-sm">Empowering knowledge sharing across the globe</p>
              </div>
            </div>
          </footer>
    
    </>
  )
}

export default Footer