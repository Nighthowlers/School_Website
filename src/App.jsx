import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import TopBar from './components/layout/TopBar'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'

// Import routing pages
import Home from './pages/Home'
import About from './pages/About'
import Academics from './pages/Academics'
import Admissions from './pages/Admissions'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'

/**
 * Main Application Component
 * Initializes the client-side router, sets up the persistent layouts (TopBar, Header, Footer),
 * and routes paths semantic page templates.
 */
function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-alabaster font-sans antialiased text-charcoal">
        <TopBar />
        <Header />
        
        {/* Main Content Area */}
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/academics" element={<Academics />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
