import { useState, useMemo } from 'react'
import { CreditCard, Layers, Package, Sparkles, ShieldCheck, Wallet, ArrowUpRight, ArrowDownLeft, Copy, ExternalLink } from 'lucide-react'
import { useDashboard } from '@/hooks/dashboard'
import { useWallet } from '@/hooks/dashboard'
import { toast } from '@/lib/toast'

const balances = [
  { symbol: 'BTC', name: 'Bitcoin', available: '0.024 BTC', value: '₦4,018,877', change: 2.4 },
  { symbol: 'USDT', name: 'Tether', available: '1,200 USDT', value: '₦1,902,000', change: 0.1 },
  { symbol: 'NGN', name: 'Naira', available: '₦6,712,340', value: '₦6,712,340', change: 0.5 },
]

const fundingMethods = [
  { icon: CreditCard, label: 'Bank transfer' },
  { icon: Layers, label: 'Mobile money' },
  { icon: Package, label: 'Card deposit' },
]

export default function WalletPage() {
  const { balances, payments } = useDashboard()
  const { selectedAsset, setSelectedAsset, transferAmount, setTransferAmount, recipient, setRecipient, initiateTransfer } = useWallet()
  const [activeTab, setActiveTab] = useState<'deposit' | 'withdraw' | 'transfer'>('deposit')

  const totalBalance = useMemo(() => {
    return balances.reduce((sum, balance) => sum + balance.value, 0)
  }, [balances])

  const handleTransfer = async () => {
    if (!transferAmount || !recipient) {
      toast.error('Please fill in all fields')
      return
    }

    try {
      const result = await initiateTransfer(selectedAsset, selectedAsset, parseFloat(transferAmount))
      toast.success('Transfer initiated successfully')
      setTransferAmount('')
      setRecipient('')
    } catch (error) {
      toast.error('Transfer failed')
    }
  }

  const copyAddress = (address: string) => {
    navigator.clipboard.writeText(address)
    toast.success('Address copied to clipboard')
  }
  return (
    <div className="p-6 lg:p-8 space-y-6">
      <div className="rounded-3xl border border-line bg-card p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-ink-faint">Wallet</p>
            <h1 className="mt-2 text-3xl font-bold text-ink">Your assets</h1>
            <p className="mt-2 text-sm text-ink-muted max-w-2xl">Manage your holdings, fund accounts and move crypto with instant settlement.</p>
          </div>
          <div className="rounded-3xl bg-page px-4 py-3 text-sm text-ink-muted">
            <Wallet size={18} className="inline mr-2" /> Total assets: ₦{totalBalance.toLocaleString()}
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {balances.map((item) => (
            <div key={item.symbol} className="rounded-3xl border border-line bg-page p-5 hover:border-brand/30 transition-colors cursor-pointer" onClick={() => setSelectedAsset(item.symbol)}>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-ink">{item.name}</p>
                  <p className="text-xs text-ink-muted">{item.symbol}</p>
                </div>
                <span className={`rounded-2xl px-3 py-1 text-xs font-semibold ${item.change24h >= 0 ? 'bg-up-light text-up' : 'bg-down-light text-down'}`}>
                  {item.change24h >= 0 ? '+' : ''}{item.change24h.toFixed(1)}%
                </span>
              </div>
              <p className="mt-4 text-2xl font-bold text-ink">{item.available.toFixed(item.symbol === 'NGN' ? 0 : 6)} {item.symbol}</p>
              <p className="text-sm text-ink-muted">₦{item.value.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.7fr_0.3fr]">
        <div className="rounded-3xl border border-line bg-card p-6">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-line">
            <div>
              <h2 className="text-xl font-bold text-ink">Transfer funds</h2>
              <p className="text-sm text-ink-muted">Send crypto to external wallets or other users.</p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div className="flex gap-2">
              {(['deposit', 'withdraw', 'transfer'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-2 px-4 text-sm font-semibold rounded-xl transition-colors ${
                    activeTab === tab
                      ? 'bg-brand text-white'
                      : 'bg-page text-ink-muted hover:bg-brand-light hover:text-brand'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {activeTab === 'transfer' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">Asset</label>
                  <select
                    value={selectedAsset}
                    onChange={(e) => setSelectedAsset(e.target.value)}
                    className="w-full rounded-xl border border-line bg-page px-4 py-3 text-ink outline-none focus:border-brand"
                  >
                    {balances.map((balance) => (
                      <option key={balance.symbol} value={balance.symbol}>
                        {balance.name} ({balance.available.toFixed(4)} {balance.symbol})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">Amount</label>
                  <input
                    type="number"
                    placeholder="0.00"
                    value={transferAmount}
                    onChange={(e) => setTransferAmount(e.target.value)}
                    className="w-full rounded-xl border border-line bg-page px-4 py-3 text-ink outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">Recipient Address</label>
                  <input
                    type="text"
                    placeholder="Enter wallet address"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    className="w-full rounded-xl border border-line bg-page px-4 py-3 text-ink outline-none focus:border-brand"
                  />
                </div>

                <button
                  onClick={handleTransfer}
                  disabled={!transferAmount || !recipient}
                  className="w-full bg-brand hover:bg-brand-hover disabled:bg-ink-muted disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  <ArrowUpRight size={16} />
                  Send {selectedAsset}
                </button>
              </div>
            )}

            {activeTab === 'deposit' && (
              <div className="space-y-4">
                <div className="rounded-xl bg-page p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-ink">Deposit Address</span>
                    <button
                      onClick={() => copyAddress('bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh')}
                      className="text-brand hover:text-brand-hover transition-colors"
                    >
                      <Copy size={16} />
                    </button>
                  </div>
                  <p className="text-xs text-ink-muted font-mono break-all">bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh</p>
                </div>
                <p className="text-sm text-ink-muted">
                  Send {selectedAsset} to this address to deposit funds. Deposits are usually confirmed within 10-30 minutes.
                </p>
              </div>
            )}

            {activeTab === 'withdraw' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">Withdraw Amount</label>
                  <input
                    type="number"
                    placeholder="0.00"
                    className="w-full rounded-xl border border-line bg-page px-4 py-3 text-ink outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">Destination Address</label>
                  <input
                    type="text"
                    placeholder="Enter external wallet address"
                    className="w-full rounded-xl border border-line bg-page px-4 py-3 text-ink outline-none focus:border-brand"
                  />
                </div>
                <button className="w-full bg-down hover:bg-down-hover text-white font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2">
                  <ArrowDownLeft size={16} />
                  Withdraw {selectedAsset}
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="rounded-3xl border border-line bg-card p-6 space-y-5">
          <div className="flex items-center gap-3">
            <Sparkles size={20} className="text-brand" />
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-ink-faint">Feature</p>
              <h2 className="text-lg font-bold text-ink">Instant swap</h2>
            </div>
          </div>
          <p className="text-sm text-ink-muted">Swap between BTC, USDT and ETH with a single click and settle instantly in your local wallet.</p>
          <div className="rounded-3xl bg-page p-4">
            <p className="text-sm text-ink-faint">Use this wallet to store funds for trading, payments and transfers.</p>
          </div>
          <div className="rounded-3xl border border-line bg-page p-4">
            <p className="text-sm font-semibold text-ink">Security</p>
            <p className="mt-2 text-sm text-ink-muted">Two-factor authentication and cold storage for crypto protection.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
