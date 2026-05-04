import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  const navLinks = [
    { label: 'Buy & Sell', href: '/explore' },
    { label: 'Explore', href: '/explore' },
    { label: 'Learn', href: '/' },
  ]

  return (
    <nav className="glass sticky top-0 z-50 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-display font-bold text-xl">
            <div className="w-8 h-8 bg-cb-blue rounded-full flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
              </svg>
            </div>
            Coinbase
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <Link
                key={link.label}
                to={link.href}
                className={`text-sm font-medium transition-colors hover:text-white ${
                  location.pathname === link.href ? 'text-white' : 'text-gray-400'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Auth buttons */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link to="/profile" className="text-sm text-gray-300 hover:text-white transition-colors">
                  {user?.name?.split(' ')[0]}
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-sm px-4 py-2 rounded-full border border-white/20 hover:border-white/40 transition-colors"
                >
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link to="/signin" className="text-sm text-gray-300 hover:text-white transition-colors px-4 py-2">
                  Sign in
                </Link>
                <Link
                  to="/signup"
                  className="text-sm px-5 py-2 bg-cb-blue hover:bg-blue-600 rounded-full font-medium transition-colors"
                >
                  Get started
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-gray-400 hover:text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-white/5 space-y-3">
            {navLinks.map(link => (
              <Link
                key={link.label}
                to={link.href}
                className="block text-sm text-gray-400 hover:text-white py-2"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {isAuthenticated ? (
              <>
                <Link to="/profile" className="block text-sm text-gray-300 py-2" onClick={() => setMobileOpen(false)}>
                  Profile
                </Link>
                <button onClick={handleLogout} className="block text-sm text-gray-400 py-2">
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link to="/signin" className="block text-sm text-gray-400 py-2" onClick={() => setMobileOpen(false)}>
                  Sign in
                </Link>
                <Link to="/signup" className="block text-sm text-cb-blue py-2" onClick={() => setMobileOpen(false)}>
                  Get started
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
