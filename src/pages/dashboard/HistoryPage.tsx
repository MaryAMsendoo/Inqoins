import { Activity, ArrowDownRight, ArrowUpRight, Clock3, Layers } from 'lucide-react'

const transactions = [
  { type: 'Buy', asset: 'BTC', amount: '0.003 BTC', value: '₦502,360', status: 'Completed', date: 'Today, 11:02 AM' },
  { type: 'Sell', asset: 'USDT', amount: '650 USDT', value: '₦1,030,660', status: 'Completed', date: 'Yesterday, 5:34 PM' },
  { type: 'Swap', asset: 'ETH → USDT', amount: '0.15 ETH', value: '$347.00', status: 'Pending', date: 'Apr 28, 2:17 PM' },
  { type: 'Buy', asset: 'BTC', amount: '0.001 BTC', value: '₦167,453', status: 'Completed', date: 'Apr 27, 10:41 AM' },
]

const filters = ['All', 'Buy', 'Sell', 'Swap', 'Pending']

export default function HistoryPage() {
  return (
    <div className="p-6 lg:p-8 space-y-6">
      <div className="rounded-3xl border border-line bg-card p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-ink-faint">History</p>
            <h1 className="mt-2 text-3xl font-bold text-ink">Transaction history</h1>
            <p className="mt-2 text-sm text-ink-muted">Review your latest buys, sells and swaps with instant details.</p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-3xl border border-line px-4 py-3 text-sm font-semibold text-ink transition hover:bg-page">
            <Clock3 size={16} /> Export history
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.7fr_0.3fr]">
        <div className="rounded-3xl border border-line bg-card p-6">
          <div className="flex flex-wrap items-center gap-3 pb-4 border-b border-line">
            {filters.map((filter) => (
              <button
                key={filter}
                className="rounded-full border border-line px-4 py-2 text-sm text-ink transition hover:bg-page"
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="mt-5 space-y-3">
            {transactions.map((tx) => (
              <div key={tx.date} className="rounded-3xl border border-line bg-page p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-ink">{tx.type} • {tx.asset}</p>
                  <p className="text-sm text-ink-muted">{tx.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-ink">{tx.amount}</p>
                  <p className={`mt-1 text-sm ${tx.status === 'Completed' ? 'text-up' : 'text-down'}`}>{tx.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-line bg-card p-6 space-y-5">
          <div className="flex items-center gap-3">
            <Layers size={20} className="text-brand" />
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-ink-faint">Overview</p>
              <h2 className="text-lg font-bold text-ink">Wallet activity</h2>
            </div>
          </div>
          <div className="rounded-3xl bg-page p-4">
            <p className="text-sm text-ink-muted">Most recent completed trades are settled instantly to your wallet.</p>
          </div>
          <div className="grid gap-3">
            <div className="rounded-3xl border border-line bg-page p-4">
              <p className="text-sm text-ink-muted">Total trades</p>
              <p className="mt-2 text-xl font-semibold text-ink">4</p>
            </div>
            <div className="rounded-3xl border border-line bg-page p-4">
              <p className="text-sm text-ink-muted">Pending orders</p>
              <p className="mt-2 text-xl font-semibold text-ink">1</p>
            </div>
          </div>
          <div className="rounded-3xl border border-line bg-page p-4 flex items-center gap-3">
            <Activity size={18} className="text-brand" />
            <p className="text-sm text-ink-muted">Your activity feed updates as soon as each buy, sell and swap settles.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
