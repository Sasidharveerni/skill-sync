import React from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router'
import HomePage from './components/HomePage'
import Login from './components/Login'
import Register from './components/Register'
import ProfilePage from './components/ProfilePage'
import SkillPageFinder from './components/SkillPageFinder'

function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/profile' element={<ProfilePage />} />
        <Route path='/skill' element={<SkillPageFinder />} />
        
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App