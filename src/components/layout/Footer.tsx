import { Shield } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const footerLinks = {
  Platform: [
    { label: 'Buy Bitcoin', href: '#trade' },
    { label: 'Sell Bitcoin', href: '#trade' },
    { label: 'Swap BTC / USDT', href: '#trade' },
    { label: 'Markets', href: '#markets' },
  ],
  Company: [
    { label: 'About Us', href: '#about' },
    { label: 'Security', href: '#security' },
    { label: 'Blog', href: '#' },
    { label: 'Careers', href: '#' },
  ],
  Support: [
    { label: 'Help Center', href: '#' },
    { label: 'Contact Us', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Privacy Policy', href: '#' },
  ],
}

const year = new Date().getFullYear()

function AppleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  )
}

function GooglePlayIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3.18 23.76c.3.17.64.24.99.2L14.29 12 10.65 8.36 3.18 23.76zm17.1-12.39a1.57 1.57 0 0 0 0-2.74l-2.83-1.63-3.37 3.37 3.37 3.37 2.83-1.37zM3.54.29a1.57 1.57 0 0 0-.36 1.08v21.26c0 .4.13.76.36 1.04l.06.06L13.72 12v-.24L3.6.23l-.06.06zm7.11 11.95L3.54 23.63c.05.04.1.07.16.1L14.06 12.8l-3.41-2.56z" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="bg-card border-t border-line mt-20">
      <div className="max-w-6xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-12">

          {/* Brand Column */}
          <div className="md:col-span-2 flex flex-col gap-6">
            <NavLink to="/" className="no-underline flex items-center gap-2 w-fit">
              <div className="max-w-30 w-28 h-auto flex items-center justify-center">
                <img src="/logo-dark.jpeg" alt="Inqoins Logo" className='w-full object-contain' />
              </div>
            </NavLink>

            <p className="text-sm text-ink-muted leading-relaxed max-w-xs">
              Africa's premier platform for buying, selling, and exchanging Bitcoin and USDT across 6 countries.
            </p>
            {/* Bitgo Badge */}
            <div className="flex gap-1.5">
              <Shield size={12} className="text-blue-600" />
              <span className="text-xs font-medium text-blue-700">BitGo Secure</span>
            </div>
          </div>

          {/* Link Groups */}
          <div className="md:col-span-3 grid grid-cols-3 gap-8">
            {Object.entries(footerLinks).map(([group, links]) => (
              <div key={group} className="flex flex-col gap-4">
                <p className="text-xs font-bold text-ink-faint uppercase tracking-widest">
                  {group}
                </p>
                <ul className="flex flex-col gap-3 list-none p-0 m-0">
                  {links.map((link) => (
                    <li key={link.label}>
                      <NavLink
                        to={link.href}
                        className="no-underline text-sm text-ink-muted hover:text-brand transition-colors duration-200"
                      >
                        {link.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* App Download Strip */}
        <div className="px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-bold text-ink">Trade on the go</p>
            <p className="text-xs text-ink-muted mt-1">
              Download the Inqoins app for iOS and Android
            </p>
          </div>
          <div className="flex items-center gap-3">

            {/* App Store Button */}
            <NavLink
              to="#"
              className="no-underline flex items-center gap-2 bg-ink text-card text-xs font-semibold px-4 py-2.5 rounded-xl hover:opacity-90 transition-opacity"
            >
              <AppleIcon />
              <div className="flex flex-col leading-tight">
                <span className="text-[10px] opacity-70">Download on the</span>
                <span className="text-sm font-bold">App Store</span>
              </div>
            </NavLink>

            {/* Google Play Button */}
            <NavLink
              to="#"
              className="no-underline flex items-center gap-2 bg-ink text-card text-xs font-semibold px-4 py-2.5 rounded-xl hover:opacity-90 transition-opacity"
            >
              <GooglePlayIcon />
              <div className="flex flex-col leading-tight">
                <span className="text-[10px] opacity-70">Get it on</span>
                <span className="text-sm font-bold">Google Play</span>
              </div>
            </NavLink>

          </div>
        </div>

        {/* Bottom Row */}
        <div className="border-t border-line pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-ink-faint">
            {year} Inqoins. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-up animate-pulse" />
            <span className="text-xs text-ink-muted">All systems operational</span>
          </div>
        </div>

      </div>
    </footer>
  )
}