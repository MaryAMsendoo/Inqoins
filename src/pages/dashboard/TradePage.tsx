import { useState, useMemo } from 'react'
import {
  ArrowLeftRight,
  ChevronDown,
  ShieldCheck,
  Zap,
  Info,
  TrendingUp,
  TrendingDown,
  CheckCircle,
} from 'lucide-react'
import {
  CRYPTO_OPTIONS,
  CURRENCY_OPTIONS,
  SWAP_RATES,
  MOCK_BALANCES,
} from '@/data/mock'

type TradeMode = 'Buy' | 'Sell' | 'Swap'
type CryptoOption = typeof CRYPTO_OPTIONS[number]
type CurrencyOption = typeof CURRENCY_OPTIONS[number]

export default function TradePage() {
  const [mode, setMode] = useState<TradeMode>('Buy')
  const [amount, setAmount] = useState('')

  // Buy/Sell state
  const [selectedCrypto, setSelectedCrypto] = useState(CRYPTO_OPTIONS[0])
  const [selectedCurrency, setSelectedCurrency] = useState(CURRENCY_OPTIONS[0])
  const [showCryptoDD, setShowCryptoDD] = useState(false)
  const [showCurrencyDD, setShowCurrencyDD] = useState(false)

  // Swap state
  const [fromCrypto, setFromCrypto] = useState(CRYPTO_OPTIONS[0])
  const [toCrypto, setToCrypto] = useState(CRYPTO_OPTIONS[1])
  const [showFromDD, setShowFromDD] = useState(false)
  const [showToDD, setShowToDD] = useState(false)

  // Confirmation state
  const [isProcessing, setIsProcessing] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  // Get price for selected crypto in selected currency
  const getPrice = (crypto: CryptoOption, currency: CurrencyOption) => {
    return crypto[currency.priceKey as keyof CryptoOption] as number
  }

  const currentRate = getPrice(selectedCrypto, selectedCurrency)

  // Buy: user pays fiat → receives crypto
  const buyReceiveAmount = useMemo(() => {
    if (!amount || isNaN(parseFloat(amount))) return '0.00000000'
    return (parseFloat(amount) / currentRate).toFixed(8)
  }, [amount, currentRate])

  // Sell: user sends crypto → receives fiat
  const sellReceiveAmount = useMemo(() => {
    if (!amount || isNaN(parseFloat(amount))) return '0.00'
    return (parseFloat(amount) * currentRate).toLocaleString()
  }, [amount, currentRate])

  // Swap: BTC → USDT or USDT → BTC
  const swapKey = `${fromCrypto.symbol}-${toCrypto.symbol}` as keyof typeof SWAP_RATES
  const swapRate = SWAP_RATES[swapKey] || 1
  const swapReceiveAmount = useMemo(() => {
    if (!amount || isNaN(parseFloat(amount))) return '0'
    const result = parseFloat(amount) * swapRate
    return fromCrypto.symbol === 'BTC'
      ? result.toLocaleString(undefined, { maximumFractionDigits: 2 })
      : result.toFixed(8)
  }, [amount, swapRate, fromCrypto])

  const handleSwapDirection = () => {
    setFromCrypto(toCrypto)
    setToCrypto(fromCrypto)
    setAmount('')
  }

  const handleConfirm = async () => {
    if (!amount || parseFloat(amount) <= 0) return
    setIsProcessing(true)
    await new Promise((r) => setTimeout(r, 2000))
    setIsProcessing(false)
    setIsSuccess(true)
    await new Promise((r) => setTimeout(r, 3000))
    setIsSuccess(false)
    setAmount('')
  }

  const quickAmounts = {
    NGN: ['10,000', '50,000', '100,000', '500,000'],
    GHS: ['100', '500', '1,000', '5,000'],
    BWP: ['100', '500', '1,000', '5,000'],
    XOF: ['5,000', '25,000', '50,000', '100,000'],
    SLL: ['50,000', '200,000', '500,000', '1,000,000'],
  }

  const currentQuickAmounts = quickAmounts[selectedCurrency.code as keyof typeof quickAmounts]

  return (
    <div className="p-6 max-w-6xl mx-auto">

      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-2xl font-black text-ink">Trade</h1>
        <p className="text-sm text-ink-muted mt-1">
          Buy, sell, and swap Bitcoin and USDT with your local currency
        </p>
      </div>

      {/* Market cards */}
      {/* <div className="grid grid-cols-2 gap-4 mb-6">
        {CRYPTO_OPTIONS.map((crypto) => (
          <div
            key={crypto.symbol}
            className="bg-card border border-line rounded-2xl p-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <img src={crypto.logo} alt={crypto.symbol} className="w-10 h-10 rounded-full" />
              <div>
                <p className="text-sm font-bold text-ink">{crypto.symbol}</p>
                <p className="text-xs text-ink-muted">{crypto.name}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-ink">
                {selectedCurrency.symbol}
                {getPrice(crypto, selectedCurrency).toLocaleString()}
              </p>
              <div className={`flex items-center justify-end gap-1 text-xs font-semibold
                ${crypto.change >= 0 ? 'text-up' : 'text-down'}`}
              >
                {crypto.change >= 0 ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                {crypto.change >= 0 ? '+' : ''}{crypto.change}%
              </div>
            </div>
          </div>
        ))}
      </div> */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Trade form */}
        <div className="lg:col-span-2">
          <div className="bg-card border border-line rounded-2xl overflow-hidden">

            {/* Mode tabs */}
            <div className="flex border-b border-line">
              {(['Buy', 'Sell', 'Swap'] as TradeMode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => { setMode(m); setAmount('') }}
                  className={`flex-1 py-4 text-sm font-bold border-none transition-colors cursor-pointer
                    ${mode === m
                      ? 'text-brand bg-brand-light border-b-2 border-brand'
                      : 'text-ink-muted bg-card hover:text-ink hover:bg-card-alt'
                    }`}
                >
                  {m}
                </button>
              ))}
            </div>

            <div className="p-6 flex flex-col gap-5">

              {/* ── BUY MODE ── */}
              {mode === 'Buy' && (
                <>
                  <p className="text-xs text-ink-muted bg-brand-light border border-brand rounded-xl px-4 py-2.5">
                    Pay with your local currency and receive Bitcoin or USDT in your Inqoins wallet instantly.
                  </p>

                  {/* You Pay — fiat */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-ink-faint uppercase tracking-wider">
                      You Pay
                    </label>
                    <div className="flex items-center gap-3 bg-card-alt border border-line rounded-xl px-4 py-3.5 focus-within:border-brand transition-colors">
                      <input
                        type="number"
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="flex-1 bg-transparent text-2xl font-black text-ink outline-none placeholder:text-ink-faint font-display"
                      />
                      {/* Currency selector */}
                      <div className="relative">
                        <button
                          onClick={() => { setShowCurrencyDD(!showCurrencyDD); setShowCryptoDD(false) }}
                          className="flex items-center gap-2 bg-card border border-line rounded-lg px-3 py-2 hover:border-line-dark transition-colors cursor-pointer"
                        >
                          <img src={selectedCurrency.flag} alt={selectedCurrency.code} className="w-5 h-3.5 rounded-sm object-cover" />
                          <span className="text-sm font-bold text-ink">{selectedCurrency.code}</span>
                          <ChevronDown size={13} className="text-ink-faint" />
                        </button>
                        {showCurrencyDD && (
                          <div className="absolute right-0 mt-2 w-56 bg-card border border-line rounded-xl shadow-lg z-20 overflow-hidden">
                            {CURRENCY_OPTIONS.map((currency) => (
                              <button
                                key={currency.code}
                                onClick={() => { setSelectedCurrency(currency); setShowCurrencyDD(false); setAmount('') }}
                                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-brand-light transition-colors text-left"
                              >
                                <img src={currency.flag} alt={currency.code} className="w-6 h-4 rounded-sm object-cover" />
                                <div>
                                  <p className="text-sm font-semibold text-ink">{currency.name}</p>
                                  <p className="text-xs text-ink-muted">{currency.code}</p>
                                </div>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Quick amounts */}
                    <div className="flex items-center gap-2 flex-wrap mt-1">
                      {currentQuickAmounts.map((amt) => (
                        <button
                          key={amt}
                          onClick={() => setAmount(amt.replace(/,/g, ''))}
                          className="text-xs font-semibold text-brand bg-brand-light px-3 py-1.5 rounded-lg hover:bg-brand hover:text-white transition-colors cursor-pointer"
                        >
                          {selectedCurrency.symbol}{amt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="flex items-center gap-4">
                    <div className="flex-1 h-px bg-line" />
                    <div className="w-9 h-9 rounded-full border border-line bg-card flex items-center justify-center text-ink-muted">
                      <ArrowLeftRight size={15} />
                    </div>
                    <div className="flex-1 h-px bg-line" />
                  </div>

                  {/* You Receive — crypto */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-ink-faint uppercase tracking-wider">
                      You Receive
                    </label>
                    <div className="flex items-center gap-3 bg-up-light border border-line rounded-xl px-4 py-3.5">
                      <p className="flex-1 text-2xl font-black text-ink font-display">
                        {buyReceiveAmount}
                      </p>
                      {/* Crypto selector */}
                      <div className="relative">
                        <button
                          onClick={() => { setShowCryptoDD(!showCryptoDD); setShowCurrencyDD(false) }}
                          className="flex items-center gap-2 bg-card border border-line rounded-lg px-3 py-2 hover:border-line-dark transition-colors cursor-pointer"
                        >
                          <img src={selectedCrypto.logo} alt={selectedCrypto.symbol} className="w-5 h-5 rounded-full" />
                          <span className="text-sm font-bold text-ink">{selectedCrypto.symbol}</span>
                          <ChevronDown size={13} className="text-ink-faint" />
                        </button>
                        {showCryptoDD && (
                          <div className="absolute right-0 mt-2 w-48 bg-card border border-line rounded-xl shadow-lg z-20 overflow-hidden">
                            {CRYPTO_OPTIONS.map((crypto) => (
                              <button
                                key={crypto.symbol}
                                onClick={() => { setSelectedCrypto(crypto); setShowCryptoDD(false); setAmount('') }}
                                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-brand-light transition-colors text-left"
                              >
                                <img src={crypto.logo} alt={crypto.symbol} className="w-6 h-6 rounded-full" />
                                <div>
                                  <p className="text-sm font-semibold text-ink">{crypto.symbol}</p>
                                  <p className="text-xs text-ink-muted">{crypto.name}</p>
                                </div>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* ── SELL MODE ── */}
              {mode === 'Sell' && (
                <>
                  <p className="text-xs text-ink-muted bg-down-light border border-down rounded-xl px-4 py-2.5">
                    Send your Bitcoin or USDT and receive local currency directly to your bank or mobile money.
                  </p>

                  {/* You Send — crypto */}
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-ink-faint uppercase tracking-wider">
                        You Send
                      </label>
                      <span className="text-xs text-ink-muted">
                        Balance: <span className="font-bold text-ink">
                          {MOCK_BALANCES[selectedCrypto.symbol as keyof typeof MOCK_BALANCES]} {selectedCrypto.symbol}
                        </span>
                      </span>
                    </div>
                    <div className="flex items-center gap-3 bg-card-alt border border-line rounded-xl px-4 py-3.5 focus-within:border-brand transition-colors">
                      <input
                        type="number"
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="flex-1 bg-transparent text-2xl font-black text-ink outline-none placeholder:text-ink-faint font-display"
                      />
                      <div className="relative">
                        <button
                          onClick={() => { setShowCryptoDD(!showCryptoDD); setShowCurrencyDD(false) }}
                          className="flex items-center gap-2 bg-card border border-line rounded-lg px-3 py-2 hover:border-line-dark transition-colors cursor-pointer"
                        >
                          <img src={selectedCrypto.logo} alt={selectedCrypto.symbol} className="w-5 h-5 rounded-full" />
                          <span className="text-sm font-bold text-ink">{selectedCrypto.symbol}</span>
                          <ChevronDown size={13} className="text-ink-faint" />
                        </button>
                        {showCryptoDD && (
                          <div className="absolute right-0 mt-2 w-48 bg-card border border-line rounded-xl shadow-lg z-20 overflow-hidden">
                            {CRYPTO_OPTIONS.map((crypto) => (
                              <button
                                key={crypto.symbol}
                                onClick={() => { setSelectedCrypto(crypto); setShowCryptoDD(false); setAmount('') }}
                                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-brand-light transition-colors text-left"
                              >
                                <img src={crypto.logo} alt={crypto.symbol} className="w-6 h-6 rounded-full" />
                                <div>
                                  <p className="text-sm font-semibold text-ink">{crypto.symbol}</p>
                                  <p className="text-xs text-ink-muted">{crypto.name}</p>
                                </div>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="flex items-center gap-4">
                    <div className="flex-1 h-px bg-line" />
                    <div className="w-9 h-9 rounded-full border border-line bg-card flex items-center justify-center text-ink-muted">
                      <ArrowLeftRight size={15} />
                    </div>
                    <div className="flex-1 h-px bg-line" />
                  </div>

                  {/* You Get — fiat */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-ink-faint uppercase tracking-wider">
                      You Get
                    </label>
                    <div className="flex items-center gap-3 bg-up-light border border-line rounded-xl px-4 py-3.5">
                      <p className="flex-1 text-2xl font-black text-ink font-display">
                        {sellReceiveAmount}
                      </p>
                      <div className="relative">
                        <button
                          onClick={() => { setShowCurrencyDD(!showCurrencyDD); setShowCryptoDD(false) }}
                          className="flex items-center gap-2 bg-card border border-line rounded-lg px-3 py-2 hover:border-line-dark transition-colors cursor-pointer"
                        >
                          <img src={selectedCurrency.flag} alt={selectedCurrency.code} className="w-5 h-3.5 rounded-sm object-cover" />
                          <span className="text-sm font-bold text-ink">{selectedCurrency.code}</span>
                          <ChevronDown size={13} className="text-ink-faint" />
                        </button>
                        {showCurrencyDD && (
                          <div className="absolute right-0 mt-2 w-56 bg-card border border-line rounded-xl shadow-lg z-20 overflow-hidden">
                            {CURRENCY_OPTIONS.map((currency) => (
                              <button
                                key={currency.code}
                                onClick={() => { setSelectedCurrency(currency); setShowCurrencyDD(false) }}
                                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-brand-light transition-colors text-left"
                              >
                                <img src={currency.flag} alt={currency.code} className="w-6 h-4 rounded-sm object-cover" />
                                <div>
                                  <p className="text-sm font-semibold text-ink">{currency.name}</p>
                                  <p className="text-xs text-ink-muted">{currency.code}</p>
                                </div>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* ── SWAP MODE ── */}
              {mode === 'Swap' && (
                <>
                  <p className="text-xs text-ink-muted bg-brand-light border border-brand rounded-xl px-4 py-2.5">
                    Instantly swap between Bitcoin and USDT at the live market rate. No fees, no waiting.
                  </p>

                  {/* From crypto */}
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-ink-faint uppercase tracking-wider">
                        From
                      </label>
                      <span className="text-xs text-ink-muted">
                        Balance: <span className="font-bold text-ink">
                          {MOCK_BALANCES[fromCrypto.symbol as keyof typeof MOCK_BALANCES]} {fromCrypto.symbol}
                        </span>
                      </span>
                    </div>
                    <div className="flex items-center gap-3 bg-card-alt border border-line rounded-xl px-4 py-3.5 focus-within:border-brand transition-colors">
                      <input
                        type="number"
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="flex-1 bg-transparent text-2xl font-black text-ink outline-none placeholder:text-ink-faint font-display"
                      />
                      <div className="flex items-center gap-2 bg-card border border-line rounded-lg px-3 py-2">
                        <img src={fromCrypto.logo} alt={fromCrypto.symbol} className="w-5 h-5 rounded-full" />
                        <span className="text-sm font-bold text-ink">{fromCrypto.symbol}</span>
                      </div>
                    </div>
                  </div>

                  {/* Swap direction button */}
                  <div className="flex items-center gap-4">
                    <div className="flex-1 h-px bg-line" />
                    <button
                      onClick={handleSwapDirection}
                      className="w-9 h-9 rounded-full border border-line bg-card flex items-center justify-center hover:border-brand hover:text-brand transition-colors cursor-pointer text-ink-muted"
                    >
                      <ArrowLeftRight size={15} />
                    </button>
                    <div className="flex-1 h-px bg-line" />
                  </div>

                  {/* To crypto */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-ink-faint uppercase tracking-wider">
                      To
                    </label>
                    <div className="flex items-center gap-3 bg-up-light border border-line rounded-xl px-4 py-3.5">
                      <p className="flex-1 text-2xl font-black text-ink font-display">
                        {swapReceiveAmount}
                      </p>
                      <div className="flex items-center gap-2 bg-card border border-line rounded-lg px-3 py-2">
                        <img src={toCrypto.logo} alt={toCrypto.symbol} className="w-5 h-5 rounded-full" />
                        <span className="text-sm font-bold text-ink">{toCrypto.symbol}</span>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Rate info — shown for all modes */}
              <div className="bg-card-alt rounded-xl px-4 py-3 flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-ink-muted flex items-center gap-1">
                    <Info size={12} /> Rate
                  </span>
                  <span className="font-bold text-ink">
                    {mode === 'Swap'
                      ? `1 ${fromCrypto.symbol} = ${swapRate.toLocaleString()} ${toCrypto.symbol}`
                      : `1 ${selectedCrypto.symbol} = ${selectedCurrency.symbol}${currentRate.toLocaleString()}`
                    }
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-ink-muted">Transaction Fee</span>
                  <span className="font-bold text-up">Free</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-ink-muted">Settlement</span>
                  <span className="font-bold text-ink flex items-center gap-1">
                    <Zap size={11} className="text-brand" /> Instant
                  </span>
                </div>
              </div>

              {/* Success state */}
              {isSuccess && (
                <div className="flex items-center gap-3 bg-up-light border border-up rounded-xl px-4 py-3">
                  <CheckCircle size={18} className="text-up" />
                  <div>
                    <p className="text-sm font-bold text-up">Transaction Successful!</p>
                    <p className="text-xs text-ink-muted">Your balance has been updated.</p>
                  </div>
                </div>
              )}

              {/* CTA Button */}
              <button
                onClick={handleConfirm}
                disabled={isProcessing || !amount || parseFloat(amount) <= 0}
                className="w-full bg-brand hover:bg-brand-hover disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm py-4 rounded-xl transition-colors border-none cursor-pointer"
              >
                {isProcessing
                  ? 'Processing...'
                  : mode === 'Buy'
                  ? `Buy ${selectedCrypto.symbol}`
                  : mode === 'Sell'
                  ? `Sell ${selectedCrypto.symbol}`
                  : `Swap ${fromCrypto.symbol} → ${toCrypto.symbol}`
                }
              </button>

              {/* Security note */}
              <div className="flex items-center justify-center gap-2">
                <ShieldCheck size={13} className="text-up" />
                <span className="text-xs text-ink-faint">
                  Secured by BitGo. KYC verified transactions only.
                </span>
              </div>

            </div>
          </div>
        </div>

        {/* Right — Balances */}
        <div className="flex flex-col gap-5">
          <div className="bg-card border border-line rounded-2xl p-5 flex flex-col gap-4">
            <p className="text-sm font-bold text-ink">Your Balances</p>
            <div className="flex flex-col gap-3">
              {CRYPTO_OPTIONS.map((crypto) => (
                <div key={crypto.symbol} className="flex items-center justify-between py-2.5 border-b border-line last:border-0">
                  <div className="flex items-center gap-3">
                    <img src={crypto.logo} alt={crypto.symbol} className="w-8 h-8 rounded-full" />
                    <div>
                      <p className="text-sm font-bold text-ink">{crypto.symbol}</p>
                      <p className="text-xs text-ink-faint">{crypto.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-ink">
                      {MOCK_BALANCES[crypto.symbol as keyof typeof MOCK_BALANCES]}
                    </p>
                    <p className="text-xs text-ink-faint">
                      {selectedCurrency.symbol}
                      {(MOCK_BALANCES[crypto.symbol as keyof typeof MOCK_BALANCES] * getPrice(crypto, selectedCurrency)).toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
        </div>

      </div>
    </div>
  )
}