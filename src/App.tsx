import { useState, useCallback } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Agenda from './components/Agenda'
import CultureQuest from './components/CultureQuest'
import Gallery from './components/Gallery'
import Location from './components/Location'
import Register from './components/Register'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import Preloader from './components/Preloader'
import RegisterCTA from './components/RegisterCTA'
import CustomCursor from './components/CustomCursor'

export default function App() {
  const [ready, setReady] = useState(false)
  const handlePreloaderComplete = useCallback(() => setReady(true), [])

  return (
    <>
      {!ready && <Preloader onComplete={handlePreloaderComplete} />}
      <div className={ready ? 'opacity-100' : 'opacity-0'}>
        <Navbar />
        <main className="pb-24 md:pb-0">
          <Hero />
          <About />
          <Agenda />
          <CultureQuest />
          <Gallery />
          <Location />
          <Register />
        </main>
        <Footer />
        <BackToTop />
        <RegisterCTA />
        <CustomCursor />
      </div>
    </>
  )
}
