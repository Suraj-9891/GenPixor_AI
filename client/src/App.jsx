import React from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import useGetCurrentUser from './hooks/useGetCurrentUser'
import { useSelector } from 'react-redux'
import Dashboard from './pages/Dashboard'
import Generate from './pages/Generate'
import WebsiteEditor from './pages/Editor'
import LiveSite from './pages/liveSite'
import Pricing from './pages/Pricing'
import About from './pages/about'
import Term from './pages/terms'
import ScrollToTop from './components/ScrollToTop'
import Privacy from './pages/Privacy'
import Refund from './pages/Refund'
import Contact from './pages/Contact'


export const serverUrl="https://genpixor-ai.onrender.com"

const App = () => {
  useGetCurrentUser()
  const {userData} = useSelector(state=> state.user)

  return (
    <BrowserRouter>
  <ScrollToTop /> {/* ✅ Scroll fix */}

  <Routes>
    <Route path="/" element={<Home />} />

    <Route
      path="/dashboard"
      element={userData ? <Dashboard /> : <Home />}
    />

    <Route
      path="/generate"
      element={userData ? <Generate /> : <Home />}
    />

    <Route
      path="/editor/:id"
      element={userData ? <WebsiteEditor /> : <Home />}
    />

    <Route path="/site/:id" element={<LiveSite />} />

    {/* Fixed slash */}
    <Route path="/pricing" element={<Pricing />} />

    <Route path="/about" element={<About />} />

    {/* Better naming */}
    <Route path="/terms" element={<Term />} />
    <Route path="/privacy" element={<Privacy />} />
    <Route path="/refund" element={<Refund />} />
    <Route path="/contact" element={<Contact />} />
  </Routes>
</BrowserRouter>
  )
}

export default App
