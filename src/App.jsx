// src/App.jsx
import './index.css'
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom'

// Layout
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

// Pages / Sections
import Home from './pages/Home'
import Features from './components/sections/Features'
import Games from './components/sections/Games'
import Tournaments from './components/sections/Tournaments'
import Streamers from './components/sections/Streamers'
import Contact from './components/sections/Contact'
import Help from './pages/Help'
import Community from './pages/Community'
import Status from './pages/Status'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'
import CookiePolicy from './pages/CookiePolicy'
import Sitemap from './pages/Sitemap'
import SignIn from './pages/SignIn'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import Settings from './pages/Settings'
import PublicProfile from './pages/PublicProfile'

// UI Components
import CustomCursor from './components/ui/CustomCursor'
import ScrollProgress from './components/ui/ScrollProgress'
import ScrollToTop from './components/ui/ScrollToTop'

// Main Layout Component for pages that need Navbar and Footer
const MainLayout = () => {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-white flex flex-col">
        <ScrollToTop />
        <CustomCursor />
        <ScrollProgress />
        
        <Routes>
          {/* Routes with Navbar and Footer */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/features" element={<Features />} />
            <Route path="/games" element={<Games />} />
            <Route path="/tournaments" element={<Tournaments />} />
            <Route path="/streamers" element={<Streamers />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* Public User Profile Route */}
            <Route path="/u/:username" element={<PublicProfile />} />
            
            {/* Authenticated Routes */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />

            <Route path="/help" element={<Help />} />
            <Route path="/community" element={<Community />} />
            <Route path="/status" element={<Status />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/cookies" element={<CookiePolicy />} />
            <Route path="/sitemap" element={<Sitemap />} />
          </Route>

          {/* Standalone Route without Navbar and Footer */}
          <Route path="/signin" element={<SignIn />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App