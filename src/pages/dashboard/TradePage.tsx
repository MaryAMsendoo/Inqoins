import { useState, useMemo } from 'react'
import {
  ArrowLeftRight,
  ChevronDown,
  ShieldCheck,
  Zap,
  Info,
  ArrowUpRight,
} from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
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

const modeColors: Record<TradeMode, { active: string; border: string; text: string }> = {
  Buy:  { active: 'bg-up-light border-b-2 border-up text-up', border: 'border-up', text: 'text-up' },
  Sell: { active: 'bg-down-light border-b-2 border-down text-down', border: 'border-down', text: 'text-down' },
  Swap: { active: 'bg-brand-light border-b-2 border-brand text-brand', border: 'border-brand', text: 'text-brand' },
}

const infoBannerColors: Record<TradeMode, string> = {
  Buy:  'bg-up-light border border-up/30 text-up',
  Sell: 'bg-down-light border border-down/30 text-ink-muted',
  Swap: 'bg-brand-light border border-brand/30 text-brand',
}

function Dropdown({
  show,
  items,
  onSelect,
  renderItem,
}: {
  show: boolean
  items: any[]
  onSelect: (item: any) => void
  renderItem: (item: any) => React.ReactNode
}) {
  return show ? (
    <motion.div
      initial={{ opacity: 0, y: -6, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -4, scale: 0.97 }}
      transition={{ duration: 0.16 }}
      className="absolute right-0 mt-2 w-52 bg-card border border-line rounded-xl shadow-xl z-30 overflow-hidden"
    >
      {items.map((item, i) => (
        <button
          key={i}
          onClick={() => onSelect(item)}
          className="w-full flex items-center gap-3 px-4 py-3 hover:bg-brand-light transition-colors text-left cursor-pointer border-none bg-transparent"
        >
          {renderItem(item)}
        </button>
      ))}
    </motion.div>
  ) : null
}

function RateRow({ label, value, green, icon }: { label: string; value: string; green?: boolean; icon?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between text-xs">
      <span className="text-ink-muted flex items-center gap-1">{icon}{label}</span>
      <span className={`font-bold flex items-center gap-1 ${green ? 'text-up' : 'text-ink'}`}>{value}</span>
    </div>
  )
}

function Divider() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-px bg-line" />
      <div className="w-8 h-8 rounded-full border border-line bg-card flex items-center justify-center text-ink-muted shrink-0">
        <ArrowLeftRight size={14} />
      </div>
      <div className="flex-1 h-px bg-line" />
    </div>
  )
}

export default function TradePage() {
  const [mode, setMode] = useState<TradeMode>('Buy')
  const [amount, setAmount] = useState('')

  const [selectedCrypto, setSelectedCrypto] = useState(CRYPTO_OPTIONS[0])
  const [selectedCurrency, setSelectedCurrency] = useState(CURRENCY_OPTIONS[0])
  const [showCryptoDD, setShowCryptoDD] = useState(false)
  const [showCurrencyDD, setShowCurrencyDD] = useState(false)

  const [fromCrypto, setFromCrypto] = useState(CRYPTO_OPTIONS[0])
  const [toCrypto, setToCrypto] = useState(CRYPTO_OPTIONS[1])
  const [showSwapConfirm, setShowSwapConfirm] = useState(false)

  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [paymentInstruction, setPaymentInstruction] = useState<any>(null)

  const [sellStep, setSellStep] = useState<'form' | 'bank' | 'success'>('form')
  const [isProcessing, setIsProcessing] = useState(false)

  const currentRate = selectedCrypto[selectedCurrency.priceKey as keyof typeof selectedCrypto] as number
  const fiatBalance = MOCK_FIAT_BALANCES[selectedCurrency.code] || 0

  const buyReceiveAmount = useMemo(() => {
    if (!amount || isNaN(parseFloat(amount))) return '0.00000000'
    return (parseFloat(amount) / currentRate).toFixed(8)
  }, [amount, currentRate])

  const sellReceiveAmount = useMemo(() => {
    if (!amount || isNaN(parseFloat(amount))) return '0.00'
    return (parseFloat(amount) * currentRate).toLocaleString(undefined, { maximumFractionDigits: 2 })
  }, [amount, currentRate])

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

  const handleSellConfirm = async (_details: BankDetails) => {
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

  const CryptoSelector = ({ value, open, onToggle, onSelect }: {
    value: CryptoOption; open: boolean; onToggle: () => void; onSelect: (c: CryptoOption) => void
  }) => (
    <div className="relative">
      <button
        onClick={onToggle}
        className="flex items-center gap-1.5 sm:gap-2 bg-card border border-line rounded-lg px-2.5 sm:px-3 py-2 hover:border-brand transition-colors cursor-pointer"
      >
        <img src={value.logo} alt={value.symbol} className="w-4 h-4 sm:w-5 sm:h-5 rounded-full" />
        <span className="text-sm font-bold text-ink">{value.symbol}</span>
        <ChevronDown size={12} className="text-ink-faint" />
      </button>
      <AnimatePresence>
        <Dropdown
          show={open}
          items={CRYPTO_OPTIONS}
          onSelect={(c) => { onSelect(c); setAmount('') }}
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
      </AnimatePresence>
    </div>
  )

  const CurrencySelector = ({ open, onToggle, onSelect }: {
    open: boolean; onToggle: () => void; onSelect: (c: CurrencyOption) => void
  }) => (
    <div className="relative">
      <button
        onClick={onToggle}
        className="flex items-center gap-1.5 sm:gap-2 bg-card border border-line rounded-lg px-2.5 sm:px-3 py-2 hover:border-brand transition-colors cursor-pointer"
      >
        <img src={selectedCurrency.flag} alt={selectedCurrency.code} className="w-5 h-3.5 rounded-sm object-cover" />
        <span className="text-sm font-bold text-ink">{selectedCurrency.code}</span>
        <ChevronDown size={12} className="text-ink-faint" />
      </button>
      <AnimatePresence>
        <Dropdown
          show={open}
          items={CURRENCY_OPTIONS}
          onSelect={(c) => { onSelect(c); setAmount('') }}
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
      </AnimatePresence>
    </div>
  )

  return (
    <div className="px-4 py-5 sm:p-6 max-w-6xl mx-auto">

      {/* Header */}
      <div className="mb-5 sm:mb-6">
        <h1 className="font-display text-xl sm:text-2xl font-black text-ink">Trade</h1>
        <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
          Buy, sell, and swap Bitcoin and USDT with your local currency
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">

        {/* Trade form */}
        <div className="lg:col-span-2">
          <div className="bg-card border border-line rounded-2xl overflow-hidden">

            {/* Tabs */}
            <div className="flex border-b border-line">
              {(['Buy', 'Sell', 'Swap'] as TradeMode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => { setMode(m); setAmount(''); setSellStep('form') }}
                  className={`flex-1 py-3.5 sm:py-4 text-sm font-bold border-none transition-colors cursor-pointer
                    ${mode === m ? modeColors[m].active : 'text-ink-muted bg-card hover:text-ink hover:bg-card-alt'}`}
                >
                  {m}
                </button>
              ))}
            </div>

            <div className="p-4 sm:p-6 flex flex-col gap-4 sm:gap-5">

              {/* ── BUY ── */}
              {mode === 'Buy' && (
                <>
                  <p className={`text-xs rounded-xl px-3.5 py-2.5 leading-relaxed ${infoBannerColors.Buy}`}>
                    Pay with your local currency and receive BTC or USDT in your wallet instantly after payment confirmation.
                  </p>

                  {/* You Pay */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-ink-faint uppercase tracking-wider">You Pay</label>
                    <div className="flex items-center gap-2 sm:gap-3 bg-card-alt border border-line rounded-xl px-3.5 sm:px-4 py-3 sm:py-3.5 focus-within:border-brand transition-colors">
                      <input
                        type="number"
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="flex-1 bg-transparent text-xl sm:text-2xl font-black text-ink outline-none placeholder:text-ink-faint font-display min-w-0"
                      />
                      <CurrencySelector
                        open={showCurrencyDD}
                        onToggle={() => { setShowCurrencyDD(!showCurrencyDD); setShowCryptoDD(false) }}
                        onSelect={(c) => { setSelectedCurrency(c); setShowCurrencyDD(false) }}
                      />
                    </div>
                    {/* Quick amounts — scrollable on mobile */}
                    <div className="flex items-center gap-2 mt-1 overflow-x-auto pb-1 scrollbar-hide">
                      {(quickAmounts[selectedCurrency.code] || []).map((amt) => (
                        <button
                          key={amt}
                          onClick={() => setAmount(amt.replace(/,/g, ''))}
                          className="text-xs font-semibold text-brand bg-brand-light px-3 py-1.5 rounded-lg hover:bg-brand hover:text-white transition-colors cursor-pointer border-none whitespace-nowrap shrink-0"
                        >
                          {selectedCurrency.symbol}{amt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Divider />

                  {/* You Receive */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-ink-faint uppercase tracking-wider">You Receive</label>
                    <div className="flex items-center gap-2 sm:gap-3 bg-up-light border border-line rounded-xl px-3.5 sm:px-4 py-3 sm:py-3.5">
                      <p className="flex-1 text-xl sm:text-2xl font-black text-ink font-display truncate">{buyReceiveAmount}</p>
                      <CryptoSelector
                        value={selectedCrypto}
                        open={showCryptoDD}
                        onToggle={() => { setShowCryptoDD(!showCryptoDD); setShowCurrencyDD(false) }}
                        onSelect={(c) => { setSelectedCrypto(c); setShowCryptoDD(false) }}
                      />
                    </div>
                  </div>

                  <div className="bg-card-alt rounded-xl px-4 py-3 flex flex-col gap-2">
                    <RateRow label="Rate" value={`1 ${selectedCrypto.symbol} = ${selectedCurrency.symbol}${currentRate.toLocaleString()}`} icon={<Info size={11} />} />
                    <RateRow label="Fee" value="Free" green />
                    <RateRow label="Settlement" value="After payment confirmation" icon={<Zap size={11} className="text-brand" />} />
                  </div>

                  <button
                    onClick={handleBuy}
                    disabled={!amount || parseFloat(amount) <= 0}
                    className="w-full bg-brand hover:bg-brand-hover disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm py-3.5 sm:py-4 rounded-xl transition-colors border-none cursor-pointer flex items-center justify-center gap-2"
                  >
                    Buy {selectedCrypto.symbol} <ArrowUpRight size={15} />
                  </button>
                </>
              )}

              {/* ── SELL ── */}
              {mode === 'Sell' && (
                <>
                  {sellStep === 'success' ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center gap-4 py-8"
                    >
                      <div className="w-16 h-16 rounded-full bg-up-light flex items-center justify-center">
                        <ShieldCheck size={30} className="text-up" />
                      </div>
                      <p className="font-bold text-ink text-lg">Sell Order Placed!</p>
                      <p className="text-sm text-ink-muted text-center max-w-xs">
                        Your crypto has been deducted. Fiat will be sent to your bank within minutes.
                      </p>
                      <button
                        onClick={() => { setSellStep('form'); setAmount('') }}
                        className="text-sm font-bold text-brand hover:text-brand-hover transition-colors cursor-pointer"
                      >
                        Make another trade
                      </button>
                    </motion.div>
                  ) : sellStep === 'bank' ? (
                    <>
                      <p className={`text-xs rounded-xl px-3.5 py-2.5 leading-relaxed ${infoBannerColors.Sell}`}>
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
                      <p className={`text-xs rounded-xl px-3.5 py-2.5 leading-relaxed ${infoBannerColors.Sell}`}>
                        Send your Bitcoin or USDT and receive local currency directly to your bank or mobile money account.
                      </p>

                      {/* You Send */}
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-bold text-ink-faint uppercase tracking-wider">You Send</label>
                          <span className="text-xs text-ink-muted">
                            Balance: <span className="font-bold text-ink">
                              {MOCK_WALLET[selectedCrypto.symbol as keyof typeof MOCK_WALLET]} {selectedCrypto.symbol}
                            </span>
                          </span>
                        </div>
                        <div className="flex items-center gap-2 sm:gap-3 bg-card-alt border border-line rounded-xl px-3.5 sm:px-4 py-3 sm:py-3.5 focus-within:border-brand transition-colors">
                          <input
                            type="number"
                            placeholder="0.00"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="flex-1 bg-transparent text-xl sm:text-2xl font-black text-ink outline-none placeholder:text-ink-faint font-display min-w-0"
                          />
                          <CryptoSelector
                            value={selectedCrypto}
                            open={showCryptoDD}
                            onToggle={() => { setShowCryptoDD(!showCryptoDD); setShowCurrencyDD(false) }}
                            onSelect={(c) => { setSelectedCrypto(c); setShowCryptoDD(false) }}
                          />
                        </div>
                      </div>

                      <Divider />

                      {/* You Get */}
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold text-ink-faint uppercase tracking-wider">You Get</label>
                        <div className="flex items-center gap-2 sm:gap-3 bg-up-light border border-line rounded-xl px-3.5 sm:px-4 py-3 sm:py-3.5">
                          <p className="flex-1 text-xl sm:text-2xl font-black text-ink font-display truncate">{sellReceiveAmount}</p>
                          <CurrencySelector
                            open={showCurrencyDD}
                            onToggle={() => { setShowCurrencyDD(!showCurrencyDD); setShowCryptoDD(false) }}
                            onSelect={(c) => { setSelectedCurrency(c); setShowCurrencyDD(false) }}
                          />
                        </div>
                      </div>

                      <div className="bg-card-alt rounded-xl px-4 py-3 flex flex-col gap-2">
                        <RateRow label="Rate" value={`1 ${selectedCrypto.symbol} = ${selectedCurrency.symbol}${currentRate.toLocaleString()}`} />
                        <RateRow label="Fee" value="Free" green />
                        <RateRow label="Settlement" value="Within minutes" />
                      </div>

                      <button
                        onClick={() => { if (amount && parseFloat(amount) > 0) setSellStep('bank') }}
                        disabled={!amount || parseFloat(amount) <= 0}
                        className="w-full bg-brand hover:bg-brand-hover disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm py-3.5 sm:py-4 rounded-xl transition-colors border-none cursor-pointer"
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
                  <p className={`text-xs rounded-xl px-3.5 py-2.5 leading-relaxed ${infoBannerColors.Swap}`}>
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
                    <div className="flex items-center gap-2 sm:gap-3 bg-card-alt border border-line rounded-xl px-3.5 sm:px-4 py-3 sm:py-3.5 focus-within:border-brand transition-colors">
                      <input
                        type="number"
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="flex-1 bg-transparent text-xl sm:text-2xl font-black text-ink outline-none placeholder:text-ink-faint font-display min-w-0"
                      />
                      <div className="flex items-center gap-1.5 bg-card border border-line rounded-lg px-2.5 py-2 shrink-0">
                        <img src={fromCrypto.logo} alt={fromCrypto.symbol} className="w-4 h-4 sm:w-5 sm:h-5 rounded-full" />
                        <span className="text-sm font-bold text-ink">{fromCrypto.symbol}</span>
                      </div>
                    </div>
                  </div>

                  {/* Swap direction button */}
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-px bg-line" />
                    <button
                      onClick={handleSwapDirection}
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-line bg-card flex items-center justify-center hover:border-brand hover:text-brand transition-colors cursor-pointer text-ink-muted shrink-0"
                    >
                      <ArrowLeftRight size={14} />
                    </button>
                    <div className="flex-1 h-px bg-line" />
                  </div>

                  {/* To */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-ink-faint uppercase tracking-wider">To</label>
                    <div className="flex items-center gap-2 sm:gap-3 bg-up-light border border-line rounded-xl px-3.5 sm:px-4 py-3 sm:py-3.5">
                      <p className="flex-1 text-xl sm:text-2xl font-black text-ink font-display truncate">{swapReceiveAmount}</p>
                      <div className="flex items-center gap-1.5 bg-card border border-line rounded-lg px-2.5 py-2 shrink-0">
                        <img src={toCrypto.logo} alt={toCrypto.symbol} className="w-4 h-4 sm:w-5 sm:h-5 rounded-full" />
                        <span className="text-sm font-bold text-ink">{toCrypto.symbol}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-card-alt rounded-xl px-4 py-3 flex flex-col gap-2">
                    <RateRow label="Rate" value={`1 ${fromCrypto.symbol} = ${swapRate.toLocaleString()} ${toCrypto.symbol}`} />
                    <RateRow label="Fee" value="Free" green />
                    <RateRow label="Settlement" value="Instant" icon={<Zap size={11} className="text-brand" />} />
                  </div>

                  <button
                    onClick={() => { if (amount && parseFloat(amount) > 0) setShowSwapConfirm(true) }}
                    disabled={!amount || parseFloat(amount) <= 0}
                    className="w-full bg-brand hover:bg-brand-hover disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm py-3.5 sm:py-4 rounded-xl transition-colors border-none cursor-pointer flex items-center justify-center gap-2"
                  >
                    Swap {fromCrypto.symbol} → {toCrypto.symbol}
                  </button>
                </>
              )}

              {/* Security note */}
              <div className="flex items-center justify-center gap-2 pt-1">
                <ShieldCheck size={12} className="text-up shrink-0" />
                <span className="text-xs text-ink-faint text-center">Secured by BitGo. KYC verified transactions only.</span>
              </div>

            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="flex flex-col gap-4 sm:gap-5">
          <WalletSummary selectedCurrency={selectedCurrency} fiatBalance={fiatBalance} />
        </div>

      </div>

      {/* Payment Modal */}
      {showPaymentModal && paymentInstruction && (
        <PaymentModal
          instruction={paymentInstruction}
          onClose={() => setShowPaymentModal(false)}
          onConfirmPayment={() => { setShowPaymentModal(false); setAmount('') }}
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