// components/wallet/FiatDepositModal.tsx
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Smartphone,
  Building2,
  CreditCard,
  CheckCircle,
  Copy,
  AlertCircle,
  ArrowRight,
  Wallet,
} from 'lucide-react'
import { toast } from '@/lib/toast'
import { PAYMENT_INSTRUCTIONS, MOBILE_MONEY_OPTIONS } from '@/data/mock'

type DepositMethod = 'mobile_money' | 'bank_transfer' | 'paystack' | null
type DepositStep = 'select' | 'instructions' | 'processing' | 'success'

interface FiatDepositModalProps {
  isOpen: boolean
  onClose: () => void
  selectedCurrency: { code: string; symbol: string; name: string }
  onDepositSuccess: (amount: number) => void
}

// Format number with commas (e.g., 1000 -> 1,000)
const formatNumberWithCommas = (value: string): string => {
  const num = parseFloat(value)
  if (isNaN(num)) return ''
  return num.toLocaleString('en-US')
}

// Format card number with spaces every 4 digits
const formatCardNumber = (value: string): string => {
  const cleaned = value.replace(/\s/g, '')
  const groups = cleaned.match(/.{1,4}/g)
  if (groups) {
    return groups.join(' ').slice(0, 19)
  }
  return cleaned.slice(0, 16)
}

// Format expiry date (MM/YY)
const formatExpiryDate = (value: string): string => {
  const cleaned = value.replace(/\D/g, '')
  if (cleaned.length >= 2) {
    return `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}`
  }
  return cleaned
}

// Format amount with currency symbol
const formatAmount = (value: string): string => {
  const num = parseFloat(value)
  if (isNaN(num)) return '0'
  return num.toLocaleString()
}

export default function FiatDepositModal({
  isOpen,
  onClose,
  selectedCurrency,
  onDepositSuccess,
}: FiatDepositModalProps) {
  const [selectedMethod, setSelectedMethod] = useState<DepositMethod>(null)
  const [step, setStep] = useState<DepositStep>('select')
  const [amount, setAmount] = useState('')
  const [mobileMoneyProvider, setMobileMoneyProvider] = useState('')
  const [mobileMoneyNumber, setMobileMoneyNumber] = useState('')
  const [copied, setCopied] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  // Paystack card states
  const [cardNumber, setCardNumber] = useState('')
  const [expiryDate, setExpiryDate] = useState('')
  const [cvv, setCvv] = useState('')

  const bankDetails = PAYMENT_INSTRUCTIONS[selectedCurrency.code as keyof typeof PAYMENT_INSTRUCTIONS]
  const mobileProviders = MOBILE_MONEY_OPTIONS[selectedCurrency.code] || ['MTN MoMo', 'Vodafone Cash', 'Airtel Money']

  const copyToClipboard = async (text: string) => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    toast.success('Copied to clipboard!')
    setTimeout(() => setCopied(false), 2000)
  }

  const generateReference = () => {
    return 'INQ-' + Math.random().toString(36).substring(2, 10).toUpperCase()
  }

  const handleMethodSelect = (method: DepositMethod) => {
    setSelectedMethod(method)
    setStep('instructions')
    setAmount('')
    // Reset card fields
    setCardNumber('')
    setExpiryDate('')
    setCvv('')
  }

  const formatAmountDisplay = (value: string): string => {
    if (!value) return ''
    return formatNumberWithCommas(value)
  }

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/,/g, '')
    if (rawValue === '' || /^\d*\.?\d*$/.test(rawValue)) {
      setAmount(rawValue)
    }
  }

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value)
    setCardNumber(formatted)
  }

  const handleExpiryDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatExpiryDate(e.target.value)
    if (formatted.length <= 5) {
      setExpiryDate(formatted)
    }
  }

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '')
    if (value.length <= 3) {
      setCvv(value)
    }
  }

  const handleBankDeposit = () => {
    const amountNum = parseFloat(amount)
    if (!amount || amountNum < 1000) {
      toast.error(`Minimum deposit amount is ${selectedCurrency.symbol}1,000`)
      return
    }
    setStep('processing')
    setTimeout(() => {
      setIsProcessing(false)
      setStep('success')
      onDepositSuccess(amountNum)
      toast.success(`${selectedCurrency.symbol}${formatAmount(amount)} deposited successfully!`)
      setTimeout(() => {
        onClose()
        setStep('select')
        setSelectedMethod(null)
        setAmount('')
      }, 2000)
    }, 2000)
  }

  const handleMobileMoneyDeposit = () => {
    const amountNum = parseFloat(amount)
    if (!amount || amountNum < 100) {
      toast.error(`Minimum deposit is ${selectedCurrency.symbol}100`)
      return
    }
    if (!mobileMoneyProvider || !mobileMoneyNumber) {
      toast.error('Please select provider and enter your number')
      return
    }
    setStep('processing')
    setTimeout(() => {
      setIsProcessing(false)
      setStep('success')
      onDepositSuccess(amountNum)
      toast.success(`${selectedCurrency.symbol}${formatAmount(amount)} deposited successfully!`)
      setTimeout(() => {
        onClose()
        setStep('select')
        setSelectedMethod(null)
        setAmount('')
        setMobileMoneyProvider('')
        setMobileMoneyNumber('')
      }, 2000)
    }, 2000)
  }

  const handlePaystackDeposit = () => {
    const amountNum = parseFloat(amount)
    if (!amount || amountNum < 1000) {
      toast.error(`Minimum deposit is ${selectedCurrency.symbol}1,000`)
      return
    }
    
    // Validate card fields
    const cleanCardNumber = cardNumber.replace(/\s/g, '')
    if (cleanCardNumber.length !== 16) {
      toast.error('Please enter a valid 16-digit card number')
      return
    }
    if (expiryDate.length !== 5 || !expiryDate.includes('/')) {
      toast.error('Please enter a valid expiry date (MM/YY)')
      return
    }
    if (cvv.length !== 3) {
      toast.error('Please enter a valid 3-digit CVV')
      return
    }
    
    setStep('processing')
    setTimeout(() => {
      setIsProcessing(false)
      setStep('success')
      onDepositSuccess(amountNum)
      toast.success(`${selectedCurrency.symbol}${formatAmount(amount)} deposited successfully!`)
      setTimeout(() => {
        onClose()
        setStep('select')
        setSelectedMethod(null)
        setAmount('')
        setCardNumber('')
        setExpiryDate('')
        setCvv('')
      }, 2000)
    }, 2500)
  }

  const handleBack = () => {
    setStep('select')
    setSelectedMethod(null)
    setAmount('')
    setMobileMoneyProvider('')
    setMobileMoneyNumber('')
    setCardNumber('')
    setExpiryDate('')
    setCvv('')
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
      onClick={onClose}
    >
      <div
        className="bg-card rounded-2xl w-full max-w-md shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-line">
          <div>
            <h2 className="font-bold text-ink text-lg">Deposit Funds</h2>
            <p className="text-xs text-ink-muted mt-0.5">
              Add money to your {selectedCurrency.name} wallet
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg border border-line flex items-center justify-center text-ink-muted hover:border-line-dark transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-4 sm:p-6">
          <AnimatePresence mode="wait">
            {/* Step 1: Select Deposit Method */}
            {step === 'select' && (
              <motion.div
                key="select"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div className="bg-brand-light border border-brand/20 rounded-xl p-3">
                  <p className="text-xs text-ink-muted text-center">
                    Choose your preferred deposit method. Funds will be added to your wallet instantly after confirmation.
                  </p>
                </div>

                <div className="space-y-3">
                  {/* Mobile Money Option */}
                  <button
                    onClick={() => handleMethodSelect('mobile_money')}
                    className="w-full flex items-center gap-4 p-4 border border-line rounded-xl hover:border-brand hover:bg-brand-light transition-all cursor-pointer text-left"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center">
                      <Smartphone size={20} className="text-brand" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-ink">Mobile Money</p>
                      <p className="text-xs text-ink-muted">Deposit via MTN MoMo, Vodafone Cash, Airtel Money</p>
                    </div>
                    <ArrowRight size={16} className="text-ink-muted" />
                  </button>

                  {/* Bank Transfer Option */}
                  <button
                    onClick={() => handleMethodSelect('bank_transfer')}
                    className="w-full flex items-center gap-4 p-4 border border-line rounded-xl hover:border-brand hover:bg-brand-light transition-all cursor-pointer text-left"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center">
                      <Building2 size={20} className="text-brand" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-ink">Bank Transfer</p>
                      <p className="text-xs text-ink-muted">Direct bank transfer to Inqoins account</p>
                    </div>
                    <ArrowRight size={16} className="text-ink-muted" />
                  </button>

                  {/* Paystack Option */}
                  <button
                    onClick={() => handleMethodSelect('paystack')}
                    className="w-full flex items-center gap-4 p-4 border border-line rounded-xl hover:border-brand hover:bg-brand-light transition-all cursor-pointer text-left"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center">
                      <CreditCard size={20} className="text-brand" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-ink">Pay with Card</p>
                      <p className="text-xs text-ink-muted">Pay using debit/credit card via Paystack</p>
                    </div>
                    <ArrowRight size={16} className="text-ink-muted" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Show Instructions based on method */}
            {step === 'instructions' && selectedMethod && (
              <motion.div
                key="instructions"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                {/* Back button */}
                <button
                  onClick={handleBack}
                  className="text-xs text-brand hover:underline flex items-center gap-1"
                >
                  ← Back to methods
                </button>

                {/* Mobile Money Form */}
                {selectedMethod === 'mobile_money' && (
                  <div className="space-y-4">
                    <div className="bg-up-light border border-up/20 rounded-xl p-3">
                      <p className="text-xs text-up font-semibold">Instant Deposit via Mobile Money</p>
                      <p className="text-xs text-ink-muted mt-1">
                        You'll receive a payment prompt on your phone after submitting.
                      </p>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                        Provider
                      </label>
                      <select
                        value={mobileMoneyProvider}
                        onChange={(e) => setMobileMoneyProvider(e.target.value)}
                        className="w-full bg-card-alt border border-line rounded-xl px-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors"
                      >
                        <option value="">Select provider</option>
                        {mobileProviders.map((provider) => (
                          <option key={provider} value={provider}>{provider}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                        Mobile Money Number
                      </label>
                      <input
                        type="tel"
                        value={mobileMoneyNumber}
                        onChange={(e) => setMobileMoneyNumber(e.target.value)}
                        placeholder="e.g., 0241234567"
                        className="w-full bg-card-alt border border-line rounded-xl px-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                        Amount ({selectedCurrency.code})
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted text-sm">
                          {selectedCurrency.symbol}
                        </span>
                        <input
                          type="text"
                          value={amount ? formatNumberWithCommas(amount) : ''}
                          onChange={handleAmountChange}
                          placeholder="0.00"
                          className="w-full bg-card-alt border border-line rounded-xl pl-8 pr-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {[100, 500, 1000, 5000].map((amt) => (
                        <button
                          key={amt}
                          onClick={() => setAmount(amt.toString())}
                          className="text-xs font-semibold text-brand bg-brand-light px-3 py-1.5 rounded-lg hover:bg-brand hover:text-white transition-colors"
                        >
                          {selectedCurrency.symbol}{formatNumberWithCommas(amt.toString())}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={handleMobileMoneyDeposit}
                      className="w-full bg-brand hover:bg-brand-hover text-white font-bold text-sm py-3 rounded-xl transition-colors mt-4"
                    >
                      Continue to Payment
                    </button>
                  </div>
                )}

                {/* Bank Transfer Instructions */}
                {selectedMethod === 'bank_transfer' && (
                  <div className="space-y-4">
                    <div className="bg-warning-light border border-warning/30 rounded-xl p-3">
                      <p className="text-xs text-warning font-semibold">Bank Transfer Instructions</p>
                      <p className="text-xs text-ink-muted mt-1">
                        Make a transfer to the account below. Funds will be credited automatically.
                      </p>
                    </div>

                    <div className="bg-card-alt border border-line rounded-xl p-4 space-y-3">
                      <div>
                        <p className="text-xs text-ink-muted mb-1">Bank Name</p>
                        <p className="text-sm font-bold text-ink">{bankDetails?.bankName || 'Inqoins Bank'}</p>
                      </div>
                      <div>
                        <p className="text-xs text-ink-muted mb-1">Account Number</p>
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-bold text-ink">{bankDetails?.accountNumber || '0123456789'}</p>
                          <button
                            onClick={() => copyToClipboard(bankDetails?.accountNumber || '0123456789')}
                            className="text-xs text-brand flex items-center gap-1"
                          >
                            <Copy size={12} /> {copied ? 'Copied!' : 'Copy'}
                          </button>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-ink-muted mb-1">Account Name</p>
                        <p className="text-sm font-bold text-ink">{bankDetails?.accountName || 'Inqoins Limited'}</p>
                      </div>
                      <div>
                        <p className="text-xs text-ink-muted mb-1">Reference</p>
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-mono text-ink">{generateReference()}</p>
                          <button
                            onClick={() => copyToClipboard(generateReference())}
                            className="text-xs text-brand flex items-center gap-1"
                          >
                            <Copy size={12} /> Copy
                          </button>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                        Amount to Deposit ({selectedCurrency.code})
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted text-sm">
                          {selectedCurrency.symbol}
                        </span>
                        <input
                          type="text"
                          value={amount ? formatNumberWithCommas(amount) : ''}
                          onChange={handleAmountChange}
                          placeholder="0.00"
                          className="w-full bg-card-alt border border-line rounded-xl pl-8 pr-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {[10000, 50000, 100000, 500000].map((amt) => (
                        <button
                          key={amt}
                          onClick={() => setAmount(amt.toString())}
                          className="text-xs font-semibold text-brand bg-brand-light px-3 py-1.5 rounded-lg hover:bg-brand hover:text-white transition-colors"
                        >
                          {selectedCurrency.symbol}{formatNumberWithCommas(amt.toString())}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={handleBankDeposit}
                      disabled={!amount || parseFloat(amount) < 1000}
                      className="w-full bg-brand hover:bg-brand-hover disabled:opacity-50 text-white font-bold text-sm py-3 rounded-xl transition-colors mt-2"
                    >
                      I Have Made the Transfer
                    </button>

                    <div className="flex items-start gap-2 bg-card-alt border border-line rounded-xl px-3 py-2">
                      <AlertCircle size={12} className="text-ink-faint shrink-0 mt-0.5" />
                      <p className="text-[10px] text-ink-muted">
                        Funds will be credited within 5-10 minutes after transfer confirmation.
                      </p>
                    </div>
                  </div>
                )}

                {/* Paystack Card Payment - With proper validation */}
                {selectedMethod === 'paystack' && (
                  <div className="space-y-4">
                    <div className="bg-brand-light border border-brand/20 rounded-xl p-3">
                      <p className="text-xs text-brand font-semibold">Secure Card Payment</p>
                      <p className="text-xs text-ink-muted mt-1">
                        Powered by Paystack. Your card details are encrypted and secure.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                          Card Number
                        </label>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={handleCardNumberChange}
                          placeholder="4242 4242 4242 4242"
                          maxLength={19}
                          className="w-full bg-card-alt border border-line rounded-xl px-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors font-mono"
                        />
                        <p className="text-[10px] text-ink-faint mt-1">Enter 16-digit card number</p>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                            Expiry Date
                          </label>
                          <input
                            type="text"
                            value={expiryDate}
                            onChange={handleExpiryDateChange}
                            placeholder="MM/YY"
                            maxLength={5}
                            className="w-full bg-card-alt border border-line rounded-xl px-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors font-mono"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                            CVV
                          </label>
                          <input
                            type="password"
                            value={cvv}
                            onChange={handleCvvChange}
                            placeholder="123"
                            maxLength={3}
                            className="w-full bg-card-alt border border-line rounded-xl px-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors font-mono"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-1.5">
                          Amount ({selectedCurrency.code})
                        </label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted text-sm">
                            {selectedCurrency.symbol}
                          </span>
                          <input
                            type="text"
                            value={amount ? formatNumberWithCommas(amount) : ''}
                            onChange={handleAmountChange}
                            placeholder="0.00"
                            className="w-full bg-card-alt border border-line rounded-xl pl-8 pr-4 py-2.5 text-sm text-ink outline-none focus:border-brand transition-colors"
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {[1000, 5000, 10000, 50000].map((amt) => (
                          <button
                            key={amt}
                            onClick={() => setAmount(amt.toString())}
                            className="text-xs font-semibold text-brand bg-brand-light px-3 py-1.5 rounded-lg hover:bg-brand hover:text-white transition-colors"
                          >
                            {selectedCurrency.symbol}{formatNumberWithCommas(amt.toString())}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={handlePaystackDeposit}
                      disabled={!amount || parseFloat(amount) < 1000}
                      className="w-full bg-brand hover:bg-brand-hover disabled:opacity-50 text-white font-bold text-sm py-3 rounded-xl transition-colors mt-2"
                    >
                      Pay {selectedCurrency.symbol}{formatAmount(amount)}
                    </button>

                    <div className="flex items-center justify-center gap-2">
                      <CreditCard size={12} className="text-ink-faint" />
                      <span className="text-[10px] text-ink-faint">Secured by Paystack</span>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* Step 3: Processing */}
            {step === 'processing' && (
              <motion.div
                key="processing"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <div className="w-16 h-16 mx-auto mb-4">
                  <div className="w-full h-full rounded-full border-4 border-line border-t-brand animate-spin" />
                </div>
                <p className="font-semibold text-ink">Processing Deposit</p>
                <p className="text-xs text-ink-muted mt-1">Please wait while we confirm your payment...</p>
              </motion.div>
            )}

            {/* Step 4: Success */}
            {step === 'success' && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-up-light flex items-center justify-center">
                  <CheckCircle size={32} className="text-up" />
                </div>
                <p className="font-bold text-ink text-lg">Deposit Successful!</p>
                <p className="text-sm text-ink-muted mt-1">
                  {selectedCurrency.symbol}{formatAmount(amount)} has been added to your wallet.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}