import { useState } from 'react'
import {
  ArrowUpRight,
  ArrowDownLeft,
  ArrowLeftRight,
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  Eye,
  EyeOff,
  ChevronRight,
  Copy,
  CheckCircle,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { CRYPTO_OPTIONS, CURRENCY_OPTIONS, MOCK_WALLET, MOCK_FIAT_BALANCES } from '@/data/mock'
import HeroBanner from '@/components/dashboard/HeroBanner'

const recentTransactions = [
  {
    id: '1',
    type: 'buy',
    asset: 'BTC',
    logo: 'https://assets.coingecko.com/coins/images/1/small/bitcoin.png',
    amount: '0.00298',
    value: '₦50,000',
    status: 'completed',
    date: 'Today, 10:24 AM',
  },
  {
    id: '2',
    type: 'sell',
    asset: 'USDT',
    logo: 'https://assets.coingecko.com/coins/images/325/small/Tether.png',
    amount: '100',
    value: '₦158,800',
    status: 'completed',
    date: 'Yesterday, 3:45 PM',
  },
  {
    id: '3',
    type: 'swap',
    asset: 'BTC → USDT',
    logo: 'https://assets.coingecko.com/coins/images/1/small/bitcoin.png',
    amount: '0.001',
    value: '$105.32',
    status: 'completed',
    date: 'Apr 27, 9:10 AM',
  },
  {
    id: '4',
    type: 'buy',
    asset: 'USDT',
    logo: 'https://assets.coingecko.com/coins/images/325/small/Tether.png',
    amount: '200',
    value: '₦317,600',
    status: 'pending',
    date: 'Apr 26, 2:30 PM',
  },
]

const quickActions = [
  { label: 'Buy', icon: ArrowDownLeft, href: '/dashboard/trade', color: 'text-up', bg: 'bg-up-light' },
  { label: 'Sell', icon: ArrowUpRight, href: '/dashboard/trade', color: 'text-down', bg: 'bg-down-light' },
  { label: 'Swap', icon: ArrowLeftRight, href: '/dashboard/trade', color: 'text-brand', bg: 'bg-brand-light' },
]

const statusStyles: Record<string, string> = {
  completed: 'text-up bg-up-light',
  pending: 'text-warning bg-warning-light',
  failed: 'text-down bg-down-light',
  processing: 'text-brand bg-brand-light',
}

const typeIcon: Record<string, React.ReactNode> = {
  buy: <ArrowDownLeft size={14} />,
  sell: <ArrowUpRight size={14} />,
  swap: <ArrowLeftRight size={14} />,
}

const typeColor: Record<string, string> = {
  buy: 'text-up bg-up-light',
  sell: 'text-down bg-down-light',
  swap: 'text-brand bg-brand-light',
}

export default function OverviewPage() {
  const [hideBalance, setHideBalance] = useState(false)
  const [copied, setCopied] = useState(false)
  const selectedCurrency = CURRENCY_OPTIONS[0]
  const fiatBalance = MOCK_FIAT_BALANCES[selectedCurrency.code]

  const btcPrice = CRYPTO_OPTIONS[0].price_ngn
  const usdtPrice = CRYPTO_OPTIONS[1].price_ngn

  const btcValue = MOCK_WALLET.BTC * btcPrice
  const usdtValue = MOCK_WALLET.USDT * usdtPrice
  const totalValue = btcValue + usdtValue + fiatBalance

  const walletAddress = 'bc1qxy2kgdygjrsqtzq2n0yrf249'

  const copyAddress = async () => {
    await navigator.clipboard.writeText(walletAddress)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="px-4 py-5 sm:p-6 max-w-6xl mx-auto">

      {/* Header */}
      <div className="flex items-center justify-between mb-6 sm:mb-8">
        <div>
          <p className="text-xs sm:text-sm text-ink-muted">Welcome back,</p>
          <h1 className="font-display text-xl sm:text-2xl font-black text-ink">Mary Msen 👋</h1>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1.5 bg-up-light border border-up rounded-full px-2.5 py-1 sm:px-3 sm:py-1.5">
            <ShieldCheck size={12} className="text-up" />
            <span className="text-xs font-bold text-up hidden xs:inline">KYC Verified</span>
            <span className="text-xs font-bold text-up xs:hidden">KYC ✓</span>
          </div>
        </div>
      </div>

      {/* Hero banner carousel */}
      <div className="mb-4 sm:mb-6">
        <HeroBanner />
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">

        {/* Left — main content */}
        <div className="lg:col-span-2 flex flex-col gap-4 sm:gap-6">

          {/* Portfolio card */}
          <div
            className="rounded-2xl p-4 sm:p-6 flex flex-col gap-4 sm:gap-6 relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #1e3a8a 0%, #2563EB 60%, #6366F1 100%)',
            }}
          >
            {/* Background decoration */}
            <div
              className="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 rounded-full opacity-10 pointer-events-none"
              style={{ background: '#ffffff', filter: 'blur(60px)', transform: 'translate(30%, -30%)' }}
            />

            {/* Top row */}
            <div className="flex items-start justify-between relative z-10 gap-3">
              <div className="min-w-0 flex-1">
                <p className="text-xs sm:text-sm font-medium text-white/70">Total Portfolio Value</p>
                <div className="flex items-center gap-2 sm:gap-3 mt-1">
                  {hideBalance ? (
                    <p className="font-display text-2xl sm:text-3xl font-black text-white tracking-tight">
                      ••••••••
                    </p>
                  ) : (
                    <p className="font-display text-2xl sm:text-3xl font-black text-white tracking-tight truncate">
                      {selectedCurrency.symbol}{totalValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </p>
                  )}
                  <button
                    onClick={() => setHideBalance(!hideBalance)}
                    className="text-white/60 hover:text-white transition-colors cursor-pointer shrink-0"
                  >
                    {hideBalance ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                <div className="flex items-center gap-1.5 mt-1">
                  <TrendingUp size={12} className="text-white/70" />
                  <span className="text-xs font-semibold text-white/70">+2.4% today</span>
                </div>
              </div>

              {/* Wallet address — hidden on very small screens, visible from sm+ */}
              <button
                onClick={copyAddress}
                className="hidden sm:flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl px-3 py-2 transition-colors cursor-pointer shrink-0"
              >
                {copied
                  ? <CheckCircle size={13} className="text-white" />
                  : <Copy size={13} className="text-white/70" />
                }
                <span className="text-xs font-mono text-white/80">
                  {walletAddress.slice(0, 12)}...
                </span>
              </button>

              {/* Compact copy button on mobile */}
              <button
                onClick={copyAddress}
                className="sm:hidden flex items-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl px-2.5 py-2 transition-colors cursor-pointer shrink-0"
              >
                {copied
                  ? <CheckCircle size={13} className="text-white" />
                  : <Copy size={13} className="text-white/70" />
                }
              </button>
            </div>

            {/* Asset breakdown */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 relative z-10">
              {[
                {
                  label: 'Bitcoin',
                  symbol: 'BTC',
                  logo: CRYPTO_OPTIONS[0].logo,
                  amount: MOCK_WALLET.BTC,
                  value: btcValue,
                  change: CRYPTO_OPTIONS[0].change,
                },
                {
                  label: 'Tether',
                  symbol: 'USDT',
                  logo: CRYPTO_OPTIONS[1].logo,
                  amount: MOCK_WALLET.USDT,
                  value: usdtValue,
                  change: CRYPTO_OPTIONS[1].change,
                },
                {
                  label: selectedCurrency.name,
                  symbol: selectedCurrency.code,
                  logo: '/nigeria-flag-icon.svg',
                  amount: fiatBalance,
                  value: fiatBalance,
                  change: 0,
                  isFiat: true,
                },
              ].map((asset) => (
                <div
                  key={asset.symbol}
                  className="bg-white/10 border border-white/15 rounded-xl px-2.5 sm:px-3 py-2.5 sm:py-3"
                >
                  <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
                    <img
                      src={asset.logo}
                      alt={asset.symbol}
                      className={`rounded-full object-cover ${asset.isFiat ? 'w-4 h-4 sm:w-5 sm:h-5' : 'w-4 h-4 sm:w-5 sm:h-5'}`}
                    />
                    <span className="text-xs font-bold text-white/80 truncate">{asset.symbol}</span>
                  </div>
                  <p className="font-display text-sm sm:text-base font-black text-white truncate">
                    {hideBalance ? '••••' : asset.isFiat
                      ? `${selectedCurrency.symbol}${asset.amount.toLocaleString()}`
                      : `${asset.amount}`
                    }
                  </p>
                  <div className={`flex items-center gap-0.5 sm:gap-1 mt-0.5 sm:mt-1 text-xs font-semibold
                    ${asset.change >= 0 ? 'text-white/70' : 'text-red-300'}`}
                  >
                    {asset.change > 0
                      ? <TrendingUp size={9} />
                      : asset.change < 0
                      ? <TrendingDown size={9} />
                      : null
                    }
                    {asset.change !== 0 && `${asset.change > 0 ? '+' : ''}${asset.change}%`}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick actions */}
            <div className="flex items-center gap-2 sm:gap-3 relative z-10">
              {quickActions.map(({ label, icon: Icon, href }) => (
                <NavLink
                  key={label}
                  to={href}
                  className="no-underline flex-1 flex items-center justify-center gap-1.5 sm:gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold py-2.5 sm:py-3 rounded-xl transition-colors"
                >
                  <Icon size={13} />
                  {label}
                </NavLink>
              ))}
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="bg-card border border-line rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 sm:py-4 border-b border-line">
              <p className="text-sm font-bold text-ink">Recent Transactions</p>
              <NavLink
                to="/dashboard/history"
                className="no-underline flex items-center gap-1 text-xs font-bold text-brand hover:text-brand-hover transition-colors"
              >
                View All <ChevronRight size={13} />
              </NavLink>
            </div>

            <div className="flex flex-col">
              {recentTransactions.map((tx, i) => (
                <div
                  key={tx.id}
                  className={`flex items-center justify-between px-4 sm:px-5 py-3.5 sm:py-4 hover:bg-card-alt transition-colors gap-3
                    ${i < recentTransactions.length - 1 ? 'border-b border-line' : ''}`}
                >
                  {/* Left: type icon + logo + info */}
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                    <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shrink-0 ${typeColor[tx.type]}`}>
                      {typeIcon[tx.type]}
                    </div>
                    <img src={tx.logo} alt={tx.asset} className="w-6 h-6 sm:w-7 sm:h-7 rounded-full shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-bold text-ink capitalize truncate">
                        {tx.type} {tx.asset}
                      </p>
                      <p className="text-xs text-ink-faint truncate">{tx.date}</p>
                    </div>
                  </div>

                  {/* Right: amount + status */}
                  <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    <div className="text-right">
                      <p className="text-xs sm:text-sm font-bold text-ink">{tx.amount}</p>
                      <p className="text-xs text-ink-muted">{tx.value}</p>
                    </div>
                    <span className={`text-xs font-bold px-2 sm:px-2.5 py-1 rounded-full whitespace-nowrap ${statusStyles[tx.status]}`}>
                      {tx.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right sidebar — stacks below on mobile */}
        <div className="flex flex-col gap-4 sm:gap-5">

          {/* Market prices */}
          <div className="bg-card border border-line rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 sm:py-4 border-b border-line">
              <p className="text-sm font-bold text-ink">Market</p>
              <span className="flex items-center gap-1.5 text-xs text-ink-muted">
                <span className="w-1.5 h-1.5 rounded-full bg-up animate-pulse" />
                Live
              </span>
            </div>

            <div className="flex flex-col">
              {CRYPTO_OPTIONS.map((crypto, i) => (
                <div
                  key={crypto.symbol}
                  className={`flex items-center justify-between px-4 sm:px-5 py-3.5 sm:py-4 hover:bg-card-alt transition-colors
                    ${i < CRYPTO_OPTIONS.length - 1 ? 'border-b border-line' : ''}`}
                >
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <img src={crypto.logo} alt={crypto.symbol} className="w-7 h-7 sm:w-8 sm:h-8 rounded-full" />
                    <div>
                      <p className="text-sm font-bold text-ink">{crypto.symbol}</p>
                      <p className="text-xs text-ink-faint">{crypto.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-ink">
                      ₦{crypto.price_ngn.toLocaleString()}
                    </p>
                    <div className={`flex items-center justify-end gap-1 text-xs font-semibold
                      ${crypto.change >= 0 ? 'text-up' : 'text-down'}`}
                    >
                      {crypto.change >= 0
                        ? <TrendingUp size={11} />
                        : <TrendingDown size={11} />
                      }
                      {crypto.change >= 0 ? '+' : ''}{crypto.change}%
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="px-4 sm:px-5 py-3 border-t border-line">
              <NavLink
                to="/dashboard/trade"
                className="no-underline w-full flex items-center justify-center gap-2 bg-brand hover:bg-brand-hover text-white text-sm font-bold py-3 rounded-xl transition-colors"
              >
                Trade Now
                <ArrowUpRight size={15} />
              </NavLink>
            </div>
          </div>

          {/* Security status */}
          <div className="bg-card border border-line rounded-2xl p-4 sm:p-5 flex flex-col gap-3 sm:gap-4">
            <p className="text-sm font-bold text-ink">Account Security</p>

            {[
              { label: 'KYC Verification', done: true },
              { label: 'Email Verified', done: true },
              { label: 'Phone Verified', done: true },
              { label: '2FA Enabled', done: false },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0
                    ${item.done ? 'bg-up-light' : 'bg-card-alt border border-line'}`}
                  >
                    {item.done && <CheckCircle size={12} className="text-up" />}
                  </div>
                  <span className="text-sm text-ink-muted">{item.label}</span>
                </div>
                {!item.done && (
                  <NavLink
                    to="/dashboard/settings"
                    className="no-underline text-xs font-bold text-brand hover:text-brand-hover"
                  >
                    Enable
                  </NavLink>
                )}
              </div>
            ))}

            <div className="mt-1 bg-card-alt rounded-xl px-4 py-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-ink-muted">Security Score</span>
                <span className="text-xs font-bold text-warning">75%</span>
              </div>
              <div className="w-full h-1.5 bg-line rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-warning transition-all"
                  style={{ width: '75%' }}
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}