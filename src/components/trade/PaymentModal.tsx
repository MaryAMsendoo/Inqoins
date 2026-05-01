import { useState, useEffect } from 'react'
import { Copy, CheckCircle, Clock, X, AlertCircle } from 'lucide-react'
import type { PaymentInstruction } from '@/types'

interface PaymentModalProps {
  instruction: PaymentInstruction
  onClose: () => void
  onConfirmPayment: () => void
}

export default function PaymentModal({
  instruction,
  onClose,
  onConfirmPayment,
}: PaymentModalProps) {
  const [copied, setCopied] = useState<string | null>(null)
  const [timeLeft, setTimeLeft] = useState(0)
  const [confirmed, setConfirmed] = useState(false)

  useEffect(() => {
    const update = () => {
      const remaining = Math.max(0, Math.floor((instruction.expiresAt - Date.now()) / 1000))
      setTimeLeft(remaining)
    }
    update()
    const interval = setInterval(update, 1000)
    return () => clearInterval(interval)
  }, [instruction.expiresAt])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const isExpired = timeLeft === 0

  const copyToClipboard = async (text: string, field: string) => {
    await navigator.clipboard.writeText(text)
    setCopied(field)
    setTimeout(() => setCopied(null), 2000)
  }

  const handleConfirm = () => {
    setConfirmed(true)
    setTimeout(() => {
      onConfirmPayment()
    }, 1500)
  }

  const CopyButton = ({ value, field }: { value: string; field: string }) => (
    <button
      onClick={() => copyToClipboard(value, field)}
      className="flex items-center gap-1.5 text-xs font-semibold text-brand hover:text-brand-hover transition-colors cursor-pointer"
    >
      {copied === field ? (
        <>
          <CheckCircle size={13} className="text-up" />
          <span className="text-up">Copied</span>
        </>
      ) : (
        <>
          <Copy size={13} />
          Copy
        </>
      )}
    </button>
  )

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
    >
      <div className="bg-card rounded-2xl w-full max-w-md shadow-xl overflow-hidden">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-line">
          <div>
            <p className="font-bold text-ink">Complete Payment</p>
            <p className="text-xs text-ink-muted mt-0.5">
              Transfer exactly the amount below to confirm your order
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg border border-line flex items-center justify-center hover:border-line-dark text-ink-muted cursor-pointer bg-transparent"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-4">

          {/* Timer */}
          <div className={`flex items-center justify-between rounded-xl px-4 py-3
            ${isExpired ? 'bg-down-light border border-down' : 'bg-warning-light border border-warning'}`}
          >
            <div className="flex items-center gap-2">
              {isExpired
                ? <AlertCircle size={16} className="text-down" />
                : <Clock size={16} className="text-warning" />
              }
              <span className={`text-xs font-bold ${isExpired ? 'text-down' : 'text-warning'}`}>
                {isExpired ? 'Order expired. Please try again.' : 'Time remaining to pay'}
              </span>
            </div>
            {!isExpired && (
              <span className="font-display text-lg font-black text-ink">
                {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
              </span>
            )}
          </div>

          {/* Amount to pay */}
          <div className="bg-brand-light border border-brand rounded-xl px-4 py-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-ink-muted mb-1">Exact Amount to Transfer</p>
              <p className="font-display text-2xl font-black text-ink">
                {instruction.currency === 'NGN' && '₦'}
                {instruction.currency === 'GHS' && 'GH₵'}
                {instruction.currency === 'BWP' && 'P'}
                {instruction.currency === 'XOF' && 'CFA'}
                {instruction.currency === 'SLL' && 'Le'}
                {instruction.amount.toLocaleString()}
              </p>
              <p className="text-xs text-ink-muted mt-0.5">{instruction.currency}</p>
            </div>
            <CopyButton value={instruction.amount.toString()} field="amount" />
          </div>

          {/* Bank details */}
          <div className="bg-card-alt border border-line rounded-xl overflow-hidden">
            <p className="text-xs font-bold text-ink-faint uppercase tracking-wider px-4 pt-3 pb-2">
              Transfer To
            </p>

            {[
              { label: 'Bank Name', value: instruction.bankName },
              { label: 'Account Number', value: instruction.accountNumber },
              { label: 'Account Name', value: instruction.accountName },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between px-4 py-3 border-t border-line"
              >
                <div>
                  <p className="text-xs text-ink-muted">{item.label}</p>
                  <p className="text-sm font-bold text-ink mt-0.5">{item.value}</p>
                </div>
                <CopyButton value={item.value} field={item.label} />
              </div>
            ))}

            {/* Payment reference */}
            <div className="flex items-center justify-between px-4 py-3 border-t border-line bg-brand-light">
              <div>
                <p className="text-xs text-ink-muted">Payment Reference</p>
                <p className="text-sm font-black text-brand mt-0.5 font-display">
                  {instruction.reference}
                </p>
                <p className="text-[10px] text-ink-muted mt-0.5">
                  Use this as your transfer narration/description
                </p>
              </div>
              <CopyButton value={instruction.reference} field="reference" />
            </div>
          </div>

          {/* Important note */}
          <div className="flex items-start gap-2 bg-card-alt rounded-xl px-4 py-3">
            <AlertCircle size={14} className="text-warning mt-0.5 shrink-0" />
            <p className="text-xs text-ink-muted leading-relaxed">
              Transfer the <strong className="text-ink">exact amount</strong> and include the <strong className="text-ink">payment reference</strong> in your transfer description. Wrong amounts or missing references will delay your order.
            </p>
          </div>

          {/* Confirm button */}
          {confirmed ? (
            <div className="flex items-center justify-center gap-2 bg-up-light border border-up rounded-xl py-4">
              <CheckCircle size={18} className="text-up" />
              <span className="text-sm font-bold text-up">Payment confirmed! Order is being processed.</span>
            </div>
          ) : (
            <button
              onClick={handleConfirm}
              disabled={isExpired}
              className="w-full bg-brand hover:bg-brand-hover disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm py-4 rounded-xl transition-colors border-none cursor-pointer"
            >
              I have made this payment
            </button>
          )}

        </div>
      </div>
    </div>
  )
}