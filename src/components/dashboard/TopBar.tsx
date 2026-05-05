import { Bell, Search, ChevronDown, Menu } from 'lucide-react'
import { useState } from 'react'

interface TopBarProps {
  onMenuClick?: () => void
}

export default function TopBar({ onMenuClick }: TopBarProps) {
  const [showUserMenu, setShowUserMenu] = useState(false)

  return (
    <header className="h-16 bg-card border-b border-line flex items-center justify-between px-4 sm:px-6 shrink-0">

      {/* Left — Mobile menu button + Search */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Mobile menu button - only visible on mobile */}
        <button
          onClick={onMenuClick}
          className="md:hidden w-8 h-8 rounded-lg border border-line bg-page flex items-center justify-center hover:border-line-dark transition-colors cursor-pointer"
        >
          <Menu size={16} className="text-ink-muted" />
        </button>

        {/* Search - hidden on mobile, visible on tablet/desktop */}
        <div className="hidden sm:flex items-center gap-2 bg-page border border-line rounded-xl px-3 sm:px-4 py-2 w-48 sm:w-64">
          <Search size={14} className="text-ink-faint" />
          <input
            type="text"
            placeholder="Search transactions..."
            className="bg-transparent text-xs sm:text-sm text-ink placeholder:text-ink-faint outline-none w-full"
          />
        </div>
      </div>

      {/* Right — Actions */}
      <div className="flex items-center gap-2 sm:gap-3">

        {/* Mobile search button - only visible on mobile */}
        <button className="sm:hidden relative w-8 h-8 rounded-xl border border-line bg-page flex items-center justify-center hover:border-line-dark transition-colors cursor-pointer">
          <Search size={14} className="text-ink-muted" />
        </button>

        {/* Notification bell */}
        <button className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl border border-line bg-page flex items-center justify-center hover:border-line-dark transition-colors cursor-pointer">
          <Bell size={14} className="text-ink-muted sm:text-inherit" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-down rounded-full" />
        </button>

        {/* User avatar dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-1 sm:gap-2.5 bg-page border border-line rounded-xl px-2 sm:px-3 py-1.5 cursor-pointer hover:border-line-dark transition-colors"
          >
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-brand-light flex items-center justify-center">
              <span className="text-[10px] sm:text-xs font-black text-brand">MM</span>
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="text-xs font-bold text-ink leading-tight">Mary Msen</span>
              <span className="text-[10px] text-ink-faint leading-tight">Verified</span>
            </div>
            <ChevronDown size={11} className="text-ink-faint sm:text-inherit" />
          </button>

          {/* Dropdown menu */}
          {showUserMenu && (
            <>
              <div
                className="fixed inset-0 z-30"
                onClick={() => setShowUserMenu(false)}
              />
              <div className="absolute right-0 mt-2 w-48 bg-card border border-line rounded-xl shadow-lg z-40 overflow-hidden">
                <button className="w-full text-left px-4 py-2 text-sm text-ink hover:bg-card-alt transition-colors">
                  Profile
                </button>
                <button className="w-full text-left px-4 py-2 text-sm text-ink hover:bg-card-alt transition-colors">
                  Account Settings
                </button>
                <button className="w-full text-left px-4 py-2 text-sm text-down hover:bg-down-light transition-colors border-t border-line">
                  Sign Out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  )
}