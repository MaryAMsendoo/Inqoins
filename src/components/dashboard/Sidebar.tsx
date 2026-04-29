import { NavLink, useLocation } from 'react-router-dom'
import {
  ArrowLeftRight,
  LayoutDashboard,
  Wallet,
  History,
  ShieldCheck,
  Settings,
  LogOut,
  Bitcoin,
  ChevronLeft,
} from 'lucide-react'
import { useState } from 'react'

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', href: '/dashboard' },
  { icon: ArrowLeftRight, label: 'Trade', href: '/dashboard/trade' },
  { icon: Wallet, label: 'Wallet', href: '/dashboard/wallet' },
  { icon: History, label: 'History', href: '/dashboard/history' },
  { icon: ShieldCheck, label: 'Verification', href: '/dashboard/verification' },
  { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()

  return (
    <aside
      className={`
        relative flex flex-col bg-card border-r border-line
        transition-all duration-300 ease-in-out shrink-0
        ${collapsed ? 'w-[72px]' : 'w-[240px]'}
      `}
    >
      {/* Logo */}
      <div className={`flex items-center h-16 border-b border-line px-4 ${collapsed ? 'justify-center' : 'justify-between'}`}>
        {!collapsed && (
          <NavLink to="/" className="no-underline flex items-center gap-2">
            <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center shrink-0">
              <Bitcoin size={16} color="white" />
            </div>
            <span className="font-display text-lg font-black text-ink">
              Inq<span className="text-brand">oins</span>
            </span>
          </NavLink>
        )}
        {collapsed && (
          <NavLink to="/" className="no-underline">
            <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center">
              <Bitcoin size={16} color="white" />
            </div>
          </NavLink>
        )}
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className={`
          absolute -right-3 top-[72px] w-6 h-6 bg-card border border-line
          rounded-full flex items-center justify-center cursor-pointer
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
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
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
    </aside>
  )
}