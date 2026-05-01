import { ArrowRight, ShieldCheck, Zap, X, CheckCircle } from 'lucide-react'
import { useState } from 'react'

interface SwapConfirmModalProps {
  fromSymbol: string
  fromLogo: string
  toSymbol: string
  toLogo: string
  fromAmount: string
  toAmount: string
  rate: number
  onClose: () => void
  onConfirm: () => void
}

export default function SwapConfirmModal({
  fromSymbol,
  fromLogo,
  toSymbol,
  toLogo,
  fromAmount,
  toAmount,
  rate,
  onClose,
  onConfirm,
}: SwapConfirmModalProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [isDone, setIsDone] = useState(false)

  const handleConfirm = async () => {
    setIsProcessing(true)
    await new Promise((r) => setTimeout(r, 2000))
    setIsDone(true)
    await new Promise((r) => setTimeout(r, 2000))
    onConfirm()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
    >
      <div className="bg-card rounded-2xl w-full max-w-sm shadow-xl overflow-hidden">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-line">
          <p className="font-bold text-ink">Confirm Swap</p>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg border border-line flex items-center justify-center text-ink-muted cursor-pointer bg-transparent hover:border-line-dark"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-5">

          {isDone ? (
            <div className="flex flex-col items-center gap-3 py-6">
              <div className="w-16 h-16 rounded-full bg-up-light flex items-center justify-center">
                <CheckCircle size={32} className="text-up" />
              </div>
              <p className="font-bold text-ink">Swap Successful!</p>
              <p className="text-xs text-ink-muted text-center">
                {fromAmount} {fromSymbol} has been swapped to {toAmount} {toSymbol}
              </p>
            </div>
          ) : (
            <>
              {/* Swap visual */}
              <div className="flex items-center justify-between bg-card-alt rounded-2xl p-4">
                <div className="flex flex-col items-center gap-2">
                  <img src={fromLogo} alt={fromSymbol} className="w-12 h-12 rounded-full" />
                  <p className="font-display text-lg font-black text-ink">{fromAmount}</p>
                  <p className="text-xs text-ink-muted">{fromSymbol}</p>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-8 h-8 rounded-full bg-brand flex items-center justify-center">
                    <ArrowRight size={16} color="white" />
                  </div>
                  <p className="text-[10px] text-ink-faint">swap</p>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <img src={toLogo} alt={toSymbol} className="w-12 h-12 rounded-full" />
                  <p className="font-display text-lg font-black text-ink">{toAmount}</p>
                  <p className="text-xs text-ink-muted">{toSymbol}</p>
                </div>
              </div>

              {/* Rate details */}
              <div className="flex flex-col gap-2">
                {[
                  { label: 'Rate', value: `1 ${fromSymbol} = ${rate.toLocaleString()} ${toSymbol}` },
                  { label: 'Fee', value: 'Free' },
                  { label: 'Settlement', value: 'Instant' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between text-xs">
                    <span className="text-ink-muted">{item.label}</span>
                    <span className={`font-bold ${item.label === 'Fee' ? 'text-up' : 'text-ink'} flex items-center gap-1`}>
                      {item.label === 'Settlement' && <Zap size={11} className="text-brand" />}
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Security note */}
              <div className="flex items-center gap-2">
                <ShieldCheck size={13} className="text-up" />
                <p className="text-xs text-ink-faint">Secured by BitGo</p>
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  className="flex-1 py-3.5 rounded-xl border border-line text-sm font-semibold text-ink-muted hover:border-line-dark transition-colors cursor-pointer bg-transparent"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirm}
                  disabled={isProcessing}
                  className="flex-1 py-3.5 rounded-xl bg-brand hover:bg-brand-hover disabled:opacity-50 text-white text-sm font-bold transition-colors border-none cursor-pointer"
                >
                  {isProcessing ? 'Swapping...' : 'Confirm Swap'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}