import Header from './assets/components/Header'
import Hero from './assets/components/Hero'
import About from './assets/components/About'
import Branch from './assets/components/Branch'
import Contact from './assets/components/Contact'
import Footer from './assets/components/Footer'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-white text-neutral-dark selection:bg-primary selection:text-secondary-dark antialiased">
      {/* Sticky Header Navigation */}
      <Header />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <About />
        <Branch />
        <Contact />
      </main>

      {/* Full Width Footer & Floating Widget */}
      <Footer />
    </div>
  )
}

export default App
