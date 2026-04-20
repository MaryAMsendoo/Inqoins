import { useState, useEffect, useRef } from 'react'
import { Menu, X, ChevronDown, Shield } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { countries } from '@/data/mock'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isCountryOpen, setIsCountryOpen] = useState(false)
  const [selectedCountry, setSelectedCountry] = useState(countries[0])
  const countryDropdownRef = useRef<HTMLDivElement>(null)
  const location = useLocation()

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false)
    setIsCountryOpen(false)
  }, [location])

  // Close country dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (countryDropdownRef.current && !countryDropdownRef.current.contains(event.target as Node)) {
        setIsCountryOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-line shadow-sm">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2 rounded-lg">
          <div className="w-full h-8 flex items-center justify-center">
            <img src="/logo.png" alt="Inqoins Logo" className='w-full' />
          </div>
        </NavLink>

        {/* Desktop Navigation - HARDCODED */}
        <ul className="hidden md:flex items-center gap-8 list-none m-0 p-0">
          {/* HOME Link - Hardcoded */}
          <li>
            <NavLink to="/" className="group relative inline-block py-2 text-sm font-medium transition-colors duration-200 focus:outline-none">
              {({ isActive }) => (
                <span className={`${isActive ? 'text-brand font-bold' : 'text-ink-muted group-hover:text-brand'}`}>
                  Home
                  <span className={`absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-purple-900 to-blue-600 rounded-full transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
                </span>
              )}
            </NavLink>
          </li>

          {/* TRADE Link - Hardcoded */}
          <li>
            <NavLink to="/trade" className="group relative inline-block py-2 text-sm font-medium transition-colors duration-200 focus:outline-none">
              {({ isActive }) => (
                <span className={`${isActive ? 'text-brand font-bold' : 'text-ink-muted group-hover:text-brand'}`}>
                  Trade
                  <span className={`absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-purple-900 to-blue-600 rounded-full transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
                </span>
              )}
            </NavLink>
          </li>

          {/* MARKETS Link - Hardcoded */}
          <li>
            <NavLink to="/markets" className="group relative inline-block py-2 text-sm font-medium transition-colors duration-200 focus:outline-none">
              {({ isActive }) => (
                <span className={`${isActive ? 'text-brand font-bold' : 'text-ink-muted group-hover:text-brand'}`}>
                  Markets
                  <span className={`absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-purple-900 to-blue-600 rounded-full transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
                </span>
              )}
            </NavLink>
          </li>

          {/* SECURITY Link - Hardcoded */}
          <li>
            <NavLink to="/security" className="group relative inline-block py-2 text-sm font-medium transition-colors duration-200 focus:outline-none">
              {({ isActive }) => (
                <span className={`${isActive ? 'text-brand font-bold' : 'text-ink-muted group-hover:text-brand'}`}>
                  Security
                  <span className={`absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-purple-900 to-blue-600 rounded-full transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
                </span>
              )}
            </NavLink>
          </li>

          {/* ABOUT Link - Hardcoded */}
          <li>
            <NavLink to="/about" className="group relative inline-block py-2 text-sm font-medium transition-colors duration-200 focus:outline-none">
              {({ isActive }) => (
                <span className={`${isActive ? 'text-brand font-bold' : 'text-ink-muted group-hover:text-brand'}`}>
                  About
                  <span className={`absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-purple-900 to-blue-600 rounded-full transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
                </span>
              )}
            </NavLink>
          </li>
        </ul>

        {/* Desktop Right Section */}
        <div className="hidden md:flex items-center gap-4">
          
          {/* Country Selector */}
          <div className="relative" ref={countryDropdownRef}>
            <button
              onClick={() => setIsCountryOpen(!isCountryOpen)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg border border-line hover:border-brand transition-colors focus:outline-none focus:border-brand"
              aria-label="Select country"
            >
              <img 
                src={`https://flagcdn.com/w40/${selectedCountry.code.toLowerCase()}.png`}
                alt={selectedCountry.name}
                className="w-5 h-4 rounded-sm object-cover"
              />
              <span className="text-sm font-medium text-ink">{selectedCountry.currency.split(' · ')[0]}</span>
              <ChevronDown size={14} className={`text-ink-muted transition-transform ${isCountryOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Country Dropdown */}
            {isCountryOpen && (
              <div className="absolute top-full right-0 mt-2 w-72 bg-card border border-line rounded-xl shadow-lg overflow-hidden z-50">
                <div className="p-2 max-h-80 overflow-y-auto">
                  <div className="grid grid-cols-1 gap-1">
                    {countries.map((country) => (
                      <button
                        key={country.code}
                        onClick={() => {
                          setSelectedCountry(country)
                          setIsCountryOpen(false)
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-left hover:bg-brand-light focus:outline-none focus:bg-brand-light ${
                          selectedCountry.code === country.code ? 'bg-brand-light border-l-2 border-brand' : ''
                        }`}
                      >
                        <img 
                          src={`https://flagcdn.com/w40/${country.code.toLowerCase()}.png`}
                          alt={country.name}
                          className="w-6 h-4 rounded-sm object-cover"
                        />
                        <div className="flex flex-col flex-1">
                          <span className="text-sm font-semibold text-ink">{country.name}</span>
                          <span className="text-xs text-ink-muted">{country.currency}</span>
                        </div>
                        {selectedCountry.code === country.code && (
                          <svg className="w-4 h-4 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          

          {/* LOGIN Button - Hardcoded with working hover/focus */}
          <NavLink to="/login" className="group relative inline-block focus:outline-none">
            <span className="text-sm font-semibold text-ink group-hover:text-brand transition-colors duration-200 px-4 py-2 inline-block">
              Log In
              <span className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-purple-900 to-blue-600 rounded-full transition-all duration-300 w-0 group-hover:w-full"></span>
            </span>
          </NavLink>
          
          {/* SIGN UP Button */}
          <NavLink
            to="/signup"
            className="text-sm font-bold text-white bg-brand hover:bg-brand-hover px-6 py-2.5 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand"
          >
            Get Started
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="md:hidden p-2 rounded-lg border border-line cursor-pointer bg-card-alt focus:outline-none focus:border-brand"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div 
          id="mobile-menu"
          className="md:hidden bg-card border-t border-line px-6 py-5 flex flex-col gap-3"
          role="dialog"
          aria-label="Mobile navigation menu"
        >
          {/* Mobile Country Selector */}
          <div className="mb-4">
            
            <div className="grid grid-cols-2 gap-2">
              {countries.map((country) => (
                <button
                  key={country.code}
                  onClick={() => {
                    setSelectedCountry(country)
                    setIsCountryOpen(false)
                  }}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border transition-all duration-200 focus:outline-none focus:border-brand ${
                    selectedCountry.code === country.code 
                      ? 'border-brand bg-brand-light' 
                      : 'border-line hover:border-brand'
                  }`}
                >
                  <img 
                    src={`https://flagcdn.com/w40/${country.code.toLowerCase()}.png`}
                    alt={country.name}
                    className="w-5 h-3.5 rounded-sm object-cover"
                  />
                  <span className="text-xs font-medium text-ink">{country.currency.split(' · ')[0]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Navigation Links - Hardcoded */}
          <NavLink to="/" onClick={() => setIsOpen(false)} className="group relative block focus:outline-none">
            <span className={`block text-sm font-medium py-3 border-b border-line ${location.pathname === '/' ? 'text-brand font-bold' : 'text-ink-muted group-hover:text-brand'}`}>
              Home
              <span className={`absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-purple-900 to-blue-600 rounded-full transition-all duration-300 ${
                location.pathname === '/' ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </span>
          </NavLink>

          <NavLink to="/trade" onClick={() => setIsOpen(false)} className="group relative block focus:outline-none">
            <span className={`block text-sm font-medium py-3 border-b border-line ${location.pathname === '/trade' ? 'text-brand font-bold' : 'text-ink-muted group-hover:text-brand'}`}>
              Trade
              <span className={`absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-purple-900 to-blue-600 rounded-full transition-all duration-300 ${
                location.pathname === '/trade' ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </span>
          </NavLink>

          <NavLink to="/markets" onClick={() => setIsOpen(false)} className="group relative block focus:outline-none">
            <span className={`block text-sm font-medium py-3 border-b border-line ${location.pathname === '/markets' ? 'text-brand font-bold' : 'text-ink-muted group-hover:text-brand'}`}>
              Markets
              <span className={`absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-purple-900 to-blue-600 rounded-full transition-all duration-300 ${
                location.pathname === '/markets' ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </span>
          </NavLink>

          <NavLink to="/security" onClick={() => setIsOpen(false)} className="group relative block focus:outline-none">
            <span className={`block text-sm font-medium py-3 border-b border-line ${location.pathname === '/security' ? 'text-brand font-bold' : 'text-ink-muted group-hover:text-brand'}`}>
              Security
              <span className={`absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-purple-900 to-blue-600 rounded-full transition-all duration-300 ${
                location.pathname === '/security' ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </span>
          </NavLink>

          <NavLink to="/about" onClick={() => setIsOpen(false)} className="group relative block focus:outline-none">
            <span className={`block text-sm font-medium py-3 border-b border-line ${location.pathname === '/about' ? 'text-brand font-bold' : 'text-ink-muted group-hover:text-brand'}`}>
              About
              <span className={`absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-purple-900 to-blue-600 rounded-full transition-all duration-300 ${
                location.pathname === '/about' ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </span>
          </NavLink>
          
          {/* Mobile Auth Buttons */}
          <div className="flex flex-col gap-3 pt-4">
            <NavLink to="/login" onClick={() => setIsOpen(false)} className="group relative block focus:outline-none">
              <span className="block text-center text-sm font-semibold border border-line rounded-lg py-3 hover:border-brand hover:text-brand transition-all">
                Log In
                <span className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-purple-900 to-blue-600 rounded-full transition-all duration-300 w-0 group-hover:w-full"></span>
              </span>
            </NavLink>
            <NavLink
              to="/signup"
              onClick={() => setIsOpen(false)}
              className="text-center text-sm font-bold text-white bg-brand hover:bg-brand-hover rounded-lg py-3 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand"
            >
              Get Started
            </NavLink>
          </div>

          
        </div>
      )}
    </header>
  )
}