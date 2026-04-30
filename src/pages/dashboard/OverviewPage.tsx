import { useState, useMemo } from 'react'
import { ArrowUpRight, BarChart3, CreditCard, ShieldCheck, Sparkles, Wallet, TrendingUp, TrendingDown, Activity, DollarSign, Users, Target } from 'lucide-react'
import { useDashboard } from '@/hooks/dashboard'
import { useNavigate } from 'react-router-dom'

const quickActions = [
  { label: 'Buy Crypto', icon: CreditCard, color: 'bg-brand/10 text-brand', action: 'trade' },
  { label: 'Sell Crypto', icon: ArrowUpRight, color: 'bg-down/10 text-down', action: 'trade' },
  { label: 'Swap Assets', icon: Sparkles, color: 'bg-brand/10 text-brand', action: 'trade' },
  { label: 'Invoice', icon: Wallet, color: 'bg-brand/10 text-brand', action: 'wallet' },
]

export default function OverviewPage() {
  const navigate = useNavigate()
  const { balances, transactions, markets, isLoading, markNotificationRead } = useDashboard()
  const [selectedPeriod, setSelectedPeriod] = useState<'24h' | '7d' | '30d'>('24h')

  const totalBalance = useMemo(() => {
    return balances.reduce((sum, balance) => sum + balance.value, 0)
  }, [balances])

  const recentActivity = useMemo(() => {
    return transactions.slice(0, 3).map(tx => ({
      title: `${tx.type.charAt(0).toUpperCase() + tx.type.slice(1)} ${tx.asset}`,
      amount: `${tx.currency === 'NGN' ? '₦' : '$'}${tx.value.toLocaleString()}`,
      status: tx.status,
      date: new Date(tx.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    }))
  }, [transactions])

  const handleQuickAction = (action: string) => {
    if (action === 'trade') {
      navigate('/dashboard/trade')
    } else if (action === 'wallet') {
      navigate('/dashboard/wallet')
    }
  }

  const stats = [
    {
      label: 'Total Balance',
      value: `₦${totalBalance.toLocaleString()}`,
      change: '+2.4%',
      trend: 'up' as const,
      icon: Wallet
    },
    {
      label: 'Trading Volume',
      value: '₦3.2M',
      change: '+15.3%',
      trend: 'up' as const,
      icon: Activity
    },
    {
      label: 'Active Users',
      value: '82%',
      change: '+5.2%',
      trend: 'up' as const,
      icon: Users
    },
    {
      label: 'Success Rate',
      value: '99.9%',
      change: '+0.1%',
      trend: 'up' as const,
      icon: Target
    }
  ]

  return (
    <div className="p-6 lg:p-8 space-y-6">
      <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-5">
          <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Dashboard</span>
            <h1 className="text-3xl font-bold text-ink">Welcome back, John</h1>
            <p className="text-sm text-ink-muted max-w-2xl">
              Trade, swap and manage your crypto funds with instant local settlement and business-grade workflows.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <div key={stat.label} className="rounded-3xl border border-line bg-card p-5 hover:shadow-sm transition-shadow">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs uppercase tracking-[0.3em] text-ink-faint">{stat.label}</span>
                    <Icon size={18} className="text-brand" />
                  </div>
                  <p className="text-3xl font-bold text-ink mb-2">{stat.value}</p>
                  <div className={`flex items-center gap-1 text-sm ${stat.trend === 'up' ? 'text-up' : 'text-down'}`}>
                    {stat.trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                    <span>{stat.change}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* API Section */}
        <div className="space-y-4 rounded-3xl border border-line bg-card p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-ink-faint">Business API</p>
              <h2 className="mt-3 text-2xl font-bold text-ink">Crypto payments for teams</h2>
            </div>
            <div className="rounded-3xl bg-brand-light p-3 text-brand">
              <Sparkles size={20} />
            </div>
          </div>
          <p className="text-sm text-ink-muted">
            Integrate a merchant-grade stablecoin and payment API in minutes, with instant settlement for sales, invoices, and OTC trades.
          </p>
          <div className="grid gap-3">
            <div className="rounded-2xl bg-page p-4">
              <p className="text-sm text-ink-faint">API uptime</p>
              <p className="mt-2 text-lg font-semibold text-ink">99.9%</p>
            </div>
            <div className="rounded-2xl bg-page p-4">
              <p className="text-sm text-ink-faint">Transaction speed</p>
              <p className="mt-2 text-lg font-semibold text-ink">Instants</p>
            </div>
          </div>
          <button className="w-full rounded-2xl bg-brand text-white py-3 text-sm font-semibold hover:bg-brand-hover transition-colors">
            View API Docs
          </button>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        {/* Quick Actions */}
        <div className="space-y-5 rounded-3xl border border-line bg-card p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-ink">Quick actions</h2>
              <p className="text-sm text-ink-muted">Move funds faster with the tools you use most.</p>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {quickActions.map((action) => {
              const Icon = action.icon
              return (
                <button
                  key={action.label}
                  onClick={() => handleQuickAction(action.action)}
                  className={`rounded-3xl border border-line bg-page p-4 text-left transition hover:border-brand/30 hover:shadow-sm ${action.color}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-white/90 p-2 shadow-sm">
                      <Icon size={18} />
                    </div>
                    <span className="font-semibold text-ink">{action.label}</span>
                  </div>
                  <p className="mt-3 text-sm text-ink-faint">Fast, secure payments and swaps across supported markets.</p>
                </button>
              )
            })}
          </div>
        </div>

        {/* Market Watch */}
        <div className="space-y-4 rounded-3xl border border-line bg-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-ink">Market watch</h2>
              <p className="text-sm text-ink-muted">Live pricing for top African crypto markets.</p>
            </div>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value as any)}
              className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand border-none outline-none"
            >
              <option value="24h">24H</option>
              <option value="7d">7D</option>
              <option value="30d">30D</option>
            </select>
          </div>
          <div className="grid gap-3">
            {markets.slice(0, 4).map((coin) => (
              <div key={coin.symbol} className="rounded-3xl border border-line bg-page p-4 flex items-center justify-between gap-4 hover:border-brand/30 transition-colors">
                <div className="flex items-center gap-3">
                  <img src={coin.icon} alt={coin.symbol} className="w-8 h-8 rounded-full" />
                  <div>
                    <div className="text-sm font-semibold text-ink">{coin.name}</div>
                    <div className="text-xs text-ink-muted">{coin.symbol}</div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-base font-bold text-ink">₦{coin.price.toLocaleString()}</p>
                  <p className={`text-xs font-semibold ${coin.change24h >= 0 ? 'text-up' : 'text-down'}`}>
                    {coin.change24h >= 0 ? '+' : ''}{coin.change24h.toFixed(1)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="rounded-3xl border border-line bg-card p-6">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-line">
          <div>
            <h2 className="text-xl font-bold text-ink">Recent activity</h2>
            <p className="text-sm text-ink-muted">Track your latest crypto transactions in one view.</p>
          </div>
          <button
            onClick={() => navigate('/dashboard/history')}
            className="rounded-3xl border border-line px-4 py-2 text-sm text-ink transition hover:bg-page"
          >
            View all
          </button>
        </div>
        <div className="mt-5 grid gap-3">
          {recentActivity.map((item, index) => (
            <div key={index} className="rounded-3xl border border-line bg-page p-4 flex items-center justify-between gap-4 hover:border-brand/30 transition-colors">
              <div>
                <p className="font-semibold text-ink">{item.title}</p>
                <p className="text-sm text-ink-muted">{item.date}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-ink">{item.amount}</p>
                <p className={`text-sm ${item.status === 'completed' ? 'text-up' : 'text-down'}`}>{item.status}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
