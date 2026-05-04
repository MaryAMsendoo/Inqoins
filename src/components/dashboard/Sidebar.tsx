import { NavLink, useLocation } from 'react-router-dom'
import {
  ArrowLeftRight,
  LayoutDashboard,
  Wallet,
  History,
  ShieldCheck,
  Settings,
  LogOut,
  ChevronLeft,
  CircleDollarSign,
  X,
} from 'lucide-react'
import { useState, useEffect } from 'react'

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', href: '/dashboard' },
  { icon: ArrowLeftRight, label: 'Trade', href: '/dashboard/trade' },
  { icon: CircleDollarSign, label: 'Rate', href: '/dashboard/rate' },
  { icon: Wallet, label: 'Wallet', href: '/dashboard/wallet' },
  { icon: History, label: 'History', href: '/dashboard/history' },
  { icon: ShieldCheck, label: 'Verification', href: '/dashboard/verification' },
  { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
]

interface SidebarProps {
  mobileOpen?: boolean
  onMobileClose?: () => void
}

export default function Sidebar({ mobileOpen = false, onMobileClose }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()

  // Close mobile sidebar on route change
  useEffect(() => {
    if (mobileOpen && onMobileClose) {
      onMobileClose()
    }
  }, [location])

  // Handle window resize - reset mobile state on large screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && mobileOpen && onMobileClose) {
        onMobileClose()
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [mobileOpen, onMobileClose])

  const sidebarContent = (
    <>
      {/* Logo with close button on mobile */}
      <div className={`flex items-center h-16 border-b border-line px-4 ${collapsed ? 'justify-center' : 'justify-between'}`}>
        {!collapsed && (
          <NavLink to="/" className="no-underline flex items-center gap-2">
            <span className="font-display w-24 h-auto text-lg font-black text-ink">
              <img src="/logo-dark.jpeg" alt="Inqoins Logo" className='w-full' />
            </span>
          </NavLink>
        )}
        {collapsed && (
          <NavLink to="/" className="no-underline">
            <div className="w-8 h-8 flex items-center justify-center">
              <img src="/logo-icon.png" alt="Inqoins Logo" />
            </div>
          </NavLink>
        )}
        {/* Close button on mobile */}
        {mobileOpen && (
          <button
            onClick={onMobileClose}
            className="md:hidden w-8 h-8 rounded-lg border border-line flex items-center justify-center text-ink-muted hover:border-brand hover:text-brand transition-colors cursor-pointer bg-transparent"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Collapse toggle - hidden on mobile */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className={`
          hidden md:flex absolute -right-3 top-[72px] w-6 h-6 bg-card border border-line
          rounded-full items-center justify-center cursor-pointer
          hover:border-brand hover:text-brand transition-colors z-10
          text-ink-muted
        `}
      >
        <ChevronLeft
          size={12}
          className={`transition-transform duration-300 ${collapsed ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Nav Items */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1 overflow-y-auto">
        {navItems.map(({ icon: Icon, label, href }) => {
          const isActive =
            href === '/dashboard'
              ? location.pathname === '/dashboard'
              : location.pathname.startsWith(href)

          return (
            <NavLink
              key={href}
              to={href}
              title={collapsed ? label : undefined}
              className={`
                no-underline flex items-center gap-3 px-3 py-2.5 rounded-xl
                transition-all duration-150 group
                ${isActive
                  ? 'bg-brand text-white'
                  : 'text-ink-muted hover:bg-card-alt hover:text-ink'
                }
                ${collapsed ? 'justify-center' : ''}
              `}
            >
              <Icon size={18} className="shrink-0" />
              {!collapsed && (
                <span className="text-sm font-semibold">{label}</span>
              )}
            </NavLink>
          )
        })}
      </nav>

      {/* Bottom — Logout */}
      <div className="px-3 py-4 border-t border-line">
        <button
          className={`
            w-full flex items-center gap-3 px-3 py-2.5 rounded-xl
            text-ink-muted hover:bg-down-light hover:text-down
            transition-colors cursor-pointer
            ${collapsed ? 'justify-center' : ''}
          `}
        >
          <LogOut size={18} className="shrink-0" />
          {!collapsed && <span className="text-sm font-semibold">Log Out</span>}
        </button>
      </div>
    </>
  )

  // Desktop sidebar (always visible)
  if (!mobileOpen) {
    return (
      <aside
        className={`
          hidden md:flex flex-col bg-card border-r border-line
          transition-all duration-300 ease-in-out shrink-0 h-screen sticky top-0
          ${collapsed ? 'w-[72px]' : 'w-[240px]'}
        `}
      >
        {sidebarContent}
      </aside>
    )
  }

  // Mobile sidebar (drawer)
  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-40 md:hidden"
        onClick={onMobileClose}
      />
      {/* Drawer */}
      <aside
        className={`
          fixed md:hidden flex flex-col bg-card border-r border-line
          transition-all duration-300 ease-in-out z-50
          ${collapsed ? 'w-[72px]' : 'w-[240px]'}
          left-0 top-0 bottom-0
        `}
      >
        {sidebarContent}
      </aside>
    </>
  )
}