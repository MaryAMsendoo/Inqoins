import { useState } from 'react'
import {
  ArrowDownLeft,
  ArrowUpRight,
  ArrowLeftRight,
  Copy,
  CheckCircle,
  Eye,
  EyeOff,
  Clock,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Sparkles,
  X,
  Wallet,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { CRYPTO_OPTIONS, CURRENCY_OPTIONS, MOCK_WALLET, MOCK_FIAT_BALANCES } from '@/data/mock'
import FiatDepositModal from '@/components/wallet/FiatDepositModal'


type ActiveTab = 'deposit' | 'withdraw' | 'transfer'
type ActiveAsset = 'BTC' | 'USDT'
type ModalType = 'withdrawConfirm' | 'transferConfirm' | null

const mockTransactions = [
  { id: '1', type: 'deposit', asset: 'BTC', amount: '0.002', value: '₦334,906', status: 'completed', date: 'Today, 10:24 AM' },
  { id: '2', type: 'withdraw', asset: 'USDT', amount: '100', value: '₦158,800', status: 'completed', date: 'Yesterday, 3:45 PM' },
  { id: '3', type: 'deposit', asset: 'USDT', amount: '200', value: '₦317,600', status: 'pending', date: 'Apr 27, 9:10 AM' },
  { id: '4', type: 'withdraw', asset: 'BTC', amount: '0.001', value: '₦167,453', status: 'completed', date: 'Apr 26, 2:30 PM' },
  { id: '5', type: 'transfer', asset: 'USDT', amount: '50', value: '₦79,400', status: 'completed', date: 'Apr 25, 11:00 AM' },
]

const statusStyles: Record<string, string> = {
  completed: 'text-up bg-up-light',
  pending: 'text-warning bg-warning-light',
  failed: 'text-down bg-down-light',
}

const depositAddresses: Record<ActiveAsset, string> = {
  BTC: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
  USDT: 'TRx9KxZ2mH3dLJm8kP7vN4qW6sY1nA5bC8',
}

export default function WalletPage() {
  const [hideBalance, setHideBalance] = useState(false)
  const [activeAsset, setActiveAsset] = useState<ActiveAsset>('BTC')
  const [activeTab, setActiveTab] = useState<ActiveTab>('deposit')
  const [copied, setCopied] = useState(false)
  const [withdrawAddress, setWithdrawAddress] = useState('')
  const [withdrawAmount, setWithdrawAmount] = useState('')
  const [transferAddress, setTransferAddress] = useState('')
  const [transferAmount, setTransferAmount] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [modal, setModal] = useState<ModalType>(null)

  const selectedCurrency = CURRENCY_OPTIONS[0]
  const crypto = CRYPTO_OPTIONS.find(c => c.symbol === activeAsset)!
  const balance = MOCK_WALLET[activeAsset]
  const price = crypto[selectedCurrency.priceKey as keyof typeof crypto] as number
  const fiatValue = balance * price
  const initialFiatBalance = MOCK_FIAT_BALANCES[selectedCurrency.code]

  const btcPrice = CRYPTO_OPTIONS[0][selectedCurrency.priceKey as keyof typeof CRYPTO_OPTIONS[0]] as number
  const usdtPrice = CRYPTO_OPTIONS[1][selectedCurrency.priceKey as keyof typeof CRYPTO_OPTIONS[1]] as number
  const totalValue = (MOCK_WALLET.BTC * btcPrice) + (MOCK_WALLET.USDT * usdtPrice) + initialFiatBalance

  const depositAddress = depositAddresses[activeAsset]

  // state for fiat deposit modal
  const [showFiatDepositModal, setShowFiatDepositModal] = useState(false)
  const [currentFiatBalance, setCurrentFiatBalance] = useState(initialFiatBalance)

  const copyAddress = async (text: string) => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleWithdraw = async () => {
    setIsProcessing(true)
    await new Promise(r => setTimeout(r, 2000))
    setIsProcessing(false)
    setIsSuccess(true)
    setModal(null)
    setWithdrawAddress('')
    setWithdrawAmount('')
    setTimeout(() => {
      setIsSuccess(false)
    }, 3000)
  }

  const handleTransfer = async () => {
    setIsProcessing(true)
    await new Promise(r => setTimeout(r, 2000))
    setIsProcessing(false)
    setIsSuccess(true)
    setModal(null)
    setTransferAddress('')
    setTransferAmount('')
    setTimeout(() => {
      setIsSuccess(false)
    }, 3000)
  }

  const openWithdrawConfirm = () => {
    if (!withdrawAddress || !withdrawAmount || parseFloat(withdrawAmount) <= 0) return
    setModal('withdrawConfirm')
  }

  const openTransferConfirm = () => {
    if (!transferAddress || !transferAmount || parseFloat(transferAmount) <= 0) return
    setModal('transferConfirm')
  }

  const closeModal = () => {
    setModal(null)
  }

  // handler for successful deposit
  const handleFiatDepositSuccess = (amount: number) => {
    setCurrentFiatBalance(prev => prev + amount)
    MOCK_FIAT_BALANCES[selectedCurrency.code] += amount
  }

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto">

      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="font-display text-xl sm:text-2xl font-black text-ink">Wallet</h1>
        <p className="text-sm text-ink-muted mt-1">
          Manage your Bitcoin, USDT, and fiat balances
        </p>
      </div>

      {/* Portfolio overview */}
      <div
        className="rounded-2xl p-4 sm:p-6 mb-6 relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #1e3a8a 0%, #2563EB 60%, #6366F1 100%)',
        }}
      >
        <div
          className="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 rounded-full opacity-10"
          style={{ background: '#fff', filter: 'blur(60px)', transform: 'translate(30%,-30%)' }}
        />

        <div className="relative z-10">
          <p className="text-xs sm:text-sm text-white/70 mb-1">Total Portfolio Value</p>
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            {hideBalance
              ? <p className="font-display text-2xl sm:text-3xl font-black text-white">••••••••</p>
              : <p className="font-display text-2xl sm:text-3xl font-black text-white">
                {selectedCurrency.symbol}{(totalValue + currentFiatBalance - initialFiatBalance).toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </p>
            }
            <button
              onClick={() => setHideBalance(!hideBalance)}
              className="text-white/60 hover:text-white transition-colors cursor-pointer"
            >
              {hideBalance ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          {/* Only Fiat Deposit Button here */}
          <button
            onClick={() => setShowFiatDepositModal(true)}
            className="w-full flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white font-bold text-sm py-3 rounded-xl hover:bg-white/20 transition-colors cursor-pointer mb-6"
          >
            <Wallet size={16} />
            Deposit Funds
          </button>

          {/* Asset selector tabs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-4 sm:mb-6">
            {CRYPTO_OPTIONS.map((c) => {
              const bal = MOCK_WALLET[c.symbol as ActiveAsset]
              const p = c[selectedCurrency.priceKey as keyof typeof c] as number
              const val = bal * p
              return (
                <button
                  key={c.symbol}
                  onClick={() => setActiveAsset(c.symbol as ActiveAsset)}
                  className={`flex items-center justify-between sm:justify-start gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl border transition-all cursor-pointer flex-1
                    ${activeAsset === c.symbol
                      ? 'bg-white/20 border-white/40'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                >
                  <div className="flex items-center gap-2 sm:gap-3">
                    <img src={c.logo} alt={c.symbol} className="w-6 h-6 sm:w-7 sm:h-7 rounded-full" />
                    <div className="text-left">
                      <p className="text-xs font-bold text-white">{c.symbol}</p>
                      <p className="text-[10px] sm:text-xs text-white/60">
                        {hideBalance ? '••••' : `${bal} ${c.symbol}`}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] sm:text-xs font-bold text-white/80">
                      {hideBalance ? '••••' : `${selectedCurrency.symbol}${val.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
                    </p>
                    <div className={`flex items-center justify-end gap-0.5 text-[9px] sm:text-[10px] font-semibold
                      ${c.change >= 0 ? 'text-white/60' : 'text-red-300'}`}
                    >
                      {c.change >= 0 ? <TrendingUp size={8} /> : <TrendingDown size={8} />}
                      {c.change >= 0 ? '+' : ''}{c.change}%
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {[
              { label: 'Available', value: `${balance} ${activeAsset}` },
              { label: 'Fiat Value', value: `${selectedCurrency.symbol}${fiatValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}` },
              { label: 'Rate', value: `${selectedCurrency.symbol}${price.toLocaleString()}` },
            ].map((item) => (
              <div key={item.label} className="bg-white/10 border border-white/15 rounded-xl px-2 sm:px-3 py-2 sm:py-3">
                <p className="text-[10px] sm:text-xs text-white/60 mb-0.5 sm:mb-1">{item.label}</p>
                <p className="text-xs sm:text-sm font-bold text-white truncate">
                  {hideBalance && item.label !== 'Rate' ? '••••' : item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="flex flex-col xl:flex-row gap-6">

        {/* LEFT — Transfer funds card */}
        <div className="flex-1 rounded-2xl border border-line bg-card p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-line">
            <div>
              <h2 className="font-display text-base sm:text-lg font-black text-ink">Transfer Funds</h2>
              <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
                Deposit, withdraw, or send {activeAsset} to other wallets
              </p>
            </div>
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <img src={crypto.logo} alt={activeAsset} className="w-6 h-6 sm:w-8 sm:h-8 rounded-full" />
              <div>
                <p className="text-xs font-bold text-ink">{activeAsset}</p>
                <p className="text-[10px] sm:text-xs text-ink-faint">{balance} available</p>
              </div>
            </div>
          </div>

          {/* Tabs - Renamed to "Deposit Crypto" */}
          <div className="flex gap-2 mt-4 sm:mt-5 mb-4 sm:mb-6">
            <button
              onClick={() => { setActiveTab('deposit'); setIsSuccess(false) }}
              className={`flex-1 text-nowrap py-2 sm:py-2.5 px-2 sm:px-4 text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer border-none
                ${activeTab === 'deposit'
                  ? 'bg-brand text-white'
                  : 'bg-page text-ink-muted hover:bg-brand-light hover:text-brand'
                }`}
            >
              Deposit Crypto
            </button>
            <button
              onClick={() => { setActiveTab('withdraw'); setIsSuccess(false) }}
              className={`flex-1 py-2 sm:py-2.5 text-nowrap px-2 sm:px-4 text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer border-none
                ${activeTab === 'withdraw'
                  ? 'bg-brand text-white'
                  : 'bg-page text-ink-muted hover:bg-brand-light hover:text-brand'
                }`}
            >
              Withdraw
            </button>
            <button
              onClick={() => { setActiveTab('transfer'); setIsSuccess(false) }}
              className={`flex-1 py-2 sm:py-2.5 text-nowrap px-2 sm:px-4 text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer border-none
                ${activeTab === 'transfer'
                  ? 'bg-brand text-white'
                  : 'bg-page text-ink-muted hover:bg-brand-light hover:text-brand'
                }`}
            >
              Transfer
            </button>
          </div>

          {/* DEPOSIT CRYPTO TAB - Original content */}
          {activeTab === 'deposit' && (
            <div className="flex flex-col gap-3 sm:gap-4">
              <div className="bg-page border border-line rounded-xl p-3 sm:p-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <p className="text-xs sm:text-sm font-semibold text-ink">{activeAsset} Deposit Address</p>
                  <button
                    onClick={() => copyAddress(depositAddress)}
                    className="flex items-center justify-center gap-1.5 text-xs font-bold text-brand hover:text-brand-hover transition-colors cursor-pointer"
                  >
                    {copied
                      ? <><CheckCircle size={12} className="text-up" /><span className="text-up">Copied!</span></>
                      : <><Copy size={12} />Copy</>
                    }
                  </button>
                </div>
                <p className="text-[10px] sm:text-xs text-ink-muted font-mono break-all leading-relaxed">
                  {depositAddress}
                </p>
              </div>

              <div className="flex justify-center bg-page border border-line rounded-xl p-4 sm:p-5">
                <div className="flex flex-col items-center gap-2 sm:gap-3">
                  <div
                    className="w-28 h-28 sm:w-36 sm:h-36 rounded-xl border border-line overflow-hidden"
                    style={{
                      backgroundImage: `url(https://api.qrserver.com/v1/create-qr-code/?size=144x144&data=${depositAddress})`,
                      backgroundSize: 'cover',
                    }}
                  />
                  <p className="text-[10px] sm:text-xs text-ink-faint">Scan to deposit {activeAsset}</p>
                </div>
              </div>

              <button
                onClick={() => copyAddress(depositAddress)}
                className="w-full flex items-center justify-center gap-2 bg-brand hover:bg-brand-hover text-white text-xs sm:text-sm font-bold py-3 sm:py-3.5 rounded-xl transition-colors border-none cursor-pointer"
              >
                <Copy size={13} />
                Copy Deposit Address
              </button>

              <div className="flex items-start gap-2 bg-warning-light border border-warning rounded-xl px-3 sm:px-4 py-2.5 sm:py-3">
                <AlertCircle size={12} className="text-warning mt-0.5 shrink-0" />
                <p className="text-[10px] sm:text-xs text-ink-muted leading-relaxed">
                  Only send <strong className="text-ink">{activeAsset}</strong> to this address.
                  Minimum deposit: <strong className="text-ink">
                    {activeAsset === 'BTC' ? '0.0001 BTC' : '10 USDT'}
                  </strong>. Requires <strong className="text-ink">
                    {activeAsset === 'BTC' ? '3' : '12'}
                  </strong> network confirmations.
                </p>
              </div>
            </div>
          )}

          {/* WITHDRAW TAB - Original content */}
          {activeTab === 'withdraw' && (
            <div className="flex flex-col gap-3 sm:gap-4">
              {isSuccess ? (
                <div className="flex flex-col items-center gap-3 sm:gap-4 py-6 sm:py-8">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-up-light flex items-center justify-center">
                    <CheckCircle size={24} className="text-up" />
                  </div>
                  <p className="font-bold text-ink text-base sm:text-lg">Withdrawal Submitted!</p>
                  <p className="text-xs sm:text-sm text-ink-muted text-center">
                    Your withdrawal of <strong>{withdrawAmount} {activeAsset}</strong> has been submitted.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between bg-brand-light border border-brand rounded-xl px-3 sm:px-4 py-2.5 sm:py-3">
                    <div>
                      <p className="text-[10px] sm:text-xs text-ink-muted">Available to withdraw</p>
                      <p className="font-display text-base sm:text-lg font-black text-ink">
                        {balance} {activeAsset}
                      </p>
                    </div>
                    <img src={crypto.logo} alt={activeAsset} className="w-7 h-7 sm:w-9 sm:h-9 rounded-full" />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] sm:text-xs font-bold text-ink-faint uppercase tracking-wider">
                      Destination Address
                    </label>
                    <input
                      type="text"
                      placeholder={`Enter external ${activeAsset} wallet address`}
                      value={withdrawAddress}
                      onChange={(e) => setWithdrawAddress(e.target.value)}
                      className="w-full bg-page border border-line rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-ink outline-none focus:border-brand transition-colors placeholder:text-ink-faint"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-[10px] sm:text-xs font-bold text-ink-faint uppercase tracking-wider">
                        Amount
                      </label>
                      <button
                        onClick={() => setWithdrawAmount(balance.toString())}
                        className="text-[10px] sm:text-xs font-bold text-brand cursor-pointer"
                      >
                        Max
                      </button>
                    </div>
                    <div className="flex items-center gap-3 bg-page border border-line rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 focus-within:border-brand transition-colors">
                      <input
                        type="number"
                        placeholder="0.00"
                        value={withdrawAmount}
                        onChange={(e) => setWithdrawAmount(e.target.value)}
                        className="flex-1 bg-transparent text-base sm:text-lg font-black text-ink outline-none placeholder:text-ink-faint font-display"
                      />
                      <span className="text-xs sm:text-sm font-bold text-ink-muted">{activeAsset}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between bg-page border border-line rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 text-[10px] sm:text-xs">
                    <span className="text-ink-muted">Network Fee</span>
                    <span className="font-bold text-ink">
                      {activeAsset === 'BTC' ? '~0.0001 BTC' : '~1 USDT'}
                    </span>
                  </div>

                  <button
                    onClick={openWithdrawConfirm}
                    disabled={!withdrawAddress || !withdrawAmount || parseFloat(withdrawAmount) <= 0}
                    className="w-full flex items-center justify-center gap-2 bg-brand hover:bg-brand-hover disabled:opacity-50 text-white font-bold text-xs sm:text-sm py-3 sm:py-4 rounded-xl transition-colors border-none cursor-pointer"
                  >
                    <ArrowUpRight size={14} />
                    Continue to Withdraw
                  </button>

                  <div className="flex items-start gap-2 bg-card-alt border border-line rounded-xl px-3 sm:px-4 py-2.5 sm:py-3">
                    <AlertCircle size={12} className="text-ink-faint mt-0.5 shrink-0" />
                    <p className="text-[10px] sm:text-xs text-ink-muted leading-relaxed">
                      Minimum withdrawal: <strong className="text-ink">
                        {activeAsset === 'BTC' ? '0.0005 BTC' : '10 USDT'}
                      </strong>. Withdrawals are processed within 30 minutes.
                    </p>
                  </div>
                </>
              )}
            </div>
          )}

          {/* TRANSFER TAB - Original content */}
          {activeTab === 'transfer' && (
            <div className="flex flex-col gap-3 sm:gap-4">
              {isSuccess ? (
                <div className="flex flex-col items-center gap-3 sm:gap-4 py-6 sm:py-8">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-up-light flex items-center justify-center">
                    <CheckCircle size={24} className="text-up" />
                  </div>
                  <p className="font-bold text-ink text-base sm:text-lg">Transfer Successful!</p>
                  <p className="text-xs sm:text-sm text-ink-muted text-center">
                    <strong>{transferAmount} {activeAsset}</strong> has been sent successfully.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] sm:text-xs font-bold text-ink-faint uppercase tracking-wider">
                      Asset
                    </label>
                    <select
                      value={activeAsset}
                      onChange={(e) => setActiveAsset(e.target.value as ActiveAsset)}
                      className="w-full bg-page border border-line rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-ink outline-none focus:border-brand transition-colors cursor-pointer"
                    >
                      {CRYPTO_OPTIONS.map((c) => (
                        <option key={c.symbol} value={c.symbol}>
                          {c.name} ({MOCK_WALLET[c.symbol as ActiveAsset]} {c.symbol} available)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-[10px] sm:text-xs font-bold text-ink-faint uppercase tracking-wider">
                        Amount
                      </label>
                      <button
                        onClick={() => setTransferAmount(balance.toString())}
                        className="text-[10px] sm:text-xs font-bold text-brand cursor-pointer"
                      >
                        Max: {balance} {activeAsset}
                      </button>
                    </div>
                    <div className="flex items-center gap-3 bg-page border border-line rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 focus-within:border-brand transition-colors">
                      <input
                        type="number"
                        placeholder="0.00"
                        value={transferAmount}
                        onChange={(e) => setTransferAmount(e.target.value)}
                        className="flex-1 bg-transparent text-base sm:text-lg font-black text-ink outline-none placeholder:text-ink-faint font-display"
                      />
                      <span className="text-xs sm:text-sm font-bold text-ink-muted">{activeAsset}</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] sm:text-xs font-bold text-ink-faint uppercase tracking-wider">
                      Recipient Address
                    </label>
                    <input
                      type="text"
                      placeholder="Enter wallet address or Inqoins username"
                      value={transferAddress}
                      onChange={(e) => setTransferAddress(e.target.value)}
                      className="w-full bg-page border border-line rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-ink outline-none focus:border-brand transition-colors placeholder:text-ink-faint"
                    />
                  </div>

                  <button
                    onClick={openTransferConfirm}
                    disabled={!transferAddress || !transferAmount || parseFloat(transferAmount) <= 0}
                    className="w-full flex items-center justify-center gap-2 bg-brand hover:bg-brand-hover disabled:opacity-50 text-white font-bold text-xs sm:text-sm py-3 sm:py-4 rounded-xl transition-colors border-none cursor-pointer"
                  >
                    <ArrowUpRight size={14} />
                    Continue to Send
                  </button>

                  <div className="flex items-start gap-2 bg-card-alt border border-line rounded-xl px-3 sm:px-4 py-2.5 sm:py-3">
                    <AlertCircle size={12} className="text-ink-faint mt-0.5 shrink-0" />
                    <p className="text-[10px] sm:text-xs text-ink-muted leading-relaxed">
                      Double check the recipient address before sending. Transfers are irreversible once confirmed.
                    </p>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* RIGHT — Info + Activity */}
        <div className="w-full xl:w-[0.45fr] flex flex-col gap-5">

          {/* Instant swap promo */}
          <div className="rounded-2xl border border-line bg-card p-4 sm:p-5 flex flex-col gap-3 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl bg-brand-light flex items-center justify-center">
                <Sparkles size={14} className="text-brand" />
              </div>
              <div>
                <p className="text-[8px] sm:text-[10px] uppercase tracking-widest text-ink-faint font-bold">Feature</p>
                <h3 className="text-sm sm:text-base font-black text-ink font-display">Instant Swap</h3>
              </div>
            </div>
            <p className="text-[11px] sm:text-xs text-ink-muted leading-relaxed">
              Swap between BTC and USDT instantly at live market rates. No fees, no waiting.
            </p>
            <div className="bg-page border border-line rounded-xl p-2.5 sm:p-3">
              <p className="text-[11px] sm:text-xs text-ink-faint leading-relaxed">
                Use your wallet to store funds for trading across 6 African countries.
              </p>
            </div>
            <NavLink
              to="/dashboard/trade"
              className="no-underline w-full flex items-center justify-center gap-2 bg-brand-light hover:bg-brand hover:text-white text-brand text-xs sm:text-sm font-bold py-2.5 sm:py-3 rounded-xl transition-all"
            >
              <ArrowLeftRight size={13} />
              Go to Trade
            </NavLink>
          </div>

          {/* Recent activity */}
          <div className="rounded-2xl border border-line bg-card overflow-hidden">
            <div className="px-4 sm:px-5 py-3 sm:py-4 border-b border-line">
              <p className="text-sm font-bold text-ink">Recent Activity</p>
            </div>
            <div className="flex flex-col divide-y divide-line">
              {mockTransactions.slice(0, 4).map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between px-4 sm:px-5 py-3 sm:py-3.5 hover:bg-card-alt transition-colors"
                >
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center shrink-0
                      ${tx.type === 'deposit' ? 'bg-up-light text-up'
                        : tx.type === 'withdraw' ? 'bg-down-light text-down'
                        : 'bg-brand-light text-brand'}`}
                    >
                      {tx.type === 'deposit' ? <ArrowDownLeft size={11} />
                        : tx.type === 'withdraw' ? <ArrowUpRight size={11} />
                        : <ArrowLeftRight size={11} />}
                    </div>
                    <div>
                      <p className="text-[11px] sm:text-xs font-bold text-ink capitalize">
                        {tx.type} {tx.asset}
                      </p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Clock size={9} className="text-ink-faint" />
                        <p className="text-[9px] sm:text-[10px] text-ink-faint">{tx.date}</p>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] sm:text-xs font-bold text-ink">{tx.amount} {tx.asset}</p>
                    <span className={`text-[8px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full ${statusStyles[tx.status]}`}>
                      {tx.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* WITHDRAW CONFIRMATION MODAL */}
      {modal === 'withdrawConfirm' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
        >
          <div className="bg-card rounded-2xl w-full max-w-md shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-line">
              <div>
                <p className="font-bold text-ink">Confirm Withdrawal</p>
                <p className="text-xs text-ink-muted mt-0.5">
                  Please review the details before proceeding
                </p>
              </div>
              <button
                onClick={closeModal}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg border border-line flex items-center justify-center text-ink-muted hover:border-line-dark cursor-pointer bg-transparent"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-4 sm:p-6 flex flex-col gap-4">
              <div className="bg-card-alt border border-line rounded-xl overflow-hidden">
                <div className="px-4 py-3 border-b border-line bg-page">
                  <p className="text-xs font-bold text-ink-faint uppercase tracking-wider">Withdrawal Summary</p>
                </div>
                {[
                  { label: 'Asset', value: activeAsset },
                  { label: 'Amount', value: `${withdrawAmount} ${activeAsset}` },
                  { label: 'Destination Address', value: `${withdrawAddress.slice(0, 16)}...${withdrawAddress.slice(-8)}` },
                  { label: 'Network Fee', value: activeAsset === 'BTC' ? '~0.0001 BTC' : '~1 USDT' },
                  {
                    label: 'You Will Receive', value: activeAsset === 'BTC'
                      ? `${(parseFloat(withdrawAmount) - 0.0001).toFixed(8)} ${activeAsset}`
                      : `${(parseFloat(withdrawAmount) - 1).toFixed(2)} ${activeAsset}`
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <p className="text-xs text-ink-muted">{item.label}</p>
                    </div>
                    <p className="text-xs font-bold text-ink">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-2 bg-warning-light border border-warning rounded-xl px-3 sm:px-4 py-2.5 sm:py-3">
                <AlertCircle size={14} className="text-warning mt-0.5 shrink-0" />
                <p className="text-[11px] sm:text-xs text-ink-muted leading-relaxed">
                  This action is <strong className="text-ink">irreversible</strong>. Please confirm the address is correct.
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={closeModal}
                  className="flex-1 py-3 rounded-xl border border-line text-sm font-semibold text-ink-muted hover:border-line-dark transition-colors cursor-pointer bg-transparent"
                >
                  Cancel
                </button>
                <button
                  onClick={handleWithdraw}
                  disabled={isProcessing}
                  className="flex-1 py-3 rounded-xl bg-brand hover:bg-brand-hover disabled:opacity-50 text-white text-sm font-bold transition-colors border-none cursor-pointer"
                >
                  {isProcessing ? 'Processing...' : 'Confirm Withdrawal'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TRANSFER CONFIRMATION MODAL */}
      {modal === 'transferConfirm' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
        >
          <div className="bg-card rounded-2xl w-full max-w-md shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-line">
              <div>
                <p className="font-bold text-ink">Confirm Transfer</p>
                <p className="text-xs text-ink-muted mt-0.5">
                  Please review the details before proceeding
                </p>
              </div>
              <button
                onClick={closeModal}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg border border-line flex items-center justify-center text-ink-muted hover:border-line-dark cursor-pointer bg-transparent"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-4 sm:p-6 flex flex-col gap-4">
              <div className="bg-card-alt border border-line rounded-xl overflow-hidden">
                <div className="px-4 py-3 border-b border-line bg-page">
                  <p className="text-xs font-bold text-ink-faint uppercase tracking-wider">Transfer Summary</p>
                </div>
                {[
                  { label: 'Asset', value: activeAsset },
                  { label: 'Amount', value: `${transferAmount} ${activeAsset}` },
                  { label: 'Recipient Address', value: `${transferAddress.slice(0, 16)}...${transferAddress.slice(-8)}` },
                  { label: 'Network Fee', value: 'Free' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <p className="text-xs text-ink-muted">{item.label}</p>
                    </div>
                    <p className="text-xs font-bold text-ink">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-2 bg-warning-light border border-warning rounded-xl px-3 sm:px-4 py-2.5 sm:py-3">
                <AlertCircle size={14} className="text-warning mt-0.5 shrink-0" />
                <p className="text-[11px] sm:text-xs text-ink-muted leading-relaxed">
                  This action is <strong className="text-ink">irreversible</strong>. Please confirm the recipient address is correct.
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={closeModal}
                  className="flex-1 py-3 rounded-xl border border-line text-sm font-semibold text-ink-muted hover:border-line-dark transition-colors cursor-pointer bg-transparent"
                >
                  Cancel
                </button>
                <button
                  onClick={handleTransfer}
                  disabled={isProcessing}
                  className="flex-1 py-3 rounded-xl bg-brand hover:bg-brand-hover disabled:opacity-50 text-white text-sm font-bold transition-colors border-none cursor-pointer"
                >
                  {isProcessing ? 'Processing...' : 'Confirm Transfer'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Fiat Deposit Modal */}
      {showFiatDepositModal && (
        <FiatDepositModal
          isOpen={showFiatDepositModal}
          onClose={() => setShowFiatDepositModal(false)}
          selectedCurrency={selectedCurrency}
          onDepositSuccess={handleFiatDepositSuccess}
        />
      )}
    </div>
  )
}