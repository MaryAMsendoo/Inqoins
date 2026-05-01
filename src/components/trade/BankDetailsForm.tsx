import { useState } from 'react'
import { CheckCircle, Building2 } from 'lucide-react'
import type { BankDetails, CurrencyOption } from '@/types'

const BANKS: Record<string, string[]> = {
  NGN: ['Access Bank', 'GTBank', 'First Bank', 'Zenith Bank', 'UBA', 'Stanbic IBTC', 'Fidelity Bank', 'Sterling Bank'],
  GHS: ['Ghana Commercial Bank', 'Ecobank', 'Absa Bank', 'Standard Chartered', 'Fidelity Bank Ghana'],
  BWP: ['First National Bank', 'Standard Bank Botswana', 'Barclays Botswana', 'Stanbic Bank'],
  XOF: ['Ecobank', 'Bank of Africa', 'Coris Bank', 'SGBF'],
  SLL: ['Sierra Leone Commercial Bank', 'Rokel Commercial Bank', 'Union Trust Bank'],
}

interface BankDetailsFormProps {
  selectedCurrency: CurrencyOption
  cryptoSymbol: string
  cryptoAmount: string
  fiatAmount: string
  onConfirm: (details: BankDetails) => void
  isProcessing: boolean
}

export default function BankDetailsForm({
  selectedCurrency,
  cryptoSymbol,
  cryptoAmount,
  fiatAmount,
  onConfirm,
  isProcessing,
}: BankDetailsFormProps) {
  const [bankDetails, setBankDetails] = useState<BankDetails>({
    bankName: '',
    accountNumber: '',
    accountName: '',
  })
  const [step, setStep] = useState<'form' | 'confirm'>('form')
  const [errors, setErrors] = useState<Partial<BankDetails>>({})

  const banks = BANKS[selectedCurrency.code] || BANKS.NGN

  const validate = () => {
    const newErrors: Partial<BankDetails> = {}
    if (!bankDetails.bankName) newErrors.bankName = 'Select your bank'
    if (!bankDetails.accountNumber || bankDetails.accountNumber.length < 8)
      newErrors.accountNumber = 'Enter a valid account number'
    if (!bankDetails.accountName || bankDetails.accountName.length < 3)
      newErrors.accountName = 'Enter your account name'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validate()) setStep('confirm')
  }

  if (step === 'confirm') {
    return (
      <div className="flex flex-col gap-4">

        {/* Summary */}
        <div className="bg-card-alt border border-line rounded-xl overflow-hidden">
          <p className="text-xs font-bold text-ink-faint uppercase tracking-wider px-4 pt-3 pb-2">
            Order Summary
          </p>
          {[
            { label: 'You Send', value: `${cryptoAmount} ${cryptoSymbol}` },
            { label: 'You Receive', value: `${selectedCurrency.symbol}${fiatAmount}` },
            { label: 'Bank', value: bankDetails.bankName },
            { label: 'Account Number', value: bankDetails.accountNumber },
            { label: 'Account Name', value: bankDetails.accountName },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between px-4 py-3 border-t border-line">
              <p className="text-xs text-ink-muted">{item.label}</p>
              <p className="text-sm font-bold text-ink">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="flex items-start gap-2 bg-down-light rounded-xl px-4 py-3">
          <CheckCircle size={14} className="text-down mt-0.5 shrink-0" />
          <p className="text-xs text-ink-muted leading-relaxed">
            Once confirmed, your <strong className="text-ink">{cryptoAmount} {cryptoSymbol}</strong> will be deducted immediately and <strong className="text-ink">{selectedCurrency.symbol}{fiatAmount}</strong> will be sent to your account within minutes.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setStep('form')}
            className="flex-1 py-3.5 rounded-xl border border-line text-sm font-semibold text-ink-muted hover:border-line-dark transition-colors cursor-pointer bg-transparent"
          >
            Back
          </button>
          <button
            onClick={() => onConfirm(bankDetails)}
            disabled={isProcessing}
            className="flex-1 py-3.5 rounded-xl bg-brand hover:bg-brand-hover disabled:opacity-50 text-white text-sm font-bold transition-colors border-none cursor-pointer"
          >
            {isProcessing ? 'Processing...' : 'Confirm Sell'}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 bg-card-alt border border-line rounded-xl px-4 py-3">
        <Building2 size={15} className="text-brand" />
        <p className="text-xs text-ink-muted">
          Enter your bank details to receive <strong className="text-ink">{selectedCurrency.symbol}{fiatAmount}</strong>
        </p>
      </div>

      {/* Bank selector */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold text-ink-faint uppercase tracking-wider">
          Your Bank
        </label>
        <select
          value={bankDetails.bankName}
          onChange={(e) => setBankDetails({ ...bankDetails, bankName: e.target.value })}
          className={`w-full bg-card-alt border rounded-xl px-4 py-3 text-sm text-ink outline-none transition-colors cursor-pointer
            ${errors.bankName ? 'border-down' : 'border-line hover:border-line-dark focus:border-brand'}`}
        >
          <option value="">Select your bank</option>
          {banks.map((bank) => (
            <option key={bank} value={bank}>{bank}</option>
          ))}
        </select>
        {errors.bankName && (
          <p className="text-xs text-down">{errors.bankName}</p>
        )}
      </div>

      {/* Account number */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold text-ink-faint uppercase tracking-wider">
          Account Number
        </label>
        <input
          type="text"
          placeholder="Enter account number"
          value={bankDetails.accountNumber}
          maxLength={10}
          onChange={(e) => setBankDetails({ ...bankDetails, accountNumber: e.target.value.replace(/\D/g, '') })}
          className={`w-full bg-card-alt border rounded-xl px-4 py-3 text-sm text-ink outline-none transition-colors
            ${errors.accountNumber ? 'border-down' : 'border-line hover:border-line-dark focus:border-brand'}`}
        />
        {errors.accountNumber && (
          <p className="text-xs text-down">{errors.accountNumber}</p>
        )}
      </div>

      {/* Account name */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold text-ink-faint uppercase tracking-wider">
          Account Name
        </label>
        <input
          type="text"
          placeholder="Enter account name"
          value={bankDetails.accountName}
          onChange={(e) => setBankDetails({ ...bankDetails, accountName: e.target.value })}
          className={`w-full bg-card-alt border rounded-xl px-4 py-3 text-sm text-ink outline-none transition-colors
            ${errors.accountName ? 'border-down' : 'border-line hover:border-line-dark focus:border-brand'}`}
        />
        {errors.accountName && (
          <p className="text-xs text-down">{errors.accountName}</p>
        )}
      </div>

      <button
        onClick={handleNext}
        className="w-full bg-brand hover:bg-brand-hover text-white font-bold text-sm py-4 rounded-xl transition-colors border-none cursor-pointer"
      >
        Continue
      </button>
    </div>
  )
}