import { useState, useEffect } from 'react'
import logoImg from '../logo.jpg'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-md py-2' : 'bg-white/95 md:bg-transparent py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <img 
              src={logoImg} 
              alt="MAMI Fried Chicken Logo" 
              className="h-12 w-12 rounded-full border-2 border-primary object-cover transition-transform duration-300 group-hover:rotate-12"
            />
            <span className="font-bold text-xl tracking-wider text-neutral-dark flex flex-col">
              <span className="text-secondary leading-none">MAMMIE</span>
              <span className="text-xs text-neutral-dark/70 tracking-widest leading-none">FRIED CHICKEN</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 font-semibold text-neutral-dark">
            <a href="#menu-popular" className="hover:text-secondary transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-secondary hover:after:w-full after:transition-all">Menu Popular</a>
            <a href="#tentang-kami" className="hover:text-secondary transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-secondary hover:after:w-full after:transition-all">Tentang Kami</a>
            <a href="#cawangan-kami" className="hover:text-secondary transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-secondary hover:after:w-full after:transition-all">Cawangan Kami</a>
            <a href="#hubungi-kami" className="hover:text-secondary transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-secondary hover:after:w-full after:transition-all">Hubungi Kami</a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <a 
              href="#hubungi-kami" 
              className="bg-secondary text-white font-bold px-6 py-2.5 rounded-full hover:bg-secondary-dark shadow-md transition-all duration-300 transform hover:-translate-y-0.5 inline-block"
            >
              Order Sekarang
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="text-neutral-dark hover:text-secondary p-2 focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {!isOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`} id="mobile-menu">
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-100 shadow-lg">
          <a
            href="#menu-popular"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-neutral-dark hover:bg-primary/10 hover:text-secondary transition-colors"
          >
            Menu Popular
          </a>
          <a
            href="#tentang-kami"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-neutral-dark hover:bg-primary/10 hover:text-secondary transition-colors"
          >
            Tentang Kami
          </a>
          <a
            href="#cawangan-kami"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-neutral-dark hover:bg-primary/10 hover:text-secondary transition-colors"
          >
            Cawangan Kami
          </a>
          <a
            href="#hubungi-kami"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-neutral-dark hover:bg-primary/10 hover:text-secondary transition-colors"
          >
            Hubungi Kami
          </a>
          <div className="pt-2 px-3">
            <a
              href="#hubungi-kami"
              onClick={() => setIsOpen(false)}
              className="w-full text-center block bg-secondary text-white font-bold px-4 py-2.5 rounded-full hover:bg-secondary-dark transition-colors"
            >
              Order Sekarang
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
