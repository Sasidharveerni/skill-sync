import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { User, Mail, Lock, Eye, EyeOff, Plus, X, ArrowLeft, MessageCircle, Users, Target, MapPin, Phone } from 'lucide-react'
import axios from 'axios'
function Register() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    location: '',
    mobile: '',
    skills: [],
    lookingFor: '',
    friends: []
  })
  const [showPassword, setShowPassword] = useState(false)
  const [newSkill, setNewSkill] = useState('')
  const [newFriend, setNewFriend] = useState('')

  const skillOptions = [
    'React.js', 'Node.js', 'Python', 'UI/UX Design', 
    'Data Science', 'Machine Learning', 'Digital Marketing',
    'Graphic Design', 'Project Management', 'DevOps',
    'Mobile Development', 'Web Development', 'Cloud Computing'
  ]

  const lookingForOptions = [
    'Web Development', 'Data Science', 'UI/UX Design', 
    'Digital Marketing', 'Project Management', 'Python Programming',
    'Machine Learning', 'Graphic Design', 'DevOps'
  ]

  const handleAddSkill = () => {
    if (newSkill && !formData.skills.includes(newSkill)) {
      setFormData({...formData, skills: [...formData.skills, newSkill]})
      setNewSkill('')
    }
  }

  const handleRemoveSkill = (skill) => {
    setFormData({...formData, skills: formData.skills.filter(s => s !== skill)})
  }

  const handleAddFriend = () => {
    if (newFriend && !formData.friends.includes(newFriend)) {
      setFormData({...formData, friends: [...formData.friends, newFriend]})
      setNewFriend('')
    }
  }

  const handleRemoveFriend = (friend) => {
    setFormData({...formData, friends: formData.friends.filter(f => f !== friend)})
  }
// 1. Add the missing state variables
const [loading, setLoading] = useState(false);
const [error, setError] = useState('');

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError('');

  try {
    // 2. Map the data to match your FastAPI Pydantic Model
    const payload = {
      username: formData.username,
      email: formData.email,
      password: formData.password,
      skills: formData.skills,
      // Wrap lookingFor in an array to match List[str]
      looking_for: [formData.lookingFor], 
      // Note: your backend UserCreate doesn't have a 'friends' field, 
      // so we exclude it from the registration payload for now.
    };

    // 3. Use axios directly or define your 'api' instance
    const response = await axios.post('http://localhost:8000/api/auth/register', payload);

    const { access_token, user } = response.data;

    localStorage.setItem('token', access_token);
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('user', JSON.stringify(user));
    
    // Set global header for future requests
    axios.defaults.headers.common['Authorization'] = `Bearer ${access_token}`;

    navigate('/profile');
  } catch (err) {
    console.error('Registration error:', err);
    const message = err.response?.data?.detail;
    
    // Handle the case where 'detail' is an array (Pydantic validation errors)
    setError(Array.isArray(message) ? message[0].msg : message || 'Registration failed');
  } finally {
    setLoading(false);
  }
};

{error && (
  <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
    {error}
  </div>
)}

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="absolute top-4 left-4">
        <Link to="/" className="flex items-center text-blue-600 hover:text-blue-700">
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Home
        </Link>
      </div>
      
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl">
              <MessageCircle className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Join SkillSync Exchange
          </h1>
          <p className="text-gray-600">
            Create your profile and start exchanging skills today
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Username
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    required
                    value={formData.username}
                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="john_doe"
                  />
                </div>
              </div>



              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Create a strong password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400" />
                  )}
                </button>
              </div>
              <p className="mt-2 text-sm text-gray-500">
                Must be at least 8 characters with uppercase, lowercase, and numbers
              </p>
            </div>

            <div>
  <label className="block text-sm font-medium text-gray-700 mb-2">
    Mobile
  </label>
  <div className="relative">
    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
    <input
      type="tel"
      value={formData.mobile}
      onChange={(e) =>
        setFormData({ ...formData, mobile: e.target.value })
      }
      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
      placeholder="+91 98765 43210"
    />
  </div>
</div>


        <div>
  <label className="block text-sm font-medium text-gray-700 mb-2">
    Location
  </label>
  <div className="relative">
    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
    <input
      type="text"
      value={formData.location}
      onChange={(e) =>
        setFormData({ ...formData, location: e.target.value })
      }
      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
      placeholder="Hyderabad, India"
    />
  </div>
</div>


            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <Users className="h-4 w-4 mr-2" />
                Skills You Have
              </label>
              <div className="flex gap-2 mb-3">
                <select
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select a skill...</option>
                  {skillOptions.map(skill => (
                    <option key={skill} value={skill}>{skill}</option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors flex items-center"
                >
                  <Plus className="h-5 w-5" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.skills.map(skill => (
                  <div key={skill} className="inline-flex items-center bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full">
                    {skill}
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill)}
                      className="ml-2 hover:text-blue-900"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <Target className="h-4 w-4 mr-2" />
                Skills You Want to Learn
              </label>
              <select
                required
                value={formData.lookingFor}
                onChange={(e) => setFormData({...formData, lookingFor: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">What skill are you looking for?</option>
                {lookingForOptions.map(skill => (
                  <option key={skill} value={skill}>{skill}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Invite Friends (Optional)
              </label>
              <div className="flex gap-2 mb-3">
                <input
                  type="email"
                  value={newFriend}
                  onChange={(e) => setNewFriend(e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="friend@example.com"
                />
                <button
                  type="button"
                  onClick={handleAddFriend}
                  className="px-4 py-2 bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200 transition-colors flex items-center"
                >
                  <Plus className="h-5 w-5" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.friends.map(friend => (
                  <div key={friend} className="inline-flex items-center bg-purple-50 text-purple-700 px-3 py-1.5 rounded-full">
                    {friend}
                    <button
                      type="button"
                      onClick={() => handleRemoveFriend(friend)}
                      className="ml-2 hover:text-purple-900"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                required
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <span className="ml-2 text-sm text-gray-600">
                I agree to the{' '}
                <a href="#" className="text-blue-600 hover:text-blue-700">
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="#" className="text-blue-600 hover:text-blue-700">
                  Privacy Policy
                </a>
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Create Account
            </button>

            <div className="text-center">
              <p className="text-gray-600">
                Already have an account?{' '}
                <Link to="/login" className="text-blue-600 font-semibold hover:text-blue-700">
                  Sign in
                </Link>
              </p>
            </div>
          </form>
        </div>

        <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
          <h3 className="font-semibold text-gray-900 mb-2">Why join SkillSync?</h3>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>• Connect with peers matching your skill goals</li>
            <li>• Learn new skills while teaching what you know</li>
            <li>• Build your professional network</li>
            <li>• No money involved - pure skill exchange</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Register