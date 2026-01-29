import React, { useEffect, useState } from "react"
import {
  Search, Filter, Mail, Phone, Star, MessageCircle,
  Target, CheckCircle, Loader, Shield, Zap,
  Users, BookOpen, MapPin, Heart
} from "lucide-react"

import axiosInstance from "./axios"

function SkillPageFinder() {
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState("")
  const [skillCards, setSkillCards] = useState([])
  const [filter, setFilter] = useState("all")
  const [loading, setLoading] = useState(true)
  const [userData, setUserData] = useState(null)

  useEffect(() => {
    loadInitialData()
  }, [])

  const loadInitialData = async () => {
    try {
      const [cardsRes, userRes] = await Promise.all([
        axiosInstance.get("/api/skill-cards"),
        axiosInstance.get("/api/auth/me")
      ])

      setSkillCards(cardsRes.data)
      setUserData(userRes.data)
    } catch (err) {
      console.error("Error loading data:", err)
    } finally {
      setLoading(false)
    }
  }

  const loadSkillCards = async () => {
    try {
      const res = await axiosInstance.get("/api/skill-cards")
      setSkillCards(res.data)
    } catch (err) {
      console.error("Error reloading skill cards:", err)
    }
  }

  const handleMatch = async (recipientId) => {
    try {
      await axiosInstance.post("/api/matches/request", {
        recipient_id: recipientId,
        message: "Hey! Would love to connect and exchange skills."
      })

      setToastMessage("Match request sent successfully!")
      setShowToast(true)
      setTimeout(() => setShowToast(false), 3000)

      await loadSkillCards()
    } catch (err) {
      console.error("Match request error:", err)
    }
  }

  const handleSwapSkills = async (recipientId) => {
    try {
      await axiosInstance.post("/api/matches/request", {
        recipient_id: recipientId,
        proposed_skill: userData?.skills?.[0] || "",
        requested_skill: userData?.looking_for?.[0] || "",
        message: "Interested in swapping skills!"
      })

      setToastMessage("Skill swap proposal sent!")
      setShowToast(true)
      setTimeout(() => setShowToast(false), 3000)

      await loadSkillCards()
    } catch (err) {
      console.error("Swap error:", err)
    }
  }

  const filteredCards =
    filter === "all"
      ? skillCards
      : filter === "pending"
      ? skillCards.filter(card => card.is_pending)
      : skillCards.filter(card => !card.is_pending)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader className="h-6 w-6 animate-spin text-blue-500" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 md:p-6">
      {showToast && (
        <div className="fixed top-4 right-4 z-50">
          <div className="bg-white shadow-xl border border-green-200 p-4 rounded-lg">
            <p className="font-medium text-gray-900">{toastMessage}</p>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Find Skill Exchange Partners
          </h1>
          <p className="text-gray-600">
            Based on your goals:{" "}
            {userData?.looking_for?.join(", ") || "No skills selected"}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-4 mb-8 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-500" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2"
            >
              <option value="all">All Users</option>
              <option value="pending">Pending</option>
              <option value="new">New</option>
            </select>
          </div>

          <span className="text-sm text-gray-600">
            {skillCards.length} matches found
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCards.map(card => {
            const isPending = card.is_pending
            const userSkills = userData?.skills || []

            const hasCommonSkills = userSkills.some(skill =>
              card.looking_for?.includes(skill)
            )

            return (
              <div key={card.id} className="bg-white rounded-xl shadow-lg overflow-hidden">

                <div className="p-6 border-b border-gray-100">
                  <div className="flex justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-gray-900">{card.username}</h3>
                      <div className="flex items-center text-sm text-gray-500">
                        <MapPin className="h-3 w-3 mr-1" />
                        {card.location}
                      </div>
                    </div>

                    <div className="flex items-center bg-green-50 px-3 py-1 rounded-full">
                      <Star className="h-4 w-4 text-yellow-400 fill-yellow-400 mr-1" />
                      {card.rating || 0}
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm">{card.bio}</p>

                  <div className="mt-4">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">Match Score</span>
                      <span className="text-sm font-bold text-blue-600">
                        {card.match_score}%
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                        style={{ width: `${card.match_score}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-4">
                    <div className="flex items-center text-sm font-medium mb-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Can Teach
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {card.skills?.map(skill => (
                        <span key={skill} className="px-3 py-1 bg-green-50 text-green-700 text-sm rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center text-sm font-medium mb-2">
                      <Target className="h-4 w-4 text-blue-500 mr-2" />
                      Wants to Learn
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {card.looking_for?.map(skill => (
                        <span
                          key={skill}
                          className={`px-3 py-1 text-sm rounded-full ${
                            userSkills.includes(skill)
                              ? "bg-blue-50 text-blue-700 border border-blue-200"
                              : "bg-gray-50 text-gray-700"
                          }`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Contact Info</span>
                      {isPending ? (
                        <span className="text-yellow-600 text-sm">Pending</span>
                      ) : (
                        <span className="text-gray-400 text-sm flex items-center">
                          <Shield className="h-3 w-3 mr-1" />
                          Protected
                        </span>
                      )}
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center">
                        <Mail className="h-4 w-4 mr-2 text-gray-400" />
                        <span className={isPending ? "" : "blur-sm"}>
                          {card.email}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <Phone className="h-4 w-4 mr-2 text-gray-400" />
                        <span className={isPending ? "" : "blur-sm"}>
                          {card.mobile}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  {isPending ? (
                    <button className="w-full py-2 bg-gray-200 rounded-lg">
                      Request Sent
                    </button>
                  ) : (
                    <div className="flex space-x-3">
                      <button
                        className="flex-1 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg"
                        onClick={() => handleMatch(card.id)}
                      >
                        {hasCommonSkills ? "Match & Swap" : "Request Match"}
                      </button>
                      <button
                        className="px-4 py-2 border rounded-lg"
                        onClick={() => handleSwapSkills(card.id)}
                      >
                        <Heart className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>

              </div>
            )
          })}
        </div>

        {filteredCards.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No matches found
            </h3>
            <p className="text-gray-600">
              Try adjusting filters or updating your skills.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default SkillPageFinder
