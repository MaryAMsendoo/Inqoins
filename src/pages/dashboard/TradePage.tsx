import { useState, useMemo } from 'react'
import {
  ArrowLeftRight,
  ChevronDown,
  ShieldCheck,
  Zap,
  Info,
} from 'lucide-react'
import {
  CRYPTO_OPTIONS,
  CURRENCY_OPTIONS,
  SWAP_RATES,
  MOCK_WALLET,
  MOCK_FIAT_BALANCES,
  PAYMENT_INSTRUCTIONS,
} from '@/data/mock'
import type { BankDetails } from '@/types'
import MarketRates from '@/components/trade/MarketRates'
import WalletSummary from '@/components/trade/WalletSummary'
import PaymentModal from '@/components/trade/PaymentModal'
import BankDetailsForm from '@/components/trade/BankDetailsForm'
import SwapConfirmModal from '@/components/trade/SwapConfirmModal'

type TradeMode = 'Buy' | 'Sell' | 'Swap'
type CryptoOption = typeof CRYPTO_OPTIONS[number]
type CurrencyOption = typeof CURRENCY_OPTIONS[number]

function generateReference() {
  return 'INQ-' + Math.random().toString(36).substring(2, 8).toUpperCase()
}

export default function TradePage() {
  const [mode, setMode] = useState<TradeMode>('Buy')
  const [amount, setAmount] = useState('')

  // Shared selectors
  const [selectedCrypto, setSelectedCrypto] = useState(CRYPTO_OPTIONS[0])
  const [selectedCurrency, setSelectedCurrency] = useState(CURRENCY_OPTIONS[0])
  const [showCryptoDD, setShowCryptoDD] = useState(false)
  const [showCurrencyDD, setShowCurrencyDD] = useState(false)

  // Swap
  const [fromCrypto, setFromCrypto] = useState(CRYPTO_OPTIONS[0])
  const [toCrypto, setToCrypto] = useState(CRYPTO_OPTIONS[1])
  const [showSwapConfirm, setShowSwapConfirm] = useState(false)

  // Buy modal
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [paymentInstruction, setPaymentInstruction] = useState<any>(null)

  // Sell
  const [sellStep, setSellStep] = useState<'form' | 'bank' | 'success'>('form')
  const [isProcessing, setIsProcessing] = useState(false)

  const getPrice = (crypto: CryptoOption, currency: CurrencyOption) =>
    crypto[currency.priceKey as keyof typeof crypto] as number

  const currentRate = getPrice(selectedCrypto, selectedCurrency)
  const fiatBalance = MOCK_FIAT_BALANCES[selectedCurrency.code] || 0

  // Buy: fiat → crypto
  const buyReceiveAmount = useMemo(() => {
    if (!amount || isNaN(parseFloat(amount))) return '0.00000000'
    return (parseFloat(amount) / currentRate).toFixed(8)
  }, [amount, currentRate])

  // Sell: crypto → fiat
  const sellReceiveAmount = useMemo(() => {
    if (!amount || isNaN(parseFloat(amount))) return '0.00'
    return (parseFloat(amount) * currentRate).toLocaleString(undefined, { maximumFractionDigits: 2 })
  }, [amount, currentRate])

  // Swap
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

  const handleBuy = () => {
    if (!amount || parseFloat(amount) <= 0) return
    const bankInfo = PAYMENT_INSTRUCTIONS[selectedCurrency.code as keyof typeof PAYMENT_INSTRUCTIONS]
    setPaymentInstruction({
      ...bankInfo,
      amount: parseFloat(amount),
      currency: selectedCurrency.code,
      reference: generateReference(),
      expiresAt: Date.now() + 30 * 60 * 1000,
    })
    setShowPaymentModal(true)
  }

  const handlePaymentConfirmed = () => {
    setShowPaymentModal(false)
    setAmount('')
  }

  const handleSellConfirm = async (details: BankDetails) => {
    setIsProcessing(true)
    await new Promise((r) => setTimeout(r, 2500))
    setIsProcessing(false)
    setSellStep('success')
  }

  const quickAmounts: Record<string, string[]> = {
    NGN: ['10,000', '50,000', '100,000', '500,000'],
    GHS: ['100', '500', '1,000', '5,000'],
    BWP: ['100', '500', '1,000', '5,000'],
    XOF: ['5,000', '25,000', '50,000', '100,000'],
    SLL: ['50,000', '200,000', '500,000', '1,000,000'],
  }

  const Dropdown = ({
    show,
    items,
    onSelect,
    renderItem,
  }: {
    show: boolean
    items: any[]
    onSelect: (item: any) => void
    renderItem: (item: any) => React.ReactNode
  }) =>
    show ? (
      <div className="absolute right-0 mt-2 w-56 bg-card border border-line rounded-xl shadow-lg z-20 overflow-hidden">
        {items.map((item, i) => (
          <button
            key={i}
            onClick={() => onSelect(item)}
            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-brand-light transition-colors text-left cursor-pointer border-none bg-transparent"
          >
            {renderItem(item)}
          </button>
        ))}
      </div>
    ) : null

  return (
    <div className="p-6 max-w-6xl mx-auto">

      {/* Header */}
      <div className="mb-6">
        <h1 className="font-display text-2xl font-black text-ink">Trade</h1>
        <p className="text-sm text-ink-muted mt-1">
          Buy, sell, and swap Bitcoin and USDT with your local currency
        </p>
      </div>

      {/* Market rates */}
      <div className="mb-6">
        <MarketRates selectedCurrency={selectedCurrency} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Trade form */}
        <div className="lg:col-span-2">
          <div className="bg-card border border-line rounded-2xl overflow-hidden">

            {/* Tabs */}
            <div className="flex border-b border-line">
              {(['Buy', 'Sell', 'Swap'] as TradeMode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => { setMode(m); setAmount(''); setSellStep('form') }}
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

              {/* ── BUY ── */}
              {mode === 'Buy' && (
                <>
                  <p className="text-xs text-ink-muted bg-brand-light border border-brand rounded-xl px-4 py-2.5">
                    Pay with your local currency and receive BTC or USDT in your wallet instantly after payment confirmation.
                  </p>

                  {/* You Pay */}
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
                      <div className="relative">
                        <button
                          onClick={() => { setShowCurrencyDD(!showCurrencyDD); setShowCryptoDD(false) }}
                          className="flex items-center gap-2 bg-card border border-line rounded-lg px-3 py-2 hover:border-line-dark transition-colors cursor-pointer"
                        >
                          <img src={selectedCurrency.flag} alt={selectedCurrency.code} className="w-5 h-3.5 rounded-sm object-cover" />
                          <span className="text-sm font-bold text-ink">{selectedCurrency.code}</span>
                          <ChevronDown size={13} className="text-ink-faint" />
                        </button>
                        <Dropdown
                          show={showCurrencyDD}
                          items={CURRENCY_OPTIONS}
                          onSelect={(c) => { setSelectedCurrency(c); setShowCurrencyDD(false); setAmount('') }}
                          renderItem={(c) => (
                            <>
                              <img src={c.flag} alt={c.code} className="w-6 h-4 rounded-sm object-cover" />
                              <div>
                                <p className="text-sm font-semibold text-ink">{c.name}</p>
                                <p className="text-xs text-ink-muted">{c.code}</p>
                              </div>
                            </>
                          )}
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap mt-1">
                      {(quickAmounts[selectedCurrency.code] || []).map((amt) => (
                        <button
                          key={amt}
                          onClick={() => setAmount(amt.replace(/,/g, ''))}
                          className="text-xs font-semibold text-brand bg-brand-light px-3 py-1.5 rounded-lg hover:bg-brand hover:text-white transition-colors cursor-pointer border-none"
                        >
                          {selectedCurrency.symbol}{amt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex-1 h-px bg-line" />
                    <div className="w-9 h-9 rounded-full border border-line bg-card flex items-center justify-center text-ink-muted">
                      <ArrowLeftRight size={15} />
                    </div>
                    <div className="flex-1 h-px bg-line" />
                  </div>

                  {/* You Receive */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-ink-faint uppercase tracking-wider">
                      You Receive
                    </label>
                    <div className="flex items-center gap-3 bg-up-light border border-line rounded-xl px-4 py-3.5">
                      <p className="flex-1 text-2xl font-black text-ink font-display">
                        {buyReceiveAmount}
                      </p>
                      <div className="relative">
                        <button
                          onClick={() => { setShowCryptoDD(!showCryptoDD); setShowCurrencyDD(false) }}
                          className="flex items-center gap-2 bg-card border border-line rounded-lg px-3 py-2 hover:border-line-dark transition-colors cursor-pointer"
                        >
                          <img src={selectedCrypto.logo} alt={selectedCrypto.symbol} className="w-5 h-5 rounded-full" />
                          <span className="text-sm font-bold text-ink">{selectedCrypto.symbol}</span>
                          <ChevronDown size={13} className="text-ink-faint" />
                        </button>
                        <Dropdown
                          show={showCryptoDD}
                          items={CRYPTO_OPTIONS}
                          onSelect={(c) => { setSelectedCrypto(c); setShowCryptoDD(false); setAmount('') }}
                          renderItem={(c) => (
                            <>
                              <img src={c.logo} alt={c.symbol} className="w-6 h-6 rounded-full" />
                              <div>
                                <p className="text-sm font-semibold text-ink">{c.symbol}</p>
                                <p className="text-xs text-ink-muted">{c.name}</p>
                              </div>
                            </>
                          )}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Rate info */}
                  <div className="bg-card-alt rounded-xl px-4 py-3 flex flex-col gap-2">
                    {[
                      { label: 'Rate', value: `1 ${selectedCrypto.symbol} = ${selectedCurrency.symbol}${currentRate.toLocaleString()}`, icon: <Info size={12} /> },
                      { label: 'Fee', value: 'Free', green: true },
                      { label: 'Settlement', value: 'After payment confirmation', icon: <Zap size={11} className="text-brand" /> },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between text-xs">
                        <span className="text-ink-muted flex items-center gap-1">{item.icon}{item.label}</span>
                        <span className={`font-bold ${item.green ? 'text-up' : 'text-ink'}`}>{item.value}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={handleBuy}
                    disabled={!amount || parseFloat(amount) <= 0}
                    className="w-full bg-brand hover:bg-brand-hover disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm py-4 rounded-xl transition-colors border-none cursor-pointer"
                  >
                    Buy {selectedCrypto.symbol}
                  </button>
                </>
              )}

              {/* ── SELL ── */}
              {mode === 'Sell' && (
                <>
                  {sellStep === 'success' ? (
                    <div className="flex flex-col items-center gap-4 py-8">
                      <div className="w-16 h-16 rounded-full bg-up-light flex items-center justify-center">
                        <ShieldCheck size={32} className="text-up" />
                      </div>
                      <p className="font-bold text-ink text-lg">Sell Order Placed!</p>
                      <p className="text-sm text-ink-muted text-center max-w-xs">
                        Your crypto has been deducted. Fiat will be sent to your bank account within minutes.
                      </p>
                      <button
                        onClick={() => { setSellStep('form'); setAmount('') }}
                        className="text-sm font-bold text-brand hover:text-brand-hover transition-colors cursor-pointer"
                      >
                        Make another trade
                      </button>
                    </div>
                  ) : sellStep === 'bank' ? (
                    <>
                      <p className="text-xs text-ink-muted bg-down-light border border-down rounded-xl px-4 py-2.5">
                        Enter your bank account to receive <strong className="text-ink">{selectedCurrency.symbol}{sellReceiveAmount}</strong> after your crypto is deducted.
                      </p>
                      <BankDetailsForm
                        selectedCurrency={selectedCurrency}
                        cryptoSymbol={selectedCrypto.symbol}
                        cryptoAmount={amount}
                        fiatAmount={sellReceiveAmount}
                        onConfirm={handleSellConfirm}
                        isProcessing={isProcessing}
                      />
                    </>
                  ) : (
                    <>
                      <p className="text-xs text-ink-muted bg-card-alt border border-line rounded-xl px-4 py-2.5">
                        Send your Bitcoin or USDT and receive local currency directly to your bank or mobile money account.
                      </p>

                      {/* You Send — crypto */}
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-bold text-ink-faint uppercase tracking-wider">
                            You Send
                          </label>
                          <span className="text-xs text-ink-muted">
                            Balance: <span className="font-bold text-ink">
                              {MOCK_WALLET[selectedCrypto.symbol as keyof typeof MOCK_WALLET]} {selectedCrypto.symbol}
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
                            <Dropdown
                              show={showCryptoDD}
                              items={CRYPTO_OPTIONS}
                              onSelect={(c) => { setSelectedCrypto(c); setShowCryptoDD(false); setAmount('') }}
                              renderItem={(c) => (
                                <>
                                  <img src={c.logo} alt={c.symbol} className="w-6 h-6 rounded-full" />
                                  <div>
                                    <p className="text-sm font-semibold text-ink">{c.symbol}</p>
                                    <p className="text-xs text-ink-muted">{c.name}</p>
                                  </div>
                                </>
                              )}
                            />
                          </div>
                        </div>
                      </div>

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
                            <Dropdown
                              show={showCurrencyDD}
                              items={CURRENCY_OPTIONS}
                              onSelect={(c) => { setSelectedCurrency(c); setShowCurrencyDD(false) }}
                              renderItem={(c) => (
                                <>
                                  <img src={c.flag} alt={c.code} className="w-6 h-4 rounded-sm object-cover" />
                                  <div>
                                    <p className="text-sm font-semibold text-ink">{c.name}</p>
                                    <p className="text-xs text-ink-muted">{c.code}</p>
                                  </div>
                                </>
                              )}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Rate info */}
                      <div className="bg-card-alt rounded-xl px-4 py-3 flex flex-col gap-2">
                        {[
                          { label: 'Rate', value: `1 ${selectedCrypto.symbol} = ${selectedCurrency.symbol}${currentRate.toLocaleString()}` },
                          { label: 'Fee', value: 'Free', green: true },
                          { label: 'Settlement', value: 'Within minutes' },
                        ].map((item) => (
                          <div key={item.label} className="flex items-center justify-between text-xs">
                            <span className="text-ink-muted">{item.label}</span>
                            <span className={`font-bold ${item.green ? 'text-up' : 'text-ink'}`}>{item.value}</span>
                          </div>
                        ))}
                      </div>

                      <button
                        onClick={() => { if (amount && parseFloat(amount) > 0) setSellStep('bank') }}
                        disabled={!amount || parseFloat(amount) <= 0}
                        className="w-full bg-brand hover:bg-brand-hover disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm py-4 rounded-xl transition-colors border-none cursor-pointer"
                      >
                        Continue to Bank Details
                      </button>
                    </>
                  )}
                </>
              )}

              {/* ── SWAP ── */}
              {mode === 'Swap' && (
                <>
                  <p className="text-xs text-ink-muted bg-brand-light border border-brand rounded-xl px-4 py-2.5">
                    Instantly swap between Bitcoin and USDT at the live market rate. Completely free, no fees.
                  </p>

                  {/* From */}
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-ink-faint uppercase tracking-wider">From</label>
                      <span className="text-xs text-ink-muted">
                        Balance: <span className="font-bold text-ink">
                          {MOCK_WALLET[fromCrypto.symbol as keyof typeof MOCK_WALLET]} {fromCrypto.symbol}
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

                  {/* Swap direction */}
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

                  {/* To */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-ink-faint uppercase tracking-wider">To</label>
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

                  {/* Rate info */}
                  <div className="bg-card-alt rounded-xl px-4 py-3 flex flex-col gap-2">
                    {[
                      { label: 'Rate', value: `1 ${fromCrypto.symbol} = ${swapRate.toLocaleString()} ${toCrypto.symbol}` },
                      { label: 'Fee', value: 'Free', green: true },
                      { label: 'Settlement', value: 'Instant', icon: <Zap size={11} className="text-brand" /> },
                    ].map((item: any) => (
                      <div key={item.label} className="flex items-center justify-between text-xs">
                        <span className="text-ink-muted">{item.label}</span>
                        <span className={`font-bold flex items-center gap-1 ${item.green ? 'text-up' : 'text-ink'}`}>
                          {item.icon}{item.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => { if (amount && parseFloat(amount) > 0) setShowSwapConfirm(true) }}
                    disabled={!amount || parseFloat(amount) <= 0}
                    className="w-full bg-brand hover:bg-brand-hover disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm py-4 rounded-xl transition-colors border-none cursor-pointer"
                  >
                    Swap {fromCrypto.symbol} to {toCrypto.symbol}
                  </button>
                </>
              )}

              {/* Security note */}
              <div className="flex items-center justify-center gap-2">
                <ShieldCheck size={13} className="text-up" />
                <span className="text-xs text-ink-faint">Secured by BitGo. KYC verified transactions only.</span>
              </div>

            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="flex flex-col gap-5">
          <WalletSummary
            selectedCurrency={selectedCurrency}
            fiatBalance={fiatBalance}
          />

          
        </div>

      </div>

      {/* Payment Modal (Buy) */}
      {showPaymentModal && paymentInstruction && (
        <PaymentModal
          instruction={paymentInstruction}
          onClose={() => setShowPaymentModal(false)}
          onConfirmPayment={handlePaymentConfirmed}
        />
      )}

      {/* Swap Confirm Modal */}
      {showSwapConfirm && (
        <SwapConfirmModal
          fromSymbol={fromCrypto.symbol}
          fromLogo={fromCrypto.logo}
          toSymbol={toCrypto.symbol}
          toLogo={toCrypto.logo}
          fromAmount={amount}
          toAmount={swapReceiveAmount}
          rate={swapRate}
          onClose={() => setShowSwapConfirm(false)}
          onConfirm={() => { setShowSwapConfirm(false); setAmount('') }}
        />
      )}

    </div>
  )
}