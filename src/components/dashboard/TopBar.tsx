import { Bell, Search, ChevronDown } from 'lucide-react'

export default function TopBar() {
  return (
    <header className="h-16 bg-card border-b border-line flex items-center justify-between px-6 shrink-0">

      {/* Left — Page title area / Search */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 bg-page border border-line rounded-xl px-4 py-2 w-64">
          <Search size={15} className="text-ink-faint" />
          <input
            type="text"
            placeholder="Search transactions..."
            className="bg-transparent text-sm text-ink placeholder:text-ink-faint outline-none w-full"
          />
        </div>
      </div>

      {/* Right — Actions */}
      <div className="flex items-center gap-3">

        {/* Notification bell */}
        <button className="relative w-9 h-9 rounded-xl border border-line bg-page flex items-center justify-center hover:border-line-dark transition-colors cursor-pointer">
          <Bell size={16} className="text-ink-muted" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-down rounded-full" />
        </button>

        {/* User avatar */}
        <div className="flex items-center gap-2.5 bg-page border border-line rounded-xl px-3 py-1.5 cursor-pointer hover:border-line-dark transition-colors">
          <div className="w-7 h-7 rounded-lg bg-brand-light flex items-center justify-center">
            <span className="text-xs font-black text-brand">JD</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold text-ink leading-tight">John Doe</span>
            <span className="text-[10px] text-ink-faint leading-tight">Verified</span>
          </div>
          <ChevronDown size={13} className="text-ink-faint" />
        </div>

      </div>
    </header>
  )
}